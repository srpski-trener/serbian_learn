#!/usr/bin/env python3
"""Rebuild the «Частые слова» list in recnik.html (block between FREQ-DATA START / END).

Words = entries of the shared LEX that appear in the Serbian frequency list, most frequent first.
No new words: only words that the quizzes already have (LEX), each with the shortest quiz
sentence that contains it as an example (sentence + its Russian translation from the quiz).

Frequency list: FrequencyWords by Hermit Dave (OpenSubtitles 2018, Serbian, CC BY-SA 4.0):
  curl -L -o sr_50k.txt https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/sr/sr_50k.txt
  python3 tools/freq_words.py sr_50k.txt
Run it again only when LEX or the quiz sentences change a lot; then tools/build.py and tools/check.py.
"""
import json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGE = ROOT / "recnik.html"
MAX_EX = 70  # longest example sentence, characters
# Short words with two meanings: the example must show the meaning that LEX gives
# (je = «есть», not «её»; mi = «мы», not «мне»; ti = «ты», not «тебе»)
PREFER = {
    "je": r"\b(?:[Oo]n|[Oo]na|[Oo]no|[Tt]o|[Oo]vo|[Ss]tan|[Kk]irija|[Gg]de) je\b(?! se)",
    "mi": r"^Mi (?:smo|nismo|\w+mo)\b",
    "ti": r"^Ti (?:si|nisi|\w+š)\b",
}

def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    ranks = {}
    for i, line in enumerate(Path(sys.argv[1]).read_text(encoding="utf8").splitlines()):
        w = line.split(" ")[0].strip().lower()
        if w and w not in ranks:
            ranks[w] = i + 1
    js = r"""
const fs = require("fs"), path = require("path");
const root = process.argv[1];
const html = fs.readFileSync(path.join(root, "recnik.html"), "utf8");
const LEX = eval("(" + html.match(/const LEX\s*=\s*(\{[\s\S]*?\n\});/)[1] + ")");
const src = path.join(root, "tools", "src");
const sents = [];
for (const f of fs.readdirSync(src).filter(f => f.endsWith("-items.js")).sort()) {
  for (const q of require(path.join(src, f)).ITEMS) {
    let s = "";
    if (q.k === "pick") s = q.o[q.ai];
    else if (q.k === "order" || q.k === "type") s = Array.isArray(q.a) ? q.a[0] : q.a;
    else if (q.t && q.t.includes("___")) s = q.t.replace("___", Array.isArray(q.a) ? q.a[0] : q.a);
    // g: the quiz's own gloss for a word in this sentence; a sentence where the word means
    // something else than in LEX (mi = «мне», not «мы») is not used as its example
    const other = Object.entries(q.g || {}).filter(([w, v]) => LEX[w.toLowerCase()] && LEX[w.toLowerCase()][1] !== v[1]).map(([w]) => w.toLowerCase());
    if (s && q.ru && !/<|___/.test(s)) sents.push([s.replace(/\s+/g, " ").trim(), q.ru.trim(), other]);
  }
}
console.log(JSON.stringify({ lex: Object.keys(LEX), sents }));
"""
    data = json.loads(subprocess.run(["node", "-e", js, str(ROOT)], capture_output=True, text=True, check=True).stdout)
    sents = sorted({(s, ru, tuple(o)) for s, ru, o in data["sents"]}, key=lambda s: (len(s[0]), s[0]))
    tok = lambda s: set(re.findall(r"[a-zčćđšž]+", s.lower()))
    stoks = [(s, ru, tok(s) - set(o)) for s, ru, o in sents if len(s) <= MAX_EX]
    words = sorted((w for w in data["lex"] if w in ranks), key=lambda w: ranks[w])
    rows = []
    for w in words:
        want = PREFER.get(w)
        ex = next(((s, ru) for s, ru, t in stoks if w in t and (not want or re.search(want, s))), None)
        rows.append([w, ex[0], ex[1]] if ex else [w])
    body = "const FREQ = [\n" + ",\n".join(json.dumps(r, ensure_ascii=False) for r in rows) + "\n];"
    html = PAGE.read_text(encoding="utf8")
    new, n = re.subn(r"(// FREQ-DATA START[^\n]*\n).*?(\n// FREQ-DATA END)", lambda m: m.group(1) + body + m.group(2), html, flags=re.S)
    if n != 1:
        sys.exit("recnik.html: FREQ-DATA START / END markers not found")
    PAGE.write_text(new, encoding="utf8")
    print(f"recnik.html: {len(rows)} frequent words ({sum(len(r) > 1 for r in rows)} with an example)")

main()
