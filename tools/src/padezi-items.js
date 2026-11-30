// Source for the cases quiz (personal pronouns in every case, questions kome? koga? s kim? o kome?).
// Same item format as brojevi-items.js; h = pronoun hint, g = gloss override for the breakdown.
const GL = {
  dat: { meni: "мне", mi: "мне", tebi: "тебе", ti: "тебе", njemu: "ему", mu: "ему", njoj: "ей", joj: "ей", nama: "нам", nam: "нам", vama: "вам", vam: "вам", njima: "им", im: "им" },
  gen: { mene: "меня", me: "меня", tebe: "тебя", te: "тебя", njega: "него, его", ga: "его", nje: "неё, её", je: "её", nas: "нас", vas: "вас", njih: "них, их", ih: "их" },
  acc: { mene: "меня", me: "меня", tebe: "тебя", te: "тебя", njega: "его", ga: "его", nju: "её", je: "её", nas: "нас", vas: "вас", njih: "их", ih: "их" },
  ins: { mnom: "мной", tobom: "тобой", njim: "ним", njom: "ней", nama: "нами", vama: "вами", njima: "ними" },
  lok: { meni: "мне (обо мне)", tebi: "тебе (о тебе)", njemu: "нём", njoj: "ней", nama: "нас (о нас)", vama: "вас (о вас)", njima: "них" }
};
const CASE = {
  dat: "кому? → дательный (dativ)", gen: "кого? чего? → родительный (genitiv)", acc: "кого? что? → винительный (akuzativ)",
  ins: "с кем? чем? → творительный (instrumental)", lok: "о ком? о чём? → местный (lokativ)"
};
const STG = { dat: 1, gen: 2, acc: 3, ins: 4, lok: 5 };
const x = c => (h, t, a, o, ru, n) => ({ s: STG[c], h, t, a, o, ru, n: `Вопрос: ${CASE[c]}. ${n || ""}`.trim(), g: { [a.toLowerCase()]: ["P", GL[c][a.toLowerCase()]] } });
const d = x("dat"), gn = x("gen"), ac = x("acc"), ins = x("ins"), lk = x("lok");
const q = (t, a, o, ru, n) => ({ s: 6, t, a, o, ru, n });
const p = (ru, o, n, g) => ({ s: 7, k: "pick", q: "Как правильно?", ru, o, ai: 0, n, g });

const items = [
  // --- 1: дательный, кому? ---
  d("ja", "Sviđa ___ se stan.", "mi", ["mi", "me", "mnom"], "Мне нравится квартира.", "Нравится кому? Мне. Без нажима, на втором месте: краткая mi."),
  d("ja", "___ je hladno.", "Meni", ["Meni", "Mene", "Mi"], "Мне холодно.", "Первой в предложении краткая форма стоять не может, поэтому полная: Meni je hladno. Без нажима скажут Hladno mi je."),
  d("ja", "Treba ___ pomoć.", "mi", ["mi", "me", "mnom"], "Мне нужна помощь.", "Нужна кому? Мне: краткая mi на втором месте."),
  d("mi", "Dajte ___ račun, molim vas.", "nam", ["nam", "nas", "nama"], "Дайте нам счёт, пожалуйста.", "Дайте кому? Нам: nam."),
  d("ti", "Šaljem ___ poruku.", "ti", ["ti", "te", "tebe"], "Я отправляю тебе сообщение.", "Отправляю кому? Тебе: tebi / ti. Не путай с te, это «тебя»."),
  d("ti", "___ je lako!", "Tebi", ["Tebi", "Ti", "Tebe"], "Тебе легко!", "Первой в предложении стоит только полная форма: Tebi."),
  d("on", "Kažem ___ istinu.", "mu", ["mu", "ga", "njim"], "Я говорю ему правду.", "Говорю кому? Ему: njemu / mu. ga — это «его» (кого?)."),
  d("ona", "Pišem ___ pismo.", "joj", ["joj", "je", "nju"], "Я пишу ей письмо.", "Пишу кому? Ей: njoj / joj."),
  d("ona", "Idem ka ___.", "njoj", ["njoj", "joj", "nju"], "Я иду к ней.", "ka (к) требует дательного. После предлога только полная форма: ka njoj."),
  d("ono", "Dete je gladno. Dajem ___ hleb.", "mu", ["mu", "ga", "njim"], "Ребёнок голодный. Я даю ему хлеб.", "ono (dete) склоняется как on: njemu / mu."),
  d("mi", "Stanodavac ___ šalje račun.", "nam", ["nam", "nas", "nama"], "Хозяин квартиры присылает нам счёт.", "Присылает кому? Нам: nama / nam. Без нажима: краткая nam."),
  d("mi", "___ je ovde lepo.", "Nama", ["Nama", "Nam", "Nas"], "Нам здесь хорошо.", "В начале предложения полная форма: Nama."),
  d("vi", "Hvala ___!", "vam", ["vam", "vas", "vi"], "Спасибо вам!", "Спасибо кому? Вам: vama / vam. А «Molim vas» (пожалуйста) — винительный: прошу кого? вас."),
  d("vi", "Kako ___ mogu pomoći?", "vam", ["vam", "vas", "vi"], "Чем я могу вам помочь?", "Помочь кому? Вам. Краткая vam встаёт сразу после первого слова."),
  d("vi", "Pišem ___, a ne njemu.", "vama", ["vama", "vam", "vas"], "Я пишу вам, а не ему.", "Когда сравниваем (вам, а не ему), нужна полная форма с нажимом: vama."),
  d("oni", "Banka ___ šalje poruke.", "im", ["im", "ih", "njih"], "Банк присылает им сообщения.", "Присылает кому? Им: njima / im. ih — это «их» (кого?)."),
  d("oni", "Idem ka ___.", "njima", ["njima", "im", "njih"], "Я иду к ним.", "После предлога ka полная форма: ka njima."),
  d("ti", "Gde ___ je sestra?", "ti", ["ti", "te", "tvoja"], "Где твоя сестра?", "Разговорный «дательный принадлежности»: вместо «Gde je tvoja sestra?» сербы очень часто ставят краткое дательное местоимение перед je: <b>Gde ti je sestra?</b> (букв. «Где тебе есть сестра?»)."),
  d("ja", "Stan ___ je blizu centra.", "mi", ["mi", "me", "moj"], "Моя квартира близко от центра.", "Дательный принадлежности: <b>Stan mi je blizu centra</b> = Moj stan je blizu centra (букв. «Квартира мне есть близко от центра»)."),
  d("vi", "Kako ___ je porodica?", "vam", ["vam", "vas", "vaša"], "Как ваша семья?", "Дательный принадлежности: <b>Kako vam je porodica?</b> (= Как ваша семья?). Краткое vam стоит перед je."),

  // --- 2: родительный, кого? чего? ---
  gn("ja", "Nema ___ kući.", "me", ["me", "mi", "meni"], "Меня нет дома.", "Нет кого? Меня: mene / me."),
  gn("ja", "Kod ___ je toplo.", "mene", ["mene", "meni", "me"], "У меня тепло.", "kod (у) требует родительного. После предлога полная форма: kod mene."),
  gn("ti", "Ovo pismo je od ___?", "tebe", ["tebe", "tebi", "te"], "Это письмо от тебя?", "od (от) + родительный: od tebe."),
  gn("ti", "Bez ___ mi je dosadno.", "tebe", ["tebe", "tebi", "tobom"], "Без тебя мне скучно.", "bez (без) + родительный: bez tebe."),
  gn("on", "Nema ___.", "ga", ["ga", "mu", "njim"], "Его нет.", "Нет кого? Его: njega / ga."),
  gn("on", "Ključ je kod ___.", "njega", ["njega", "njemu", "njim"], "Ключ у него.", "kod + родительный, после предлога полная форма: kod njega."),
  gn("ona", "Ključ je kod ___.", "nje", ["nje", "njoj", "nju"], "Ключ у неё.", "Три похожие формы: nje (у неё, родительный), nju (её, винительный), njoj (ей, дательный)."),
  gn("ona", "Nema ___ danas.", "je", ["je", "joj", "njoj"], "Её сегодня нет.", "Здесь je — это не «есть», а краткое «её»."),
  gn("ono", "Ne idi bez ___!", "njega", ["njega", "njemu", "njim"], "Не уходи без него!", "bez + родительный: bez njega."),
  gn("mi", "Kod ___ je lepo.", "nas", ["nas", "nama", "nam"], "У нас хорошо.", "kod + родительный: kod nas."),
  gn("vi", "Kod ___ je toplo?", "vas", ["vas", "vama", "vam"], "У вас тепло?", "kod + родительный: kod vas."),
  gn("oni", "Nema ___.", "ih", ["ih", "im", "njima"], "Их нет.", "Нет кого? Их: njih / ih."),
  gn("oni", "Kod ___ je velik stan.", "njih", ["njih", "njima", "ih"], "У них большая квартира.", "kod + родительный, полная форма: kod njih."),

  // --- 3: винительный, кого? что? ---
  ac("ja", "Čujete li ___?", "me", ["me", "mi", "meni"], "Вы меня слышите?", "Слышите кого? Меня: mene / me. mi — это «мне»."),
  ac("ja", "Ovo je za ___?", "mene", ["mene", "meni", "me"], "Это для меня?", "za (для) требует винительного. После предлога полная: za mene."),
  ac("ti", "Volim ___.", "te", ["te", "ti", "tebi"], "Я тебя люблю.", "Люблю кого? Тебя: tebe / te. ti — это «тебе»."),
  ac("ti", "Zovem ___, a ne njega.", "tebe", ["tebe", "tebi", "te"], "Я зову тебя, а не его.", "Сравниваем, поэтому полная форма: tebe."),
  ac("on", "Znaš li ___?", "ga", ["ga", "mu", "njemu"], "Ты его знаешь?", "Знаешь кого? Его: njega / ga."),
  ac("ona", "Vidim ___.", "je", ["je", "joj", "njoj"], "Я её вижу.", "Вижу кого? Её: nju / je. Иногда вместо je говорят ju, чтобы не было двух je подряд: Video ju je (Он её видел)."),
  ac("ona", "Čekam ___, a ne tebe.", "nju", ["nju", "nje", "njoj"], "Я жду её, а не тебя.", "С нажимом полная форма. В винительном nju, а в родительном nje."),
  ac("ono", "Dete plače. Uzmi ___!", "ga", ["ga", "mu", "njim"], "Ребёнок плачет. Возьми его!", "Возьми кого? Его: ga."),
  ac("mi", "Čekaju ___.", "nas", ["nas", "nam", "nama"], "Нас ждут.", "Ждут кого? Нас."),
  ac("vi", "Molim ___!", "vas", ["vas", "vam", "vama"], "Прошу вас! (Пожалуйста!)", "Molim vas дословно «прошу вас»: прошу кого? Вас."),
  ac("oni", "Znam ___.", "ih", ["ih", "im", "njima"], "Я их знаю.", "Знаю кого? Их: njih / ih."),
  ac("oni", "Čekam ___, a ne vas.", "njih", ["njih", "njima", "ih"], "Я жду их, а не вас.", "Сравниваем, поэтому полная форма: njih."),

  // --- 4: творительный, с кем? ---
  ins("ja", "Ideš li sa ___?", "mnom", ["mnom", "mene", "meni"], "Ты идёшь со мной?", "sa (с) + творительный. Запомни целиком: sa mnom (со мной)."),
  ins("ti", "Idem sa ___.", "tobom", ["tobom", "tebe", "tebi"], "Я иду с тобой.", "sa + творительный: sa tobom, как русское «с тобой»."),
  ins("on", "Radim sa ___.", "njim", ["njim", "njega", "njemu"], "Я работаю с ним.", "sa + творительный: sa njim."),
  ins("ona", "Pričam sa ___.", "njom", ["njom", "njoj", "nju"], "Я разговариваю с ней.", "njom (с ней) и njoj (ей, о ней) отличаются одной буквой."),
  ins("ono", "Šetam sa ___.", "njim", ["njim", "njega", "njemu"], "Я гуляю с ним (с ребёнком).", "ono склоняется как on: sa njim."),
  ins("mi", "Idite sa ___!", "nama", ["nama", "nas", "nam"], "Идите с нами!", "nama в творительном такая же, как в дательном."),
  ins("vi", "Želim da pričam sa ___.", "vama", ["vama", "vas", "vam"], "Я хочу поговорить с вами.", "sa + творительный: sa vama."),
  ins("oni", "Živim sa ___.", "njima", ["njima", "njih", "im"], "Я живу с ними.", "sa + творительный: sa njima."),

  // --- 5: местный, о ком? ---
  lk("ja", "Priča o ___.", "meni", ["meni", "mene", "mnom"], "Он говорит обо мне.", "o (о) + местный. Форма как полная в дательном: meni."),
  lk("ti", "Sve znam o ___.", "tebi", ["tebi", "tebe", "tobom"], "Я всё знаю о тебе.", "o + местный: o tebi."),
  lk("on", "Čuo sam o ___.", "njemu", ["njemu", "njega", "njim"], "Я слышал о нём.", "o + местный: o njemu."),
  lk("ona", "Pričamo o ___.", "njoj", ["njoj", "nje", "njom"], "Мы говорим о ней.", "o + местный: o njoj."),
  lk("ono", "Brinem o ___.", "njemu", ["njemu", "njega", "njim"], "Я забочусь о нём (о ребёнке).", "brinuti o (заботиться о) + местный."),
  lk("mi", "Šta mislite o ___?", "nama", ["nama", "nas", "nam"], "Что вы думаете о нас?", "o + местный: o nama. По-русски «о нас», а по-сербски nama."),
  lk("vi", "Čuo sam mnogo o ___.", "vama", ["vama", "vas", "vam"], "Я много слышал о вас.", "o + местный: o vama."),
  lk("oni", "Pišem o ___.", "njima", ["njima", "njih", "ih"], "Я пишу о них.", "o + местный: o njima."),

  // --- 6: какой вопрос задать? ---
  q("___ pišeš pismo? — Mami.", "Kome", ["Kome", "Koga", "S kim", "O kome"], "Кому ты пишешь письмо? — Маме.", "Маме — дательный падеж, вопрос kome? (кому?)."),
  q("___ čekaš? — Sestru.", "Koga", ["Koga", "Kome", "S kim", "Ko"], "Кого ты ждёшь? — Сестру.", "Ждать кого? Винительный: koga? (кого?)."),
  q("___ čitaš? — Knjigu.", "Šta", ["Šta", "Koga", "Čemu", "Ko"], "Что ты читаешь? — Книгу.", "О предмете в винительном спрашиваем šta? (что?)."),
  q("___ ideš u grad? — Sa prijateljem.", "S kim", ["S kim", "Koga", "Kome", "O kome"], "С кем ты идёшь в город? — С другом.", "sa + творительный: s kim? (с кем?)."),
  q("___ pričate? — O komšiji.", "O kome", ["O kome", "O čemu", "Kome", "Koga"], "О ком вы говорите? — О соседе.", "О человеке: o kome? (о ком?)."),
  q("___ pričate? — O filmu.", "O čemu", ["O čemu", "O kome", "Šta", "Čemu"], "О чём вы говорите? — О фильме.", "О предмете: o čemu? (о чём?)."),
  q("___ radi u banci? — Moj brat.", "Ko", ["Ko", "Koga", "Kome", "Šta"], "Кто работает в банке? — Мой брат.", "Именительный падеж: ko? (кто?)."),
  q("___ nema u frižideru? — Mleka.", "Čega", ["Čega", "Šta", "Koga", "Čemu"], "Чего нет в холодильнике? — Молока.", "Нет чего? Родительный: čega? (чего?)."),
  q("Kod ___ si bio? — Kod lekara.", "koga", ["koga", "kome", "kim", "ko"], "У кого ты был? — У врача.", "kod (у) + родительный: kod koga? (у кого?)."),
  q("___ se raduješ? — Odmoru.", "Čemu", ["Čemu", "Čega", "Šta", "Kome"], "Чему ты радуешься? — Отдыху.", "Радоваться чему? Дательный: čemu? (чему?)."),
  q("___ pišeš? — Olovkom.", "Čim", ["Čim", "Šta", "Čemu", "S kim"], "Чем ты пишешь? — Карандашом.", "Чем? (каким предметом) — творительный без предлога: čim?"),

  // --- 7: полная или краткая? ---
  p("Мне нравится квартира.", ["Sviđa mi se stan.", "Mi se sviđa stan.", "Sviđa se mi stan."], "Краткая mi не может стоять первой. Она идёт сразу после первого слова, перед se.", { mi: ["P", "мне"] }),
  p("Мне холодно.", ["Hladno mi je.", "Mi je hladno.", "Hladno je mi."], "mi и je — оба краткие слова. Они идут после первого слова, и mi раньше je.", { mi: ["P", "мне"] }),
  p("Я иду к тебе.", ["Idem ka tebi.", "Idem ka ti.", "Idem ti ka."], "После предлога только полная форма: ka tebi."),
  p("Я тебя люблю.", ["Volim te.", "Te volim.", "Volim ti."], "te — краткое «тебя», не может стоять первым. ti — это «тебе»."),
  p("Я вижу его, а не её.", ["Vidim njega, a ne nju.", "Vidim ga, a ne je.", "Ga vidim, a ne nju."], "Когда сравниваем, нужен нажим, значит полные формы: njega, nju."),
  p("Дай ему ключ!", ["Daj mu ključ!", "Daj ga ključ!", "Mu daj ključ!"], "Дай кому? Ему: mu. ga — это «его»."),
  p("Ты идёшь со мной?", ["Ideš li sa mnom?", "Ideš li sa mi?", "Ideš li sa mene?"], "sa + творительный: sa mnom."),
  p("Я ни с кем не разговариваю.", ["Ni sa kim ne razgovaram.", "Sa nikim ne razgovaram.", "Nikim ne razgovaram."], "Отрицательное местоимение niko с предлогом sa разрывается на три слова: <b>ni sa kim</b> (как и в русском «ни с кем»). И перед глаголом остаётся второе отрицание ne."),
  p("Мы ни о чём не знаем.", ["Ni o čemu ne znamo.", "O ničemu ne znamo.", "Ništa o čemu ne znamo."], "С предлогом o местоимение ništa разрывается: <b>ni o čemu</b> (ни о чём), а о человеке — <b>ni o kome</b> (ни о ком)."),
  p("Я ни от кого не жду помощи.", ["Ni od koga ne čekam pomoć.", "Od nikoga ne čekam pomoć.", "Ni koga od ne čekam pomoć."], "С предлогом od местоимение niko разрывается: <b>ni od koga</b> (ни от кого)."),

  // --- 8: напиши сам ---
  { s: 8, k: "type", ru: "Он пишет мне сообщение.", a: ["On mi piše poruku.", "Piše mi poruku.", "On piše poruku meni.", "Meni on piše poruku."], g: { mi: ["P", "мне"] }, n: "Кому? — краткая форма дательного падежа от ja — mi (на втором месте): On mi piše poruku." },
  { s: 8, k: "type", h: "paket", ru: "У меня есть посылка для тебя.", a: ["Imam paket za tebe.", "Ja imam paket za tebe."], n: "После предлога za (для) используется только полная форма винительного падежа: za tebe." },
  { s: 8, k: "type", h: "ispred zgrade", ru: "Хозяин ждёт нас перед зданием.", a: ["Gazda nas čeka ispred zgrade.", "Ispred zgrade nas čeka gazda.", "Gazda čeka nas ispred zgrade."], n: "Кого? — краткая форма винительного падежа от mi — nas (стоит на втором месте): Gazda nas čeka ispred zgrade." },
  { s: 8, k: "type", ru: "Ты идёшь со мной?", a: ["Ideš li sa mnom?", "Da li ideš sa mnom?", "Da li ti ideš sa mnom?"], n: "С кем? — творительный падеж от ja с предлогом sa: sa mnom." },
  { s: 8, k: "type", h: "pričati", ru: "Мы говорим о них.", a: ["Mi pričamo o njima.", "Pričamo o njima."], n: "О ком? — местный падеж от oni после предлога o: o njima." },
  { s: 8, k: "type", ru: "Кого ты ждёшь?", a: ["Koga čekaš?", "Koga ti čekaš?"], n: "Вопрос винительного падежа для одушевлённых («кого?») — Koga: Koga čekaš?" }
];
module.exports = { STAGES: { 1: "Дательный: кому?", 2: "Родительный: кого? чего?", 3: "Винительный: кого? что?", 4: "Творительный: с кем?", 5: "Местный: о ком?", 6: "Какой вопрос задать?", 7: "Полная или краткая?", 8: "Напиши сам" }, ITEMS: items };
