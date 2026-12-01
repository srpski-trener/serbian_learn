// Builds ucebnik.html: lessons of the three textbooks (Govori srpski 1, Naučimo srpski 1, Ivanova) mapped to the quizzes that train them.
const fs = require("fs");
const D = __dirname + "/";
const css = fs.readFileSync(D + "biti-quiz.html", "utf8").match(/<style>([\s\S]*?)<\/style>/)[1];
const Q = { padezi: ["padezi-quiz.html", "Падежи"], padeziT: ["padezi.html", "Таблица падежей"], biti: ["biti-quiz.html", "biti"], glagoli: ["glagoli-quiz.html", "Глаголы по лицам"], se: ["se-quiz.html", "se"], brojevi: ["brojevi-quiz.html", "Числа и деньги"], pisanje: ["pisanje-quiz.html", "Правописание"], red: ["red-quiz.html", "Порядок слов"], rod: ["rod-quiz.html", "Род и окончания"], obrasci: ["obrasci-quiz.html", "По образцу"], futur: ["futur-quiz.html", "Будущее время"], perfekat: ["perfekat-quiz.html", "Прошедшее время"], gram: ["gramatika.html", "Справочник"], gramLeks: ["gramatika.html#leksika", "Справочник: слова"], gramPadezi: ["gramatika.html#padezi", "Справочник: падежи"], imenice: ["imenice-quiz.html", "Падежи слов"] };
// [lesson, topic (Russian), grammar (as in the book), quizzes, coverage: 2 есть, 1 частично, 0 пока нет]
const GS = [
  ["Вводный урок", "Алфавит, произношение", "Азбука и абецеда, правила произношения", ["pisanje"], 1],
  ["1. Dobar dan!", "Знакомство, приветствия, предметы в классе", "ovo / to / ono, ko / šta, moj / tvoj / naš / vaš, род существительных, профессии (lekar / lekarka)", ["rod"], 1],
  ["2. Beograde, Beograde…", "Город, страны, вежливые формулы", "Множественное число, biti (sam / jesam), da li… / je li…, отрицание", ["rod", "biti"], 2],
  ["3. Šta radite?", "Языки и народы, мнение", "Настоящее время на -im, volim da učim, порядок слов, čiji / čija / čije", ["glagoli", "red"], 1],
  ["4. Gde i koliko?", "Место и время, числа", "Локатив (u / na), настоящее на -am и -em, числа 1–1000", ["glagoli", "brojevi"], 1],
  ["5. Koji, koliki, kakav?", "Календарь, погода, сравнения", "ovaj / taj / onaj, koji / kakav, род и число прилагательных, порядковые числа", ["brojevi"], 1],
  ["6. Kada, kuda, koga, šta?", "Выходные, семья, сериалы", "Винительный падеж, imati / nemati, ići, trebati, moći, hteti", ["glagoli", "padezi", "imenice"], 2],
  ["7. Odakle?", "Рабочий день, воспоминания", "Родительный падеж, предлоги с ним, odakle si, koliko je sati", ["brojevi", "padezi"], 1],
  ["8. Sit gladnom ne veruje", "Еда, ресторан, оплата", "jesti / piti, творительный падеж, вид глагола (kupovati / kupiti)", ["glagoli", "brojevi", "padezi"], 1],
  ["9. Rođendan", "День рождения, подарки", "Дательный падеж, порядок слов, sviđati se, slati, dolaziti / doći", ["se", "red", "padezi"], 1],
  ["10. Ime moje", "Имена и фамилии", "Прошедшее время (perfekat), svoj", ["perfekat", "obrasci"], 1],
  ["11. Muzej", "Искусство", "Прошедшее время у imati, hteti, moći, treba; глаголы на -ći", ["perfekat"], 2],
  ["12. Hajdemo u planine", "Поход, география", "Будущее время (futur)", ["futur"], 2],
  ["13. Vreme danas", "Погода, прогноз", "Сравнительная и превосходная степень", [], 0],
  ["14. Svakog gosta tri dana dosta", "Планы, желания", "Потенциал (bih…), volela bih", [], 0],
  ["15. Kupovina", "Покупки, одежда, цвета", "Сравнение наречий, koštati во всех временах", ["brojevi"], 1],
  ["16. Gde si, kućo stara!", "Квартира, дом, мебель", "Предлоги места (iznad, ispod, između…), desiti se", ["gram"], 0],
  ["17. Vozi, Mišiko!", "Транспорт, такси", "Повелительное наклонение, hajde(mo)", [], 0],
  ["18. Nek ste živi i zdravi", "Врач, здоровье", "boli me…, склонение на согласный (reč, stvar)", [], 0],
  ["19. Sport", "Спорт", "nedostajati, суффикс -lac", [], 0],
  ["20. Praznici", "Праздники, слава", "sesti / leći, возвратный пассив, sviđa mi se", ["se"], 1],
  ["21. Sveti Sava", "История, религия", "Страдательное причастие, пассив", [], 0],
  ["22. Bez muke nema nauke", "Наука, история", "Притяжательные прилагательные, порядок всех коротких слов", ["red", "obrasci"], 2],
  ["23. Biznis", "Бизнес, деньги, банк, телефон", "trebati во всех значениях; лексика: novac, banka", ["brojevi"], 1],
  ["24. Kolo", "Танцы, концерт", "Деепричастия", [], 0]
];
const NS = [
  ["1. Upoznavanje", "Знакомство, основные формулы", "jesam (утверждение, отрицание, вопрос), zvati se, личные местоимения, moj / tvoj", ["biti", "se", "glagoli", "rod"], 2],
  ["2. Predstavljanje, zanimanja, zemlje", "Профессии, страны", "Настоящее время, voleti / morati + da, локатив и родительный места (u Srbiji, iz Rusije), jesam", ["glagoli", "biti"], 1],
  ["3. Hrana i piće, brojevi, boje", "Еда, магазин, ресторан, числа 1–1000", "Множественное число, ovaj / taj, числа, родительный части (malo hleba), прилагательные, винительный, treba da", ["rod", "brojevi", "imenice"], 1],
  ["4. Brojevi, koliko je sati", "Обменник, время, ТВ", "Родительный множественного, вид глагола, местоимения (me, te, ga), модальные глаголы", ["brojevi", "red", "padezi"], 1],
  ["5. Porodica, telo, odeća", "Семья, внешность, одежда", "Притяжательные местоимения и прилагательные (njegov, njen, njihov, čiji), локатив множественного, сравнение прилагательных", ["rod"], 1],
  ["6. Stanovanje, nameštaj", "Квартира, мебель, техника", "Предлоги места + родительный, порядковые числа, cvet / cveće", ["brojevi"], 1],
  ["7. Putovanja", "Поездки, таможня", "Творительный падеж, глаголы движения, прошедшее время, u / na + место", ["obrasci", "perfekat"], 1],
  ["8. Putovanja", "Вокзал, аэропорт, такси", "Потенциал, preko + родительный, дательный падеж, будущее время", ["padezi", "futur"], 1],
  ["9. Ljubimci, lekar, grad", "Врач, рецепты, город, объявления", "da + цель, повелительное наклонение, звательный падеж", ["padeziT"], 1],
  ["10. Saveti, mali oglasi", "Советы, объявления, книжный", "do / kod + родительный, условные предложения (ako…)", [], 0]
];
const IV = [
  ["1. Upoznavanje", "Знакомство", "biti в настоящем, oni / one / ona, nisam, притяжательные Milanov / Draganin", ["biti", "obrasci"], 2],
  ["2. Na terasi", "В гостях", "Запятые, частица se, imati / nemati, им. падеж ед. и мн. числа", ["se", "rod", "pisanje"], 2],
  ["3. Razgovor s bakom", "Школа, языки", "Когда опускают ja / ti, ići, moći, вопрос с da li / li, винительный ед. числа", ["glagoli", "obrasci", "imenice"], 2],
  ["4. Dogovor za rođendan", "Планы на праздник", "voleti, da + глагол вместо инфинитива, местный ед. числа", ["glagoli", "obrasci"], 2],
  ["5. Izlet", "Поездка, дни недели", "u subotu / subotom, deca и braća, творительный ед. числа", ["obrasci", "rod"], 1],
  ["6. Susret u prodavnici", "Магазин, подарки", "Мн. число мужского рода, родительный ед. числа", ["rod", "obrasci", "imenice"], 2],
  ["7. Rođendan", "День рождения", "Дательный ед. числа, винительный мн. числа, sviđati se", ["obrasci", "se"], 1],
  ["8. Moja porodica", "Семья, родственники", "Числительные, родительный мн. числа, stric / ujak / tetka", ["brojevi", "obrasci"], 2],
  ["9. Radni dan", "Распорядок дня, время", "Который час, прошедшее время, склонение мужского и среднего рода", ["brojevi", "obrasci", "perfekat", "gramPadezi"], 1],
  ["10. Portreti", "Внешность, одежда, цвета", "Цвета, obući / staviti / nositi, склонение во мн. числе", ["gramLeks"], 0],
  ["11. Moja kuća", "Дом, квартира", "iznad / ispod / iza + родительный, ima / nema, ne …, već …, склонение на -a", ["obrasci", "gram", "imenice"], 1]
];
const JS = [
  ["Уроки 1–3", "Алфавит и чтение", "Кириллица (азбука), латиница (абецеда), правила произношения и ударения", ["pisanje"], 2],
  ["Уроки 4–8", "Глагол «быть» (biti)", "Утверждение (sam… / jesam…), отрицание (nisam…), вопросы (da li / je li), краткие ответы, «домик на втором месте»", ["biti", "red"], 2],
  ["Урок 9", "Вопросительные слова", "ko, šta, gde, kada, kako, zašto, koliko и порядок слов после них", ["biti", "padezi"], 2],
  ["Уроки 10, 14", "Числа и порядок", "Количественные и порядковые числительные, цены и даты", ["brojevi"], 2],
  ["Уроки 11, 13, 15–17", "Род и множественное число", "Род существительных, согласование прилагательных, мн. число мужского, женского и среднего рода", ["rod"], 2],
  ["Урок 12", "Притяжательные местоимения", "moj / tvoj / njegov / njen / naš / vaš / njihov / svoj по родам и числам", ["rod", "obrasci"], 2],
  ["Урок 18", "Указательные местоимения", "Три расстояния: ovaj / taj / onaj, разница между Ovo je… и Ova kuća je…", ["rod"], 2],
  ["Уроки 19–28", "Настоящее время глаголов", "Спряжения на -am, -im, -em, глагол imati / nemati, отрицание, вопросы, модальные глаголы (moći, hteti, morati, trebati)", ["glagoli"], 2],
  ["Урок 29", "Конструкция da + настоящее время", "Замена инфинитива после глаголов желания и необходимости (hoću da platim, moram da idem)", ["obrasci", "glagoli"], 2],
  ["Урок 30", "Возвратные глаголы и частица se", "Возвратные глаголы в настоящем времени, место частицы se", ["se", "red"], 2],
  ["Уроки 31–36", "Прошедшее время (perfekat)", "Утверждение (-o / -la / -li), глаголы на -ći и -sti (išao, mogao, rekao), отрицание, вопросы, порядок клитик, «настоящее в прошедшем» (hteo sam da…, trebalo je da…)", ["perfekat", "obrasci", "red"], 2],
  ["Уроки 37–40", "Будущее время (futur I)", "Краткие формы ću, ćeš…, слитное написание (radiću, vratiću se) и глаголы на -ći (ići ću), отрицание (neću…), вопросы (da li / hoćeš li) и порядок клитик", ["futur", "red"], 2],
  ["Уроки 41–43", "Личные местоимения в падежах", "Полные и краткие формы (me/mene, mi/meni, ga/njega, je/nju), дательный принадлежности (gde ti je…), предлоги и отрицательные местоимения (ni sa kim, ni o čemu)", ["padezi", "padeziT", "red"], 2]
];
const MARK = ["пока нет", "частично", "есть"];
const table = rows => `<div class="tbl"><table><thead><tr><th>Урок</th><th>Грамматика</th><th>Тренажёр</th></tr></thead><tbody>
${rows.map(([l, t, g, qs, c]) => `<tr class="c${c}"><td><b>${l}</b><span class="tp">${t}</span></td><td>${g}</td><td><span class="mk">${MARK[c]}</span>${qs.map(k => `<a href="${Q[k][0]}">${Q[k][1]}</a>`).join("")}</td></tr>`).join("\n")}
</tbody></table></div>`;
const page = `<title>По учебникам</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alegreya+Sans:wght@400;500;700&family=Alegreya:wght@600;700&family=JetBrains+Mono:wght@500&display=swap">
<style>${css}
section.book { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 18px 16px; display: flex; flex-direction: column; gap: 10px; }
section.book h2 { font-family: var(--display); font-size: 1.45rem; margin: 0; }
section.book p { margin: 0; color: var(--muted); }
section.book th, section.book td { white-space: normal; vertical-align: top; padding: 8px; }
section.book td:first-child { width: 34%; }
section.book td:last-child { width: 30%; }
.tp { display: block; color: var(--muted); font-size: 0.9rem; }
.mk { display: block; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; font-weight: 700; }
tr.c2 .mk { color: var(--good); } tr.c1 .mk { color: var(--accent); } tr.c0 .mk { color: var(--muted); }
td a { display: block; font-weight: 700; color: var(--accent); }
@media (max-width: 560px) {
  section.book thead { display: none; }
  section.book table, section.book tbody, section.book tr, section.book td { display: block; width: auto !important; }
  section.book tr { border-bottom: 1px solid var(--line); padding: 10px 0; }
  section.book td { border: none; padding: 2px 0; }
  td a { display: inline-block; margin-right: 12px; }
}
</style>
<div class="wrap">
  <header>
    <div class="top-row">
      <a class="back" href="index.html">← Все тесты</a>
      <button type="button" class="theme-tg" id="theme-tg" aria-label="Переключить тему" title="Светлая / тёмная тема">🌙</button>
    </div>
    <h1>По <em>учебникам</em></h1>
    <p class="sub">Уроки трёх учебников и видеокурса — и тренажёры, где можно закрепить их грамматику. «Частично» значит, что тест есть, но не на всё из урока.</p>
  </header>
  <section class="book">
    <h2>Сербский шаг за шагом (Корак по корак)</h2>
    <p>Видеокурс Юлии Сопильняк (YouTube-канал «Сербский язык с Юлией Сопильняк», уроки 1–43)</p>
    ${table(JS)}
  </section>
  <section class="book">
    <h2>Govori srpski 1</h2>
    <p>Јулија Шапић, «Говори српски да те цео свет разуме», 2022</p>
    ${table(GS)}
  </section>
  <section class="book">
    <h2>Naučimo srpski 1</h2>
    <p>Isidora Bjelaković, Jelena Vojnović, Letnja škola, Novi Sad 2014</p>
    ${table(NS)}
  </section>
  <section class="book">
    <h2>Сербский язык для начинающих</h2>
    <p>И. Е. Иванова, учебник для русскоязычных, Москва 2003. Правила и упражнения по образцу из него вошли в <a href="gramatika.html">справочник</a> и в тренажёр <a href="obrasci-quiz.html">«По образцу»</a>.</p>
    ${table(IV)}
  </section>
</div>
<script>
(() => {
  const th = document.getElementById("theme-tg");
  if (!th) return;
  const isDark = () => document.documentElement.dataset.theme === "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  const sync = () => { const d = isDark(); th.textContent = d ? "☀️" : "🌙"; th.setAttribute("aria-pressed", d); };
  try { const t = localStorage.getItem("srpski-theme"); if (t === "dark" || t === "light") document.documentElement.dataset.theme = t; } catch (e) {}
  sync();
  th.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("srpski-theme", next); } catch (e) {}
    sync();
  });
})();
</script>
<script src="sync.js"></script>`;
fs.writeFileSync(D + "ucebnik.html", page);
console.log(page.length);
