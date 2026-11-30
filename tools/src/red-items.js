// Source for the word-order quiz. Order items: k "order", a = accepted sentences (all made of the same words; a[0] is the usual one),
// the learner taps the words of a[0] in order. Pick items as in brojevi-items.js.
module.exports = { STAGES: { 1: "Короткие слова вторыми", 2: "Вопросы", 3: "Отрицание", 4: "Целое предложение", 5: "Напиши сам" }, ITEMS: [
  // --- 1: короткие слова на втором месте ---
  { s: 1, k: "order", ru: "Меня зовут Михаил.", a: ["Zovem se Mihail.", "Mihail se zovem."], n: "se никогда не стоит первым, его место второе: Zovem se Mihail. Если начать с ja, тоже вторым: Ja se zovem Mihail." },
  { s: 1, k: "order", ru: "Я из России.", a: ["Ja sam iz Rusije.", "Iz Rusije sam ja."], n: "sam (короткое «есть») всегда второе. «iz Rusije» одна группа, её не разрывают." },
  { s: 1, k: "order", ru: "Мы студенты.", a: ["Mi smo studenti.", "Studenti smo mi."], n: "smo второе слово: Mi smo studenti." },
  { s: 1, k: "order", ru: "Как тебя зовут?", a: ["Kako se zoveš?"], n: "Вопросительное слово первое, se сразу за ним: Kako se zoveš?" },
  { s: 1, k: "order", ru: "Мне нравится квартира.", a: ["Sviđa mi se stan.", "Stan mi se sviđa."], n: "Два коротких слова идут вместе и в порядке mi, потом se: Sviđa mi se stan или Stan mi se sviđa." },
  { s: 1, k: "order", ru: "Мне холодно.", a: ["Hladno mi je."], n: "Порядок коротких слов: сначала mi, ti, mu (кому), а je всегда в самом конце цепочки: Hladno mi je." },
  { s: 1, k: "order", ru: "Сдаётся квартира.", a: ["Izdaje se stan.", "Stan se izdaje."], n: "se вторым: Izdaje se stan (так пишут в объявлениях) или Stan se izdaje." },
  { s: 1, k: "order", ru: "Я звоню ему завтра.", a: ["Zovem ga sutra.", "Sutra ga zovem."], n: "ga (его) тоже короткое и стоит вторым: Zovem ga sutra, Sutra ga zovem. Начинать с ga нельзя." },
  { s: 1, k: "pick", ru: "Он мне его даёт.", o: ["Daje mi ga.", "Daje ga mi.", "Mi ga daje."], ai: 0, n: "Сначала кому (mi, ti, mu), потом кого (ga, je, ih): Daje mi ga. И короткие слова не могут стоять первыми." },
  { s: 1, k: "pick", ru: "Мне это нравится.", o: ["To mi se sviđa.", "To se mi sviđa.", "Mi se to sviđa."], ai: 0, n: "Цепочка коротких слов идёт второй и всегда в порядке mi, потом se." },
  { s: 1, k: "order", ru: "Где твоя сестра?", a: ["Gde ti je sestra?"], g: { ti: ["P", "тебе (твоя)"] }, n: "Все короткие слова живут в одном «домике» на втором месте после Gde: сначала дательное <b>ti</b>, а <b>je</b> всегда замыкает цепочку: <b>Gde ti je sestra?</b>" },
  { s: 1, k: "order", ru: "Я (женщина) ему его дала.", a: ["Dala sam mu ga."], n: "После первого слова (Dala) все короткие слова собираются в «домик» строго по старшинству: 1) <b>sam</b> → 2) <b>mu</b> (кому?) → 3) <b>ga</b> (кого?): <b>Dala sam mu ga.</b>" },

  // --- 2: вопросы ---
  { s: 2, k: "order", ru: "Ты из России?", a: ["Da li si iz Rusije?"], n: "Da li первым, короткое si сразу после него: Da li si…?" },
  { s: 2, k: "order", ru: "Вы говорите по-английски?", a: ["Govorite li engleski?"], n: "Второй способ спросить: глагол + li. li тоже короткое и идёт вторым: Govorite li engleski?" },
  { s: 2, k: "order", ru: "Где банк?", a: ["Gde je banka?"], n: "Gde первым, je вторым: Gde je banka?" },
  { s: 2, k: "order", ru: "Сколько стоит квартира?", a: ["Koliko košta stan?", "Koliko stan košta?"], n: "Вопросительное слово первым, дальше свободно: Koliko košta stan?" },
  { s: 2, k: "order", ru: "Квартира ещё свободна?", a: ["Da li je stan još slobodan?"], n: "Da li, сразу je, потом остальное: Da li je stan još slobodan?" },
  { s: 2, k: "order", ru: "Тебе нравится Белград?", a: ["Da li ti se sviđa Beograd?", "Da li ti se Beograd sviđa?"], n: "После da li вся цепочка коротких слов: ti, потом se. Da li ti se sviđa Beograd?" },
  { s: 2, k: "order", ru: "Когда ты просыпаешься?", a: ["Kada se budiš?"], n: "Kada первым, se вторым: Kada se budiš?" },
  { s: 2, k: "order", ru: "Можно заплатить картой?", a: ["Mogu li da platim karticom?", "Mogu li karticom da platim?"], n: "Mogu li первым делом, дальше da + глагол: Mogu li da platim karticom?" },
  { s: 2, k: "pick", ru: "Ты устал?", o: ["Da li si umoran?", "Da li umoran si?", "Si li umoran?"], ai: 0, n: "si сразу после da li. А если начинать с глагола biti, говорят полную форму: Jesi li umoran?" },

  // --- 3: отрицание ---
  { s: 3, k: "order", ru: "Я не понимаю по-сербски.", a: ["Ja ne razumem srpski."], n: "ne прямо перед глаголом: ne razumem." },
  { s: 3, k: "order", ru: "Я не помню.", a: ["Ne sećam se."], n: "ne перед глаголом, se после него: Ne sećam se. «Ne se sećam» нельзя." },
  { s: 3, k: "order", ru: "Мне не нравится квартира.", a: ["Ne sviđa mi se stan.", "Stan mi se ne sviđa."], n: "Если начать с ne + глагол, короткие слова идут после глагола: Ne sviđa mi se. Если начать со stan, они вторые, а ne перед глаголом: Stan mi se ne sviđa." },
  { s: 3, k: "order", ru: "Меня нет дома.", a: ["Nisam kod kuće.", "Kod kuće nisam."], n: "nisam может стоять и первым: это полная форма, не короткая." },
  { s: 3, k: "order", ru: "Я не плачу аренду наличными.", a: ["Ne plaćam kiriju gotovinom.", "Kiriju ne plaćam gotovinom."], n: "ne прямо перед глаголом: ne plaćam." },
  { s: 3, k: "order", ru: "У меня нет денег.", a: ["Nemam para.", "Para nemam."], n: "nemam одним словом и может быть первым: Nemam para." },
  { s: 3, k: "order", ru: "Здесь не курят.", a: ["Ovde se ne puši."], n: "se вторым, ne прямо перед глаголом: Ovde se ne puši." },
  { s: 3, k: "pick", ru: "Он не дома.", o: ["On nije kod kuće.", "On ne je kod kuće.", "On je ne kod kuće."], ai: 0, n: "«не есть» = nije, одно слово. «ne je» не бывает." },

  // --- 4: целое предложение ---
  { s: 4, k: "order", ru: "Завтра я иду в банк.", a: ["Sutra idem u banku.", "Idem u banku sutra.", "U banku idem sutra."], n: "Здесь порядок свободный, как в русском. Чаще всего время в начале: Sutra idem u banku." },
  { s: 4, k: "order", ru: "Я думаю, что квартира свободна.", a: ["Mislim da je stan slobodan."], n: "После da начинается новая часть, и je встаёт сразу за da: da je stan slobodan. И запятой перед da нет." },
  { s: 4, k: "order", ru: "Надеюсь, что ты в порядке.", a: ["Nadam se da si dobro."], n: "Nadam se, потом da si: короткое si сразу после da." },
  { s: 4, k: "order", ru: "Мне нужно оплатить счёт.", a: ["Treba da platim račun."], n: "Treba da + глагол в настоящем: Treba da platim račun." },
  { s: 4, k: "order", ru: "Я хочу снять квартиру в центре.", a: ["Hoću da iznajmim stan u centru."], n: "Hoću da + глагол, потом что и где." },
  { s: 4, k: "order", ru: "Моя сестра живёт в Нови-Саде.", a: ["Moja sestra živi u Novom Sadu.", "U Novom Sadu živi moja sestra."], n: "moja sestra и u Novom Sadu — целые группы, внутри них порядок не меняют." },
  { s: 4, k: "order", ru: "Я плачу аренду каждый месяц.", a: ["Plaćam kiriju svakog meseca.", "Svakog meseca plaćam kiriju.", "Kiriju plaćam svakog meseca."], n: "Порядок свободный, но svakog meseca (каждый месяц) не разрывают." },
  { s: 4, k: "order", ru: "Деньги уже на счёте.", a: ["Novac je već na računu."], n: "je вторым, за ним već и где: Novac je već na računu." },
  { s: 4, k: "order", ru: "Заявление отправлено двадцать первого октября.", a: ["Zahtev je poslat dvadeset prvog oktobra.", "Dvadeset prvog oktobra je poslat zahtev."], n: "je вторым после первой группы. Дата dvadeset prvog oktobra — одна группа." },
  { s: 4, k: "order", ru: "У нас большая квартира.", a: ["Imamo veliki stan.", "Veliki stan imamo."], n: "Прилагательное перед существительным, как в русском: veliki stan." },

  // --- 5: напиши сам ---
  { s: 5, k: "type", ru: "Мне холодно.", a: ["Hladno mi je.", "Meni je hladno."], g: { mi: ["P", "мне"] }, n: "В цепочке коротких слов сначала дательный падеж (mi), а форма je замыкает цепочку: Hladno mi je (или с полной формой: Meni je hladno)." },
  { s: 5, k: "type", h: "zvati → zovem", ru: "Завтра я ему позвоню.", a: ["Sutra ga zovem.", "Zovem ga sutra."], n: "В сербском «звонить кому-то» требует винительного падежа (кого? — ga). Короткое слово ga стоит на втором месте: Sutra ga zovem." },
  { s: 5, k: "type", ru: "Мы уже в квартире.", a: ["Već smo u stanu.", "Mi smo već u stanu.", "U stanu smo već."], n: "Короткая форма smo всегда занимает второе место: Već smo u stanu или Mi smo već u stanu." },
  { s: 5, k: "type", h: "ovaj ugovor", ru: "Мне не нравится этот договор.", a: ["Ne sviđa mi se ovaj ugovor.", "Ovaj ugovor mi se ne sviđa.", "Meni se ne sviđa ovaj ugovor."], g: { mi: ["P", "мне"] }, n: "Отрицание ne идёт слитно в одну группу с глаголом (Ne sviđa), а цепочка mi se встаёт сразу после неё: Ne sviđa mi se ovaj ugovor." },
  { s: 5, k: "type", ru: "Тебе нравится квартира?", a: ["Da li ti se sviđa stan?", "Sviđa li ti se stan?", "Da li se tebi sviđa stan?"], g: { ti: ["P", "тебе"] }, n: "После Da li идут короткие слова по порядку — сначала кому (ti), потом se: Da li ti se sviđa stan?" },
  { s: 5, k: "type", ru: "Где ключи?", a: ["Gde su ključevi?"], n: "Короткая форма su встаёт на второе место сразу после вопросительного слова: Gde su ključevi?" }
] };
