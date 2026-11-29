// Source for the spelling quiz. Same item format as brojevi-items.js.
const CAP = "Как правильно написать?";
module.exports = { STAGES: { 1: "Буквы č ć š ž đ dž", 2: "Пишется, как слышится", 3: "Большая буква", 4: "Слитно или раздельно", 5: "Запятые", 6: "Напиши сам" }, ITEMS: [
  // --- 1: буквы с хвостиками ---
  { s: 1, t: "Ovo je moja ___.", a: "kuća", o: ["kuća", "kuča", "kuca"], ru: "Это мой дом.", n: "ć мягкий, почти как русское «ч». č твёрже, язык чуть загнут назад. Подсказка: русское «ч» или «щ» на месте старого «т» (хотеть → хочу, помощь) в сербском обычно ć." },
  { s: 1, t: "Laku ___!", a: "noć", o: ["noć", "noč", "noc"], ru: "Спокойной ночи!", n: "noć с мягким ć. Сравни: русское «ночь», старое «нощь»." },
  { s: 1, t: "Treba mi ___.", a: "pomoć", o: ["pomoć", "pomoč", "pomoš"], ru: "Мне нужна помощь.", n: "Русское «щ» в словах помощь, мощь в сербском ć: pomoć, moć." },
  { s: 1, t: "___ da platim karticom.", a: "Hoću", o: ["Hoću", "Hoču", "Hošu"], ru: "Я хочу заплатить картой.", n: "хотеть → хочу: «т» стало «ч». В сербском на этом месте ć: hoću, hoćeš." },
  { s: 1, t: "Ovo je moja ___.", a: "ćerka", o: ["ćerka", "čerka", "cerka"], ru: "Это моя дочь.", n: "ćerka = дочь, с мягким ć." },
  { s: 1, t: "Kiriju ___ karticom.", a: "plaćam", o: ["plaćam", "plačam", "placam"], ru: "Аренду я плачу картой.", n: "plaćati (платить) пишется с ć. А plakati, plačem (плакать, плачу слезами) с č. Одна буква меняет смысл." },
  { s: 1, t: "___ put!", a: "Srećan", o: ["Srećan", "Srečan", "Srecan"], ru: "Счастливого пути!", n: "sreća = счастье, srećan = счастливый, с ć." },
  { s: 1, t: "Hoću ___ bez šećera.", a: "čaj", o: ["čaj", "ćaj", "caj"], ru: "Я хочу чай без сахара.", n: "čaj с твёрдым č. Без хвостика c читается как «ц»: caj было бы «цай»." },
  { s: 1, t: "Gde je ___ od stana?", a: "ključ", o: ["ključ", "kljuć", "kljuc"], ru: "Где ключ от квартиры?", n: "ključ с твёрдым č. lj = мягкое «ль», одна буква (в кириллице љ)." },
  { s: 1, t: "Taj ___ je moj komšija.", a: "čovek", o: ["čovek", "ćovek", "covek"], ru: "Этот человек мой сосед.", n: "čovek = человек, с твёрдым č." },
  { s: 1, t: "Moja ___ radi u banci.", a: "žena", o: ["žena", "zena", "šena"], ru: "Моя жена работает в банке.", n: "ž = «ж». Без хвостика z = «з», а š = «ш»." },
  { s: 1, t: "___ radiš sutra?", a: "Šta", o: ["Šta", "Sta", "Shta"], ru: "Что ты делаешь завтра?", n: "š = «ш». Сочетаний вроде sh в сербском нет: каждый звук пишется одной буквой." },
  { s: 1, t: "Kada je tvoj ___?", a: "rođendan", o: ["rođendan", "rodjendan", "rodžendan"], ru: "Когда твой день рождения?", n: "đ мягкий звук, похож на мягкое «дь» или «дж». Без сербских букв иногда пишут dj, но правильно đ (в кириллице ђ)." },
  { s: 1, t: "Novac je u ___.", a: "džepu", o: ["džepu", "đepu", "žepu"], ru: "Деньги в кармане.", n: "dž твёрдое «дж», как в «джинсы». В латинице две буквы, но это один звук (в кириллице џ). đ мягче." },
  { s: 1, t: "Hvala! Nema na ___.", a: "čemu", o: ["čemu", "ćemu", "cemu"], ru: "Спасибо! Не за что.", n: "Nema na čemu = не за что. čemu от šta, с твёрдым č: o čemu, u čemu." },

  // --- 2: пишется, как слышится ---
  { s: 2, t: "Govorim ___.", a: "srpski", o: ["srpski", "srbski", "serbski"], ru: "Я говорю по-сербски.", n: "Srbija → srpski: перед s звонкое b звучит как p, и так и пишут. Главное правило сербского письма: пиши, как говоришь." },
  { s: 2, t: "Treba nam vaš ___.", a: "potpis", o: ["potpis", "podpis", "potpiz"], ru: "Нам нужна ваша подпись.", n: "pod + pis → potpis: d перед p звучит как t и пишется t. В русском «подпись» пишут с «д» по корню, в сербском как слышится." },
  { s: 2, t: "Molim vas, ___ ovde.", a: "potpišite", o: ["potpišite", "podpišite", "potpisite"], ru: "Пожалуйста, подпишите здесь.", n: "Как potpis: potpisati, potpišite. И š в конце: pisati → pišem, pišite." },
  { s: 2, t: "Ulaz je ___.", a: "besplatan", o: ["besplatan", "bezplatan", "bes platan"], ru: "Вход бесплатный.", n: "bez + platan → besplatan: z перед p звучит как s. Русское «бесплатный» тоже так пишется." },
  { s: 2, t: "Imam ___ u ponedeljak.", a: "ispit", o: ["ispit", "izpit", "is pit"], ru: "У меня экзамен в понедельник.", n: "iz + pit → ispit: z перед p звучит как s. Так же isplata (выплата)." },
  { s: 2, t: "To je ___ pitanje.", a: "teško", o: ["teško", "težko", "teshko"], ru: "Это трудный вопрос.", n: "težak (трудный) → teško: ž перед k звучит как š, так и пишут. В русском пишем «тяжко» по корню." },
  { s: 2, t: "Torta je jako ___.", a: "slatka", o: ["slatka", "sladka", "slatca"], ru: "Торт очень сладкий.", n: "sladak (сладкий) → slatka: d перед k звучит как t." },
  { s: 2, t: "Ne znam njegovog ___.", a: "oca", o: ["oca", "otca", "odca"], ru: "Я не знаю его отца.", n: "otac → oca: t перед c не слышно, и его не пишут. В русском «отца» пишется с «т»." },
  { s: 2, t: "Ko je ___ Srbije?", a: "predsednik", o: ["predsednik", "pretsednik", "presednik"], ru: "Кто президент Сербии?", n: "Исключение: d перед s и š на письме не меняется: predsednik, gradski, odsek." },
  { s: 2, t: "To je ___ biblioteka.", a: "gradska", o: ["gradska", "gratska", "graska"], ru: "Это городская библиотека.", n: "grad → gradski, gradska: d перед s остаётся на письме. Это исключение из правила «как слышится»." },
  { s: 2, t: "Ovo je ___ za strance.", a: "odeljenje", o: ["odeljenje", "oddeljenje", "otdeljenje"], ru: "Это отдел для иностранцев.", n: "od + deljenje → odeljenje: две одинаковые согласные сливаются в одну." },
  { s: 2, t: "Platite na ___.", a: "kasi", o: ["kasi", "kassi", "kase"], ru: "Заплатите на кассе.", n: "kasa (касса) с одной s. Двойных согласных в сербском почти не бывает: kasa, klasa, adresa." },
  { s: 2, t: "Pošaljite mi ___.", a: "adresu", o: ["adresu", "addresu", "adressu"], ru: "Пришлите мне адрес.", n: "adresa с одной d и одной s, в отличие от английского address." },

  // --- 3: большая буква ---
  { s: 3, k: "pick", q: CAP, ru: "Сегодня понедельник, девятнадцатое октября.", o: ["Danas je ponedeljak, devetnaesti oktobar.", "Danas je Ponedeljak, devetnaesti Oktobar.", "Danas je ponedeljak, devetnaesti Oktobar."], ai: 0, n: "Дни недели и месяцы с маленькой буквы, как в русском." },
  { s: 3, k: "pick", q: CAP, ru: "Я говорю по-русски и немного по-сербски.", o: ["Govorim ruski i malo srpski.", "Govorim Ruski i malo Srpski.", "Govorim ruski i malo Srpski."], ai: 0, n: "Названия языков с маленькой буквы: ruski, srpski, engleski." },
  { s: 3, k: "pick", q: CAP, ru: "Я русский, живу в Белграде.", o: ["Ja sam Rus, živim u Beogradu.", "Ja sam rus, živim u Beogradu.", "Ja sam Rus, živim u beogradu."], ai: 0, n: "Не как в русском: национальность (кто?) с большой буквы: Rus, Ruskinja, Srbin, Srpkinja. А прилагательное с маленькой: ruski, srpski." },
  { s: 3, k: "pick", q: CAP, ru: "Моя жена сербка.", o: ["Moja žena je Srpkinja.", "Moja žena je srpkinja.", "Moja Žena je Srpkinja."], ai: 0, n: "Srpkinja (сербка) с большой буквы, как Rus, Srbin." },
  { s: 3, k: "pick", q: CAP, ru: "В Сербии говорят по-сербски.", o: ["U Srbiji se govori srpski.", "U srbiji se govori Srpski.", "U Srbiji se govori Srpski."], ai: 0, n: "Страна с большой (Srbija), язык с маленькой (srpski)." },
  { s: 3, k: "pick", q: CAP, ru: "На Рождество мы едем в Нови-Сад.", o: ["Za Božić idemo u Novi Sad.", "Za božić idemo u Novi sad.", "Za Božić idemo u novi Sad."], ai: 0, n: "Праздники с большой (Božić, Uskrs). В названии города каждое слово с большой: Novi Sad." },
  { s: 3, k: "pick", q: CAP, ru: "С Новым годом!", o: ["Srećna Nova godina!", "Srećna nova godina!", "Srećna Nova Godina!"], ai: 0, n: "Праздник Nova godina: с большой только первое слово." },
  { s: 3, k: "pick", q: CAP, ru: "Уважаемый господин Петрович, спасибо Вам.", o: ["Poštovani gospodine Petroviću, hvala Vam.", "Poštovani Gospodine Petroviću, hvala vam.", "Poštovani gospodine petroviću, hvala Vam."], ai: 0, n: "В письме одному человеку Vi, Vam, Vaš пишут с большой из вежливости, как русское «Вы». gospodin с маленькой." },

  // --- 4: слитно или раздельно ---
  { s: 4, t: "Ja ___ gde je banka.", a: "ne znam", o: ["ne znam", "neznam", "ne-znam"], ru: "Я не знаю, где банк.", n: "ne с глаголами раздельно: ne znam, ne radim. Слитно только несколько слов: nisam, neću, nemam, nema." },
  { s: 4, t: "Ja ___ vremena.", a: "nemam", o: ["nemam", "ne mam", "ne imam"], ru: "У меня нет времени.", n: "nemati (не иметь) слитно: nemam, nemaš, nema." },
  { s: 4, t: "___ da idem tamo.", a: "Neću", o: ["Neću", "Ne ću", "Ne hoću"], ru: "Я не хочу туда идти.", n: "neću (не хочу, не буду) слитно, из ne + hoću." },
  { s: 4, t: "Danas ___ kod kuće.", a: "nisam", o: ["nisam", "ni sam", "ne sam"], ru: "Сегодня меня нет дома.", n: "nisam = ne + sam, слитно: nisam, nisi, nije." },
  { s: 4, t: "Molim vas, ___ da platite.", a: "ne zaboravite", o: ["ne zaboravite", "nezaboravite", "ne-zaboravite"], ru: "Пожалуйста, не забудьте заплатить.", n: "ne с глаголом раздельно: ne zaboravite." },
  { s: 4, t: "To je ___ pitanje.", a: "nevažno", o: ["nevažno", "ne važno", "ne-važno"], ru: "Это неважный вопрос.", n: "С прилагательными и существительными ne слитно, как в русском: nevažno, neprijatno, nesreća." },
  { s: 4, t: "___ je stan slobodan?", a: "Da li", o: ["Da li", "Dali", "Da-li"], ru: "Квартира свободна?", n: "da li два слова. dali это другое слово: «дали» (от dati)." },
  { s: 4, t: "Ne idem ___ sam bolestan.", a: "zato što", o: ["zato što", "zatošto", "za to što"], ru: "Я не иду, потому что болен.", n: "zato što = потому что, два слова, как и в русском." },
  { s: 4, t: "___ ne zna.", a: "Niko", o: ["Niko", "Ni ko", "Nik o"], ru: "Никто не знает.", n: "niko, ništa, neko, nešto пишутся слитно, как «никто», «ничего»." },
  { s: 4, t: "Ne razgovaram ___.", a: "ni sa kim", o: ["ni sa kim", "nisa kim", "nisakim"], ru: "Я ни с кем не разговариваю.", n: "Если между ni и kim стоит предлог, пишут раздельно: ni sa kim, ni o čemu. Как русское «ни с кем»." },
  { s: 4, t: "Kirija je ___ evra.", a: "petsto", o: ["petsto", "pet sto", "pet-sto"], ru: "Аренда пятьсот евро.", n: "Сотни одним словом: dvesta, petsto. А десятки с единицами раздельно: dvadeset pet." },
  { s: 4, t: "Imam ___ godina.", a: "trideset pet", o: ["trideset pet", "tridesetpet", "trideset-pet"], ru: "Мне тридцать пять лет.", n: "Составные числа раздельно, как в русском: trideset pet." },
  { s: 4, t: "On ___ kasni.", a: "uvek", o: ["uvek", "u vek", "u-vek"], ru: "Он всегда опаздывает.", n: "uvek (всегда) одно слово." },

  // --- 5: запятые ---
  { s: 5, k: "pick", q: CAP, ru: "Я думаю, что квартира свободна.", o: ["Mislim da je stan slobodan.", "Mislim, da je stan slobodan.", "Mislim da, je stan slobodan."], ai: 0, n: "Главное отличие от русского: перед da запятую не ставят." },
  { s: 5, k: "pick", q: CAP, ru: "Надеюсь, что всё в порядке.", o: ["Nadam se da je sve u redu.", "Nadam se, da je sve u redu.", "Nadam, se da je sve u redu."], ai: 0, n: "Перед da запятая не нужна: Nadam se da…" },
  { s: 5, k: "pick", q: CAP, ru: "Я знаю, где банк.", o: ["Znam gde je banka.", "Znam, gde je banka.", "Znam gde, je banka."], ai: 0, n: "Если такая часть (gde, šta, kad, ako…) идёт после главной, запятую не ставят: Znam gde je banka." },
  { s: 5, k: "pick", q: CAP, ru: "Напиши мне (дай знать), когда придёшь.", o: ["Javi mi kad dođeš.", "Javi mi, kad dođeš.", "Javi, mi kad dođeš."], ai: 0, n: "Сначала главная часть, потом kad: запятой нет." },
  { s: 5, k: "pick", q: CAP, ru: "Когда придёшь, напиши мне (дай знать).", o: ["Kad dođeš, javi mi.", "Kad dođeš javi mi.", "Kad, dođeš javi mi."], ai: 0, n: "Если часть с kad, ako, gde стоит первой, запятая нужна: Kad dođeš, javi mi." },
  { s: 5, k: "pick", q: CAP, ru: "Квартира хорошая, но дорогая.", o: ["Stan je dobar, ali je skup.", "Stan je dobar ali je skup.", "Stan je, dobar ali je skup."], ai: 0, n: "Перед ali (но), a, nego запятая нужна, как в русском." },
  { s: 5, k: "pick", q: CAP, ru: "Привет, Марко!", o: ["Zdravo, Marko!", "Zdravo Marko!"], ai: 0, n: "Обращение отделяется запятой: Zdravo, Marko! Izvinite, gospodine." },
  { s: 5, k: "pick", q: CAP, ru: "Я покупаю хлеб и молоко.", o: ["Kupujem hleb i mleko.", "Kupujem hleb, i mleko.", "Kupujem, hleb i mleko."], ai: 0, n: "Перед i запятую не ставят, как и в русском." },

  // --- 6: напиши сам ---
  { s: 6, k: "type", strict: true, h: "kuća", ru: "Это мой дом.", a: ["Ovo je moja kuća."], n: "В слове kuća пишется мягкая буква ć: Ovo je moja kuća." },
  { s: 6, k: "type", strict: true, ru: "Я учу сербский язык.", a: ["Ja učim srpski jezik.", "Učim srpski jezik.", "Ja učim srpski.", "Učim srpski."], n: "В слове srpski пишется p (как слышится), и названия языков пишутся с маленькой буквы." },
  { s: 6, k: "type", strict: true, ru: "Мы живём в Нови-Саде.", a: ["Mi živimo u Novom Sadu.", "Živimo u Novom Sadu."], n: "В составных названиях городов оба слова пишутся с большой буквы и без дефиса: u Novom Sadu." },
  { s: 6, k: "type", strict: true, ru: "Я не знаю, где банк.", a: ["Ne znam gde je banka.", "Ja ne znam gde je banka."], n: "Отрицание ne с обычными глаголами пишется раздельно (ne znam), а перед gde в придаточном предложении запятая в сербском не ставится." },
  { s: 6, k: "type", strict: true, h: "gotovina", ru: "У меня нет наличных.", a: ["Nemam gotovinu.", "Ja nemam gotovinu.", "Nemam gotovine.", "Ja nemam gotovine."], n: "Отрицание nemam (у меня нет) всегда пишется слитно." },
  { s: 6, k: "type", strict: true, ru: "Думаю, что квартира свободна.", a: ["Mislim da je stan slobodan.", "Ja mislim da je stan slobodan."], n: "Перед союзом da (что) в сербском запятая не ставится: Mislim da je stan slobodan." }
] };
