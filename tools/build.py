#!/usr/bin/env python3
"""Rebuild every generated page of the site from the sources in tools/src.

    python3 tools/build.py            # rebuild the generated pages in the repo root
    python3 tools/build.py --bundle   # also write dist/srpski-trener.html (only when sharing with friends)

Needs only Python 3 and Node.js (no npm packages).

How it works: the builders (tools/src/*.js) were written to work on "unwrapped" pages
(no <!doctype>/<head>/<body> lines) lying in the same folder as the builders. So we
1) copy tools/src/* into a temporary folder, 2) unwrap the repo pages into it,
3) run the builders there, 4) wrap the generated pages back into the repo root,
5) with --bundle, pack all pages into one offline file dist/srpski-trener.html (for sharing with friends).
   The bundle is ~2.5 MB, so it is built only on request, not after every change.
"""
import json, shutil, subprocess, sys, tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import pages as S  # tools/pages.py: the page registry

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "tools" / "src"
HEAD = ('<!doctype html>\n<html lang="ru">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n')
MID, TAIL = "\n</head>\n<body>\n", "\n</body>\n</html>\n"


def unwrap(text, name):
    text = text.replace("\r\n", "\n")
    assert text.startswith(HEAD), f"{name}: unexpected page head"
    s = text[len(HEAD):]
    i = s.index("</style>") + len("</style>")
    rest = s[i:]
    assert rest.startswith(MID) and rest.endswith(TAIL), f"{name}: unexpected page layout"
    return s[:i] + "\n\n" + rest[len(MID):-len(TAIL)]


def wrap(text):
    text = text.replace("\r\n", "\n")
    i = text.index("</style>") + len("</style>")
    return HEAD + text[:i] + MID + text[i:].strip("\n") + TAIL


def build(out_root=ROOT, src_root=ROOT):
    """Run all builders on the pages of src_root, write generated pages into out_root.
    Returns question counts per quiz (from build-quizzes.js)."""
    out_root = Path(out_root)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        W = Path(tmp)
        for f in SRC.iterdir():
            if f.suffix in (".js", ".html"):
                (W / f.name).write_text(f.read_text(encoding="utf-8").replace("\r\n", "\n"), encoding="utf-8", newline="\n")
            else:
                shutil.copy(f, W / f.name)
        for p in S.WRAPPED:
            (W / p).write_text(unwrap((Path(src_root) / p).read_text(encoding="utf-8"), p), encoding="utf-8", newline="\n")
        for b in S.BUILDERS:
            r = subprocess.run(["node", b], cwd=W, capture_output=True, text=True)
            if r.returncode:
                sys.exit(f"{b} failed:\n{r.stderr}")
        for p in S.GENERATED:
            (out_root / p).write_text(wrap((W / p).read_text(encoding="utf-8")), encoding="utf-8", newline="\n")
        return json.loads((W / "counts.json").read_text())


NAV = ('<script>document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href$=\'.html\']");'
       'if(a&&window.parent!==window&&window.parent.go){e.preventDefault();window.parent.go(a.getAttribute("href").replace(".html",""));}});</script>')


def bundle(root=ROOT, out=ROOT / "dist" / "srpski-trener.html"):
    """One offline HTML file with every page inside (iframe srcdoc + #hash routing)."""
    pages = {}
    sync_path = Path(root) / "sync.js"
    sync_js = sync_path.read_text(encoding="utf-8").replace("</script", "<\\/script") if sync_path.exists() else ""
    for p in ["index.html"] + [x for x in S.ALL_PAGES if x != "index.html"]:
        s = (Path(root) / p).read_text(encoding="utf-8")
        if sync_js:
            s = s.replace('<script src="sync.js"></script>', f"<script>{sync_js}</script>")
        pages[p[:-5]] = s.replace("</body>", NAV + "\n</body>", 1)
    data = json.dumps(pages, ensure_ascii=False).replace("</", "<\\/")
    html = (Path(__file__).resolve().parent / "bundle-template.html").read_text(encoding="utf-8").replace("/*PAGES*/{}", data)
    out.parent.mkdir(exist_ok=True)
    out.write_text(html, encoding="utf-8", newline="\n")
    return out


if __name__ == "__main__":
    counts = build()
    print("questions:", ", ".join(f"{k} {v}" for k, v in counts.items()))
    if "--bundle" in sys.argv:
        out = bundle()
        print(f"bundle: {out.relative_to(ROOT)} ({out.stat().st_size // 1024} KB)")
