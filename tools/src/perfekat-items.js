// Source for the past tense quiz (perfekat): sam/si/je + participle in -o/-la/-li, negation nisam,
// questions Da li si / Jesi li / Zar nisi, short answers Jesam / Nisam, irregular participles (išao, mogao…),
// short pronouns ga/je/ih (je -> ju after je) and se (je drops: vratio se).
// Same item format as futur-items.js: blank (t, a, o), pick (k "pick"), order (k "order"), type (k "type").
const JE = { je: ["P", "её"] };
const JU = { ju: ["P", "её (вместо je рядом с je)"] };
// all spellings of one answer: radio / radila
const both = (list, a, b) => list.flatMap(x => x.includes(a) ? [x, x.split(a).join(b)] : [x]);
module.exports = { STAGES: { 1: "sam, si, je…", 2: "Форма на -o / -la / -li", 3: "Без местоимения: radio sam", 4: "Не: nisam", 5: "Вопрос и ответ", 6: "Особые: išao, mogao", 7: "Его, её, их и se", 8: "Напиши сам" }, ITEMS: [
  // --- 1: sam, si, je, smo, ste, su ---
  { s: 1, t: "Ja ___ radio u banci.", a: "sam", o: ["sam", "si", "je", "su"], ru: "Я работал в банке.", n: "Подлежащее здесь местоимение <b>ja</b> (я), поэтому <b>sam</b>. Это то же «есмь», что в настоящем времени: ja sam radio — буквально «я есмь работал», как в древнерусском «работалъ есмь»." },
  { s: 1, t: "Ti ___ platio račun.", a: "si", o: ["si", "sam", "je", "ste"], ru: "Ты оплатил счёт.", n: "Подлежащее — местоимение <b>ti</b> (ты), значит <b>si</b> (еси). Формы: ja sam, ti si, on / ona / ono je, mi smo, vi ste, oni / one / ona su." },
  { s: 1, t: "Marko ___ došao kasno.", a: "je", o: ["je", "su", "si", "sam"], ru: "Марко пришёл поздно.", n: "Marko = <b>on</b> (он), поэтому <b>je</b>. По-русски «есть» тут пропало, а по-сербски нужно всегда: Marko je došao." },
  { s: 1, t: "Ana ___ kupila hleb.", a: "je", o: ["je", "si", "smo", "su"], ru: "Ана купила хлеб.", n: "Ana = <b>ona</b> (она), поэтому <b>je</b>. Для on, ona, ono форма одна: je. Кто это был — видно по слову kupila (-la = женщина)." },
  { s: 1, t: "Mi ___ bili kod stanodavca.", a: "smo", o: ["smo", "ste", "su", "sam"], ru: "Мы были у хозяина квартиры.", n: "Подлежащее — местоимение <b>mi</b> (мы), значит <b>smo</b> (есмы)." },
  { s: 1, t: "Vi ___ dobili ključeve juče.", a: "ste", o: ["ste", "smo", "si", "su"], ru: "Вы получили ключи вчера.", n: "Подлежащее — местоимение <b>vi</b> (вы), значит <b>ste</b> (есте)." },
  { s: 1, t: "Oni ___ živeli u Novom Sadu.", a: "su", o: ["su", "smo", "je", "ste"], ru: "Они жили в Нови-Саде.", n: "Подлежащее — местоимение <b>oni</b> (они), значит <b>su</b> (суть)." },
  { s: 1, t: "Devojke ___ došle na kurs.", a: "su", o: ["su", "je", "smo", "ste"], ru: "Девушки пришли на курс.", n: "devojke (девушки) = <b>one</b> (они, женщины), значит <b>su</b>. А что это женщины, видно по окончанию <b>-le</b>: došle." },
  { s: 1, h: "ti (ж.)", t: "Gde ___ bila juče?", a: "si", o: ["si", "je", "sam", "ste"], ru: "Где ты была вчера?", n: "Подсказка — <b>ti</b> (ты), значит <b>si</b>. Краткое si стоит вторым, сразу после вопросительного слова gde." },
  { s: 1, t: "Moja žena i ja ___ gledali stan.", a: "smo", o: ["smo", "sam", "su", "ste"], ru: "Мы с женой смотрели квартиру.", n: "«Моя жена и я» = <b>mi</b> (мы), значит <b>smo</b>. Компания смешанная, поэтому -li: gledali." },
  { s: 1, t: "Dete ___ spavalo celu noć.", a: "je", o: ["je", "su", "smo", "si"], ru: "Ребёнок спал всю ночь.", n: "dete (ребёнок) = <b>ono</b> (оно), значит <b>je</b>, а слово на -lo: spavalo. По-русски «ребёнок спал», а по-сербски «дитя спало»." },
  { s: 1, g: { gospodine: ["N", "господин (обращение)"] }, t: "Gospodine, vi ___ bili veoma ljubazni.", a: "ste", o: ["ste", "si", "je", "su"], ru: "Господин, вы были очень любезны.", n: "Вежливое <b>vi</b> (вы) говорят и одному человеку, но форма всё равно как у «мы, вы»: <b>ste bili</b>, ljubazni. Как в русском: «вы были»." },

  // --- 2: форма на -o / -la / -lo / -li / -le ---
  { s: 2, h: "ja (м.)", t: "Ja sam ___ ceo dan.", a: "radio", o: ["radio", "radila", "radili", "raditi"], ru: "Я работал весь день.", n: "Говорит мужчина: raditi → убираем -ti → radi- → + <b>-o</b> = <b>radio</b> (работал). Раньше было «радил», но -l на конце слова стало -o." },
  { s: 2, h: "ja (ж.)", t: "Ja sam ___ kiriju juče.", a: "platila", o: ["platila", "platio", "platile"], ru: "Я заплатила за квартиру вчера.", n: "Говорит женщина: plati- + <b>-la</b> = <b>platila</b> (заплатила). Как в русском: заплатил / заплатила." },
  { s: 2, t: "On je ___ u fabrici.", a: "radio", o: ["radio", "radil", "radeo"], ru: "Он работал на фабрике.", n: "Мужской род кончается на <b>-o</b>, а не на -l: <b>radio</b> (работал), bio (был), video (видел). «radil» — так было когда-то давно." },
  { s: 2, t: "Ana je ___ kod lekara.", a: "bila", o: ["bila", "bio", "bilo"], ru: "Ана была у врача.", n: "Ana = <b>ona</b> (она), значит <b>-la</b>: <b>bila</b> (была). bio — был (он), bilo — было (оно)." },
  { s: 2, t: "Marko je ___ novi telefon.", a: "kupio", o: ["kupio", "kupila", "kupili"], ru: "Марко купил новый телефон.", n: "Marko = <b>on</b> (он), значит <b>-o</b>: <b>kupio</b> (купил)." },
  { s: 2, h: "мы — я и муж", t: "Mi smo ___ stan u centru.", a: "gledali", o: ["gledali", "gledao", "gledale"], ru: "Мы смотрели квартиру в центре.", n: "<b>mi</b> (мы), компания смешанная, поэтому <b>-li</b>: <b>gledali</b>. -le — только если все женщины." },
  { s: 2, t: "One su ___ do kasno.", a: "radile", o: ["radile", "radili", "radila"], ru: "Они (женщины) работали допоздна.", n: "Подлежащее — местоимение <b>one</b> (они, только женщины), поэтому <b>-le</b>: <b>radile</b>. В русском «работали» для всех одно, в сербском — нет." },
  { s: 2, t: "Dete je ___ mleko.", a: "pilo", o: ["pilo", "pio", "pila"], ru: "Ребёнок пил молоко.", n: "dete = <b>ono</b> (оно), значит <b>-lo</b>: <b>pilo</b> (пило). piti → pi- → pio / pila / pilo." },
  { s: 2, t: "Ana i Marko su ___ u Beogradu.", a: "živeli", o: ["živeli", "živele", "živela"], ru: "Ана и Марко жили в Белграде.", n: "Ана и Марко = <b>oni</b> (они): есть хоть один мужчина — значит <b>-li</b>: <b>živeli</b>. živeti → žive- → živeo, živela, živeli." },
  { s: 2, g: { gospođo: ["N", "госпожа (обращение)"] }, t: "Gospođo, da li ste ___ formular?", a: "popunili", o: ["popunili", "popunila", "popunile"], ru: "Госпожа, вы заполнили анкету?", n: "Вежливое <b>vi</b> (вы) даже к женщине — форма множественного числа: <b>ste popunili</b>. Как в русском: «вы заполнили», а не «вы заполнила»." },
  { s: 2, h: "ti (ж.)", t: "Ana, ti si ___ ključeve!", a: "zaboravila", o: ["zaboravila", "zaboravio", "zaboravili"], ru: "Ана, ты забыла ключи!", n: "Подлежащее — местоимение <b>ti</b> (ты), говорим женщине: <b>zaboravila</b> (забыла)." },
  { s: 2, t: "Sastanak je ___ dugo.", a: "trajao", o: ["trajao", "trajala", "trajalo"], ru: "Встреча длилась долго.", n: "sastanak (встреча) — мужского рода (на согласный), = <b>on</b>, поэтому <b>trajao</b>. По-русски «встреча» женского рода — не путай." },
  { s: 2, t: "Pisma su ___ juče.", a: "stigla", o: ["stigla", "stigli", "stigle"], ru: "Письма пришли вчера.", n: "pisma (письма) — средний род во множественном числе (= <b>ona</b>, они), и форма на <b>-la</b>: <b>stigla</b>. Похоже на «она», но тут su: Pisma su stigla." },

  // --- 3: без местоимения: radio sam ---
  { s: 3, k: "order", ru: "Я (мужчина) работал весь день.", a: ["Radio sam ceo dan.", "Ceo dan sam radio."], n: "Местоимения нет, а sam первым стоять не может. Поэтому вперёд выходит слово на -o: <b>Radio sam</b>. Или другое слово первым: Ceo dan sam radio." },
  { s: 3, k: "pick", q: "Как правильно?", ru: "Вчера я заплатил за квартиру.", o: ["Juče sam platio kiriju.", "Juče platio sam kiriju.", "Sam platio kiriju juče."], ai: 0, n: "sam всегда <b>второй</b>, сразу после первого слова. Первое — juče (вчера), значит: <b>Juče sam platio</b>. «Sam platio…» — нельзя." },
  { s: 3, k: "pick", q: "Как правильно?", ru: "Мы были в банке.", o: ["Bili smo u banci.", "Smo bili u banci.", "Bili u banci smo."], ai: 0, n: "Без mi первым идёт слово на -li: <b>Bili smo</b>. smo, как sam, на первое место не встаёт." },
  { s: 3, h: "ja (ж.)", t: "Juče ___ bila kod lekara.", a: "sam", o: ["sam", "si", "je"], ru: "Вчера я была у врача.", n: "Первое слово — juče (вчера), за ним сразу <b>sam</b>, потом bila. Подлежащее — я, местоимение опущено, это видно по sam." },
  { s: 3, k: "order", ru: "Я (женщина) была у врача.", a: ["Bila sam kod lekara.", "Kod lekara sam bila."], n: "Без ja: <b>Bila sam</b> kod lekara. sam стоит после первого слова или первой группы (kod lekara)." },
  { s: 3, k: "pick", q: "Как правильно?", ru: "Он пришёл вчера.", o: ["Došao je juče.", "Je došao juče.", "Došao juče je."], ai: 0, n: "Без on первым идёт слово на -o: <b>Došao je</b>. Краткое je не может начинать фразу." },
  { s: 3, k: "order", ru: "Мы купили новый холодильник.", a: ["Kupili smo novi frižider.", "Novi frižider smo kupili."], n: "Без mi: <b>Kupili smo</b>. smo всегда второе — после глагола или после группы «novi frižider»." },
  { s: 3, h: "ti (м.)", t: "___ si mi juče.", a: "Zvao", o: ["Zvao", "Zvala", "Zvati"], ru: "Ты звонил мне вчера.", n: "Без ti первым идёт слово на -o: <b>Zvao si</b> (ты звонил). zvati → zva- → zvao. Говорим мужчине — значит -o." },

  // --- 4: отрицание nisam, nisi, nije… ---
  { s: 4, t: "Ja ___ bio na poslu juče.", a: "nisam", o: ["nisam", "ne sam", "nije"], ru: "Я не был на работе вчера.", n: "«не» + sam сливаются в одно слово: <b>nisam</b> (не есмь). Как в настоящем времени: Ja nisam student. «ne sam» раздельно — ошибка." },
  { s: 4, h: "ja (м.)", t: "___ platio račun, izvini.", a: "Nisam", o: ["Nisam", "Ne sam", "Sam ne"], ru: "Я не оплатил счёт, извини.", n: "В отличие от sam, <b>nisam</b> может стоять первым: <b>Nisam platio</b>. Это полное слово, а не короткое." },
  { s: 4, t: "On ___ došao na sastanak.", a: "nije", o: ["nije", "nisu", "ne je"], ru: "Он не пришёл на встречу.", n: "Подлежащее — местоимение <b>on</b> (он): ne + je = <b>nije</b>." },
  { s: 4, t: "Mi ___ dobili pismo.", a: "nismo", o: ["nismo", "niste", "ne smo"], ru: "Мы не получили письмо.", n: "Подлежащее — местоимение <b>mi</b> (мы): <b>nismo</b>, одно слово." },
  { s: 4, t: "Oni ___ zvali majstora.", a: "nisu", o: ["nisu", "nije", "ne su"], ru: "Они не вызвали мастера.", n: "Подлежащее — местоимение <b>oni</b> (они): <b>nisu</b>. zvati кого — majstora, а по-русски «позвонить кому»." },
  { s: 4, t: "Vi ___ platili struju za mart.", a: "niste", o: ["niste", "nismo", "ne ste"], ru: "Вы не оплатили электричество за март.", n: "Подлежащее — местоимение <b>vi</b> (вы): <b>niste</b>." },
  { s: 4, h: "ti (ж.)", t: "Ti mi ___ rekla istinu.", a: "nisi", o: ["nisi", "nije", "ne si"], ru: "Ты не сказала мне правду.", n: "Подлежащее — местоимение <b>ti</b> (ты): <b>nisi</b>. Короткое mi (мне) стоит сразу после ti, а nisi — полное слово, ему можно стоять дальше." },
  { s: 4, k: "pick", q: "Как правильно?", ru: "Я не видел.", o: ["Nisam video.", "Ja sam ne video.", "Ne sam video."], ai: 0, n: "Отдельного «ne» перед глаголом нет: не «sam ne video», а <b>nisam video</b>. Отрицание сидит в самом nisam." },
  { s: 4, k: "pick", q: "Как правильно?", ru: "Она не пришла.", o: ["Nije došla.", "Ona je ne došla.", "Ona ne je došla."], ai: 0, n: "ne + je = <b>nije</b>: Nije došla, или с местоимением: Ona nije došla." },
  { s: 4, k: "order", ru: "Мы не были дома.", a: ["Nismo bili kod kuće."], n: "<b>Nismo</b> может стоять первым, это полное слово. Потом bili и kod kuće (дома)." },

  // --- 5: вопрос и короткий ответ ---
  { s: 5, h: "ti (м.)", t: "Da li ___ platio kiriju?", a: "si", o: ["si", "jesi", "sam"], ru: "Ты заплатил за квартиру?", n: "После <b>da li</b> идёт краткая форма: <b>Da li si platio?</b> Порядок как в утверждении." },
  { s: 5, h: "ti (м.)", t: "___ li platio kiriju?", a: "Jesi", o: ["Jesi", "Si", "Je"], ru: "Ты заплатил за квартиру?", n: "Перед li на первом месте — полная форма <b>jesi</b> (еси ли). Краткое si первым не бывает. Jesi li platio? — очень частый вопрос." },
  { s: 5, t: "___ li stigao majstor?", a: "Je", o: ["Je", "Jesi", "Su"], ru: "Мастер пришёл?", n: "Про «он»: <b>Je li</b> stigao? (или Da li je stigao?). Je li — единственный случай, когда je стоит первым: рядом с li так можно." },
  { s: 5, k: "pick", q: "Jesi li bio u banci? Как ответить «Да»?", ru: "Ты был в банке? — Да.", o: ["Jesam.", "Sam.", "Jesi."], ai: 0, n: "Короткий ответ — полная форма: <b>Jesam.</b> (да, был). Глагол можно не повторять. Одно sam стоять не может." },
  { s: 5, k: "pick", q: "Da li ste dobili ključeve? Как ответить «Нет»?", ru: "Вы получили ключи? — Нет.", o: ["Nismo.", "Ne smo.", "Nisu."], ai: 0, n: "Спрашивают «вы», отвечаем за «мы»: <b>Nismo.</b> (нет, не получили). nisu — «они»." },
  { s: 5, k: "pick", q: "Je li Ana došla? Как ответить «Да»?", ru: "Ана пришла? — Да.", o: ["Jeste.", "Je.", "Jesam."], ai: 0, n: "Ana = ona, полная форма — <b>Jeste.</b> (да). Jesam — это ответ про себя." },
  { s: 5, k: "pick", q: "Как спросить «Разве ты не заплатил?»", ru: "Разве ты не заплатил?", o: ["Zar nisi platio?", "Zar si ne platio?", "Zar ne si platio?"], ai: 0, n: "<b>Zar</b> (разве) + <b>nisi</b>: Zar nisi platio? Так удивляются: «неужели не заплатил?»." },
  { s: 5, k: "pick", q: "Как ещё спросить «Ты заплатил?» (разговорно, интонацией)", ru: "Ты заплатил?", o: ["Platio si?", "Si platio?", "Si li platio?"], ai: 0, n: "Можно просто поднять голос в конце: <b>Platio si?</b> Порядок как в утверждении. Но si первым — нельзя ни в вопросе, ни в ответе." },
  { s: 5, k: "order", ru: "Вы были у врача?", a: ["Da li ste bili kod lekara?"], n: "<b>Da li ste</b> + слово на -li. Или: Jeste li bili kod lekara?" },
  { s: 5, k: "order", g: { marka: ["N", "Марко (вин. п.)"] }, ru: "Ты видел Марко?", a: ["Jesi li video Marka?"], n: "<b>Jesi li</b> — полная форма перед li, потом video. Видеть кого? — Marka (вин. падеж)." },

  // --- 6: особые формы ---
  { s: 6, h: "ja (м.)", t: "Juče sam ___ u banku.", a: "išao", o: ["išao", "ićao", "išio"], ru: "Вчера я ходил в банк.", n: "ići (идти) — особый: <b>išao, išla, išli</b> (шёл, шла, шли). Это надо просто запомнить." },
  { s: 6, t: "Ana je ___ u devet.", a: "došla", o: ["došla", "došao", "doćila"], ru: "Ана пришла в девять.", n: "doći (прийти) — как ići: <b>došao</b> (пришёл), <b>došla</b> (пришла). Ana = ona → došla." },
  { s: 6, h: "ja (м.)", t: "Nisam ___ da dođem.", a: "mogao", o: ["mogao", "moćao", "mogla"], ru: "Я не мог прийти.", n: "moći (мочь) → <b>mogao</b>, mogla — появляется г, как в русском «мочь → мог»." },
  { s: 6, t: "Šta ti je ___ stanodavac?", a: "rekao", o: ["rekao", "rekla", "rećio"], ru: "Что тебе сказал хозяин квартиры?", n: "reći (сказать) → <b>rekao</b>, rekla — появляется к, как в старом русском «рёк». stanodavac = on → rekao." },
  { s: 6, h: "ti (м.)", t: "Jesi li ___ nešto?", a: "jeo", o: ["jeo", "jestio", "jela"], ru: "Ты что-нибудь ел?", n: "jesti (есть, кушать): -sti отпадает целиком: <b>jeo</b> (ел), jela (ела). Так же sesti → seo (сел)." },
  { s: 6, t: "Paket je ___ juče.", a: "stigao", o: ["stigao", "stićio", "stigla"], ru: "Посылка пришла вчера.", n: "stići (прибыть) → <b>stigao</b> (ср. «достиг»). paket — мужской род (= on), хотя «посылка» в русском женского." },
  { s: 6, t: "Marko je ___ ključeve.", a: "našao", o: ["našao", "naćio", "našla"], ru: "Марко нашёл ключи.", n: "naći (найти) — родня ići: <b>našao</b> (нашёл), našla (нашла)." },
  { s: 6, t: "Oni su ___ pre sat vremena.", a: "otišli", o: ["otišli", "otišle", "otićili"], ru: "Они ушли час назад.", n: "otići (уйти) → otišao, otišla, <b>otišli</b>. oni (они, мужчины или вместе) → -li." },
  { s: 6, h: "мы — я и муж", t: "Hteli smo da ___ karticom.", a: "platimo", o: ["platimo", "platiti", "platili"], ru: "Мы хотели заплатить картой.", n: "hteti (хотеть) → hteo, htela, <b>hteli</b>. После da — настоящее время в том же лице: hteli smo da <b>platimo</b>." },
  { s: 6, t: "Ona je ___ iz stana u osam.", a: "izašla", o: ["izašla", "izašao", "izaćila"], ru: "Она вышла из квартиры в восемь.", n: "izaći (выйти) — тоже родня ići: izašao (вышел), <b>izašla</b> (вышла)." },
  { s: 6, k: "pick", q: "Как правильно «Я (женщина) сказала»?", ru: "Я сказала.", o: ["Rekla sam.", "Rekao sam.", "Rećila sam."], ai: 0, n: "reći → rekao (он), <b>rekla</b> (она). Женщина говорит: Rekla sam." },
  { s: 6, t: "Morali smo da ___ u banci.", a: "čekamo", o: ["čekamo", "čekali", "čekati"], ru: "Нам пришлось ждать в банке.", n: "«Настоящее в прошедшем»: первый глагол в прошедшем (<b>morali smo</b>), а второй после <b>da</b> — в настоящем времени в том же лице («мы» → <b>da čekamo</b>)." },
  { s: 6, t: "___ je da platim račun juče.", a: "Trebalo", o: ["Trebalo", "Trebao", "Trebala"], ru: "Мне нужно было оплатить счёт вчера.", n: "Глагол <b>trebati</b> (быть нужным) в прошедшем времени всегда безличный — в среднем роде: <b>Trebalo je da…</b> (даже если говорит мужчина или женщина), а после da — настоящее время (da platim)." },
  { s: 6, t: "Ona je htela da ___ stan u centru.", a: "iznajmi", o: ["iznajmi", "iznajmila", "iznajmiti"], ru: "Она хотела снять квартиру в центре.", n: "Первый глагол в прошедшем (<b>je htela</b>), а второй после <b>da</b> — в настоящем времени (она → <b>da iznajmi</b>)." },

  // --- 7: ga, je, ih, ju и se ---
  { s: 7, h: "его", t: "Video sam ___ juče.", a: "ga", o: ["ga", "on", "njemu"], ru: "Я видел его вчера.", n: "Видеть кого? — его: краткая форма <b>ga</b>. Порядок коротких слов: сначала sam, потом ga: Video sam ga." },
  { s: 7, h: "её", t: "Ja sam ___ zvao.", a: "je", o: ["je", "ona", "joj"], g: JE, ru: "Я ей звонил.", n: "zvati кого? — её: <b>je</b> (краткая форма от nju). Не как в русском «звонить кому». Порядок: Ja sam je zvao." },
  { s: 7, h: "её", t: "Marko ___ je video u banci.", a: "ju", o: ["ju", "je", "joj"], g: JU, ru: "Марко видел её в банке.", n: "«Её» — обычно je, но здесь рядом уже есть je (он видел). Два je подряд не ставят, поэтому «её» = <b>ju</b>: Marko ju je video." },
  { s: 7, h: "их", t: "Kupili smo ___ juče.", a: "ih", o: ["ih", "oni", "im"], ru: "Мы купили их вчера.", n: "Купить что? — их: <b>ih</b>. im — это «им» (кому?)." },
  { s: 7, h: "его", t: "Nisam ___ video.", a: "ga", o: ["ga", "njemu", "on"], ru: "Я его не видел.", n: "С отрицанием так же: <b>Nisam ga video</b>. ga стоит сразу после nisam." },
  { s: 7, h: "их", t: "Ja sam ___ pitala.", a: "ih", o: ["ih", "im", "oni"], ru: "Я их спросила.", n: "pitati кого? — их: <b>ih</b>. Как в русском «спросить их». Порядок: ja, sam, ih, слово на -la." },
  { s: 7, k: "order", ru: "Я его не видел.", a: ["Nisam ga video."], n: "Nisam первым, сразу за ним <b>ga</b>, глагол в конце: <b>Nisam ga video</b>." },
  { s: 7, k: "order", g: JU, ru: "Он её видел.", a: ["Video ju je."], n: "Без on: Video, потом короткие слова. «Его / её» стоят перед je, а два je подряд нельзя — поэтому «её» = <b>ju</b>: <b>Video ju je.</b>" },
  { s: 7, k: "pick", q: "Как правильно?", ru: "Он вернулся домой.", o: ["Vratio se kući.", "Vratio je se kući.", "Je se vratio kući."], ai: 0, n: "У «он / она» je перед <b>se</b> пропадает: <b>Vratio se</b> (вернулся). У других лиц остаются оба: Vratio sam se." },
  { s: 7, k: "pick", q: "Как правильно?", ru: "Она вернулась.", o: ["Ona se vratila.", "Ona je se vratila.", "Ona vratila se."], ai: 0, n: "je пропадает перед se: <b>Ona se vratila</b>. se — короткое слово, оно стоит вторым, сразу после ona. А в отрицании остаются оба: Nije se vratila." },
  { s: 7, k: "pick", q: "Как правильно?", ru: "Мы переехали в мае.", o: ["Preselili smo se u maju.", "Preselili se smo u maju.", "Smo se preselili u maju."], ai: 0, n: "Порядок коротких слов: сначала <b>smo</b>, потом <b>se</b>. Пропадает только je, а smo остаётся: Preselili smo se." },
  { s: 7, h: "мне", t: "On ___ je pomogao oko selidbe.", a: "mi", o: ["mi", "me", "meni"], g: { mi: ["P", "мне"] }, ru: "Он мне помог с переездом.", n: "Помочь кому? — мне: краткая дательная форма <b>mi</b>. В цепочке коротких слов mi стоит перед je: <b>On mi je pomogao.</b>" },
  { s: 7, k: "order", ru: "Я ему его дал вчера.", a: ["Dao sam mu ga juče.", "Juče sam mu ga dao."], n: "Короткие слова встают на второе место строго по очереди: 1) <b>sam</b> → 2) <b>mu</b> (кому? ему) → 3) <b>ga</b> (кого/что? его): <b>Dao sam mu ga juče.</b>" },
  { s: 7, k: "pick", q: "Как правильно?", ru: "Мне понравилась квартира.", o: ["Svideo mi se stan.", "Svideo mi je se stan.", "Mi se svideo stan."], ai: 0, g: { mi: ["P", "мне"] }, n: "У возвратных глаголов (svideti se) в 3-м лице ед. числа <b>je</b> перед <b>se</b> пропадает даже тогда, когда рядом есть <b>mi</b>: <b>Svideo mi se stan.</b> А начинать фразу с краткого mi нельзя." },

  // --- 8: напиши сам ---
  { s: 8, k: "type", ru: "Я работал вчера.", a: both(["Juče sam radio.", "Radio sam juče.", "Ja sam radio juče.", "Ja sam juče radio."], "radio", "radila"), n: "<b>Radio sam juče</b> (мужчина) / <b>radila sam</b> (женщина). sam всегда второе: Juče sam radio, Ja sam radio." },
  { s: 8, k: "type", ru: "Мы не были дома.", a: both(["Nismo bili kod kuće.", "Mi nismo bili kod kuće.", "Kod kuće nismo bili."], "bili", "bile"), n: "<b>Nismo bili kod kuće.</b> nismo — одно слово, может стоять первым." },
  { s: 8, k: "type", ru: "Ты заплатил за квартиру?", a: both(["Da li si platio kiriju?", "Jesi li platio kiriju?", "Platio si kiriju?", "Jesi li platio stanarinu?", "Da li si platio stanarinu?"], "platio", "platila"), n: "<b>Da li si platio kiriju?</b> или <b>Jesi li platio kiriju?</b> Но не «Si li…»." },
  { s: 8, k: "type", ru: "Она пришла поздно.", a: ["Došla je kasno.", "Ona je došla kasno.", "Kasno je došla.", "Ona je kasno došla."], n: "doći → <b>došla</b> (она). Без ona: <b>Došla je kasno</b>." },
  { s: 8, k: "type", ru: "Я его не видел.", a: both(["Nisam ga video.", "Ja ga nisam video.", "Nisam video njega.", "Ja nisam video njega."], "video", "videla"), n: "<b>Nisam ga video</b> (мужчина) / <b>videla</b> (женщина). ga — сразу после nisam." },
  { s: 8, k: "type", ru: "Они пошли в банк.", a: ["Otišli su u banku.", "Oni su otišli u banku.", "Išli su u banku.", "Oni su išli u banku.", "U banku su otišli.", "U banku su išli."], n: "otići → <b>otišli</b> (ушли), ići → <b>išli</b> (шли). Без oni: Otišli su u banku." },
  { s: 8, k: "type", ru: "Вы получили ключи?", a: ["Da li ste dobili ključeve?", "Jeste li dobili ključeve?", "Dobili ste ključeve?"], n: "<b>Da li ste dobili ključeve?</b> или <b>Jeste li dobili ključeve?</b> Вежливое vi — тоже ste dobili." }
] };
