---
name: serbian-add-quiz
description: Добавить на сайт Srpski trener новый тест (квиз) на новую тему грамматики или лексики. Use when asked to create a new Serbian quiz/trainer page ("сделай тест на…", "новый тренажёр").
---

# Новый тест на новую тему

Сначала прочитай `AGENTS.md` (разделы 4 и 5). Все тесты, кроме `biti` и `glagoli`, генерируются из файла с вопросами.
Ниже `<key>` — короткий латинский ключ темы (например `futur`), он же префикс в localStorage. Выбери его один раз и больше не меняй.

## 1. Содержание

- Определи этапы (`STAGES`, 3–7 штук: от простого к сложному) и напиши **~50 вопросов** (можно больше).
- Предложения — **свои**, из быта: банк, квартира, хозяин, агент, магазин, работа, врач, соседи. Не копируй тексты из учебников.
- У каждого вопроса: `ru` — русский перевод всей фразы, `n` — объяснение по-русски простыми словами (почему так, чем отличается от русского; где уместно — сравнение со старорусским).
- 2–4 варианта ответа, неправильные — типичные ошибки русскоговорящего (а не случайные слова).
- Перед записью проверь сербский: экавица (mleko, lepo, dete), правильные падежи, место кратких слов (sam, je, se, mi, ga, li — вторые). Сомневаешься в слове — не используй его.

## 2. Файл вопросов `tools/src/<key>-items.js`

```js
// Source for the <тема> quiz. Same item format as brojevi-items.js.
module.exports = { STAGES: { 1: "…", 2: "…" }, ITEMS: [
  { s: 1, t: "Fraza sa ___.", a: "otvet", o: ["otvet", "lažni 1", "lažni 2"], ru: "Перевод.", n: "Объяснение." },
  { s: 2, k: "pick", q: "Как правильно?", ru: "Перевод.", o: ["Верная фраза.", "Неверная фраза."], ai: 0, n: "…" },
  { s: 3, k: "order", ru: "Перевод.", a: ["Glavni red reči.", "Drugi mogući red."], n: "…" },
  { s: 4, k: "type", ru: "Перевод.", a: ["Glavna rečenica.", "Druga moguća varijanta."], n: "…" },
]};
```
Образцы: `padezi-items.js` (хелперы для однотипных вопросов), `brojevi-items.js` (простой список), `red-items.js` (тип `order`).

## 3. Подключить в `tools/src/build-quizzes.js`

1. `const XX = require("./<key>-items.js")` рядом с остальными, `const xxNorm = normFile(XX)`, добавить `xxNorm` в цикл проверки `q.ai < 0`.
2. Шпаргалка: константа `XX_CHEAT` (блок `<details class="cheat" id="cheat"><summary>Шпаргалка<span class="hide-m">: коротко о теме</span></summary>…`) по правилам `skills/serbian-cheat-sheet` — или отдельный файл `tools/src/<key>_cheat.html`, как `pd_cheat.html`. `<span class="hide-m">` скрывает длинную часть на телефоне, чтобы `#abc` и `#cheat` помещались в один ряд 50/50.
3. `const xxPage = page({ title: "Тренажёр: …", h1: "… <em>…</em>", sub: "…", cheat: XX_CHEAT, items: xxNorm, stageOrder: Object.values(XX.STAGES), pickN: 0, progKey: "<key>-progress", scriptKey: "<key>-script" });` и `fs.writeFileSync(D + "<key>-quiz.html", xxPage);`
4. **Микс**: добавить `...xxNorm.map(q => ({ ...q, s: "Тема · " + q.s }))` в `mixItems`, добавить `[ "Тема", "Короткое имя", XX_CHEAT ]` в массив `MIX_PANES` (и обновить число в `<summary>Шпаргалки<span class="hide-m"> по темам (N)</span></summary>`), а также добавить название темы в `sub` у `mixPage`. Первый элемент кортежа (`"Тема"`) должен совпадать с префиксом до ` · ` в `mixItems`, чтобы микс автоматически переключал вкладку шпаргалки под текущий вопрос.
5. Добавить `<key>: xxNorm.length` в `counts.json` в конце файла.

## 4. Слова и ударения

Кнопки «📘 …» со шпаргалками соседних тем у вопросов появятся сами (см. `skills/serbian-edit-quiz`, «Правила для вопросов»); если новая тема — сама шпаргалка, которую стоит предлагать из других тестов, добавь её в `CTX_SHEETS` и правило в `ctxTags()` (обе копии блока `CTX-SHEET`).

Каждое слово ответов должно быть в `LEX`, а слова из 3+ слогов — в `STRESS`. Как добавлять — `skills/serbian-edit-quiz` (раздел «Слова»). `tools/check.py` выведет список недостающих.

## 5. Зарегистрировать везде

- `tools/pages.py`: `QUIZZES["<key>"] = "<key>-quiz.html"` и `GENERATED["<key>-quiz.html"] = "build-quizzes.js"`.
- `index.html`: строка в `TOPICS` с полем шага `g: "s1" | "s2" | "s3" | "s4"` на своём месте по сложности (подробности в `skills/serbian-home-page`), число вопросов в `d` и `n`, и «всего N» у строки микса.
- `tools/src/build-pravila.js`: элемент `SECTIONS` `["<key>", "Название", body("<key>-quiz.html"), "<key>-quiz.html"]`.
- `tools/src/build-ucebnik.js`: `Q.<key>` и ключ в нужных уроках (`skills/serbian-textbook-map`).
- `README.md`: строка о тесте с числом вопросов.

## 6. Собрать и проверить

`python3 tools/build.py`, затем `skills/serbian-consistency-check` (скрипт + ручной чек-лист). Открой тест через `python3 -m http.server`: пройди 3–4 вопроса, ошибись нарочно, проверь объяснение, разбор, «+ в словарь», кириллицу, ударения, шпаргалку, продолжение после перезагрузки.
