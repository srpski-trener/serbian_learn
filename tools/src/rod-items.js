// Source for the gender and endings quiz (Govori srpski 1, lesson 1). Same item format as brojevi-items.js; h = pronoun hint.
const G = ["On", "Ona", "Ono"];
const M = { ja: ["moj", "moja", "moje"], ti: ["tvoj", "tvoja", "tvoje"], mi: ["naš", "naša", "naše"], vi: ["vaš", "vaša", "vaše"] };
const g = (word, a, n) => ({ s: 1, t: `Ovo je ${word}. ___ je ovde.`, a, o: G, ru: "", n });
const p = (h, t, i, ru, n) => ({ s: 2, h, t, a: M[h][i], o: M[h], ru, n });
const pl = (sg, a, o, ru, n, st = 3) => ({ s: st, t: `Ovo je ${sg}, a ovo su ___.`, a, o, ru, n });
const f = (t, a, o, ru, n) => ({ s: 5, t, a, o, ru, n });
const GL = { prodavnica: "магазин", banka: "банк", pijaca: "рынок", kuća: "дом", stan: "квартира", krevet: "кровать", dete: "ребёнок", sto: "стол", stolica: "стул", torba: "сумка", udžbenik: "учебник", olovka: "карандаш", ranac: "рюкзак", tabla: "доска", sat: "часы", lampa: "лампа", ključ: "ключ", učionica: "класс (комната)", "đak": "школьник", mesto: "место", ime: "имя", prezime: "фамилия", slovo: "буква", posao: "работа", "reč": "слово", stvar: "вещь", so: "соль", "komšija": "сосед", kolega: "коллега", taksi: "такси", sveska: "тетрадь", more: "море", telefon: "телефон", knjiga: "книга", selo: "деревня" };
const ruG = w => `Это ${GL[w]}. Он(а) здесь.`;
const items = [
  // --- 1: какого рода? ---
  g("sto", "On", "sto мужского рода, хотя кончается на -o (как posao). Мн. число stolovi."),
  g("telefon", "On", "Кончается на согласный, значит мужской род."),
  g("udžbenik", "On", "udžbenik кончается на согласный, мужской род."),
  g("ranac", "On", "ranac (рюкзак) на согласный, мужской род."),
  g("ključ", "On", "ključ на согласный, мужской род, как и в русском."),
  g("stolica", "Ona", "stolica (стул) кончается на -a, значит женский род. В русском «стул» мужского, тут легко ошибиться."),
  g("olovka", "Ona", "olovka (карандаш) на -a, женский род. В русском «карандаш» мужского рода."),
  g("tabla", "Ona", "tabla на -a, женский род."),
  g("učionica", "Ona", "učionica на -a, женский род."),
  g("mesto", "Ono", "mesto на -o, средний род."),
  g("slovo", "Ono", "slovo (буква) на -o, средний род."),
  g("ime", "Ono", "ime на -e, средний род, как русское «имя»."),
  g("prezime", "Ono", "prezime (фамилия) на -e, средний род. В русском «фамилия» женского рода."),
  g("more", "Ono", "more на -e, средний род."),
  g("posao", "On", "Исключение: posao кончается на -o, но мужского рода (мн. число poslovi). Так же sto (stolovi)."),
  g("komšija", "On", "Исключение: komšija кончается на -a, но это мужчина, поэтому мужской род. Так же kolega, sudija."),
  g("kolega", "On", "kolega на -a, но обозначает мужчину, поэтому мужской род, как русское «коллега» про мужчину."),
  g("taksi", "On", ""),
  g("reč", "Ona", "Исключение: reč (слово) кончается на согласный, но женского рода. Как в русском «речь», «ночь»."),
  g("stvar", "Ona", "stvar (вещь) на согласный, но женского рода, как русское «вещь»."),
  g("so", "Ona", "Исключение: so (соль) кончается на -o, но женского рода, как русское «соль»."),
  g("prodavnica", "Ona", "prodavnica (магазин) на -a, значит женский род. В русском «магазин» мужского рода, а в сербском смотрим только на окончание. Поэтому moja prodavnica, u prodavnici (в магазине)."),
  g("banka", "Ona", "banka (банк) на -a, женский род, хотя русский «банк» мужской. Где? — u banci (k меняется на c)."),
  g("pijaca", "Ona", "pijaca (рынок) на -a, женский род. В русском «рынок» мужского рода."),
  g("kuća", "Ona", "kuća (дом) на -a, женский род. В русском «дом» мужского рода: moja kuća (мой дом)."),
  g("stan", "On", "stan (квартира) на согласный, мужской род, хотя русская «квартира» женская: moj stan, u stanu."),
  g("krevet", "On", "krevet (кровать) на согласный, мужской род. В русском «кровать» женского рода."),
  g("dete", "Ono", "dete (ребёнок) на -e, средний род, хотя по-русски «ребёнок» мужского рода: moje dete (мой ребёнок)."),

  // --- 2: moj, tvoj, naš, vaš ---
  p("ja", "Ovo je ___ torba.", 1, "Это моя сумка.", "torba женского рода, поэтому moja."),
  p("ja", "Ovo je ___ telefon.", 0, "Это мой телефон.", "telefon мужского рода: moj."),
  p("ja", "Ovo je ___ mesto.", 2, "Это моё место.", "mesto среднего рода: moje."),
  p("ja", "Ovo nije ___ ime.", 2, "Это не моё имя.", "ime среднего рода: moje ime."),
  p("ja", "Ovo je ___ posao.", 0, "Это моя работа.", "posao мужского рода (хоть и на -o): moj posao. В русском «работа» женского рода."),
  p("ti", "Gde je ___ sveska?", 1, "Где твоя тетрадь?", "sveska женского рода: tvoja."),
  p("ti", "Gde je ___ ključ?", 0, "Где твой ключ?", "ključ мужского рода: tvoj."),
  p("ti", "Kako je ___ prezime?", 2, "Какая у тебя фамилия?", "prezime среднего рода: tvoje. В русском «фамилия» женского рода."),
  p("ti", "Da li je ovo ___ olovka?", 1, "Это твой карандаш?", "olovka женского рода: tvoja. В русском «карандаш» мужского."),
  p("mi", "Ovo je ___ učionica.", 1, "Это наш класс.", "učionica женского рода: naša."),
  p("mi", "Ovo je ___ komšija.", 0, "Это наш сосед.", "komšija мужского рода (хоть и на -a): naš komšija."),
  p("mi", "Ovo je ___ selo.", 2, "Это наша деревня.", "selo среднего рода: naše. В русском «деревня» женского."),
  p("mi", "Gde je ___ profesor?", 0, "Где наш преподаватель?", "profesor мужского рода: naš."),
  p("vi", "Da li je ovo ___ ranac?", 0, "Это ваш рюкзак?", "ranac мужского рода: vaš."),
  p("vi", "Kako je ___ ime?", 2, "Как ваше имя?", "ime среднего рода: vaše."),
  p("vi", "Ovo je ___ reč.", 1, "Это ваше слово.", "reč женского рода (хоть и на согласный): vaša."),
  p("vi", "Da li je ovo ___ kolega?", 0, "Это ваш коллега?", "kolega мужского рода: vaš."),
  { s: 2, t: "Ovo je moja kuća. ___ kuća je velika.", a: "Ova", o: ["Ova", "Ovo", "Ovaj"], ru: "Это мой дом. Этот дом большой.", n: "Когда просто указываем «Это…» перед je — всегда неизменяемое <b>Ovo je…</b> (или To je…). А когда слово «этот/эта» стоит прямо перед существительным, оно согласуется по роду: kuća (жен. род) → <b>Ova kuća</b>." },
  { s: 2, t: "Ovo je moj stan. ___ stan je skup.", a: "Ovaj", o: ["Ovaj", "Ova", "Ovo"], ru: "Это моя квартира. Эта квартира дорогая.", n: "Перед je — неизменяемое <b>Ovo je</b>, а перед существительным stan (муж. род) — <b>Ovaj stan</b>." },
  { s: 2, t: "To su moja mesta. ___ mesta su zauzeta.", a: "Ta", o: ["Ta", "To", "Te"], ru: "То мои места. Те места заняты.", n: "Перед su — неизменяемое <b>To su…</b>, а перед существительным mesta (средний род мн. числа, от mesto) — <b>Ta mesta</b> (taj / ta / to → мн. ч. ti / te / ta)." },
  { s: 2, t: "___ zgrada tamo je banka.", a: "Ona", o: ["Ona", "Onaj", "Ono"], ru: "То здание там — банк.", n: "Про предмет вдалеке («тот, та, то там») говорят <b>onaj / ona / ono</b>. zgrada женского рода → <b>Ona zgrada</b>." },

  // --- 3: множественное, мужской род (правила с урока 20.10); 4: женский и средний ---
  pl("student", "studenti", ["studenti", "studente", "studentovi"], "Это студент, а это студенты.", "Мужской род: -i. student → studenti."),
  pl("stranac", "stranci", ["stranci", "stranaci", "strance"], "Это иностранец, а это иностранцы.", "-ac теряет a: stranac → stranci (как русское «иностранец → иностранцы»)."),
  pl("učenik", "učenici", ["učenici", "učeniki", "učenike"], "Это ученик, а это ученики.", "Перед -i буква k становится c: učenik → učenici. Так же g → z (dijalog → dijalozi), h → s (orah → orasi)."),
  pl("dijalog", "dijalozi", ["dijalozi", "dijalogi", "dijalogovi"], "Это диалог, а это диалоги.", "Перед -i буква g становится z: dijalog → dijalozi."),
  pl("grad", "gradovi", ["gradovi", "gradi", "grade"], "Это город, а это города.", "Короткие слова мужского рода (один слог) получают -ovi: grad → gradovi, sto → stolovi."),
  pl("sto", "stolovi", ["stolovi", "stoovi", "stoli"], "Это стол, а это столы.", "sto → stolovi: возвращается l, и как у короткого слова -ovi."),
  pl("broj", "brojevi", ["brojevi", "brojovi", "broji"], "Это номер, а это номера.", "После j, lj, nj, č, ć, đ, ž, dž, š вместо -ovi пишут -evi: broj → brojevi, ključ → ključevi."),
  pl("ključ", "ključevi", ["ključevi", "ključovi", "ključi"], "Это ключ, а это ключи.", "После č: -evi, ključ → ključevi."),
  pl("dan", "dani", ["dani", "danovi", "dane"], "Это день, а это дни.", "Исключения без -ovi: dan → dani, đak → đaci."),
  pl("đak", "đaci", ["đaci", "đakovi", "đaki"], "Это школьник, а это школьники.", "Исключение: đak → đaci (без -ovi, и k → c)."),
  pl("komšija", "komšije", ["komšije", "komšiji", "komšija"], "Это сосед, а это соседи.", "Мужской род на -a во множественном как женский: komšija → komšije."),
  pl("turista", "turisti", ["turisti", "turiste", "turistovi"], "Это турист, а это туристы.", "Исключение: turista → turisti (на -ista получают -i)."),
  pl("telefon", "telefoni", ["telefoni", "telefonovi", "telefone"], "Это телефон, а это телефоны.", "Обычное правило мужского рода: -i. telefon → telefoni, kompjuter → kompjuteri."),
  pl("kompjuter", "kompjuteri", ["kompjuteri", "kompjuterovi", "kompjutere"], "Это компьютер, а это компьютеры.", "Слово длиннее одного слога: просто -i."),
  pl("trg", "trgovi", ["trgovi", "trgi", "trzi"], "Это площадь, а это площади.", "trg — один слог (r здесь как гласная), поэтому -ovi: trgovi."),
  pl("most", "mostovi", ["mostovi", "mosti", "mostevi"], "Это мост, а это мосты.", "Один слог: -ovi. most → mostovi."),
  pl("posao", "poslovi", ["poslovi", "posaovi", "posli"], "Это работа, а это работы (дела).", "posao → poslovi: a выпадает, o возвращается в l (posl-), и -ovi."),
  pl("miš", "miševi", ["miševi", "mišovi", "miši"], "Это мышь, а это мыши.", "Один слог и в конце š: не -ovi, а -evi. miš → miševi."),
  pl("nož", "noževi", ["noževi", "nožovi", "noži"], "Это нож, а это ножи.", "Один слог и в конце ž: -evi. nož → noževi."),
  pl("kolega", "kolege", ["kolege", "kolegi", "kolegovi"], "Это коллега, а это коллеги.", "Мужской род на -a меняется как женский: kolega → kolege, tata → tate."),
  pl("tata", "tate", ["tate", "tati", "tatovi"], "Это папа, а это папы.", "Мужской род на -a: как женский, -e. tata → tate, deda → dede."),
  pl("deda", "dede", ["dede", "dedi", "dedovi"], "Это дедушка, а это дедушки.", "deda → dede, как tata → tate."),
  pl("ministar", "ministri", ["ministri", "ministari", "ministrovi"], "Это министр, а это министры.", "Если перед последней буквой стоит a, она выпадает: ministar → ministri, sastanak → sastanci."),
  pl("sastanak", "sastanci", ["sastanci", "sastanaki", "sastanki"], "Это встреча, а это встречи.", "Два правила сразу: a выпадает (sastank-), а k перед i становится c: sastanci."),
  pl("orah", "orasi", ["orasi", "orahi", "orahovi"], "Это орех, а это орехи.", "h перед i становится s: orah → orasi."),
  pl("sat", "sati", ["sati", "sate", "satove"], "Это час, а это часы.", "Исключение из правила одного слога: sat (час) → sati. А satovi значит «часы» как предмет (на руке, на стене)."),
  pl("ulica", "ulice", ["ulice", "ulici", "ulica"], "Это улица, а это улицы.", "Женский род на -a: -e. ulica → ulice.", 4),
  pl("torba", "torbe", ["torbe", "torbi", "torbovi"], "Это сумка, а это сумки.", "Женский род на -a: -e. torba → torbe.", 4),
  pl("stvar", "stvari", ["stvari", "stvare", "stvarovi"], "Это вещь, а это вещи.", "Женский род на согласный: -i. stvar → stvari, reč → reči.", 4),
  pl("slovo", "slova", ["slova", "slovi", "slove"], "Это буква, а это буквы.", "Средний род: -a. slovo → slova, mesto → mesta.", 4),
  pl("ime", "imena", ["imena", "ima", "imeni"], "Это имя, а это имена.", "ime → imena, как в русском: имя → имена.", 4),
  pl("prezime", "prezimena", ["prezimena", "prezima", "prezime"], "Это фамилия, а это фамилии.", "prezime → prezimena, как ime → imena.", 4),

  pl("knjiga", "knjige", ["knjige", "knjigi", "knjiga"], "Это книга, а это книги.", "Женский род на -a: -e. knjiga → knjige.", 4),
  pl("stolica", "stolice", ["stolice", "stolici", "stolicovi"], "Это стул, а это стулья.", "stolica женского рода: -e.", 4),
  pl("reč", "reči", ["reči", "reče", "rečovi"], "Это слово, а это слова.", "Женский род на согласный: -i, как stvar → stvari.", 4),
  pl("mesto", "mesta", ["mesta", "mesti", "mestovi"], "Это место, а это места.", "Средний род на -o: -a.", 4),
  pl("selo", "sela", ["sela", "seli", "selovi"], "Это деревня, а это деревни.", "Средний род на -o: -a. selo → sela.", 4),
  pl("more", "mora", ["mora", "more", "mori"], "Это море, а это моря.", "Средний род на -e: тоже -a. more → mora.", 4),
  // --- 5: профессии: он и она ---
  f("Marko je lekar, a Ana je ___.", "lekarka", ["lekarka", "lekarkinja", "lekara"], "Марко врач, а Ана врач (женщина).", "Многие профессии на -ar, -or, -er получают -ka: lekar → lekarka, profesor → profesorka, programer → programerka."),
  f("On je profesor, a ona je ___.", "profesorka", ["profesorka", "profesorkinja", "profesora"], "Он преподаватель, а она преподавательница.", "profesor → profesorka."),
  f("On je učitelj, a ona je ___.", "učiteljica", ["učiteljica", "učiteljkinja", "učitelja"], "Он учитель, а она учительница.", "После j, č: -ica. učitelj → učiteljica, pevač → pevačica, vaspitač → vaspitačica."),
  f("On je konobar, a ona je ___.", "konobarica", ["konobarica", "konobarkinja", "konobara"], "Он официант, а она официантка.", "Исключение среди слов на -ar: konobar → konobarica, kuvar → kuvarica."),
  f("On je kuvar, a ona je ___.", "kuvarica", ["kuvarica", "kuvarkinja", "kuvara"], "Он повар, а она повариха.", "kuvar → kuvarica, как konobar → konobarica."),
  f("On je pevač, a ona je ___.", "pevačica", ["pevačica", "pevačka", "pevača"], "Он певец, а она певица.", "pevač → pevačica."),
  f("On je učenik, a ona je ___.", "učenica", ["učenica", "učenika", "učenikica"], "Он ученик, а она ученица.", "-ik → -ica: učenik → učenica, službenik → službenica."),
  f("On je službenik, a ona je ___.", "službenica", ["službenica", "službenika", "službenka"], "Он служащий, а она служащая.", "-ik → -ica: službenik → službenica."),
  f("On je student, a ona je ___.", "studentkinja", ["studentkinja", "studentka", "studentinica"], "Он студент, а она студентка.", "Запомни: student → studentkinja."),
  f("On je ekonomista, a ona je ___.", "ekonomistkinja", ["ekonomistkinja", "ekonomista", "ekonomistka"], "Он экономист, а она экономист (женщина).", "-ista → -istkinja: ekonomista → ekonomistkinja."),
  f("On je policajac, a ona je ___.", "policajka", ["policajka", "policajkinja", "policajaca"], "Он полицейский, а она полицейская.", "-ac выпадает: policajac → policajka."),
  f("On je moj komšija, a ona je moja ___.", "komšinica", ["komšinica", "komšija", "komšijka"], "Он мой сосед, а она моя соседка.", "komšija → komšinica."),
  f("On je moj kolega, a ona je moja ___.", "koleginica", ["koleginica", "kolega", "kolegika"], "Он мой коллега, а она моя коллега.", "kolega → koleginica."),
  f("On je programer, a ona je ___.", "programerka", ["programerka", "programerkinja", "programera"], "Он программист, а она программистка.", "programer → programerka."),
  f("On je penzioner, a ona je ___.", "penzionerka", ["penzionerka", "penzionerkinja", "penzionera"], "Он пенсионер, а она пенсионерка.", "penzioner → penzionerka.")
];
// fill the Russian line for gender items and fix one note
for (const q of items) if (q.s === 1) q.ru = ruG(q.t.match(/^Ovo je (\S+)\./)[1]).replace("Он(а)", { On: "Он", Ona: "Она", Ono: "Оно" }[q.a]);
items.find(q => q.t === "Ovo je taksi. ___ je ovde.").n = "Иностранные слова на -i и -u обычно мужского рода: taksi, intervju.";

// --- possessives in all persons and numbers (Naučimo srpski 1, "Prisvojne zamenice") and plural -> singular ---
const P3 = { ja: ["moj", "moja", "moje", "moji", "moje", "moja"], ti: ["tvoj", "tvoja", "tvoje", "tvoji", "tvoje", "tvoja"], on: ["njegov", "njegova", "njegovo", "njegovi", "njegove", "njegova"],
  ona: ["njen", "njena", "njeno", "njeni", "njene", "njena"], mi: ["naš", "naša", "naše", "naši", "naše", "naša"], vi: ["vaš", "vaša", "vaše", "vaši", "vaše", "vaša"], oni: ["njihov", "njihova", "njihovo", "njihovi", "njihove", "njihova"] };
P3.ono = P3.on; P3.one = P3.oni; P3.Vi = ["Vaš","Vaša","Vaše","Vaši","Vaše","Vaša"];
const KEY = { "m": 0, "f": 1, "n": 2, "mpl": 3, "fpl": 4, "npl": 5 };
const ROD = { m: "мужской род", f: "женский род", n: "средний род", mpl: "мн. число, мужской род", fpl: "мн. число, женский род", npl: "мн. число, средний род" };
const pp = (h, t, k, ru, extra) => {
  const f = P3[h], a = f[KEY[k]];
  const o = k.endsWith("pl") ? [f[3], f[4], f[5]] : [f[0], f[1], f[2]];
  return { s: "P", h, t, a, o, ru, n: `Здесь ${ROD[k]}, поэтому ${a}.` + (extra ? " " + extra : "") };
};
const ci = (t, a, ru, n) => ({ s: "P", t, a, o: ["Čiji", "Čija", "Čije"], ru, n });
const sg = (plural, a, o, ru, n) => ({ s: "S", t: `Ovo su ${plural}, a ovo je ___.`, a, o, ru, n });
items.push(
  pp("ja", "Ovo su ___ ključevi.", "mpl", "Это мои ключи.", "Во мн. числе: moji (муж.), moje (жен.), moja (ср.)."),
  pp("ja", "Ovo su ___ stvari.", "fpl", "Это мои вещи.", "stvari женского рода: moje."),
  pp("ja", "Ovo su ___ pisma.", "npl", "Это мои письма.", "pisma среднего рода (pismo): moja. Как и в ед. числе женского, но тут это мн. число среднего."),
  pp("ti", "Da li su ovo ___ knjige?", "fpl", "Это твои книги?"),
  pp("ti", "Da li su ovo ___ koferi?", "mpl", "Это твои чемоданы?"),
  pp("on", "Ovo je ___ stan.", "m", "Это его квартира.", "«Его» = njegov, и он меняется по роду предмета: njegov stan, njegova soba, njegovo ime."),
  pp("on", "Ovo je ___ soba.", "f", "Это его комната.", "Предмет (soba) женского рода, поэтому njegova, хотя хозяин мужчина. В русском «его» не меняется."),
  pp("on", "Ovo su ___ prijatelji.", "mpl", "Это его друзья."),
  pp("ona", "Ovo je ___ torba.", "f", "Это её сумка.", "«Её» = njen, njena, njeno: тоже по роду предмета."),
  pp("ona", "Ovo je ___ telefon.", "m", "Это её телефон.", "telefon мужского рода, поэтому njen, хотя хозяйка женщина."),
  pp("ona", "Ovo su ___ sestre.", "fpl", "Это её сёстры."),
  pp("ona", "Koje je ___ ime?", "n", "Как её имя?"),
  pp("mi", "Ovo su ___ sobe.", "fpl", "Это наши комнаты."),
  pp("mi", "To su ___ mesta.", "npl", "Это наши места."),
  pp("mi", "Ovo su ___ sokovi.", "mpl", "Это наши соки."),
  pp("vi", "Da li su ovo ___ drugarice?", "fpl", "Это ваши подруги?"),
  pp("vi", "Kakvo je ___ prezime?", "n", "Какая у вас фамилия?"),
  pp("vi", "Da li su ovo ___ računi?", "mpl", "Это ваши счета?"),
  pp("ono", "Ovo je dete, a ovo je ___ mama.", "f", "Это ребёнок, а это его мама.", "Для ono (dete, средний род) «его» то же, что для on: njegov, njegova, njegovo."),
  pp("ono", "Dete spava, a ovo su ___ igračke.", "fpl", "Ребёнок спит, а это его игрушки.", "ono → njegov, как у on; igračke женского рода мн. числа: njegove."),
  pp("one", "Ovo su Ana i Maja, a ovo je ___ stan.", "m", "Это Ана и Мая, а это их квартира.", "one (они, женщины) и ona (они, средний род) дают то же «их»: njihov, njihova, njihovo."),
  pp("one", "Studentkinje su ovde, a ovo su ___ knjige.", "fpl", "Студентки здесь, а это их книги.", "one → njihov; knjige женского рода мн. числа: njihove."),
  pp("Vi", "Koje je ___ ime?", "n", "Как Ваше имя? (вежливо)", "Вежливо к одному человеку: Vi, и местоимение пишут с большой буквы: Vaše ime, Vaša adresa, Vaš pasoš."),
  pp("Vi", "Da li je ovo ___ pasoš?", "m", "Это Ваш паспорт? (вежливо)", "Вежливое Vaš с большой буквы, как в письме или анкете."),
  pp("Vi", "Koja je ___ adresa?", "f", "Какой Ваш адрес? (вежливо)", "adresa женского рода: Vaša."),
  pp("ja", "Beograd je ___ grad.", "m", "Белград — мой город."),
  pp("ja", "Rusija je ___ zemlja.", "f", "Россия — моя страна."),
  pp("ti", "Da li je Novi Sad ___ grad?", "m", "Нови-Сад — твой город?"),
  pp("ti", "Da li je Ana ___ ime?", "n", "Ана — твоё имя?", "ime среднего рода (-e), поэтому tvoje."),
  pp("on", "Da li si ti ___ drug?", "m", "Ты его друг?"),
  pp("on", "Italija je ___ država.", "f", "Италия — его страна.", "država (государство, страна) женского рода."),
  pp("ona", "Da li je London ___ grad?", "m", "Лондон — её город?", "Хозяйка женщина, но grad мужского рода: njen."),
  pp("oni", "Ovo je ___ stan.", "m", "Это их квартира.", "«Их» = njihov, njihova, njihovo: тоже меняется по роду предмета."),
  pp("oni", "One su ___ drugarice.", "fpl", "Они их подруги."),
  pp("oni", "Ovo su ___ kola.", "npl", "Это их машина.", "kola (машина) в сербском — мн. число среднего рода: njihova kola, kola su nova."),
  ci("___ je ovo telefon?", "Čiji", "Чей это телефон?", "Čiji, čija, čije меняется по роду предмета: telefon мужского рода, поэтому čiji."),
  ci("___ je ovo torba?", "Čija", "Чья это сумка?", "torba женского рода: čija."),
  ci("___ je ovo pismo?", "Čije", "Чьё это письмо?", "pismo среднего рода: čije."),
  ci("___ su ovo ključevi?", "Čiji", "Чьи это ключи?", "Во мн. числе как у moji, moje, moja: мужской род čiji, женский čije, средний čija."),
  ci("___ su ovo knjige?", "Čije", "Чьи это книги?", "Мн. число женского рода: čije (как moje knjige)."),
  ci("___ su ovo kola?", "Čija", "Чья это машина?", "kola — мн. число среднего рода, поэтому čija (как moja kola)."),
  sg("parkovi", "park", ["park", "parkov", "parko"], "Это парки, а это парк.", "-ovi бывает только у слов из одного слога: park → parkovi. Значит, просто убираем -ovi."),
  sg("klubovi", "klub", ["klub", "klubov", "klubo"], "Это клубы, а это клуб.", "Убираем -ovi: klub."),
  sg("brojevi", "broj", ["broj", "brojev", "broje"], "Это номера, а это номер.", "Убираем -evi: broj."),
  sg("ministri", "ministar", ["ministar", "ministr", "minister"], "Это министры, а это министр.", "Во мн. числе a выпала, в ед. числе она возвращается: ministar."),
  sg("sastanci", "sastanak", ["sastanak", "sastanac", "sastank"], "Это встречи, а это встреча.", "Два шага назад: c → k и a возвращается: sastanak."),
  sg("jezici", "jezik", ["jezik", "jezic", "jezice"], "Это языки, а это язык.", "Перед -i было k → c, значит в ед. числе jezik."),
  sg("dijalozi", "dijalog", ["dijalog", "dijaloz", "dijaloza"], "Это диалоги, а это диалог.", "z перед -i был g: dijalog."),
  sg("turisti", "turista", ["turista", "turist", "turiste"], "Это туристы, а это турист.", "В сербском «турист» = turista, мужской род на -a."),
  sg("kolege", "kolega", ["kolega", "koleg", "kolege"], "Это коллеги, а это коллега.", "Мужской род на -a: kolege → kolega."),
  sg("ljudi", "čovek", ["čovek", "ljud", "ljudin"], "Это люди, а это человек.", "Особое слово, как в русском: čovek → ljudi."),
  sg("ulice", "ulica", ["ulica", "ulic", "ulico"], "Это улицы, а это улица.", "Женский род: -e → -a."),
  sg("imena", "ime", ["ime", "imen", "imeno"], "Это имена, а это имя.", "imena → ime, как имена → имя."),
  { s: 8, k: "type", ru: "Это мой ключ.", a: ["Ovo je moj ključ.", "To je moj ključ."], n: "ključ мужского рода (оканчивается на согласный), поэтому moj ključ." },
  { s: 8, k: "type", h: "kola", ru: "Моя машина новая.", a: ["Moja kola su nova."], n: "Слово kola (машина) в сербском — средний род множественного числа, поэтому Moja kola su nova." },
  { s: 8, k: "type", ru: "Чей это телефон?", a: ["Čiji je ovo telefon?", "Čiji je to telefon?"], n: "telefon мужского рода, поэтому вопросительное слово čiji (чей): Čiji je ovo telefon?" },
  { s: 8, k: "type", ru: "Марко и его сестра.", a: ["Marko i njegova sestra."], n: "«Его» = njegov, но окончание согласуется со словом sestra (жен. род): njegova sestra." },
  { s: 8, k: "type", ru: "Ана и её брат.", a: ["Ana i njen brat."], n: "«Её» = njen, и так как brat мужского рода, форма остаётся без окончания: njen brat." },
  { s: 8, k: "type", h: "učiteljica", ru: "Она учительница.", a: ["Ona je učiteljica.", "Učiteljica je."], n: "Женская форма от učitelj образуется с суффиксом -ica: Ona je učiteljica." }
);
const RENUM = { 1: 1, 2: 2, P: 3, 3: 4, 4: 5, S: 6, 5: 7, 8: 8 };
for (const q of items) q.s = RENUM[q.s];
module.exports = { STAGES: { 1: "Какого рода?", 2: "moj, tvoj, naš, vaš", 3: "Чей? njegov, njen, njihov, čiji", 4: "Мн. число: мужской род", 5: "Мн. число: женский и средний", 6: "Из мн. числа в ед.", 7: "Профессии: он и она", 8: "Напиши сам" }, ITEMS: items };
