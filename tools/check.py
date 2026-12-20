#!/usr/bin/env python3
"""Consistency check for the whole site. Run after EVERY change, before committing:

    python3 tools/check.py

It rebuilds the generated pages into a temporary folder (the repo is not touched) and
checks that everything that has to agree across pages does agree. Exit code 1 = errors.
ERROR = must be fixed before publishing. WARN = look at it, fix if it is a real gap.
Needs Python 3 and Node.js.
"""
import filecmp, hashlib, json, re, subprocess, sys, tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import pages as S  # noqa: E402
import build as B  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
errors, warns = [], []
err = errors.append
warn = warns.append
read = lambda p: (ROOT / p).read_text(encoding="utf-8").replace("\r\n", "\n")


# 1. Every page in the repo root is registered, and every registered page exists
on_disk = {p.name for p in ROOT.glob("*.html")}
for p in sorted(on_disk - set(S.ALL_PAGES)):
    err(f"{p}: not registered in tools/pages.py (HANDWRITTEN or GENERATED)")
for p in S.ALL_PAGES:
    if p not in on_disk:
        err(f"{p}: registered in tools/pages.py but missing in the repo root")
present = [p for p in S.ALL_PAGES if p in on_disk]
html = {p: read(p) for p in present}

# 2. Generated pages are up to date with tools/src (build into a temp dir and compare)
counts = {}
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
    try:
        counts = B.build(out_root=tmp)
        for p in S.GENERATED:
            if p in on_disk and (Path(tmp) / p).read_text(encoding="utf-8").replace("\r\n", "\n") != html[p]:
                err(f"{p}: differs from a fresh build. Run `python3 tools/build.py` (or the page was edited by hand: move the edit into tools/src/{S.GENERATED[p]} or its items file)")
    except SystemExit as e:
        err(f"build failed: {e}")

# 3. Navigation: every page has '← Все тесты' to index.html; index links every page; sync.js included everywhere
for p, s in html.items():
    if p != "index.html" and not re.search(r'href="index\.html"[^>]*>← Все тесты', s):
        err(f"{p}: no '← Все тесты' link to index.html")
if not (ROOT / "sync.js").exists():
    err("sync.js: missing in repo root")
else:
    for p, s in html.items():
        if '<script src="sync.js"></script>' not in s:
            err(f"{p}: missing <script src=\"sync.js\"></script>")
idx = html.get("index.html", "")
for p in present:
    if p != "index.html" and p not in idx:
        warn(f"index.html: no link to {p} (add a topic row or a card in Справочник)")

# 4. Quizzes: index TOPICS, counts, pravila section, ucebnik coverage, README
topics = dict(re.findall(r'\{ f: "([\w-]+\.html)", k: "(\w+)"', idx))
readme = read("README.md") if (ROOT / "README.md").exists() else ""
pravila, ucebnik = html.get("pravila.html", ""), html.get("ucebnik.html", "")
for key, page in list(S.QUIZZES.items()) + [("mix", S.MIX)]:
    if page not in topics:
        err(f"index.html: quiz {page} missing in TOPICS")
    elif topics[page] != key:
        err(f"index.html: TOPICS k for {page} is '{topics[page]}', expected '{key}' (progress key {key}-progress)")
    m = re.search(r'\{ f: "' + re.escape(page) + r'".*?\bn: (\d+)', idx, re.S)
    if key in counts and m and key != "mix" and int(m.group(1)) != counts[key]:
        err(f"index.html: TOPICS n for {page} is {m.group(1)}, the quiz has {counts[key]} questions (also fix the number in d:)")
    if key in counts and key != "mix":
        d = re.search(r'\{ f: "' + re.escape(page) + r'"[^\n]*?d: "([^"]*)"', idx)
        if d and re.search(r"\d+", d.group(1).split("·")[-1]) and str(counts[key]) not in d.group(1):
            err(f"index.html: TOPICS d for {page} says '{d.group(1)}', the quiz has {counts[key]} questions")
    if page not in readme:
        warn(f"README.md: {page} is not described")
    elif key in counts and key != "mix":
        line = next((l for l in readme.splitlines() if page in l), "")
        nums = re.findall(r"(\d+) (?:вопрос|задани|упражнени)", line)
        if nums and int(nums[-1]) != counts[key]:
            warn(f"README.md: {page} says {nums[-1]} questions, the quiz has {counts[key]}")
    if key == "mix":
        continue
    if f'id="{key}"' not in pravila:
        err(f"pravila.html: no section #{key} for {page} (add it to SECTIONS in tools/src/build-pravila.js)")
    if page not in ucebnik:
        warn(f"ucebnik.html: {page} is not mapped to any textbook lesson (tools/src/build-ucebnik.js)")
if counts:
    total = sum(v for k, v in counts.items() if k != "mix")
    if counts.get("mix") != total:
        err(f"mix-quiz: has {counts.get('mix')} questions, all quizzes together have {total}. Add the new quiz to mixItems/mixCheat in build-quizzes.js")
    m = re.search(r'f: "mix-quiz\.html"[^\n]*?\(всего (\d+)\)', idx)
    if m and int(m.group(1)) != counts.get("mix"):
        err(f"index.html: mix row says 'всего {m.group(1)}', mix has {counts.get('mix')}")

# 5. Every quiz page has the standard features
FEATURES = {
    'id="sc-mix"': "Latin/Cyrillic/mixed toggle",
    'let script = "mix"': "script default 'mixed'",
    'id="stress-tg"': "stress on/off button",
    '"srpski-stress"': "stress toggle remembered (localStorage srpski-stress)",
    'id="abc"': "collapsible alphabet",
    'class="cheat': "cheat sheet",
    "Показывать перевод": "translation checkbox in the cheat sheet",
    "в словарь": "'+ в словарь' hook in the breakdown",
    "srpski-recnik-words": "shared dictionary key",
    "-progress": "progress saving (Continue / Start over)",
    "breakdownHTML": "word-by-word breakdown",
    "aiOffer();": "«Спросить ИИ» panel after the answer (AI-PANEL block from biti-quiz.html)",
    "ctxOffer();": "«📘 …» button with the cheat sheet of a neighbouring topic (CTX-SHEET block from biti-quiz.html)",
}
for page in list(S.QUIZZES.values()) + [S.MIX]:
    s = html.get(page, "")
    for needle, what in FEATURES.items():
        if s and needle not in s:
            err(f"{page}: missing {what} ({needle!r})")
for p, s in html.items():
    if "speechSynthesis" in s or "SpeechSynthesis" in s:
        err(f"{p}: uses browser text-to-speech; the owner rejected it, remove it")

# 6. Cheat sheets: every cheat sheet table with translations has the 'Показывать перевод' toggle
for p, s in html.items():
    for m in re.finditer(r'<details class="cheat[^"]*" id="(cheat\d*)">([\s\S]*?)</details>', s):
        if 'class="trn' in m.group(2) and "trn-tg" not in m.group(2):
            err(f"{p}: cheat sheet #{m.group(1)} has translations but no 'Показывать перевод' checkbox")

# 7. Shared word list LEX and STRESS map are identical on every page that has them
def block(s, name):
    m = re.search(r"const " + name + r" = \{\n[\s\S]*?\n\};", s)
    return m.group(0) if m else None
for name in ("LEX", "STRESS"):
    base = block(html.get("biti-quiz.html", ""), name)
    for p in S.LEX_PAGES:
        if p in html and block(html[p], name) != base:
            err(f"{p}: {name} differs from biti-quiz.html (add the same words to biti-quiz.html, glagoli-quiz.html and recnik.html, then rebuild)")

# 7a. «Частые слова» in recnik.html: every word of FREQ is in LEX, the home row tells the real count
rec = html.get("recnik.html", "")
fm = re.search(r"// FREQ-DATA START[^\n]*\n([\s\S]*?)\n// FREQ-DATA END", rec)
if not fm:
    err("recnik.html: FREQ-DATA block missing (run python3 tools/freq_words.py <sr_50k.txt>)")
else:
    lex_rec = set(re.findall(r'(?:^|[{,])\s*"?([^"\s:,{]+)"?\s*:\s*\[', block(rec, "LEX") or "", re.M))
    fwords = re.findall(r'^\["([^"]+)"', fm.group(1), re.M)
    missing = [w for w in fwords if w not in lex_rec]
    if missing:
        warn(f"recnik.html: FREQ has words that are not in LEX: {', '.join(missing[:10])} (re-run tools/freq_words.py)")
    n_ok = len(fwords) - len(missing)
    d = re.search(r'\{ f: "recnik\.html#freq"[^\n]*?d: "(\d+)', idx)
    if not d:
        err("index.html: no «Учить слова» row (f: \"recnik.html#freq\") in TOPICS")
    elif int(d.group(1)) != n_ok:
        err(f"index.html: «Учить слова» says {d.group(1)} words, recnik.html has {n_ok}")

# 7b. Shared engine blocks are identical in both hand-written engines and in every quiz:
#     AI-PANEL («Спросить ИИ») and CTX-SHEET (кнопка «📘 …» со шпаргалкой соседней темы у вопроса)
def eng_blocks(s, name):
    return [m.group(0) for m in re.finditer(r"/\* === " + name + r" CSS[\s\S]*?/" + name + r" CSS === \*/|// === " + name + r" JS[\s\S]*?// === /" + name + r" JS ===", s)]
for name, what in (("AI-PANEL", "Спросить ИИ"), ("CTX-SHEET", "шпаргалка соседней темы")):
    base = eng_blocks(html.get("biti-quiz.html", ""), name)
    if len(base) != 2:
        err(f"biti-quiz.html: {name} CSS/JS block ({what}) not found")
    for p in list(S.QUIZZES.values()) + [S.MIX]:
        if p in html and eng_blocks(html[p], name) != base:
            err(f"{p}: {name} block differs from biti-quiz.html (copy it from biti-quiz.html, then rebuild)")
# 7c. Every cheat sheet that a question button opens exists: pravila.html?only=<id>&part=<piece>
for m in re.finditer(r'url: "pravila\.html\?only=(\w+)(?:&part=(\w+))?"', html.get("biti-quiz.html", "")):
    sec, part = m.group(1), m.group(2)
    if f'<section class="rule" id="{sec}">' not in html.get("pravila.html", ""):
        err(f"biti-quiz.html: CTX_SHEETS points to pravila.html?only={sec}, but pravila.html has no such section")
    elif part and f'data-part="{part}"' not in html.get("pravila.html", ""):
        err(f"biti-quiz.html: CTX_SHEETS points to part={part}, but no element in pravila.html has data-part=\"{part}\"")
def ai_free(s):
    m = re.search(r"const AI_FREE = \{\n[\s\S]*?\n\};", s)
    return m.group(0) if m else None
if ai_free(html.get("biti-quiz.html", "")) is None or ai_free(html.get("biti-quiz.html", "")) != ai_free(read("ai.html")):
    err("ai.html: AI_FREE (free no-key services) differs from biti-quiz.html or is missing")

# 8. Every word used in quiz answers is in LEX (otherwise the breakdown shows it without translation
#    and it cannot be added to the dictionary), and 3+ syllable words have a STRESS entry
LEXCHECK = r"""
const fs = require("fs"), path = require("path"), vm = require("vm");
const readLF = p => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const src = readLF(process.argv[1]);
const glg = readLF(path.join(path.dirname(process.argv[1]), "glagoli-quiz.html"));
const lex = eval("(" + src.match(/const LEX = (\{[\s\S]*?\n\});/)[1] + ")");
const stress = eval("(" + src.match(/const STRESS = (\{[\s\S]*?\n\});/)[1] + ")");
const out = { lex: {}, stress: {} };
const V = w => (w.match(/[aeiou]|(?<![aeiou])r(?![aeiou])/g) || []).length;
function checkList(name, items, getTexts) {
  for (const q of items) {
    for (const t of getTexts(q)) for (const w of t.replace(/<br>/g, " ").split(/[\s.,?!—«»()…:;"]+/).filter(w => /\p{L}/u.test(w))) {
      const lw = w.toLowerCase();
      if (q.g && q.g[lw]) continue;
      if (!lex[lw] && !["da", "malo", "ruski", "srpski", "engleski"].includes(lw)) (out.lex[name] = out.lex[name] || new Set()).add(lw);
      if (V(lw) >= 3 && !(lw in stress)) (out.stress[name] = out.stress[name] || new Set()).add(lw);
    }
  }
}
const bCtx = {};
vm.runInNewContext(src.slice(src.indexOf("const SHORT"), src.indexOf("\nconst HRU")) + "\nthis.ITEMS=ITEMS;", bCtx);
checkList("biti-quiz.html", bCtx.ITEMS, q => q.k === "type" ? q.a : q.k === "pick" ? [q.o[q.ai]] : [q.t.replace("___", q.a)]);
const gCtx = {};
vm.runInNewContext(
  glg.slice(glg.indexOf("const CLS"), glg.indexOf("\nconst HRU")) +
  '\nconst esc=s=>s; const uniq=a=>a.filter((x,i)=>a.indexOf(x)===i); const pronLabel=p=>p==="on"?"on / ona":p;' +
  glg.slice(glg.indexOf("function optsOf"), glg.indexOf("\nconst app")) + "\nthis.ITEMS=ITEMS; this.fillOf=fillOf;", gCtx
);
checkList("glagoli-quiz.html", gCtx.ITEMS, q => q.k === "type" ? q.a : [q.t.replace("___", gCtx.fillOf(q))]);
for (const f of fs.readdirSync(process.argv[2]).filter(f => f.endsWith("-items.js"))) {
  const { ITEMS } = require(path.join(process.argv[2], f));
  checkList(f, ITEMS, q => (q.k === "order" || q.k === "type") ? q.a : q.k === "pick" ? [q.o[q.ai]] : [q.t.replace("___", q.a === "без se" ? "" : q.a)]);
}
for (const k of ["lex", "stress"]) for (const f in out[k]) out[k][f] = [...out[k][f]];
console.log(JSON.stringify(out));
"""
try:
    r = subprocess.run(["node", "-e", LEXCHECK, str(ROOT / "biti-quiz.html"), str(ROOT / "tools" / "src")],
                       capture_output=True, text=True, check=True)
    res = json.loads(r.stdout)
    for f, words in res["lex"].items():
        warn(f"{f}: {len(words)} words not in LEX (no translation in the breakdown): {' '.join(sorted(words)[:15])}{' …' if len(words) > 15 else ''}")
    for f, words in res["stress"].items():
        warn(f"{f}: {len(words)} words of 3+ syllables without STRESS entry (no stress mark): {' '.join(sorted(words)[:15])}{' …' if len(words) > 15 else ''}")
except Exception as e:  # noqa: BLE001
    warn(f"word check skipped: {e}")

# 9. Privacy: the owner's GitHub nick and e-mail addresses never go into public files.
#    The nick is stored only as a SHA-256 hash so that this file does not reveal it.
PRIVATE = {"9126aa9fb2e302d789024fef0cd956389c8207470f020e860fe201bd27586470"}
for f in list(ROOT.glob("*.html")) + list(ROOT.glob("*.js")) + list(ROOT.glob("*.md")) + list((ROOT / "tools").rglob("*")) + list((ROOT / "skills").rglob("*")):
    if f.is_file():
        t = f.read_text(encoding="utf-8", errors="ignore")
        if any(hashlib.sha256(w.lower().encode()).hexdigest() in PRIVATE for w in set(re.findall(r"\w+", t))) \
                or re.search(r"[\w.+-]+@(gmail|yandex|mail|outlook|icloud)\.", t):
            err(f"{f.relative_to(ROOT)}: contains the owner's nick or a personal e-mail")

# 10. Skills: copies for Claude Code (.claude/skills) and Antigravity (.agent/skills) match skills/
for d in (ROOT / "skills").glob("*/"):
    for target in (".claude/skills", ".agent/skills"):
        c = ROOT / target / d.name / "SKILL.md"
        if not c.exists() or c.read_text(encoding="utf-8").replace("\r\n", "\n") != (d / "SKILL.md").read_text(encoding="utf-8").replace("\r\n", "\n"):
            err(f"{target}/{d.name}/SKILL.md is out of date. Run `python3 tools/sync_skills.py`")

for w in warns:
    print("WARN ", w)
for e in errors:
    print("ERROR", e)
print(f"\n{len(errors)} errors, {len(warns)} warnings" + ("" if errors else ". OK"))
sys.exit(1 if errors else 0)
