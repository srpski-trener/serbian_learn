// Source for the noun cases quiz: accusative (kafu, brata, tatu) and genitive (nema vode, čaša vode),
// jedan / jedna / jedno, subject vs object. Same item format as brojevi-items.js; h = base form of the word.
const f = (s, h, t, a, o, ru, n) => ({ s, h, t, a, o, ru, n });
const p = (s, ru, o, n) => ({ s, k: "pick", q: "Как правильно?", ru, o, ai: 0, n });

const items = [
  // --- 1: винительный, что? ---
  f(1, "kafa", "Dajte mi jednu ___.", "kafu", ["kafu", "kafa", "kafe"], "Дайте мне один кофе.", "kafa — женский род (на -a), хотя по-русски «кофе» мужского. Дайте что? Винительный: -a меняется на -u: <b>kafu</b>. Как по-русски «дайте воду»."),
  f(1, "limunada", "Želim ___.", "limunadu", ["limunadu", "limunada", "limunade"], "Я хочу лимонад.", "limunada — женский род (на -a), хотя «лимонад» по-русски мужского. Хочу что? <b>limunadu</b>. Род всегда смотрим по сербскому слову."),
  f(1, "kirija", "Plaćam ___ na kraju meseca.", "kiriju", ["kiriju", "kirija", "kirije"], "Я плачу за квартиру в конце месяца.", "По-русски «плачу <i>за</i> квартиру», а по-сербски без предлога: плачу что? <b>kiriju</b> (винительный, -a → -u)."),
  f(1, "soba", "Tražim ___ u centru.", "sobu", ["sobu", "soba", "sobe"], "Я ищу комнату в центре.", "Ищу что? soba — женский род: <b>sobu</b>. sobe — это «комнаты» (родительный или мн. число)."),
  f(1, "kifla", "Kupujem ___ i mleko.", "kiflu", ["kiflu", "kifla", "kifle"], "Я покупаю рогалик и молоко.", "Покупаю что? kifla — женский род: <b>kiflu</b>. А mleko — средний род, в винительном не меняется."),
  f(1, "račun", "Dajte mi ___, molim vas.", "račun", ["račun", "računa", "računu"], "Дайте мне счёт, пожалуйста.", "račun — мужской род, предмет. В винительном предметы мужского рода <b>не меняются</b>: račun. Окончание -a получают только люди и животные (brata)."),
  f(1, "ključ", "Tražim ___.", "ključ", ["ključ", "ključa", "ključu"], "Я ищу ключ.", "ključ — предмет мужского рода: не меняется. ključa — это «ключа» (родительный: nema ključa — нет ключа)."),
  f(1, "pivo", "Naručujem ___.", "pivo", ["pivo", "piva", "pivu"], "Я заказываю пиво.", "pivo — средний род (на -o). В винительном не меняется: <b>pivo</b>. piva — это «пива», родительный (čaša piva — стакан пива)."),
  f(1, "čaj", "Pijem ___ sa limunom.", "čaj", ["čaj", "čaja", "čaju"], "Я пью чай с лимоном.", "čaj — предмет мужского рода: в винительном не меняется."),
  f(1, "struja", "Plaćam internet i ___.", "struju", ["struju", "struja", "struje"], "Я плачу за интернет и электричество.", "struja — женский род: <b>struju</b>. internet — предмет мужского рода, не меняется."),
  f(1, "kafa", "Ne pijem ___ uveče.", "kafu", ["kafu", "kafe", "kafa"], "Я не пью кофе вечером.", "После <b>ne</b> + глагол в сербском обычно тот же винительный: ne pijem <b>kafu</b>. Родительный ставят после <b>nema</b> (нет): nema kafe."),

  // --- 2: винительный, кого? ---
  f(2, "brat", "Vidim ___.", "brata", ["brata", "brat", "bratu"], "Я вижу брата.", "brat — человек мужского рода. В винительном добавляется -a: <b>brata</b>. Как в русском: вижу брата."),
  f(2, "majstor", "Čekam ___.", "majstora", ["majstora", "majstor", "majstoru"], "Я жду мастера.", "Жду кого? majstor — человек мужского рода: + -a, <b>majstora</b>."),
  f(2, "konobar", "Zovem ___.", "konobara", ["konobara", "konobar", "konobaru"], "Я зову официанта.", "Зову кого? konobar — человек: <b>konobara</b>. Предмет остался бы без изменений (zovem taksi)."),
  f(2, "prijatelj", "Čekam ___.", "prijatelja", ["prijatelja", "prijatelj", "prijatelju"], "Я жду друга.", "prijatelj — человек: + -a. Форма совпадает с родительным (nema prijatelja — нет друга), как и в русском: жду друга / нет друга."),
  f(2, "sestra", "Vidim ___.", "sestru", ["sestru", "sestra", "sestre"], "Я вижу сестру.", "sestra — женский род: -a → -u, <b>sestru</b>. Как в русском: вижу сестру."),
  f(2, "tata", "Vidim ___.", "tatu", ["tatu", "tata", "tate"], "Я вижу папу.", "tata — мужчина, но слово на -a. Такие слова меняются как женские: <b>tatu</b>. Как по-русски «вижу папу»."),
  f(2, "komšija", "Poznajem ___.", "komšiju", ["komšiju", "komšija", "komšije"], "Я знаю соседа.", "komšija (сосед) — мужчина, но на -a, поэтому -a → -u: <b>komšiju</b>. Как tata → tatu."),
  f(2, "gazda", "Čekam ___ ispred zgrade.", "gazdu", ["gazdu", "gazda", "gazde"], "Я жду хозяина перед зданием.", "gazda (хозяин квартиры) — на -a: в винительном <b>gazdu</b>."),
  f(2, "kolega", "Pitam ___.", "kolegu", ["kolegu", "kolega", "kolege"], "Я спрашиваю коллегу.", "Спрашиваю кого? kolega на -a → <b>kolegu</b>, как tata → tatu."),
  f(2, "mama", "Zovem ___ svaki dan.", "mamu", ["mamu", "mami", "mama"], "Я звоню маме каждый день.", "По-русски «звоню маме» (кому?), а сербский zvati требует кого?: винительный <b>mamu</b>. Буквально «зову маму». mami — это «маме» (дательный), здесь не подходит."),
  f(2, "sin", "Imam ___ i ćerku.", "sina", ["sina", "sin", "sinu"], "У меня есть сын и дочь.", "Imam (у меня есть) + винительный: что? кого? sin — человек мужского рода: <b>sina</b>. ćerka — женский род: ćerku."),
  p(2, "Я жду автобус и брата.", ["Čekam autobus i brata.", "Čekam autobusa i brata.", "Čekam autobus i brat."], "autobus — предмет мужского рода: не меняется. brat — человек: <b>brata</b>."),

  // --- 3: jedan, jedna, jedno ---
  f(3, "kafa", "___ kafa košta dvesta dinara.", "Jedna", ["Jedna", "Jednu", "Jedan", "Jedno"], "Один кофе стоит двести динаров.", "kafa — женский род, значит <b>jedna</b>. Кофе здесь подлежащее (что стоит?), поэтому именительный: jedna kafa, а не jednu."),
  f(3, "sok", "Želim ___ sok.", "jedan", ["jedan", "jednu", "jedno", "jedna"], "Я хочу один сок.", "sok — предмет мужского рода: <b>jedan</b>, и в винительном он не меняется."),
  f(3, "pivo", "Želim ___ pivo.", "jedno", ["jedno", "jedan", "jednu", "jedna"], "Я хочу одно пиво.", "pivo — средний род: <b>jedno</b>. В винительном не меняется."),
  f(3, "čaša", "Dajte mi ___ čašu vode.", "jednu", ["jednu", "jedna", "jedan", "jedno"], "Дайте мне один стакан воды.", "čaša — женский род, хотя «стакан» по-русски мужского. Дайте что? Винительный: <b>jednu čašu</b>. Вместе со словом меняется и «один»."),
  f(3, "brat", "Imam ___ brata.", "jednog", ["jednog", "jedan", "jednu", "jedno"], "У меня есть один брат.", "brat — человек мужского рода: в винительном меняется и слово (brata), и «один» (<b>jednog</b>). С предметом было бы jedan: imam jedan stan."),
  f(3, "sestra", "Imam ___ sestru.", "jednu", ["jednu", "jedna", "jednog"], "У меня одна сестра.", "sestra — женский род, винительный: <b>jednu sestru</b>."),
  f(3, "dete", "Imamo ___ dete.", "jedno", ["jedno", "jednog", "jedan"], "У нас один ребёнок.", "dete (ребёнок) по-сербски среднего рода: <b>jedno dete</b>. В винительном не меняется."),
  f(3, "soba", "U stanu je samo ___ soba.", "jedna", ["jedna", "jednu", "jedan"], "В квартире только одна комната.", "Комната здесь подлежащее (что есть в квартире?), поэтому именительный: <b>jedna soba</b>."),
  f(3, "ključ", "Treba mi ___ ključ.", "jedan", ["jedan", "jednog", "jednu"], "Мне нужен один ключ.", "Treba mi — «мне нужен». Ключ здесь подлежащее, поэтому <b>jedan ključ</b>. jednog — только для людей в винительном и для родительного."),

  // --- 4: nema + родительный ---
  f(4, "voda", "Nema ___.", "vode", ["vode", "vodu", "voda"], "Нет воды.", "После <b>nema</b> (нет) — родительный: нет чего? У женского рода -a → <b>-e</b>: vode. По-русски «воды» с -ы, по-сербски с -e."),
  f(4, "hleb", "U prodavnici nema ___.", "hleba", ["hleba", "hleb", "hlebu"], "В магазине нет хлеба.", "Нет чего? Мужской род + -a: <b>hleba</b>. Как по-русски «нет хлеба»."),
  f(4, "pivo", "U frižideru nema ___.", "piva", ["piva", "pivo", "pivu"], "В холодильнике нет пива.", "Средний род в родительном: -o → <b>-a</b>, piva. Как по-русски «нет пива»."),
  f(4, "struja", "Opet nema ___!", "struje", ["struje", "struju", "struja"], "Опять нет электричества!", "Нет чего? struja — женский род: <b>struje</b>."),
  f(4, "internet", "U stanu nema ___.", "interneta", ["interneta", "internet", "internetu"], "В квартире нет интернета.", "Мужской род в родительном + -a: <b>interneta</b>."),
  f(4, "šećer", "Izvinite, nema ___.", "šećera", ["šećera", "šećer", "šećeru"], "Извините, сахара нет.", "Нет чего? šećer — мужской род: <b>šećera</b>."),
  f(4, "lift", "U zgradi nema ___.", "lifta", ["lifta", "lift", "liftu"], "В здании нет лифта.", "Мужской род + -a: <b>lifta</b>."),
  f(4, "problem", "Nema ___, sve je u redu.", "problema", ["problema", "problem", "probleme"], "Без проблем, всё в порядке.", "<b>Nema problema</b> — буквально «нет проблемы» (родительный: problem → problema). Очень частая фраза, по-русски «без проблем»."),
  f(4, "kafa", "Nema više ___.", "kafe", ["kafe", "kafu", "kafa"], "Кофе больше нет.", "nema više — «больше нет», дальше родительный: <b>kafe</b>. Сравни: pijem kafu (что пью?) — nema kafe (чего нет?)."),
  f(4, "gazda", "Danas nema ___.", "gazde", ["gazde", "gazdu", "gazda"], "Сегодня хозяина нет.", "gazda — на -a, и в родительном у него <b>-e</b>, как у женских слов: gazde."),
  f(4, "brat", "Nema ___ kod kuće.", "brata", ["brata", "brat", "bratu"], "Брата нет дома.", "Нет кого? Родительный. У людей мужского рода он совпадает с винительным: <b>brata</b> (и vidim brata, и nema brata)."),

  // --- 5: количество + родительный ---
  f(5, "voda", "Čašu ___, molim.", "vode", ["vode", "vodu", "voda"], "Стакан воды, пожалуйста.", "Тут сразу два падежа: <b>čašu</b> — винительный (что прошу?), <b>vode</b> — родительный (стакан чего?). Как в русском «стакан воды», только окончание -e."),
  f(5, "kafa", "Šolju ___, molim.", "kafe", ["kafe", "kafu", "kafa"], "Чашку кофе, пожалуйста.", "šolja (чашка) — чего? Кофе: родительный <b>kafe</b>. Сама чашка в винительном: šolju."),
  f(5, "vino", "Flašu ___, molim vas.", "vina", ["vina", "vino", "vinu"], "Бутылку вина, пожалуйста.", "Бутылку чего? vino — средний род: <b>vina</b>."),
  f(5, "hleb", "Daj mi malo ___.", "hleba", ["hleba", "hleb", "hlebu"], "Дай мне немного хлеба.", "<b>malo</b> (немного) + родительный: malo hleba. Как по-русски «немного хлеба»."),
  f(5, "torta", "Hoćeš li parče ___?", "torte", ["torte", "tortu", "torta"], "Хочешь кусок торта?", "parče (кусок) — чего? torta — женский род: <b>torte</b>."),
  f(5, "mleko", "Kupi litar ___.", "mleka", ["mleka", "mleko", "mleku"], "Купи литр молока.", "Литр чего? mleko — средний род: <b>mleka</b>."),
  f(5, "med", "Čaj sa malo ___, molim.", "meda", ["meda", "med", "medu"], "Чай с капелькой мёда, пожалуйста.", "malo + родительный: <b>malo meda</b> (немного мёда)."),

  // --- 6: подлежащее или дополнение? ---
  f(6, "kafa", "Koliko košta ___?", "kafa", ["kafa", "kafu", "kafe"], "Сколько стоит кофе?", "Что стоит? Кофе — <b>подлежащее</b>, оно всегда в именительном: kafa. Винительный (kafu) нужен, только когда кофе берут, хотят, пьют."),
  f(6, "tata", "Gde je ___?", "tata", ["tata", "tatu", "tate"], "Где папа?", "Кто где? Папа — подлежащее: именительный <b>tata</b>. tatu — когда папу видят, ждут, зовут (vidim tatu)."),
  f(6, "čaša", "___ je na stolu.", "Čaša", ["Čaša", "Čašu", "Čaše"], "Стакан на столе.", "Что на столе? Стакан — подлежащее: <b>čaša</b>."),
  f(6, "čaša", "Dajte mi ___.", "čašu", ["čašu", "čaša", "čaše"], "Дайте мне стакан.", "Дайте что? Здесь стакан — дополнение: винительный <b>čašu</b>. Подлежащее (кто даёт?) — «вы», оно спрятано в форме dajte."),
  f(6, "voda", "___ je hladna.", "Voda", ["Voda", "Vodu", "Vode"], "Вода холодная.", "Что холодное? Вода — подлежащее: <b>voda</b>."),
  f(6, "gazda", "___ dolazi sutra.", "Gazda", ["Gazda", "Gazdu", "Gazde"], "Хозяин приходит завтра.", "Кто приходит? Хозяин — подлежащее: <b>gazda</b>. Сравни: čekam gazdu (жду кого?)."),
  f(6, "soba", "Treba mi ___ sa terasom.", "soba", ["soba", "sobu", "sobe"], "Мне нужна комната с террасой.", "Treba mi — «мне нужна». Что нужно? Комната — подлежащее: <b>soba</b>. Как в русском: «мне нужна комната», а не «комнату»."),

  // --- 7: как правильно? ---
  p(7, "Я хочу чашку кофе.", ["Želim šolju kafe.", "Želim šolja kafe.", "Želim šolju kafu.", "Želim šolje kafu."], "Хочу что? <b>šolju</b> (винительный). Чашку чего? <b>kafe</b> (родительный)."),
  p(7, "Я хочу один стакан пива.", ["Želim jednu čašu piva.", "Želim jedna čaša piva.", "Želim jednu čašu pivo.", "Želim jednog čašu piva."], "čaša — женский род. Хочу что? <b>jednu čašu</b>. Стакан чего? <b>piva</b>."),
  p(7, "Нет ни воды, ни хлеба.", ["Nema ni vode ni hleba.", "Nema ni vodu ni hleb.", "Nema ni voda ni hleb."], "После nema оба слова в родительном: <b>vode</b>, <b>hleba</b>."),
  p(7, "Я вижу брата, но пива нет.", ["Vidim brata, ali nema piva.", "Vidim brat, ali nema pivo.", "Vidim brata, ali nema pivo."], "Вижу кого? <b>brata</b> (винительный). Нет чего? <b>piva</b> (родительный)."),
  p(7, "Я звоню маме.", ["Zovem mamu.", "Zovem mami.", "Zovem mama."], "zvati — кого? Винительный: <b>mamu</b>. Русское «звоню маме» (кому?) сюда не переносится."),
  p(7, "Я хочу кофе с молоком.", ["Želim kafu sa mlekom.", "Želim kafa sa mlekom.", "Želim kafu sa mleko."], "Хочу что? <b>kafu</b>. С чем? sa + творительный: <b>sa mlekom</b>."),

  // --- 8: напиши сам ---
  { s: 8, k: "type", ru: "Я хочу стакан воды.", a: ["Želim čašu vode.", "Ja želim čašu vode.", "Hoću čašu vode.", "Ja hoću čašu vode."], n: "Хочу что? čašu (винительный). Стакан чего? vode (родительный): Želim čašu vode." },
  { s: 8, k: "type", ru: "Нет хлеба.", a: ["Nema hleba."], n: "После nema — родительный: hleb → hleba." },
  { s: 8, k: "type", ru: "Я вижу сестру.", a: ["Vidim sestru.", "Ja vidim sestru."], n: "Вижу кого? sestra → sestru." },
  { s: 8, k: "type", ru: "Один сок, пожалуйста.", a: ["Jedan sok, molim.", "Jedan sok, molim vas."], n: "sok — предмет мужского рода: jedan sok, не меняется." },
  { s: 8, k: "type", ru: "Я жду мастера.", a: ["Čekam majstora.", "Ja čekam majstora."], n: "Жду кого? majstor — человек мужского рода: majstora." },
  { s: 8, k: "type", ru: "Дайте мне счёт, пожалуйста.", a: ["Dajte mi račun, molim vas.", "Dajte mi račun, molim.", "Molim vas, dajte mi račun."], n: "račun — предмет мужского рода, в винительном не меняется: Dajte mi račun." }
];
// In "Dajte mi", "Treba mi", "Daj mi" the word mi is "мне" (dative), not "мы": fix the breakdown.
for (const q of items) if (/\bmi\b/.test(q.t || [].concat(q.a || q.o).join(" "))) q.g = { mi: ["P", "мне"] };
module.exports = { STAGES: { 1: "Винительный: что?", 2: "Винительный: кого?", 3: "Один: jedan, jedna, jedno", 4: "Нет чего? nema + родительный", 5: "Сколько чего? стакан воды", 6: "Подлежащее или дополнение?", 7: "Как правильно?", 8: "Напиши сам" }, ITEMS: items };
