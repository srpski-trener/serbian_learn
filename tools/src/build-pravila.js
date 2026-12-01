// Builds pravila.html: every quiz cheat sheet on one page, plus explanations of questions learners asked (Q&A blocks).
const fs = require("fs");
const D = __dirname + "/";
const body = f => {
  const s = fs.readFileSync(D + f, "utf8");
  const i = s.indexOf('<details class="cheat" id="cheat">');
  const a = s.indexOf('<div class="cheat-body">', i) + '<div class="cheat-body">'.length;
  const b = s.indexOf("</details>", a);
  return s.slice(a, s.lastIndexOf("</div>", b)).trim();
};
const css = fs.readFileSync(D + "biti-quiz.html", "utf8").match(/<style>([\s\S]*?)<\/style>/)[1];
const QA_DRAGO = `<div class="qa"><h4>Почему «Drago mi je», и почему je в конце?</h4>
<p><b>Drago mi je</b><span class="trn in"> (мне приятно)</span>. <b>je</b> здесь «есть» от biti (форма для он/она/оно). Дословно: «приятно мне есть». В русском «есть» опускают («мне приятно»), а в сербском biti в настоящем пропускать нельзя. Лица нет, поэтому форма как для «оно»: je.</p>
<p>Почему в конце: <b>mi</b> (мне) и <b>je</b> (есть) оба короткие слова. Они встают вторыми, сразу после первого слова <b>Drago</b>, и между собой идут в строгом порядке: сначала «кому» (mi), а je всегда последним. Поэтому Drago + mi + je.</p>
<p>Так же: <b>Drago mu je</b><span class="trn in"> (ему приятно)</span>, <b>Drago nam je</b><span class="trn in"> (нам приятно)</span>, <b>Hladno mi je</b><span class="trn in"> (мне холодно)</span>, <b>Žao mi je</b><span class="trn in"> (мне жаль)</span>.</p></div>`;
const QA_RADE = `<div class="qa"><h4>Почему «oni rade», а не «radju»?</h4>
<p>Смотри на форму «ja» (или «on»): по ней видно, к какому из трёх типов относится глагол, и это решает, как будет «oni».</p>
<div class="tbl"><table><thead><tr><th>Тип</th><th>ja</th><th>on / ona</th><th>oni</th></tr></thead><tbody>
<tr><td>на -am</td><td class="f">gledam<span class="trn">смотрю</span></td><td class="f">gleda<span class="trn">смотрит</span></td><td class="f">gled<b>aju</b><span class="trn">смотрят</span></td></tr>
<tr><td>на -im</td><td class="f">radim<span class="trn">работаю</span></td><td class="f">radi<span class="trn">работает</span></td><td class="f">rad<b>e</b><span class="trn">работают</span></td></tr>
<tr><td>на -em</td><td class="f">jedem<span class="trn">ем</span></td><td class="f">jede<span class="trn">ест</span></td><td class="f">jed<b>u</b><span class="trn">едят</span></td></tr>
</tbody></table></div>
<p>raditi<span class="trn in"> (работать)</span>: ja radim<span class="trn in"> (я работаю)</span>, on radi<span class="trn in"> (он работает)</span>, значит тип на -im, и «oni» кончается на <b>-e</b>: oni rade<span class="trn in"> (они работают)</span>, govore<span class="trn in"> (говорят)</span>, uče<span class="trn in"> (учат)</span>. «-ju» в -aju бывает только у глаголов на -am: gledaju<span class="trn in"> (смотрят)</span>, znaju<span class="trn in"> (знают)</span>, imaju<span class="trn in"> (имеют)</span>. Русское «работают» тут сбивает: окончание «-ют» в сербский не переносится.</p></div>`;
const QA_LOK = `<div class="qa" data-part="lok"><h4>Почему «u školi», а не «u škole»? И почему «u banci»?</h4>
<p>Вопрос «где?» после <b>u</b><span class="trn in"> (в)</span> и <b>na</b><span class="trn in"> (на)</span> требует местного падежа. У женского рода на -a он кончается на <b>-i</b>: <b>škola → u školi</b><span class="trn in"> (в школе)</span>, <b>prodavnica → u prodavnici</b><span class="trn in"> (в магазине)</span>, <b>kuhinja → u kuhinji</b><span class="trn in"> (на кухне)</span>. А <b>škole</b> — это «школы» или «из школы» (<b>iz škole</b>), поэтому «u škole» не бывает.</p>
<p>Род смотрим по сербскому слову: <b>prodavnica</b><span class="trn in"> (магазин)</span> на -a, значит женский род, хотя русский «магазин» мужской. Так же <b>banka</b><span class="trn in"> (банк)</span>, <b>pijaca</b><span class="trn in"> (рынок)</span>.</p>
<p>В <b>u banci</b><span class="trn in"> (в банке)</span> есть ещё одна замена: перед -i звук k становится c, иначе трудно выговорить. Так же g → z, h → s: <b>ruka → u ruci</b><span class="trn in"> (в руке)</span>, <b>knjiga → u knjizi</b><span class="trn in"> (в книге)</span>, <b>apoteka → u apoteci</b><span class="trn in"> (в аптеке)</span>.</p></div>`;
const QA_FUT = `<div class="qa"><h4>Чем отличаются «Ja ću čitati», «Čitaću» и «Ja ću da čitam»?</h4>
<p>Значат одно и то же: «я буду читать». <b>Ja ću čitati</b><span class="trn in"> (я буду читать)</span> — нейтральный вариант, им можно говорить всегда. <b>Čitaću</b><span class="trn in"> (буду читать)</span> — местоимения нет, глагол встаёт первым, теряет -ti, и ću прирастает к нему; в живой речи это самый частый вариант. <b>Ja ću da čitam</b><span class="trn in"> (я буду читать)</span> — после da глагол в настоящем времени; так говорят в Сербии, в Хорватии и Боснии — нет.</p>
<p>Есть ещё <b>budem čitao</b>, но только после <b>kad</b><span class="trn in"> (когда)</span> и <b>ako</b><span class="trn in"> (если)</span>: <b>Ako budem imao vremena, čitaću</b><span class="trn in"> (если будет время, почитаю)</span>.</p></div>`;
const QA_PERF = `<div class="qa"><h4>Почему «Video ju je», а не «Video je je»?</h4>
<p>В прошедшем времени короткие слова встают цепочкой на второе место. Порядок у них строгий: сначала <b>sam, si, smo, ste, su</b>, потом местоимения (<b>ga, je, ih</b>), а <b>je</b> (есть) — в самом конце цепочки: <b>Video sam ga</b><span class="trn in"> (я видел его)</span>, но <b>Video ga je</b><span class="trn in"> (он видел его)</span>.</p>
<p>Если «её» (je) встречается с «он есть» (je), получилось бы «video je je». Два je подряд сербы не говорят, поэтому «её» меняют на другую краткую форму — <b>ju</b>: <b>Video ju je</b><span class="trn in"> (он видел её)</span>. В отрицании столкновения нет, там остаётся je: <b>Nije je video</b><span class="trn in"> (он не видел её)</span>.</p>
<p>Похожее правило с <b>se</b>: je перед se просто пропадает: <b>Vratio se</b><span class="trn in"> (он вернулся)</span>, а не «vratio je se».</p></div>`;
const SECTIONS = [
  ["biti", "Глагол biti (быть)", body("biti-quiz.html") + `<p>Полная схема со всеми временами и примерами: <a href="gramatika.html#biti">«Грамматика» → глагол biti</a>.</p>` + QA_DRAGO, "biti-quiz.html"],
  ["glagoli", "Глаголы по лицам", body("glagoli-quiz.html") + QA_RADE, "glagoli-quiz.html"],
  ["rod", "Род и окончания", body("rod-quiz.html"), "rod-quiz.html"],
  ["padezi", "Падежи: местоимения и «где?»", body("padezi-quiz.html") + QA_LOK, "padezi-quiz.html"],
  ["imenice", "Падежи слов: что? кого? чего?", body("imenice-quiz.html"), "imenice-quiz.html"],
  ["obrasci", "По образцу", body("obrasci-quiz.html"), "obrasci-quiz.html"],
  ["se", "Возвратные глаголы с se", body("se-quiz.html"), "se-quiz.html"],
  ["futur", "Будущее время", body("futur-quiz.html") + QA_FUT, "futur-quiz.html"],
  ["perfekat", "Прошедшее время", body("perfekat-quiz.html") + QA_PERF, "perfekat-quiz.html"],
  ["red", "Порядок слов", body("red-quiz.html"), "red-quiz.html"],
  ["brojevi", "Числа, даты и деньги", body("brojevi-quiz.html"), "brojevi-quiz.html"],
  ["pisanje", "Правописание", body("pisanje-quiz.html"), "pisanje-quiz.html"]
];
const page = `<title>Правила сербского</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alegreya+Sans:wght@400;500;700&family=Alegreya:wght@600;700&family=JetBrains+Mono:wght@500&display=swap">
<style>${css}
section.rule th, section.rule td { white-space: normal; padding: 6px 8px; }
.toc { display: flex; flex-wrap: wrap; gap: 8px; position: sticky; top: 0; z-index: 5; background: var(--bg); padding: 10px 0; margin: -10px 0; border-bottom: 1px solid var(--line); }
.toc a { background: var(--bg); }
.toc a.on { background: var(--accent); color: var(--surface); }
.toc a { font-weight: 700; font-size: 0.92rem; padding: 6px 14px; border: 1.5px solid var(--accent); border-radius: 999px; color: var(--accent); text-decoration: none; }
section.rule { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 18px 16px; display: flex; flex-direction: column; gap: 12px; scroll-margin-top: var(--toc-h, 120px); }
section.rule h2 { font-family: var(--display); font-size: 1.5rem; margin: 0; }
section.rule .go { font-weight: 700; color: var(--accent); }
.qa { border-left: 3px solid var(--accent); padding: 4px 0 4px 14px; display: flex; flex-direction: column; gap: 8px; }
.qa h4, .qa p { margin: 0; }
.qa b { font-family: var(--mono); font-weight: 500; }
body.only-mode .wrap { max-width: 1080px; }
@media (min-width: 1100px) {
  body:not(.only-mode) .wrap { max-width: 1260px; display: grid; grid-template-columns: 230px minmax(0, 1fr); gap: 16px 24px; align-items: start; }
  body:not(.only-mode) .wrap > header { grid-column: 1 / -1; }
  body:not(.only-mode) .toc { grid-column: 1; grid-row: 2 / span 20; position: sticky; top: 16px; flex-direction: column; flex-wrap: nowrap; border-bottom: none; margin: 0; padding: 0; max-height: calc(100vh - 32px); overflow-y: auto; }
  body:not(.only-mode) .toc a { border-radius: 10px; font-size: 0.88rem; padding: 7px 11px; }
  body:not(.only-mode) section.rule { grid-column: 2; scroll-margin-top: 20px; }
}
</style>
<div class="wrap">
  <header>
    <div class="top-row">
      <a class="back" href="index.html">← Все тесты</a>
      <button type="button" class="theme-tg" id="theme-tg" aria-label="Переключить тему" title="Светлая / тёмная тема">🌙</button>
    </div>
    <h1>Правила <em>сербского</em></h1>
    <p class="sub">Все шпаргалки из тестов на одной странице, и разборы вопросов, которые возникали по ходу. Подробные объяснения с примерами — на странице <a href="gramatika.html">«Грамматика»</a>.</p>
  </header>
  <nav class="toc">${SECTIONS.map(([id, t]) => `<a href="#${id}">${t}</a>`).join("")}</nav>
${SECTIONS.map(([id, t, h, quiz]) => `  <section class="rule" id="${id}">
    <h2>${t}</h2>
    ${h}
    <a class="go" href="${quiz}">Потренироваться →</a>
  </section>`).join("\n")}
</div>
<script>
// pravila.html?only=<id> shows one cheat sheet alone (used by the overlay on the main page)
const only = new URLSearchParams(location.search).get("only");
if (only && document.getElementById(only)) {
  document.body.classList.add("only-mode");
  document.querySelectorAll("section.rule").forEach(x => { if (x.id !== only) x.remove(); });
  document.querySelector(".wrap > header").remove();
  document.querySelector(".toc").remove();
  document.querySelectorAll("section.rule .go").forEach(x => x.remove());
  document.body.style.paddingTop = "8px";
  // &part=<name>: only one piece of the sheet (elements with data-part), opened from the button under a quiz question
  const part = new URLSearchParams(location.search).get("part"), sec = document.getElementById(only);
  if (part && sec.querySelector('[data-part="' + part + '"]')) {
    [...sec.children].forEach(x => { if (!x.matches('h2, .trn-tg, [data-part="' + part + '"]')) x.remove(); });
    sec.querySelector("h2").remove();
    const all = document.createElement("a");
    all.className = "go"; all.href = "pravila.html?only=" + only; all.textContent = "Вся шпаргалка этой темы →";
    sec.append(all);
  }
}
(() => {
  const th = document.getElementById("theme-tg");
  const isDark = () => document.documentElement.dataset.theme === "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  const sync = () => { if (th) { const d = isDark(); th.textContent = d ? "☀️" : "🌙"; th.setAttribute("aria-pressed", d); } };
  try { const t = localStorage.getItem("srpski-theme"); if (t === "dark" || t === "light") document.documentElement.dataset.theme = t; } catch (e) {}
  sync();
  if (th) th.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("srpski-theme", next); } catch (e) {}
    sync();
  });
})();
const toc = document.querySelector(".toc"), links = toc ? [...toc.querySelectorAll("a")] : [];
if (toc) {
const setH = () => document.documentElement.style.setProperty("--toc-h", toc.offsetHeight + 12 + "px");
setH(); addEventListener("resize", setH);
function mark() {
  const y = toc.offsetHeight + 20;
  let cur = null;
  for (const a of links) { const s = document.querySelector(a.getAttribute("href")); if (s.getBoundingClientRect().top <= y) cur = a; }
  links.forEach(a => a.classList.toggle("on", a === cur));
}
addEventListener("scroll", mark, { passive: true }); mark();
}
</script>
<script src="sync.js"></script>`;
fs.writeFileSync(D + "pravila.html", page);
console.log(page.length);
