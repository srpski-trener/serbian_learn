// Builds se-quiz.html and mix-quiz.html from biti-quiz.html (the shared quiz engine).
// mix-quiz takes its questions from biti-quiz.html, glagoli-quiz.html and se-items.js, so rerun this after changing any of them.
const fs = require("fs");
const vm = require("vm");
const D = __dirname + "/";
const read = f => fs.readFileSync(D + f, "utf8");
const between = (s, a, b, incB) => { const i = s.indexOf(a); if (i < 0) throw new Error("no " + a); const j = s.indexOf(b, i); if (j < 0) throw new Error("no " + b); return s.slice(i, incB ? j + b.length : j); };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const sr = t => `{{sr:${t}}}`;

const tpl = read("biti-quiz.html");
const glg = read("glagoli-quiz.html");

// --- biti questions ---
const bitiCtx = {};
vm.runInNewContext(between(tpl, "const SHORT", "\nconst HRU") + "\nthis.r = { SHORT, WHO, ITEMS, STAGES, bitiWhy };", bitiCtx);
const B = bitiCtx.r;
const bitiNorm = B.ITEMS.map(q => {
  if (q.k === "type") return { s: B.STAGES[q.s], k: "type", ru: q.ru, a: q.a, o: q.a, ai: 0, h: q.h, g: q.g, cs: q.cs, n: q.n || "" };
  if (q.k === "pick") return { s: B.STAGES[q.s], k: "pick", ru: q.ru, o: q.o, ai: q.ai, h: q.h, g: q.g, cs: q.cs,
    why: q.o.map(() => `<p>Правильно: <code>${sr(q.o[q.ai])}</code></p>${q.n ? `<p>${q.n}</p>` : ""}`) };
  const o = q.o || B.SHORT;
  return { s: B.STAGES[q.s], t: q.t, ru: q.ru, o, ai: o.indexOf(q.a), h: q.h, g: q.g, cs: q.cs, p: q.p,
    why: o.map(c => B.bitiWhy(q, c, x => `<code>${sr(x)}</code>`)) };
});

// --- glagoli questions ---
const gCtx = {};
const gCode = between(glg, "const CLS", "\nconst HRU") +
  "\nconst esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');\nconst uniq = a => a.filter((x, i) => a.indexOf(x) === i);\nconst pronLabel = p => p === 'on' ? 'on / ona' : p;\n" +
  between(glg, "function optsOf", "\nconst app") + "\n" + between(glg, "function explain", "\nfunction choose") +
  "\nthis.r = { ITEMS, STAGES, optsOf, answerOf, fillOf, explain };";
vm.runInNewContext(gCode, gCtx);
const G = gCtx.r;
const glagNorm = G.ITEMS.map(q => {
  if (q.k === "type") return { s: G.STAGES[q.k], k: "type", ru: q.ru, a: q.a, o: q.a, ai: 0, h: q.h, g: q.g, cs: q.cs, n: q.n || "" };
  const o = G.optsOf(q);
  return { s: G.STAGES[q.k], t: q.t, ru: q.ru, o, ai: G.answerOf(q), f: G.fillOf(q), h: q.h, g: q.g, cs: q.cs, why: o.map((_, i) => G.explain(q, i)) };
});

// --- se questions ---
const SE = require("./se-items.js");
const seNorm = SE.ITEMS.map(q => {
  if (q.k === "type") return { s: SE.STAGES[q.s], k: "type", ru: q.ru, a: q.a, o: q.a, ai: 0, h: q.h, g: q.g, cs: q.cs, n: q.n || "" };
  if (q.k === "pick") return { s: SE.STAGES[q.s], k: "pick", ru: q.ru, o: q.o, ai: q.ai, h: q.h, g: q.g, cs: q.cs,
    why: q.o.map(() => `<p>Правильно: <code>${sr(q.o[q.ai])}</code></p>${q.n ? `<p>${q.n}</p>` : ""}`) };
  return { s: SE.STAGES[q.s], t: q.t, ru: q.ru, o: q.o, ai: q.o.indexOf(q.a), h: q.h, g: q.g, cs: q.cs,
    why: q.o.map(() => `<p>Правильно: <code>${q.a === SE.NONE ? "без se" : sr(q.a)}</code>.</p>${q.n ? `<p>${q.n}</p>` : ""}`) };
});
for (const q of [...bitiNorm, ...glagNorm, ...seNorm]) if (q.ai < 0) throw new Error("no answer: " + JSON.stringify(q));

// --- numbers, spelling, word order: blank, pick and order items ---
const normS = x => x.toLowerCase().replace(/[.,?!]/g, "").replace(/\s+/g, " ").trim();
function normFile(M) {
  return M.ITEMS.map(q => {
    const why = `${q.n ? `<p>${q.n}</p>` : ""}`;
    if (q.k === "type") return { s: M.STAGES[q.s], k: "type", ru: q.ru, a: q.a, o: q.a, ai: 0, h: q.h, g: q.g, cs: q.cs, strict: q.strict, n: q.n || "" };
    if (q.k === "order") {
      const words = x => x.replace(/[.?!]$/, "").split(" ");
      const proper = new Set();
      for (const x of q.a) words(x).forEach((w, i) => { if (i > 0 && w[0] !== w[0].toLowerCase()) proper.add(w); });
      const w = words(q.a[0]).map(x => proper.has(x) ? x : x.toLowerCase());
      for (const x of q.a) if (normS(x).split(" ").sort().join(" ") !== w.map(normS).sort().join(" ")) throw new Error("order answer uses other words: " + x);
      return { s: M.STAGES[q.s], k: "order", ru: q.ru, a: q.a, w, end: q.a[0].slice(-1), o: q.a, ai: 0, g: q.g, cs: q.cs, n: q.n || "" };
    }
    if (q.k === "pick") return { s: M.STAGES[q.s], k: "pick", q: q.q, ru: q.ru, o: q.o, ai: q.ai, h: q.h, g: q.g, cs: q.cs,
      why: q.o.map(() => `<p>Правильно: <code>${sr(q.o[q.ai])}</code></p>` + why) };
    return { s: M.STAGES[q.s], t: q.t, ru: q.ru, o: q.o, ai: q.o.indexOf(q.a), h: q.h, g: q.g, cs: q.cs,
      why: q.o.map(() => `<p>Правильно: <code>${sr(q.a)}</code></p>` + why) };
  });
}
const BR = require("./brojevi-items.js"), PI = require("./pisanje-items.js"), RED = require("./red-items.js"), ROD = require("./rod-items.js"), OB = require("./obrasci-items.js"), PD = require("./padezi-items.js"), FU = require("./futur-items.js"), PE = require("./perfekat-items.js"), IM = require("./imenice-items.js");
const brNorm = normFile(BR), piNorm = normFile(PI), redNorm = normFile(RED), rodNorm = normFile(ROD), obNorm = normFile(OB), pdNorm = normFile(PD), fuNorm = normFile(FU), peNorm = normFile(PE), imNorm = normFile(IM);
for (const q of [...brNorm, ...piNorm, ...redNorm, ...rodNorm, ...obNorm, ...pdNorm, ...fuNorm, ...peNorm, ...imNorm]) if (q.ai < 0) throw new Error("no answer: " + JSON.stringify(q));


const ORDER_CSS = `.built { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px; min-height: 52px; padding: 8px 10px; border: 1.5px dashed var(--line); border-radius: 10px; }
.built.ok { border: 1.5px solid var(--good); background: var(--good-soft); }
.built.no { border: 1.5px solid var(--bad); background: var(--bad-soft); }
.built .ph { color: var(--muted); align-self: center; }
.built .end { font-family: var(--display); font-size: 1.3rem; margin-left: -6px; }
.tiles { display: flex; flex-wrap: wrap; gap: 8px; }
.tiles[hidden], .actions[hidden] { display: none; }
.tile { font: inherit; font-family: var(--display); font-size: 1.25rem; padding: 6px 14px; border-radius: 10px; border: 1.5px solid var(--line); background: var(--surface); color: var(--ink); cursor: pointer; }
.tile:hover:not(:disabled) { border-color: var(--accent); background: var(--accent-soft); }
.tile:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.tiles .tile:disabled { visibility: hidden; }
.built .tile { border-color: var(--accent); }
.built .tile:disabled { cursor: default; border-color: transparent; background: transparent; padding-inline: 2px; }
.btn:disabled { opacity: 0.45; cursor: default; }
`;
// --- page builder on top of the biti engine ---
const ENGINE_JS = `
const NONE = "без se";
function fillOf(q) { const f = q.f !== undefined ? q.f : q.o[q.ai]; return f === NONE ? "" : f; }
const whyHTML = (q, i) => q.why[i].replace(/\\{\\{sr:(.*?)\\}\\}/g, (_, t) => stressHTML(t, null, false));
function setMixPane(k) {
  const box = document.getElementById("cheat");
  if (!box || !box.querySelector(".mix-tabs")) return;
  box.querySelectorAll(".mix-tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.mkey === k));
  box.querySelectorAll(".mix-pane").forEach(p => { p.hidden = p.dataset.mkey !== k; });
}
function syncMixCheat(q) { if (q && q.s && q.s.includes(" · ")) setMixPane(q.s.split(" · ")[0]); }
document.getElementById("cheat")?.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest(".mix-tabs button");
  if (b) setMixPane(b.dataset.mkey);
});
// Word-order items: tap the words in order, then check against every accepted order
const capFirst = x => x.charAt(0).toUpperCase() + x.slice(1);
const normS = x => x.toLowerCase().replace(/[.,?!]/g, "").replace(/\\s+/g, " ").trim();
let built = [];
function renderOrder(q) {
  document.body.classList.toggle("q-active", idx > 0);
  syncMixCheat(q);
  built = [];
  let order = shuffle(q.w.map((_, i) => i));
  if (q.w.length > 1 && q.a.some(x => normS(x) === normS(order.map(i => q.w[i]).join(" ")))) order = order.slice(1).concat(order[0]);
  app.innerHTML = \`
    <div class="bar"><span>\${idx + 1} / \${queue.length}</span><div class="track"><div class="fill" style="width:\${idx / queue.length * 100}%"></div></div><span>✓ \${correct}</span></div>
    <section class="card" aria-live="polite">
      <span class="stage-tag">\${q.s}</span>
      <p class="sentence noconv">Собери: «\${q.ru}»</p>
      <div class="built" id="built"></div>
      <div id="fb"></div>
      <div id="parse"></div>
    </section>
    <div class="tiles" id="tiles">\${order.map(i => \`<button class="tile" data-i="\${i}">\${stressHTML(q.w[i], null, false)}</button>\`).join("")}</div>
    <div class="actions" id="oact"><button class="btn" id="check" disabled>Проверить</button><button class="btn ghost" id="undo" disabled>Убрать последнее</button></div>
    <div class="next-bar" id="nextbar"></div>
    <p class="keys tap noconv">Нажимай на слова по порядку. Слово в собранной строке можно нажать, чтобы убрать его.</p>\`;
  app.querySelectorAll("#tiles .tile").forEach(b => b.addEventListener("click", () => {
    if (answered || b.disabled) return;
    built.push(+b.dataset.i); b.disabled = true; drawBuilt(q);
  }));
  document.getElementById("check").addEventListener("click", () => checkOrder(q));
  document.getElementById("undo").addEventListener("click", () => { if (built.length) unbuild(q, built.length - 1); });
  drawBuilt(q);
  applyScript(app);
}
function unbuild(q, k) {
  const i = built.splice(k, 1)[0];
  document.querySelector(\`#tiles .tile[data-i="\${i}"]\`).disabled = false;
  drawBuilt(q);
}
function drawBuilt(q) {
  const el = document.getElementById("built");
  el.innerHTML = built.length
    ? built.map((i, k) => \`<button class="tile in" data-k="\${k}">\${stressHTML(k === 0 ? capFirst(q.w[i]) : q.w[i], null, false)}</button>\`).join("") + (built.length === q.w.length ? \`<span class="end">\${q.end}</span>\` : "")
    : \`<span class="ph noconv">Нажимай на слова ниже</span>\`;
  el.querySelectorAll(".tile").forEach(b => b.addEventListener("click", () => { if (!answered) unbuild(q, +b.dataset.k); }));
  const full = built.length === q.w.length;
  document.getElementById("check").disabled = !full;
  document.getElementById("undo").disabled = !built.length;
  applyScript(el);
  if (full) document.getElementById("check").focus();
}
function checkOrder(q) {
  if (answered) return;
  answered = true;
  const said = built.map(i => q.w[i]).join(" ");
  const hit = q.a.findIndex(x => normS(x) === normS(said)), ok = hit >= 0;
  document.getElementById("tiles").hidden = true;
  document.getElementById("oact").hidden = true;
  const el = document.getElementById("built");
  el.classList.add(ok ? "ok" : "no");
  el.querySelectorAll(".tile").forEach(b => b.disabled = true);
  const shown = ok ? q.a[hit] : q.a[0];
  document.getElementById("parse").innerHTML = breakdownHTML(shown, q.g);
  const others = q.a.filter(x => x !== shown);
  const alt = others.length ? \`<p>Можно и так: \${others.map(x => \`<code>\${stressHTML(x, null, false)}</code>\`).join(", ")}</p>\` : "";
  let html;
  if (ok) {
    correct++;
    html = \`<div class="fb ok"><h3>Верно!</h3>\${alt}</div>\`;
  } else {
    misses.push(q);
    html = \`<div class="fb no"><h3>Не совсем</h3><p>Правильно: <code>\${stressHTML(q.a[0], null, false)}</code></p>\${alt}\${q.n ? \`<p>\${q.n}</p>\` : ""}\${clipNote(q.a[0])}</div>\`;
  }
  const last = idx === queue.length - 1;
  document.getElementById("fb").innerHTML = html;
  document.getElementById("nextbar").innerHTML = \`<button class="btn" id="next">\${last ? "Результат" : "Дальше"}</button>\`;
  const nb = document.getElementById("next");
  nb.addEventListener("click", next);
  applyScript(app);
  if (last) { clearProg(); try { localStorage.setItem("srpski-last", JSON.stringify({ k: PROG_KEY.replace(/-progress$/, ""), i: queue.length, n: queue.length })); } catch (e) {} } else saveProg(idx + 1);
  showVerdict();
  nb.focus({ preventScroll: true });
}
`;
function page({ title, h1, sub, cheat, items, stageOrder, pickN, progKey, scriptKey }) {
  let s = tpl;
  const rep = (a, b) => { if (!s.includes(a)) throw new Error("template missing: " + a.slice(0, 60)); s = s.replace(a, b); };
  rep("<title>Тренажёр: biti</title>", `<title>${title}</title>`);
  rep("<h1>Глагол <em>biti</em> в настоящем</h1>", `<h1>${h1}</h1>`);
  rep('<p class="sub">Вставь нужную форму. Можно пройти все темы подряд или выбрать одну: утверждение, отрицание, вопросы, порядок слов. Если ошибёшься, будет объяснение.</p>', `<p class="sub">${sub}</p>`);
  rep(between(s, '  <details class="cheat" id="cheat">', '  <div class="topics noconv"'), cheat + "\n\n");
  rep(between(s, "<script>\nconst SHORT", "\nconst HRU"), "<script>\nconst ITEMS = " + JSON.stringify(items) + ";\n" +
    `const STAGE_ORDER = ${JSON.stringify(stageOrder)}, PICK_N = ${pickN};` + (pickN ? "\nconst NO_TOPICS = true;" : "") + ENGINE_JS);
  rep("function build(list) { return [1, 2, 3, 4, 5].flatMap(s => shuffle(list.filter(x => x.s === s))); }",
    "function build(list) {\n  if (!STAGE_ORDER.length) return shuffle(list).slice(0, list === ITEMS ? PICK_N : list.length);\n  return STAGE_ORDER.flatMap(s => shuffle(list.filter(x => x.s === s)));\n}");
  rep("${STAGES[q.s]}", "${q.s}");
  rep("const rawOpts = pick ? q.o : (q.o || SHORT);\n  const keepOrder = !pick && rawOpts.length === 6;",
    'const rawOpts = q.o;\n  const keepOrder = !pick && ((q.o.length === 2 && q.o[1] === NONE) || (q.o.length === 3 && q.o[0] === "On" && q.o[1] === "Ona") || q.o.length >= 5);');
  rep(between(s, "  const opts = pick ? q.o : (q.o || SHORT);", "  const last = idx === queue.length - 1;"), `  const rightIdx = q.ai;
  const ok = i === rightIdx;
  app.querySelectorAll(".opt").forEach(b => b.disabled = true);
  document.getElementById("opt" + rightIdx).classList.add("ok");
  if (!ok) document.getElementById("opt" + i).classList.add("no");
  const fill = fillOf(q);
  if (!pick) {
    document.getElementById("sbody").innerHTML = sentenceHTML(q.t, fill || "—", ok ? "ok" : "no");
    document.getElementById("ru").hidden = false;
  }
  const full = pick ? q.o[q.ai] : fill ? q.t.replace("___", fill) : q.t.replace(/___ ?/, "");
  document.getElementById("parse").innerHTML = breakdownHTML(full, q.g);
  let html;
  if (ok) {
    correct++;
    html = \`<div class="fb ok"><h3>Верно!</h3>\${pick ? \`<p>\${stressHTML(q.o[q.ai], null, false)}</p>\` : ""}</div>\`;
  } else {
    misses.push(q);
    html = \`<div class="fb no"><h3>Не совсем</h3>\${whyHTML(q, i)}\${clipNote(full)}</div>\`;
  }
`);
  rep(between(s, "function plain(q) {", "\nfunction finish", false), `function plain(q) {
  if (q.k === "type") return \`<span class="s"><b>\${esc(q.a[0])}</b></span><div class="r">\${q.ru}</div>\`;
  if (q.k === "order") return \`<span class="s"><b>\${esc(q.a[0])}</b></span><div class="r">\${q.ru}</div>\`;
  if (q.k === "pick") return \`<span class="s"><b>\${esc(q.o[q.ai])}</b></span><div class="r">\${q.ru}</div>\`;
  const f = fillOf(q);
  const s = (f ? q.t.split("___").map(esc).join(\`<b>\${esc(f)}</b>\`) : esc(q.t.replace(/___ ?/, ""))).replace(/&lt;br&gt;/g, " ");
  return \`<span class="s">\${q.h ? \`(\${q.h}) \` : ""}\${s}</span><div class="r">\${q.ru}</div>\`;
}
`);
  rep("function render() {\n  answered = false;\n  document.body.classList.toggle(\"q-active\", idx > 0);\n  const q = queue[idx];\n  if (q.k === \"type\") return renderType(q);\n", "function render() {\n  answered = false;\n  document.body.classList.toggle(\"q-active\", idx > 0);\n  const q = queue[idx];\n  syncMixCheat(q);\n  if (q.k === \"type\") return renderType(q);\n  if (q.k === \"order\") return renderOrder(q);\n");
  rep('(q.h ? `<span class="hint">(${q.h} = ${HRU[q.h] || ""})</span> ` : "")', '(q.h ? `<span class="hint">(${q.h}${HRU[q.h] ? " = " + HRU[q.h] : ""})</span> ` : "")');
  rep("? `Как сказать: «${q.ru}»`", "? (q.q ? esc(q.q) : `Как сказать: «${q.ru}»`)");
  rep('${pick ? "" : `<p class="ru" id="ru" hidden>${q.ru}</p>`}', '${pick ? (q.q ? `<p class="ru">${q.ru}</p>` : "") : `<p class="ru" id="ru" hidden>${q.ru}</p>`}');
  rep("</style>", ORDER_CSS + "</style>");
  rep('const PROG_KEY = "biti-progress";', `const PROG_KEY = "${progKey}";`);
  s = s.split('"biti-script2"').join(`"${scriptKey}"`);
  if (/SHORT|NEG_NOTE|WHO\[|STAGES\[q/.test(s.slice(s.indexOf("<script>")))) throw new Error("leftover biti code in " + title);
  return s;
}

const cheatBody = (src) => between(src, '  <details class="cheat" id="cheat">', src.includes('<div class="topics noconv"') ? '  <div class="topics noconv"' : '  <main id="app"></main>').trim();
const SE_CHEAT = `  <details class="cheat" id="cheat">
    <summary>Шпаргалка<span class="hide-m">: se и порядок слов</span></summary>
    <div class="cheat-body">
      <label class="trn-tg"><input type="checkbox" checked> Показывать перевод</label>
      <div class="tbl">
        <table>
          <thead><tr><th>Инфинитив<span class="inf-note">начальная форма глагола</span></th><th><span class="inf">zvati se</span><span class="trn">называться</span></th><th><span class="inf">buditi se</span><span class="trn">просыпаться</span></th></tr></thead>
          <tbody>
            <tr><td>ja <span class="tr">(я)</span></td><td class="f">zovem se<span class="trn">меня зовут</span></td><td class="f">budim se<span class="trn">просыпаюсь</span></td></tr>
            <tr><td>ti <span class="tr">(ты)</span></td><td class="f">zoveš se<span class="trn">тебя зовут</span></td><td class="f">budiš se<span class="trn">просыпаешься</span></td></tr>
            <tr><td>on / ona / ono <span class="tr">(он / она / оно)</span></td><td class="f">zove se<span class="trn">его / её зовут</span></td><td class="f">budi se<span class="trn">просыпается</span></td></tr>
            <tr><td>mi <span class="tr">(мы)</span></td><td class="f">zovemo se<span class="trn">нас зовут</span></td><td class="f">budimo se<span class="trn">просыпаемся</span></td></tr>
            <tr><td>vi <span class="tr">(вы)</span></td><td class="f">zovete se<span class="trn">вас зовут</span></td><td class="f">budite se<span class="trn">просыпаетесь</span></td></tr>
            <tr><td>oni / one / ona <span class="tr">(они)</span></td><td class="f">zovu se<span class="trn">их зовут</span></td><td class="f">bude se<span class="trn">просыпаются</span></td></tr>
          </tbody>
        </table>
      </div>
      <ul class="rules">
        <li><b>se</b> = русское «-ся» или «себя», но в сербском это отдельное слово, и оно одно для всех лиц: ja se, ti se, mi se…<span class="trn in"> (я -ся, ты -ся, мы -ся…)</span></li>
        <li>se <b>никогда не стоит первым</b>. Оно встаёт на второе место: <b>Zovem se</b> Marko<span class="trn in"> (меня зовут Марко)</span>, <b>Ja se</b> zovem Marko<span class="trn in"> (меня зовут Марко)</span>, <b>Kako se</b> zoveš?<span class="trn in"> (как тебя зовут?)</span></li>
        <li>Если рядом короткое mi / ti / mu (мне / тебе / ему), оно идёт раньше: <b>Sviđa mi se</b> stan<span class="trn in"> (мне нравится квартира)</span>.</li>
        <li>С отрицанием: ne прямо перед глаголом, se после: <b>Ne sećam se</b><span class="trn in"> (не помню)</span>. «Ne se…» не бывает.</li>
        <li>Не как в русском. С se: <b>odmarati se</b><span class="trn in"> (отдыхать)</span>, <b>sećati se</b><span class="trn in"> (помнить)</span>, <b>igrati se</b><span class="trn in"> (играть)</span>, <b>dešavati se</b><span class="trn in"> (происходить)</span>. Без se: <b>počinjati</b><span class="trn in"> (начинаться)</span>, <b>ostajati</b><span class="trn in"> (оставаться)</span>.</li>
        <li>Безличное se: <b>Izdaje se stan</b><span class="trn in"> (сдаётся квартира)</span>, <b>Kako se kaže…?</b><span class="trn in"> (как сказать…?)</span>, <b>Ovde se ne puši</b><span class="trn in"> (здесь не курят)</span>.</li>
        <li>Частые глаголы с se: zvati se<span class="trn in"> (называться)</span>, buditi se<span class="trn in"> (просыпаться)</span>, seliti se<span class="trn in"> (переезжать)</span>, useljavati se<span class="trn in"> (въезжать)</span>, vraćati se<span class="trn in"> (возвращаться)</span>, osećati se<span class="trn in"> (чувствовать себя)</span>, baviti se<span class="trn in"> (заниматься)</span>, nadati se<span class="trn in"> (надеяться)</span>, plašiti se<span class="trn in"> (бояться)</span>, sviđati se<span class="trn in"> (нравиться)</span>.</li>
      </ul>
    </div>
  </details>`;

const sePage = page({
  title: "Тренажёр: se", h1: "Возвратные глаголы с <em>se</em>",
  sub: "Нужен ли se, в какой форме глагол и куда ставить se. Если ошибёшься, будет объяснение.",
  cheat: SE_CHEAT, items: seNorm, stageOrder: Object.values(SE.STAGES), pickN: 0, progKey: "se-progress", scriptKey: "se-script"
});
const BR_CHEAT = `  <details class="cheat" id="cheat">
    <summary>Шпаргалка<span class="hide-m">: числа, даты, деньги</span></summary>
    <div class="cheat-body">
      <label class="trn-tg"><input type="checkbox" checked> Показывать перевод</label>
      <div class="tbl">
        <table>
          <thead><tr><th>Число</th><th>Сколько</th><th>Который (какого?)</th></tr></thead>
          <tbody>
            <tr><td>1</td><td class="f">jedan / jedna / jedno<span class="trn">один / одна / одно</span></td><td class="f">prvi (prvog)<span class="trn">первый (первого)</span></td></tr>
            <tr><td>2</td><td class="f">dva / dve<span class="trn">два / две</span></td><td class="f">drugi (drugog)<span class="trn">второй (второго)</span></td></tr>
            <tr><td>3</td><td class="f">tri<span class="trn">три</span></td><td class="f">treći (trećeg)<span class="trn">третий (третьего)</span></td></tr>
            <tr><td>4</td><td class="f">četiri<span class="trn">четыре</span></td><td class="f">četvrti (četvrtog)<span class="trn">четвёртый (четвёртого)</span></td></tr>
            <tr><td>5</td><td class="f">pet<span class="trn">пять</span></td><td class="f">peti (petog)<span class="trn">пятый (пятого)</span></td></tr>
            <tr><td>6</td><td class="f">šest<span class="trn">шесть</span></td><td class="f">šesti (šestog)<span class="trn">шестой (шестого)</span></td></tr>
            <tr><td>7</td><td class="f">sedam<span class="trn">семь</span></td><td class="f">sedmi (sedmog)<span class="trn">седьмой (седьмого)</span></td></tr>
            <tr><td>8</td><td class="f">osam<span class="trn">восемь</span></td><td class="f">osmi (osmog)<span class="trn">восьмой (восьмого)</span></td></tr>
            <tr><td>9</td><td class="f">devet<span class="trn">девять</span></td><td class="f">deveti (devetog)<span class="trn">девятый (девятого)</span></td></tr>
            <tr><td>10</td><td class="f">deset<span class="trn">десять</span></td><td class="f">deseti (desetog)<span class="trn">десятый (десятого)</span></td></tr>
            <tr><td>11–19</td><td class="f">jedanaest, dvanaest, trinaest, četrnaest, petnaest, šesnaest, sedamnaest, osamnaest, devetnaest<span class="trn">одиннадцать … девятнадцать</span></td><td class="f">jedanaesti…<span class="trn">одиннадцатый…</span></td></tr>
            <tr><td>20–90</td><td class="f">dvadeset, trideset, četrdeset, pedeset, šezdeset, sedamdeset, osamdeset, devedeset<span class="trn">двадцать … девяносто</span></td><td class="f">dvadeseti (dvadesetog)<span class="trn">двадцатый (двадцатого)</span></td></tr>
            <tr><td>21</td><td class="f">dvadeset jedan<span class="trn">двадцать один</span></td><td class="f">dvadeset prvi (dvadeset prvog)<span class="trn">двадцать первый (двадцать первого)</span></td></tr>
            <tr><td>100–900</td><td class="f">sto, dvesta, trista, četiristo, petsto, šeststo, sedamsto, osamsto, devetsto<span class="trn">сто … девятьсот</span></td><td class="f">stoti<span class="trn">сотый</span></td></tr>
            <tr><td>1000</td><td class="f">hiljadu, dve hiljade, pet hiljada<span class="trn">тысяча, две тысячи, пять тысяч</span></td><td class="f">hiljaditi<span class="trn">тысячный</span></td></tr>
          </tbody>
        </table>
      </div>
      <ul class="rules">
        <li>Составные числа пишутся раздельно: <b>dvadeset pet</b><span class="trn in"> (двадцать пять)</span>, <b>sto dvadeset tri</b><span class="trn in"> (сто двадцать три)</span>. Сотни одним словом: <b>petsto</b><span class="trn in"> (пятьсот)</span>.</li>
        <li>После числа слово меняется почти как в русском. 1 (и 21, 31…): <b>jedan stan</b><span class="trn in"> (одна квартира)</span>. 2, 3, 4 (и 22, 23…): <b>dva stana, dve sobe</b><span class="trn in"> (две квартиры, две комнаты)</span>. 5 и больше, 11–19: <b>pet stanova, pet soba</b><span class="trn in"> (пять квартир, пять комнат)</span>.</li>
        <li>У частых слов: <b>dan → dva dana, pet dana</b><span class="trn in"> (день → два дня, пять дней)</span>; <b>godina → dve godine, pet godina</b><span class="trn in"> (год → два года, пять лет)</span>; <b>dinar → dva dinara, pet dinara</b><span class="trn in"> (динар → два динара, пять динаров)</span>; <b>evro → dva evra, pet evra</b><span class="trn in"> (евро → два евро, пять евро)</span>; <b>sat → dva sata, pet sati</b><span class="trn in"> (час → два часа, пять часов)</span>.</li>
        <li>После предлогов число не меняется: <b>od osam do pet</b><span class="trn in"> (с восьми до пяти)</span>, <b>za pet minuta</b><span class="trn in"> (через пять минут)</span>.</li>
        <li>«Когда?» → порядковое в родительном: <b>dvadeset prvog oktobra</b><span class="trn in"> (двадцать первого октября)</span> (21. oktobra). Меняется только последнее слово.</li>
        <li>«Какое сегодня число?» → именительный: <b>Danas je dvadeset prvi oktobar.</b><span class="trn in"> (Сегодня двадцать первое октября.)</span></li>
        <li>Год: <b>1990. godine</b><span class="trn in"> (в 1990 году)</span> = hiljadu devetsto devedesete godine (без предлога). На письме после порядкового числа ставят точку: 21. oktobra<span class="trn in"> (21 октября)</span>, 3. sprat<span class="trn in"> (3-й этаж)</span>.</li>
        <li>Деньги: <b>novac</b><span class="trn in"> (деньги, ед. число: novac je)</span>, <b>pare</b><span class="trn in"> (деньги, разговорное, мн. число: pare su)</span>, nemam para<span class="trn in"> (у меня нет денег)</span>, <b>plaćanje</b><span class="trn in"> (оплата)</span>, <b>uplata</b><span class="trn in"> (платёж, поступление)</span>, <b>račun</b><span class="trn in"> (счёт)</span>, <b>kartica</b><span class="trn in"> (карта; karta = билет)</span>, <b>gotovina</b><span class="trn in"> (наличные)</span>, <b>kusur</b><span class="trn in"> (сдача)</span>, <b>kurs</b><span class="trn in"> (курс)</span>, <b>provizija</b><span class="trn in"> (комиссия)</span>, <b>uplatnica</b><span class="trn in"> (квитанция)</span>, <b>bankomat</b><span class="trn in"> (банкомат)</span>, <b>menjačnica</b><span class="trn in"> (обменник)</span>.</li>
      </ul>
    </div>
  </details>`;
const PI_CHEAT = `  <details class="cheat" id="cheat">
    <summary>Шпаргалка<span class="hide-m">: правописание</span></summary>
    <div class="cheat-body">
      <label class="trn-tg"><input type="checkbox" checked> Показывать перевод</label>
      <ul class="rules">
        <li><b>č</b> твёрдое «ч», <b>ć</b> мягкое «ч». Подсказка: где в русском «ч» или «щ» на месте старого «т» (хотеть → хочу, помощь, ночь), там обычно <b>ć</b>: hoću<span class="trn in"> (хочу)</span>, pomoć<span class="trn in"> (помощь)</span>, noć<span class="trn in"> (ночь)</span>. Но plaćam<span class="trn in"> (плачу деньги)</span> и plačem<span class="trn in"> (плачу слезами)</span> разные слова.</li>
        <li><b>dž</b> твёрдое «дж»: džep<span class="trn in"> (карман)</span>, džem<span class="trn in"> (джем)</span>. <b>đ</b> мягкое: rođendan<span class="trn in"> (день рождения)</span>, Đorđe<span class="trn in"> (Джордже, имя)</span>. Писать <span class="noconv">dj</span> вместо đ неправильно.</li>
        <li>Пиши, как слышишь: <b>srpski</b><span class="trn in"> (сербский)</span> от Srbija<span class="trn in"> (Сербия)</span>, <b>potpis</b><span class="trn in"> (подпись)</span> = pod + pis, <b>besplatan</b><span class="trn in"> (бесплатный)</span> = bez + platan, <b>ispit</b><span class="trn in"> (экзамен)</span>, <b>teško</b><span class="trn in"> (трудно)</span> от težak<span class="trn in"> (тяжёлый)</span>, <b>slatka</b><span class="trn in"> (сладкая)</span> от sladak<span class="trn in"> (сладкий)</span>, <b>oca</b><span class="trn in"> (отца)</span> от otac<span class="trn in"> (отец)</span>. Исключение: d перед s и š остаётся: <b>predsednik</b><span class="trn in"> (президент)</span>, <b>gradski</b><span class="trn in"> (городской)</span>.</li>
        <li>Двойных согласных почти нет: <b>kasa</b><span class="trn in"> (касса)</span>, <b>adresa</b><span class="trn in"> (адрес)</span>, <b>odeljenje</b><span class="trn in"> (отделение)</span>.</li>
        <li>С маленькой: дни, месяцы, языки: <b>ponedeljak</b><span class="trn in"> (понедельник)</span>, <b>oktobar</b><span class="trn in"> (октябрь)</span>, <b>srpski</b><span class="trn in"> (сербский язык)</span>. С большой: национальность: <b>Rus</b><span class="trn in"> (русский)</span>, <b>Srbin</b><span class="trn in"> (серб)</span>, <b>Srpkinja</b><span class="trn in"> (сербка)</span>; праздники: <b>Božić</b><span class="trn in"> (Рождество)</span>, <b>Nova godina</b><span class="trn in"> (Новый год)</span>; каждое слово в названии города: <b>Novi Sad</b><span class="trn in"> (Нови-Сад)</span>; вежливое <b>Vi, Vam</b><span class="trn in"> (Вы, Вам)</span> в письме.</li>
        <li><b>ne</b> с глаголом раздельно: <b>ne znam</b><span class="trn in"> (не знаю)</span>, но слитно <b>nisam</b><span class="trn in"> (я не)</span>, <b>neću</b><span class="trn in"> (не хочу, не буду)</span>, <b>nemam</b><span class="trn in"> (у меня нет)</span>, <b>nema</b><span class="trn in"> (нет)</span>. С прилагательными слитно: <b>nevažno</b><span class="trn in"> (неважно)</span>. Раздельно: <b>da li</b><span class="trn in"> (ли)</span>, <b>zato što</b><span class="trn in"> (потому что)</span>, <b>ni sa kim</b><span class="trn in"> (ни с кем)</span>. Слитно: <b>niko</b><span class="trn in"> (никто)</span>, <b>ništa</b><span class="trn in"> (ничего)</span>, <b>uvek</b><span class="trn in"> (всегда)</span>, <b>petsto</b><span class="trn in"> (пятьсот)</span>.</li>
        <li>Запятые: перед <b>da</b><span class="trn in"> (что, чтобы)</span> не ставят: <b>Mislim da je…</b><span class="trn in"> (Думаю, что…)</span> Если часть с kad, ako, gde<span class="trn in"> (когда, если, где)</span> идёт после главной, тоже без запятой: <b>Javi mi kad dođeš</b><span class="trn in"> (Напиши мне, когда придёшь)</span>. Если первой, то с запятой: <b>Kad dođeš, javi mi</b><span class="trn in"> (Когда придёшь, напиши мне)</span>. Перед <b>ali</b><span class="trn in"> (но)</span>, <b>a</b><span class="trn in"> (а)</span>, <b>nego</b><span class="trn in"> (а, чем)</span> запятая нужна, перед <b>i</b><span class="trn in"> (и)</span> нет. Обращение выделяется: <b>Zdravo, Marko!</b><span class="trn in"> (Привет, Марко!)</span></li>
      </ul>
    </div>
  </details>`;
const RED_CHEAT = `  <details class="cheat" id="cheat">
    <summary>Шпаргалка<span class="hide-m">: порядок слов</span></summary>
    <div class="cheat-body">
      <label class="trn-tg"><input type="checkbox" checked> Показывать перевод</label>
      <ul class="rules">
        <li>В целом порядок свободный, как в русском. Главное правило одно: <b>короткие слова стоят вторыми</b> и никогда не первыми.</li>
        <li>Короткие слова: <b>sam, si, je, smo, ste, su</b><span class="trn in"> (формы biti: есмь, еси, есть…)</span>, <b>se</b><span class="trn in"> (-ся, себя)</span>, <b>mi, ti, mu, joj, nam, vam, im</b><span class="trn in"> (мне, тебе, ему, ей, нам, вам, им)</span>, <b>me, te, ga, je, nas, vas, ih</b><span class="trn in"> (меня, тебя, его, её, нас, вас, их)</span>, <b>li</b><span class="trn in"> (ли)</span>.</li>
        <li>Второе место = после первого слова или первой группы: <b>Ja sam</b> iz Rusije<span class="trn in"> (я из России)</span>, <b>Iz Rusije sam</b><span class="trn in"> (я из России)</span>, <b>Sutra ga</b> zovem<span class="trn in"> (завтра ему позвоню)</span>.</li>
        <li>Если коротких слов несколько, они все собираются в один <b>«домик» на втором месте</b> (не разбегаются по разным концам фразы!) и встают внутри него строго по комнатам: <b>1) li → 2) sam/si/smo/ste/su, ću/ćeš/će… → 3) mi/ti/mu (кому?) → 4) me/te/ga/je/ih (кого?) → 5) se → 6) je</b>. Например: Da li <b>ti se</b> sviđa?<span class="trn in"> (Тебе нравится?)</span> Hladno <b>mi je</b>.<span class="trn in"> (Мне холодно.)</span> Dala <b>sam mu ga</b>.<span class="trn in"> (Я ему его дала.)</span></li>
        <li>Вопрос: <b>Da li si…?</b><span class="trn in"> (ты …?)</span> или глагол + li: <b>Govorite li…?</b><span class="trn in"> (вы говорите …?)</span></li>
        <li>Отрицание: <b>ne</b> прямо перед глаголом, короткие слова после глагола: <b>Ne sećam se</b><span class="trn in"> (не помню)</span>, <b>Ne sviđa mi se</b><span class="trn in"> (мне не нравится)</span>. nisam, nije<span class="trn in"> (я не, он не)</span> могут стоять первыми.</li>
        <li>После <b>da</b><span class="trn in"> (что)</span> начинается новая часть, и короткое слово встаёт сразу за da: Mislim <b>da je</b> stan slobodan<span class="trn in"> (думаю, что квартира свободна)</span>.</li>
      </ul>
    </div>
  </details>`;
const ROD_CHEAT = `  <details class="cheat" id="cheat">
    <summary>Шпаргалка<span class="hide-m">: род, множественное число, чей?</span></summary>
    <div class="cheat-body">
      <label class="trn-tg"><input type="checkbox" checked> Показывать перевод</label>
      <ul class="rules rod-short rod-steps">
        <li><strong>Шаг 1. Это человек?</strong> Тогда род по смыслу: мужчина — <b>on</b>, женщина — <b>ona</b>. <span class="ex"><span class="w">tata</span><span class="trn in"> (папа)</span></span>, <span class="ex"><span class="w">kolega</span><span class="trn in"> (коллега)</span></span>, <span class="ex"><span class="w">komšija</span><span class="trn in"> (сосед)</span></span> кончаются на -a, но это <b>on</b>.</li>
        <li><strong>Шаг 2. Смотри на последнюю букву</strong> сербского слова, а не на русский перевод: согласный — <b>on</b> (<span class="ex"><span class="w">stan</span><span class="trn in"> (квартира)</span></span>), <b>-a</b> — <b>ona</b> (<span class="ex"><span class="w">prodavnica</span><span class="trn in"> (магазин)</span></span>), <b>-o</b> или <b>-e</b> — <b>ono</b> (<span class="ex"><span class="w">selo</span><span class="trn in"> (деревня)</span></span>, <span class="ex"><span class="w">more</span><span class="trn in"> (море)</span></span>).</li>
        <li><strong>Шаг 3. Проверь исключения</strong> в таблице ниже: их немного, их просто запоминают.</li>
        <li><strong>Как проверить себя:</strong> подставь <b>ovaj / ova / ovo</b> (этот / эта / это) или <b>moj / moja / moje</b>: <span class="ex"><span class="w">moj stan</span><span class="trn in"> (моя квартира)</span></span>, <span class="ex"><span class="w">moja prodavnica</span><span class="trn in"> (мой магазин)</span></span>, <span class="ex"><span class="w">moje dete</span><span class="trn in"> (мой ребёнок)</span></span>.</li>
      </ul>
      <div class="tbl rod-pc">
        <table>
          <thead><tr><th></th><th>on (муж.)</th><th>ona (жен.)</th><th>ono (ср.)</th></tr></thead>
          <tbody>
            <tr>
              <td class="row-lbl">Окончание</td>
              <td><div class="rule-list">
                <div class="rule-row"><span class="end-tag">на согласный</span> <span class="ex"><span class="w">sat</span><span class="trn in"> (час)</span></span>, <span class="ex"><span class="w">ključ</span><span class="trn in"> (ключ)</span></span></div>
              </div></td>
              <td><div class="rule-list">
                <div class="rule-row"><span class="end-tag">-a</span> <span class="ex"><span class="w">knjiga</span><span class="trn in"> (книга)</span></span>, <span class="ex"><span class="w">sveska</span><span class="trn in"> (тетрадь)</span></span></div>
              </div></td>
              <td><div class="rule-list">
                <div class="rule-row"><span class="end-tag">-o</span> <span class="ex"><span class="w">slovo</span><span class="trn in"> (буква)</span></span>, <span class="ex"><span class="w">mesto</span><span class="trn in"> (место)</span></span></div>
                <div class="rule-row"><span class="end-tag">-e</span> <span class="ex"><span class="w">more</span><span class="trn in"> (море)</span></span>, <span class="ex"><span class="w">ime</span><span class="trn in"> (имя)</span></span></div>
              </div></td>
            </tr>
            <tr>
              <td class="row-lbl">Исключения</td>
              <td><div class="rule-list">
                <div class="rule-row"><span class="end-tag">-o</span> <span class="ex"><span class="w">sto</span><span class="trn in"> (стол)</span></span>, <span class="ex"><span class="w">posao</span><span class="trn in"> (работа)</span></span>, <span class="ex"><span class="w">ugao</span><span class="trn in"> (угол)</span></span></div>
                <div class="rule-row"><span class="end-tag">-a</span> <span class="end-note">(мужчины)</span> <span class="ex"><span class="w">komšija</span><span class="trn in"> (сосед)</span></span>, <span class="ex"><span class="w">kolega</span><span class="trn in"> (коллега)</span></span>, <span class="ex"><span class="w">tata</span><span class="trn in"> (папа)</span></span></div>
                <div class="rule-row"><span class="end-tag">-i / -o / -e</span> <span class="end-note">(чужие слова)</span> <span class="ex"><span class="w">taksi</span><span class="trn in"> (такси)</span></span>, <span class="ex"><span class="w">auto</span><span class="trn in"> (машина)</span></span>, <span class="ex"><span class="w">radio</span><span class="trn in"> (радио)</span></span>, <span class="ex"><span class="w">kafe</span><span class="trn in"> (кафе)</span></span></div>
              </div></td>
              <td><div class="rule-list">
                <div class="rule-row"><span class="end-tag">на согласный</span> <span class="ex"><span class="w">reč</span><span class="trn in"> (слово)</span></span>, <span class="ex"><span class="w">stvar</span><span class="trn in"> (вещь)</span></span>, <span class="ex"><span class="w">noć</span><span class="trn in"> (ночь)</span></span>, <span class="ex"><span class="w">ljubav</span><span class="trn in"> (любовь)</span></span></div><div class="rule-row"><span class="end-tag">-ost</span> <span class="end-note">(всегда она)</span> <span class="ex"><span class="w">radost</span><span class="trn in"> (радость)</span></span>, <span class="ex"><span class="w">mladost</span><span class="trn in"> (молодость)</span></span></div>
                <div class="rule-row"><span class="end-tag">-o</span> <span class="ex"><span class="w">so</span><span class="trn in"> (соль)</span></span></div>
              </div></td>
              <td><span class="end-note">—</span></td>
            </tr>
            <tr>
              <td class="row-lbl">Слова рядом</td>
              <td><div class="rule-list"><div class="rule-row"><span class="ex"><span class="w">ovaj nov stan</span><span class="trn in"> (эта новая квартира)</span></span></div></div></td>
              <td><div class="rule-list"><div class="rule-row"><span class="ex"><span class="w">ova nova kuća</span><span class="trn in"> (этот новый дом)</span></span></div></div></td>
              <td><div class="rule-list"><div class="rule-row"><span class="ex"><span class="w">ovo novo selo</span><span class="trn in"> (эта новая деревня)</span></span></div></div></td>
            </tr>
            <tr>
              <td class="row-lbl">Где?</td>
              <td><div class="rule-list"><div class="rule-row"><span class="end-tag">-u</span> <span class="ex"><span class="w">u stanu</span><span class="trn in"> (в квартире)</span></span></div></div></td>
              <td><div class="rule-list"><div class="rule-row"><span class="end-tag">-i</span> <span class="ex"><span class="w">u kući</span><span class="trn in"> (в доме)</span></span>, <span class="ex"><span class="w">u banci</span><span class="trn in"> (в банке)</span></span></div></div></td>
              <td><div class="rule-list"><div class="rule-row"><span class="end-tag">-u</span> <span class="ex"><span class="w">u selu</span><span class="trn in"> (в деревне)</span></span></div></div></td>
            </tr>
            <tr>
              <td class="row-lbl">Мн. число</td>
              <td><div class="rule-list">
                <div class="rule-row"><span class="end-tag">-i</span> <span class="ex"><span class="w">studenti</span><span class="trn in"> (студенты)</span></span></div>
                <div class="rule-row"><span class="end-tag">-ovi / -evi</span> <span class="end-note">(1 слог)</span> <span class="ex"><span class="w">gradovi</span><span class="trn in"> (города)</span></span>, <span class="ex"><span class="w">brojevi</span><span class="trn in"> (номера)</span></span></div>
              </div></td>
              <td><div class="rule-list">
                <div class="rule-row"><span class="end-tag">-e</span> <span class="end-note">(вместо -a)</span> <span class="ex"><span class="w">ulice</span><span class="trn in"> (улицы)</span></span></div>
                <div class="rule-row"><span class="end-tag">-i</span> <span class="end-note">(на согл.)</span> <span class="ex"><span class="w">stvari</span><span class="trn in"> (вещи)</span></span></div>
              </div></td>
              <td><div class="rule-list">
                <div class="rule-row"><span class="end-tag">-a</span> <span class="end-note">(вместо -o/-e)</span> <span class="ex"><span class="w">slova</span><span class="trn in"> (буквы)</span></span></div>
                <div class="rule-row"><span class="end-tag">-ena</span> <span class="ex"><span class="w">ime → imena</span><span class="trn in"> (имена)</span></span></div>
              </div></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="rod-mob">
        <div class="mob-card-grp">
          <div class="mob-card-title">on (мужской род)</div>
          <div class="mob-card-sec"><span class="mob-card-lbl">Окончание</span><div class="rule-row"><span class="end-tag">на согласный</span> <span class="ex"><span class="w">sat</span><span class="trn in"> (час)</span></span>, <span class="ex"><span class="w">ključ</span><span class="trn in"> (ключ)</span></span></div></div>
          <div class="mob-card-sec"><span class="mob-card-lbl">Исключения</span>
            <div class="rule-row"><span class="end-tag">-o</span> <span class="ex"><span class="w">sto</span><span class="trn in"> (стол)</span></span>, <span class="ex"><span class="w">posao</span><span class="trn in"> (работа)</span></span>, <span class="ex"><span class="w">ugao</span><span class="trn in"> (угол)</span></span></div>
            <div class="rule-row"><span class="end-tag">-a</span> <span class="end-note">(мужчины)</span> <span class="ex"><span class="w">komšija</span><span class="trn in"> (сосед)</span></span>, <span class="ex"><span class="w">kolega</span><span class="trn in"> (коллега)</span></span>, <span class="ex"><span class="w">tata</span><span class="trn in"> (папа)</span></span></div>
            <div class="rule-row"><span class="end-tag">-i / -o / -e</span> <span class="end-note">(чужие слова)</span> <span class="ex"><span class="w">taksi</span><span class="trn in"> (такси)</span></span>, <span class="ex"><span class="w">auto</span><span class="trn in"> (машина)</span></span>, <span class="ex"><span class="w">radio</span><span class="trn in"> (радио)</span></span>, <span class="ex"><span class="w">kafe</span><span class="trn in"> (кафе)</span></span></div>
          </div>
          <div class="mob-card-sec"><span class="mob-card-lbl">Слова рядом</span><div class="rule-row"><span class="ex"><span class="w">ovaj nov stan</span><span class="trn in"> (эта новая квартира)</span></span></div></div>
          <div class="mob-card-sec"><span class="mob-card-lbl">Где?</span><div class="rule-row"><span class="end-tag">-u</span> <span class="ex"><span class="w">u stanu</span><span class="trn in"> (в квартире)</span></span></div></div>
          <div class="mob-card-sec"><span class="mob-card-lbl">Мн. число</span>
            <div class="rule-row"><span class="end-tag">-i</span> <span class="ex"><span class="w">studenti</span><span class="trn in"> (студенты)</span></span></div>
            <div class="rule-row"><span class="end-tag">-ovi / -evi</span> <span class="end-note">(1 слог)</span> <span class="ex"><span class="w">gradovi</span><span class="trn in"> (города)</span></span>, <span class="ex"><span class="w">brojevi</span><span class="trn in"> (номера)</span></span></div>
          </div>
        </div>
        <div class="mob-card-grp">
          <div class="mob-card-title">ona (женский род)</div>
          <div class="mob-card-sec"><span class="mob-card-lbl">Окончание</span><div class="rule-row"><span class="end-tag">-a</span> <span class="ex"><span class="w">knjiga</span><span class="trn in"> (книга)</span></span>, <span class="ex"><span class="w">sveska</span><span class="trn in"> (тетрадь)</span></span></div></div>
          <div class="mob-card-sec"><span class="mob-card-lbl">Исключения</span>
            <div class="rule-row"><span class="end-tag">на согласный</span> <span class="ex"><span class="w">reč</span><span class="trn in"> (слово)</span></span>, <span class="ex"><span class="w">stvar</span><span class="trn in"> (вещь)</span></span>, <span class="ex"><span class="w">noć</span><span class="trn in"> (ночь)</span></span>, <span class="ex"><span class="w">ljubav</span><span class="trn in"> (любовь)</span></span></div><div class="rule-row"><span class="end-tag">-ost</span> <span class="end-note">(всегда она)</span> <span class="ex"><span class="w">radost</span><span class="trn in"> (радость)</span></span>, <span class="ex"><span class="w">mladost</span><span class="trn in"> (молодость)</span></span></div>
            <div class="rule-row"><span class="end-tag">-o</span> <span class="ex"><span class="w">so</span><span class="trn in"> (соль)</span></span></div>
          </div>
          <div class="mob-card-sec"><span class="mob-card-lbl">Слова рядом</span><div class="rule-row"><span class="ex"><span class="w">ova nova kuća</span><span class="trn in"> (этот новый дом)</span></span></div></div>
          <div class="mob-card-sec"><span class="mob-card-lbl">Где?</span><div class="rule-row"><span class="end-tag">-i</span> <span class="ex"><span class="w">u kući</span><span class="trn in"> (в доме)</span></span>, <span class="ex"><span class="w">u banci</span><span class="trn in"> (в банке)</span></span></div></div>
          <div class="mob-card-sec"><span class="mob-card-lbl">Мн. число</span>
            <div class="rule-row"><span class="end-tag">-e</span> <span class="end-note">(вместо -a)</span> <span class="ex"><span class="w">ulice</span><span class="trn in"> (улицы)</span></span></div>
            <div class="rule-row"><span class="end-tag">-i</span> <span class="end-note">(на согл.)</span> <span class="ex"><span class="w">stvari</span><span class="trn in"> (вещи)</span></span></div>
          </div>
        </div>
        <div class="mob-card-grp">
          <div class="mob-card-title">ono (средний род)</div>
          <div class="mob-card-sec"><span class="mob-card-lbl">Окончание</span>
            <div class="rule-row"><span class="end-tag">-o</span> <span class="ex"><span class="w">slovo</span><span class="trn in"> (буква)</span></span>, <span class="ex"><span class="w">mesto</span><span class="trn in"> (место)</span></span></div>
            <div class="rule-row"><span class="end-tag">-e</span> <span class="ex"><span class="w">more</span><span class="trn in"> (море)</span></span>, <span class="ex"><span class="w">ime</span><span class="trn in"> (имя)</span></span></div>
          </div>
          <div class="mob-card-sec"><span class="mob-card-lbl">Слова рядом</span><div class="rule-row"><span class="ex"><span class="w">ovo novo selo</span><span class="trn in"> (эта новая деревня)</span></span></div></div>
          <div class="mob-card-sec"><span class="mob-card-lbl">Где?</span><div class="rule-row"><span class="end-tag">-u</span> <span class="ex"><span class="w">u selu</span><span class="trn in"> (в деревне)</span></span></div></div>
          <div class="mob-card-sec"><span class="mob-card-lbl">Мн. число</span>
            <div class="rule-row"><span class="end-tag">-a</span> <span class="end-note">(вместо -o/-e)</span> <span class="ex"><span class="w">slova</span><span class="trn in"> (буквы)</span></span></div>
            <div class="rule-row"><span class="end-tag">-ena</span> <span class="ex"><span class="w">ime → imena</span><span class="trn in"> (имена)</span></span></div>
          </div>
        </div>
      </div>
      <div class="tbl">
        <table>
          <thead><tr><th>Чей?</th><th>муж.</th><th>жен.</th><th>ср.</th><th>мн. муж.</th><th>мн. жен.</th><th>мн. ср.</th></tr></thead>
          <tbody>
            <tr><td>ja <span class="tr">(мой, моя, моё, мои)</span></td><td class="f">moj</td><td class="f">moja</td><td class="f">moje</td><td class="f">moji</td><td class="f">moje</td><td class="f">moja</td></tr>
            <tr><td>ti <span class="tr">(твой, твоя, твоё, твои)</span></td><td class="f">tvoj</td><td class="f">tvoja</td><td class="f">tvoje</td><td class="f">tvoji</td><td class="f">tvoje</td><td class="f">tvoja</td></tr>
            <tr><td>on, ono <span class="tr">(его)</span></td><td class="f">njegov</td><td class="f">njegova</td><td class="f">njegovo</td><td class="f">njegovi</td><td class="f">njegove</td><td class="f">njegova</td></tr>
            <tr><td>ona <span class="tr">(её)</span></td><td class="f">njen</td><td class="f">njena</td><td class="f">njeno</td><td class="f">njeni</td><td class="f">njene</td><td class="f">njena</td></tr>
            <tr><td>mi <span class="tr">(наш, наша, наше, наши)</span></td><td class="f">naš</td><td class="f">naša</td><td class="f">naše</td><td class="f">naši</td><td class="f">naše</td><td class="f">naša</td></tr>
            <tr><td>vi <span class="tr">(ваш, ваша, ваше, ваши)</span><br><span class="tr">вежливо: Vaš, Vaša…</span></td><td class="f">vaš</td><td class="f">vaša</td><td class="f">vaše</td><td class="f">vaši</td><td class="f">vaše</td><td class="f">vaša</td></tr>
            <tr><td>oni, one, ona <span class="tr">(их)</span></td><td class="f">njihov</td><td class="f">njihova</td><td class="f">njihovo</td><td class="f">njihovi</td><td class="f">njihove</td><td class="f">njihova</td></tr>
            <tr><td>? <span class="tr">(чей, чья, чьё, чьи)</span></td><td class="f">čiji</td><td class="f">čija</td><td class="f">čije</td><td class="f">čiji</td><td class="f">čije</td><td class="f">čija</td></tr>
          </tbody>
        </table>
      </div>
      <ul class="rules rod-short">
        <li><strong>Род смотрим по окончанию</strong>, а не по русскому переводу: <span class="ex"><span class="w">olovka</span><span class="trn in"> (карандаш)</span></span> и <span class="ex"><span class="w">stolica</span><span class="trn in"> (стул)</span></span> женского рода, <span class="ex"><span class="w">prezime</span><span class="trn in"> (фамилия)</span></span> среднего, <span class="ex"><span class="w">posao</span><span class="trn in"> (работа)</span></span> мужского.</li>
        <li><strong>Чей?</strong> Форма зависит от того, <u>что</u> принадлежит, а не от того, кто владелец: <span class="ex"><span class="w">Marko i njegova sestra</span><span class="trn in"> (Марко и его сестра)</span></span>, <span class="ex"><span class="w">Ana i njen brat</span><span class="trn in"> (Ана и её брат)</span></span>. Окончания как у прилагательных: муж. <span class="end-note">на согл. / -i</span>, жен. <span class="end-note">-a / -e</span>, ср. <span class="end-note">-o (-e) / -a</span>. Вопросы: <span class="ex"><span class="w">Čiji je ovo telefon?</span><span class="trn in"> (Чей это телефон?)</span></span>, <span class="ex"><span class="w">Čija je ovo knjiga?</span><span class="trn in"> (Чья это книга?)</span></span>, <span class="ex"><span class="w">Čije je ovo pismo?</span><span class="trn in"> (Чьё это письмо?)</span></span>, <span class="ex"><span class="w">Čije su ovo knjige?</span><span class="trn in"> (Чьи это книги?)</span></span></li>
        <li><strong>Этот, тот (3 расстояния):</strong> <span class="ex"><span class="w">ovaj / ova / ovo</span><span class="trn in"> (этот — рядом со мной)</span></span>, <span class="ex"><span class="w">taj / ta / to</span><span class="trn in"> (этот/тот — у тебя или о чём говорим)</span></span>, <span class="ex"><span class="w">onaj / ona / ono</span><span class="trn in"> (тот — вдалеке)</span></span>. Когда просто называем предмет («Это…»), перед <b>je / su</b> всегда неизменяемое <b>Ovo / To</b>: <span class="ex"><span class="w">Ovo je moja kuća.</span><span class="trn in"> (Это мой дом.)</span></span> А перед самим существительным род согласуется: <span class="ex"><span class="w">Ova kuća je velika.</span><span class="trn in"> (Этот дом большой.)</span></span></li>
        <li><strong>Только во мн. числе:</strong> <span class="ex"><span class="w">kola</span><span class="trn in"> (машина)</span></span> и <span class="ex"><span class="w">vrata</span><span class="trn in"> (дверь)</span></span> — средний род мн. числа: <span class="ex"><span class="w">Moja kola su nova.</span><span class="trn in"> (Моя машина новая.)</span></span> <span class="ex"><span class="w">novine</span><span class="trn in"> (газета)</span></span>, <span class="ex"><span class="w">pantalone</span><span class="trn in"> (брюки)</span></span>, <span class="ex"><span class="w">naočare</span><span class="trn in"> (очки)</span></span> — женский род мн. числа: <span class="ex"><span class="w">moje nove pantalone</span><span class="trn in"> (мои новые брюки)</span></span>.</li>
      </ul>
      <div class="tbl">
        <table class="rod-subtbl">
          <thead><tr><th>Род не как в русском</th><th>Примеры</th></tr></thead>
          <tbody>
            <tr><td><span class="end-tag">ona (жен.)</span></td><td><span class="ex"><span class="w">prodavnica</span><span class="trn in"> (магазин)</span></span>, <span class="ex"><span class="w">radnja</span><span class="trn in"> (магазин, лавка)</span></span>, <span class="ex"><span class="w">banka</span><span class="trn in"> (банк)</span></span>, <span class="ex"><span class="w">pijaca</span><span class="trn in"> (рынок)</span></span>, <span class="ex"><span class="w">kuća</span><span class="trn in"> (дом)</span></span>, <span class="ex"><span class="w">stolica</span><span class="trn in"> (стул)</span></span>, <span class="ex"><span class="w">olovka</span><span class="trn in"> (карандаш)</span></span>, <span class="ex"><span class="w">kafa</span><span class="trn in"> (кофе)</span></span></td></tr>
            <tr><td><span class="end-tag">on (муж.)</span></td><td><span class="ex"><span class="w">stan</span><span class="trn in"> (квартира)</span></span>, <span class="ex"><span class="w">posao</span><span class="trn in"> (работа)</span></span>, <span class="ex"><span class="w">krevet</span><span class="trn in"> (кровать)</span></span>, <span class="ex"><span class="w">papir</span><span class="trn in"> (бумага)</span></span>, <span class="ex"><span class="w">auto</span><span class="trn in"> (машина)</span></span>, <span class="ex"><span class="w">lek</span><span class="trn in"> (лекарство)</span></span></td></tr>
            <tr><td><span class="end-tag">ono (ср.)</span></td><td><span class="ex"><span class="w">prezime</span><span class="trn in"> (фамилия)</span></span>, <span class="ex"><span class="w">dete</span><span class="trn in"> (ребёнок)</span></span>, <span class="ex"><span class="w">voće</span><span class="trn in"> (фрукты)</span></span></td></tr>
          </tbody>
        </table>
      </div>
      <ul class="rules rod-short">
        <li>Поэтому и форма меняется по-сербски: <span class="ex"><span class="w">moja prodavnica</span><span class="trn in"> (мой магазин)</span></span>, <span class="ex"><span class="w">u prodavnici</span><span class="trn in"> (в магазине)</span></span>, <span class="ex"><span class="w">moj stan</span><span class="trn in"> (моя квартира)</span></span>. Слово мужского рода <span class="ex"><span class="w">dućan</span><span class="trn in"> (магазин)</span></span> тоже есть, но звучит старомодно.</li>
      </ul>
      <div class="tbl">
        <table class="rod-subtbl">
          <thead><tr><th>Мн. число: правило</th><th>Примеры</th></tr></thead>
          <tbody>
            <tr><td><span class="end-tag">муж. -i</span></td><td><span class="ex"><span class="w">student → studenti</span><span class="trn in"> (студенты)</span></span>, <span class="ex"><span class="w">telefon → telefoni</span><span class="trn in"> (телефоны)</span></span>, <span class="ex"><span class="w">kompjuter → kompjuteri</span><span class="trn in"> (компьютеры)</span></span></td></tr>
            <tr><td><span class="end-tag">муж. 1 слог: -ovi</span></td><td><span class="ex"><span class="w">trg → trgovi</span><span class="trn in"> (площади)</span></span>, <span class="ex"><span class="w">most → mostovi</span><span class="trn in"> (мосты)</span></span>, <span class="ex"><span class="w">grad → gradovi</span><span class="trn in"> (города)</span></span>, <span class="ex"><span class="w">sto → stolovi</span><span class="trn in"> (столы)</span></span>, <span class="ex"><span class="w">posao → poslovi</span><span class="trn in"> (работа, дела)</span></span></td></tr>
            <tr><td><span class="end-tag">муж. шипящие/j: -evi</span> <span class="end-note">(j, lj, nj, č, ć, dž, đ, ž, š)</span></td><td><span class="ex"><span class="w">broj → brojevi</span><span class="trn in"> (номера)</span></span>, <span class="ex"><span class="w">miš → miševi</span><span class="trn in"> (мыши)</span></span>, <span class="ex"><span class="w">nož → noževi</span><span class="trn in"> (ножи)</span></span>, <span class="ex"><span class="w">ključ → ključevi</span><span class="trn in"> (ключи)</span></span></td></tr>
            <tr><td><span class="end-tag">муж. на -a → -e</span></td><td><span class="ex"><span class="w">komšija → komšije</span><span class="trn in"> (соседи)</span></span>, <span class="ex"><span class="w">kolega → kolege</span><span class="trn in"> (коллеги)</span></span>, <span class="ex"><span class="w">tata → tate</span><span class="trn in"> (папы)</span></span>, <span class="ex"><span class="w">deda → dede</span><span class="trn in"> (деды)</span></span> <span class="end-note">(но <span class="ex"><span class="w">turista → turisti</span><span class="trn in"> (туристы)</span></span>)</span></td></tr>
            <tr><td><span class="end-tag">беглая -a- выпадает</span></td><td><span class="ex"><span class="w">ministar → ministri</span><span class="trn in"> (министры)</span></span>, <span class="ex"><span class="w">sastanak → sastanci</span><span class="trn in"> (встречи)</span></span>, <span class="ex"><span class="w">stranac → stranci</span><span class="trn in"> (иностранцы)</span></span></td></tr>
            <tr><td><span class="end-tag">k→c, g→z, h→s</span> <span class="end-note">(перед -i)</span></td><td><span class="ex"><span class="w">učenik → učenici</span><span class="trn in"> (ученики)</span></span>, <span class="ex"><span class="w">dijalog → dijalozi</span><span class="trn in"> (диалоги)</span></span>, <span class="ex"><span class="w">orah → orasi</span><span class="trn in"> (орехи)</span></span></td></tr>
            <tr><td><span class="end-tag">муж. исключения</span></td><td><span class="ex"><span class="w">đak → đaci</span><span class="trn in"> (школьники)</span></span>, <span class="ex"><span class="w">dan → dani</span><span class="trn in"> (дни)</span></span>, <span class="ex"><span class="w">sat → sati</span><span class="trn in"> (часы; как предмет: satovi)</span></span></td></tr>
            <tr><td><span class="end-tag">жен. -e / -i</span></td><td><span class="ex"><span class="w">ulica → ulice</span><span class="trn in"> (улицы)</span></span>, <span class="ex"><span class="w">stvar → stvari</span><span class="trn in"> (вещи)</span></span>, <span class="ex"><span class="w">reč → reči</span><span class="trn in"> (слова)</span></span></td></tr>
            <tr><td><span class="end-tag">ср. -a / -ena</span></td><td><span class="ex"><span class="w">slovo → slova</span><span class="trn in"> (буквы)</span></span>, <span class="ex"><span class="w">more → mora</span><span class="trn in"> (моря)</span></span>, <span class="ex"><span class="w">ime → imena</span><span class="trn in"> (имена)</span></span></td></tr>
          </tbody>
        </table>
      </div>
      <div class="tbl">
        <table class="rod-subtbl">
          <thead><tr><th>Профессии (она)</th><th>Примеры</th></tr></thead>
          <tbody>
            <tr><td><span class="end-tag">-ka</span></td><td><span class="ex"><span class="w">lekar → lekarka</span><span class="trn in"> (врач → женщина-врач)</span></span>, <span class="ex"><span class="w">profesor → profesorka</span><span class="trn in"> (учительница)</span></span>, <span class="ex"><span class="w">programer → programerka</span><span class="trn in"> (программистка)</span></span>, <span class="ex"><span class="w">policajac → policajka</span><span class="trn in"> (женщина-полицейский)</span></span></td></tr>
            <tr><td><span class="end-tag">-ica</span></td><td><span class="ex"><span class="w">učitelj → učiteljica</span><span class="trn in"> (учительница)</span></span>, <span class="ex"><span class="w">pevač → pevačica</span><span class="trn in"> (певица)</span></span>, <span class="ex"><span class="w">učenik → učenica</span><span class="trn in"> (ученица)</span></span>, <span class="ex"><span class="w">konobar → konobarica</span><span class="trn in"> (официантка)</span></span>, <span class="ex"><span class="w">kuvar → kuvarica</span><span class="trn in"> (повариха)</span></span></td></tr>
            <tr><td><span class="end-tag">особые</span></td><td><span class="ex"><span class="w">student → studentkinja</span><span class="trn in"> (студентка)</span></span>, <span class="ex"><span class="w">ekonomista → ekonomistkinja</span><span class="trn in"> (женщина-экономист)</span></span>, <span class="ex"><span class="w">komšija → komšinica</span><span class="trn in"> (соседка)</span></span>, <span class="ex"><span class="w">kolega → koleginica</span><span class="trn in"> (коллега-женщина)</span></span></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </details>`;
const OB_CHEAT = `  <details class="cheat" id="cheat">
    <summary>Шпаргалка<span class="hide-m">: образцы</span></summary>
    <div class="cheat-body">
      <label class="trn-tg"><input type="checkbox" checked> Показывать перевод</label>
      <div class="tbl">
        <table>
          <thead><tr><th>Образец</th><th>Было</th><th>Стало</th></tr></thead>
          <tbody>
            <tr><td>Чей? (-ov, -ev, -in)</td><td class="f">sestra (Milan)<span class="trn">сестра (Милан)</span></td><td class="f">Milanova sestra, Draganin brat, tatin auto, stričev portret<span class="trn">сестра Милана, брат Драганы, папина машина, портрет дяди</span></td></tr>
            <tr><td>Один раз / регулярно</td><td class="f">u subotu<span class="trn">в субботу</span></td><td class="f">subotom, ponedeljkom, nedeljom<span class="trn">по субботам, по понедельникам, по воскресеньям</span></td></tr>
            <tr><td>Вопрос</td><td class="f">Ti si umoran.<span class="trn">Ты устал.</span></td><td class="f">Jesi li umoran? Da li si umoran? (но: Je li on…?)<span class="trn">Ты устал? (но: Он …?)</span></td></tr>
            <tr><td>Куда → где</td><td class="f">u našu kuću, u novi stan<span class="trn">в наш дом, в новую квартиру</span></td><td class="f">u našoj kući, u novom stanu<span class="trn">в нашем доме, в новой квартире</span></td></tr>
            <tr><td>Кого → с кем</td><td class="f">našeg suseda, svoju sestru<span class="trn">нашего соседа, свою сестру</span></td><td class="f">s našim susedom, sa svojom sestrom<span class="trn">с нашим соседом, со своей сестрой</span></td></tr>
            <tr><td>Нет чего, к кому</td><td class="f">lep notes, svoju prijateljicu<span class="trn">красивый блокнот, свою подругу</span></td><td class="f">nema lepog notesa, kod svoje prijateljice<span class="trn">нет красивого блокнота, у своей подруги</span></td></tr>
            <tr><td>Кому</td><td class="f">vesela sestra, dobar drug<span class="trn">весёлая сестра, хороший друг</span></td><td class="f">veseloj sestri, dobrom drugu<span class="trn">весёлой сестре, хорошему другу</span></td></tr>
            <tr><td>Числа</td><td class="f">nov film, lepa haljina<span class="trn">новый фильм, красивое платье</span></td><td class="f">dva nova filma, dve lepe haljine, pet dobrih filmova<span class="trn">два новых фильма, два красивых платья, пять хороших фильмов</span></td></tr>
            <tr><td>Инфинитив → da</td><td class="f">Želim gledati.<span class="trn">Хочу смотреть.</span></td><td class="f">Želim da gledam. Može da bude.<span class="trn">Хочу смотреть. Может быть.</span></td></tr>
            <tr><td>Прошедшее</td><td class="f">jesti, moći, ići, reći, naći<span class="trn">есть, мочь, идти, сказать, найти</span></td><td class="f">jeo, mogao, išao / išla, rekao, našao; vratio se<span class="trn">ел, мог, шёл / шла, сказал, нашёл; вернулся</span></td></tr>
            <tr><td>не …, а …</td><td class="f">Živi u centru.<span class="trn">Живёт в центре.</span></td><td class="f">Ne živi u centru, već na periferiji.<span class="trn">Живёт не в центре, а на окраине.</span></td></tr>
            <tr><td>Подтвердить / возразить</td><td class="f">Marko je iz Beograda.<span class="trn">Марко из Белграда.</span></td><td class="f">Da, tako je. / Ne, nije tako. Marko je iz Niša.<span class="trn">Да, так и есть. / Нет, это не так. Марко из Ниша.</span></td></tr>
          </tbody>
        </table>
      </div>
      <ul class="rules">
        <li>Родственники: брат отца — <b>stric</b> (жена <b>strina</b>), брат матери — <b>ujak</b> (жена <b>ujna</b>), сестра отца или матери — <b>tetka</b> (муж <b>teča</b>).</li>
        <li>Подробные правила с примерами — на странице «Грамматика».</li>
      </ul>
    </div>
  </details>`;
const PD_CHEAT = fs.readFileSync(D + "pd_cheat.html", "utf8");
const FU_CHEAT = fs.readFileSync(D + "futur_cheat.html", "utf8");
const PE_CHEAT = fs.readFileSync(D + "perfekat_cheat.html", "utf8");
const IM_CHEAT = fs.readFileSync(D + "imenice_cheat.html", "utf8");
const innerBody = c => {
  const a = c.indexOf('<div class="cheat-body">');
  const b = c.lastIndexOf("</details>");
  return c.slice(a, b).trim();
};
const MIX_PANES = [
  ["biti", "biti", cheatBody(tpl)],
  ["Глаголы", "Глаголы", cheatBody(glg)],
  ["se", "se", SE_CHEAT],
  ["Числа", "Числа", BR_CHEAT],
  ["Правописание", "Правописание", PI_CHEAT],
  ["Порядок слов", "Порядок слов", RED_CHEAT],
  ["Род", "Род", ROD_CHEAT],
  ["Образцы", "Образцы", OB_CHEAT],
  ["Падежи", "Падежи", PD_CHEAT],
  ["Что? Чего?", "Что? Чего?", IM_CHEAT],
  ["Будущее", "Будущее", FU_CHEAT],
  ["Прошедшее", "Прошедшее", PE_CHEAT]
];
const mixCheat = `  <details class="cheat" id="cheat">
    <summary>Шпаргалки<span class="hide-m"> по темам (12)</span></summary>
    <div class="cheat-body">
      <div class="mix-tabs noconv" role="tablist" aria-label="Шпаргалка по теме">${MIX_PANES.map(([k, lbl], i) => `<button type="button" role="tab" data-mkey="${k}" aria-selected="${i === 0}">${lbl}</button>`).join("")}</div>
${MIX_PANES.map(([k, , src], i) => `      <div class="mix-pane" data-mkey="${k}"${i === 0 ? "" : " hidden"}>\n        ${innerBody(src)}\n      </div>`).join("\n")}
    </div>
  </details>`;
const mixItems = [
  ...bitiNorm.map(q => ({ ...q, s: "biti · " + q.s })),
  ...glagNorm.map(q => ({ ...q, s: "Глаголы · " + q.s })),
  ...seNorm.map(q => ({ ...q, s: "se · " + q.s })),
  ...brNorm.map(q => ({ ...q, s: "Числа · " + q.s })),
  ...piNorm.map(q => ({ ...q, s: "Правописание · " + q.s })),
  ...redNorm.map(q => ({ ...q, s: "Порядок слов · " + q.s })),
  ...rodNorm.map(q => ({ ...q, s: "Род · " + q.s })),
  ...obNorm.map(q => ({ ...q, s: "Образцы · " + q.s })),
  ...pdNorm.map(q => ({ ...q, s: "Падежи · " + q.s })),
  ...imNorm.map(q => ({ ...q, s: "Что? Чего? · " + q.s })),
  ...fuNorm.map(q => ({ ...q, s: "Будущее · " + q.s })),
  ...peNorm.map(q => ({ ...q, s: "Прошедшее · " + q.s }))
];
const mixPage = page({
  title: "Тренажёр: всё вперемешку", h1: "Все темы <em>вперемешку</em>",
  sub: `Каждый раз 50 случайных вопросов из всех тестов: biti, глаголы, se, числа и деньги, правописание, порядок слов, род и окончания, образцы, падежи местоимений, падежи слов (что? чего?), будущее и прошедшее время (всего ${mixItems.length}).`,
  cheat: mixCheat, items: mixItems, stageOrder: [], pickN: 50, progKey: "mix-progress", scriptKey: "mix-script"
});
const brPage = page({
  title: "Тренажёр: числа и деньги", h1: "Числа, даты и <em>деньги</em>",
  sub: "Как читать числа и даты, какое слово идёт после числа, и слова про деньги и платежи. Если ошибёшься, будет объяснение.",
  cheat: BR_CHEAT, items: brNorm, stageOrder: Object.values(BR.STAGES), pickN: 0, progKey: "brojevi-progress", scriptKey: "brojevi-script"
});
const piPage = page({
  title: "Тренажёр: правописание", h1: "Как правильно <em>писать</em>",
  sub: "Буквы č, ć, đ, dž, «пишется как слышится», большая буква, слитно или раздельно, запятые. Если ошибёшься, будет объяснение.",
  cheat: PI_CHEAT, items: piNorm, stageOrder: Object.values(PI.STAGES), pickN: 0, progKey: "pisanje-progress", scriptKey: "pisanje-script"
});
const redPage = page({
  title: "Тренажёр: порядок слов", h1: "Порядок <em>слов</em>",
  sub: "Собери предложение из слов, нажимая на них по порядку. Главное: куда ставить короткие слова sam, je, se, mi, ga, li.",
  cheat: RED_CHEAT, items: redNorm, stageOrder: Object.values(RED.STAGES), pickN: 0, progKey: "red-progress", scriptKey: "red-script"
});
const rodPage = page({
  title: "Тренажёр: род и окончания", h1: "Род и <em>окончания</em>",
  sub: "Какого рода слово, moj / moja / moje, множественное число (studenti, gradovi, ulice, slova) и профессии для женщин. Если ошибёшься, будет объяснение.",
  cheat: ROD_CHEAT, items: rodNorm, stageOrder: Object.values(ROD.STAGES), pickN: 0, progKey: "rod-progress", scriptKey: "rod-script"
});
fs.writeFileSync(D + "rod-quiz.html", rodPage);
const obPage = page({
  title: "Тренажёр: по образцу", h1: "По <em>образцу</em>",
  sub: "Упражнения, как в классических учебниках: замени форму по образцу (куда → где, кого → с кем, инфинитив → da), чей это (Milanov, Draganin), подтверди или возрази. Если ошибёшься, будет объяснение.",
  cheat: OB_CHEAT, items: obNorm, stageOrder: Object.values(OB.STAGES), pickN: 0, progKey: "obrasci-progress", scriptKey: "obrasci-script"
});
fs.writeFileSync(D + "obrasci-quiz.html", obPage);
const pdPage = page({
  title: "Тренажёр: падежи", h1: "Падежи <em>местоимений</em>",
  sub: "Кому? Кого? С кем? О ком? Выбери нужную форму местоимения (meni или mi, mene или me, sa mnom, o njoj) и нужный вопрос. Если ошибёшься, будет объяснение.",
  cheat: PD_CHEAT, items: pdNorm, stageOrder: Object.values(PD.STAGES), pickN: 0, progKey: "padezi-progress", scriptKey: "padezi-script"
});
fs.writeFileSync(D + "padezi-quiz.html", pdPage);
const imPage = page({
  title: "Тренажёр: что? кого? чего?", h1: "Падежи слов: <em>что? чего?</em>",
  sub: "Винительный и родительный падеж существительных в быту: Dajte mi jednu kafu, Čekam majstora, Nema vode, Čašu vode, molim. Если ошибёшься, будет объяснение.",
  cheat: IM_CHEAT, items: imNorm, stageOrder: Object.values(IM.STAGES), pickN: 0, progKey: "imenice-progress", scriptKey: "imenice-script"
});
fs.writeFileSync(D + "imenice-quiz.html", imPage);
const fuPage = page({
  title: "Тренажёр: будущее время", h1: "Будущее время: <em>ću, radiću</em>",
  sub: "Буду работать: ja ću raditi, radiću, ja ću da radim. Не буду (neću), вопрос (Hoćeš li?), его / её / их (ga, je, ih) и «когда буду» (kad budem). Если ошибёшься, будет объяснение.",
  cheat: FU_CHEAT, items: fuNorm, stageOrder: Object.values(FU.STAGES), pickN: 0, progKey: "futur-progress", scriptKey: "futur-script"
});
fs.writeFileSync(D + "futur-quiz.html", fuPage);
const pePage = page({
  title: "Тренажёр: прошедшее время", h1: "Прошедшее время: <em>radio sam</em>",
  sub: "Я работал: ja sam radio / radila, radio sam. Не работал (nisam), вопрос (Da li si? Jesi li?), особые формы (išao, mogao, rekao), его / её / их и se. Если ошибёшься, будет объяснение.",
  cheat: PE_CHEAT, items: peNorm, stageOrder: Object.values(PE.STAGES), pickN: 0, progKey: "perfekat-progress", scriptKey: "perfekat-script"
});
fs.writeFileSync(D + "perfekat-quiz.html", pePage);
fs.writeFileSync(D + "brojevi-quiz.html", brPage);
fs.writeFileSync(D + "pisanje-quiz.html", piPage);
fs.writeFileSync(D + "red-quiz.html", redPage);
fs.writeFileSync(D + "se-quiz.html", sePage);
fs.writeFileSync(D + "mix-quiz.html", mixPage);
console.log("se:", seNorm.length, "brojevi:", brNorm.length, "pisanje:", piNorm.length, "red:", redNorm.length, "rod:", rodNorm.length, "obrasci:", obNorm.length, "padezi:", pdNorm.length, "imenice:", imNorm.length, "futur:", fuNorm.length, "perfekat:", peNorm.length, "mix:", mixItems.length);
// Question counts per quiz, read by tools/check.py to compare with the numbers on index.html and README.md
fs.writeFileSync(D + "counts.json", JSON.stringify({ biti: bitiNorm.length, glagoli: glagNorm.length, se: seNorm.length, brojevi: brNorm.length, pisanje: piNorm.length, red: redNorm.length, rod: rodNorm.length, obrasci: obNorm.length, padezi: pdNorm.length, imenice: imNorm.length, futur: fuNorm.length, perfekat: peNorm.length, mix: mixItems.length }));
