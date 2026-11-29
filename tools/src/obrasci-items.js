// Source for the "по образцу" quiz: pattern drills in the style of classic textbooks for Russian speakers
// (transform one form into another, confirm or deny, possessives from names). Item format as in brojevi-items.js;
// h is shown as a hint in brackets (a name or the dictionary form to put into the gap).
const b = (s, t, a, o, ru, n, h) => ({ s, t, a, o, ru, n, ...(h ? { h } : {}) });
const pk = (s, q, ru, o, n) => ({ s, k: "pick", q, ru, o, ai: 0, n });
const items = [
  // --- 1: Milanov, Draganin ---
  b(1, "Ovo je ___ sestra.", "Milanova", ["Milanov", "Milanova", "Milanovo"], "Это сестра Милана.", "От мужского имени на согласный: -ov. sestra женского рода, поэтому Milanova.", "Milan"),
  b(1, "Ovo je ___ brat.", "Draganin", ["Draganin", "Draganina", "Draganino"], "Это брат Драганы.", "От имени на -a: -in. brat мужского рода, поэтому Draganin.", "Dragana"),
  b(1, "Ovo je ___ auto.", "tatin", ["tatin", "tatina", "tatino"], "Это папина машина.", "tata кончается на -a, поэтому -in: tatin. auto мужского рода.", "tata"),
  b(1, "Gde je ___ torba?", "mamina", ["mamin", "mamina", "mamino"], "Где мамина сумка?", "mama → mamin; torba женского рода → mamina."),
  b(1, "To je ___ pismo.", "Markovo", ["Markov", "Markova", "Markovo"], "Это письмо Марко.", "Marko → Markov (o отпадает); pismo среднего рода → Markovo.", "Marko"),
  b(1, "Ovo su ___ roditelji.", "Milanovi", ["Milanovi", "Milanove", "Milanova"], "Это родители Милана.", "roditelji — мн. число мужского рода, поэтому Milanovi.", "Milan"),
  b(1, "Ovo je ___ kuća.", "bakina", ["bakin", "bakina", "bakino"], "Это бабушкин дом.", "baka → bakin; kuća женского рода → bakina.", "baka"),
  b(1, "Ovo je ___ portret.", "stričev", ["stričev", "stricov", "strikov"], "Это портрет дяди.", "После c суффикс -ev, а c меняется на č: stric → stričev.", "stric"),
  b(1, "Ovo je ___ rečnik.", "Vukov", ["Vukov", "Vukev", "Vukin"], "Это словарь Вука.", "Vuk кончается на твёрдый согласный → -ov: Vukov.", "Vuk"),

  // --- 2: u subotu или subotom ---
  b(2, "___ idemo na izlet.", "U subotu", ["U subotu", "Subotom", "U subota"], "В субботу едем на экскурсию.", "Один раз, в эту субботу: u + винительный, u subotu."),
  b(2, "Ne volim da ustajem rano ___.", "subotom", ["subotom", "u subotu", "u subota"], "По субботам не люблю рано вставать.", "Каждую субботу, «по субботам»: творительный без предлога, subotom."),
  b(2, "Bazen je zatvoren ___.", "ponedeljkom", ["ponedeljkom", "u ponedeljak", "ponedeljak"], "По понедельникам бассейн закрыт.", "Регулярно, «по понедельникам»: ponedeljkom."),
  b(2, "Doći ću ___.", "u petak", ["u petak", "petkom", "u petku"], "Приду в пятницу.", "Одна пятница: u petak."),
  b(2, "Pijaca radi ___ do podne.", "nedeljom", ["nedeljom", "u nedelju", "u nedelji"], "По воскресеньям рынок работает до полудня.", "Каждое воскресенье: nedeljom."),
  b(2, "Sastanak je ___ u deset.", "u sredu", ["u sredu", "sredom", "u sreda"], "Встреча в среду в десять.", "Одна среда: u + винительный, u sredu (sreda → sredu)."),

  // --- 3: вопросы и краткие ответы ---
  pk(3, "Сделайте вопрос с li: «Ana je kod kuće.»", "Ана дома?", ["Je li Ana kod kuće?", "Da li Ana je kod kuće?", "Li je Ana kod kuće?"], "С biti в 3-м лице ед. числа можно начать с краткой формы: Je li…? Второй вариант: Da li je Ana kod kuće?"),
  pk(3, "Сделайте вопрос с li: «Ti si umoran.»", "Ты устал?", ["Jesi li umoran?", "Si li umoran?", "Da li umoran si?"], "С biti вопрос с li начинается с полной формы: Jesi li…? Краткое si первым стоять не может."),
  pk(3, "Сделайте вопрос с li: «Ti ideš u školu.»", "Ты идёшь в школу?", ["Ideš li u školu?", "Li ideš u školu?", "Da ideš li u školu?"], "Глагол + li + остальное: Ideš li u školu?"),
  pk(3, "Сделайте вопрос с li: «Vi govorite srpski.»", "Вы говорите по-сербски?", ["Govorite li srpski?", "Da li govorite li srpski?", "Li govorite srpski?"], "Govorite li…? Или Da li govorite…? Но не оба li сразу."),
  pk(3, "Сделайте вопрос с da li: «Oni imaju stan.»", "У них есть квартира?", ["Da li oni imaju stan?", "Da oni li imaju stan?", "Oni li da imaju stan?"], "Da li + обычное предложение без изменений."),
  b(3, "Jesi li iz Moskve? — ___.", "Jesam", ["Jesam", "Sam", "Jesi"], "Ты из Москвы? — Да.", "Ответ одним словом: только полная форма, Jesam. Краткое sam одно не стоит."),
  b(3, "Je li stan slobodan? — Da, ___.", "jeste", ["jeste", "je", "jesam"], "Квартира свободна? — Да.", "Краткий ответ про он/она/оно: (Da,) jeste. Отрицательный: Nije."),
  b(3, "Da li radiš danas? — Ne, ___.", "ne radim", ["ne radim", "nisam", "nije"], "Ты сегодня работаешь? — Нет.", "На вопрос с глаголом отвечают тем же глаголом: Da, radim. / Ne, ne radim."),

  // --- 4: куда → где ---
  b(4, "Idemo u našu kuću. — Sad smo u ___.", "našoj kući", ["našoj kući", "našu kuću", "naše kuće"], "Идём в наш дом. — Теперь мы в нашем доме.", "Куда? — винительный (u našu kuću). Где? — местный: у женского рода прилагательное -oj, существительное -i."),
  b(4, "Idemo u malu piceriju. — Sad smo u ___.", "maloj piceriji", ["maloj piceriji", "malu piceriju", "male picerije"], "Идём в маленькую пиццерию. — Теперь мы в маленькой пиццерии.", "Где? — maloj piceriji (-oj, -i)."),
  b(4, "Idem na veliku terasu. — Sad sam na ___.", "velikoj terasi", ["velikoj terasi", "veliku terasu", "velike terase"], "Иду на большую террасу. — Теперь я на большой террасе.", "na + где? — местный: velikoj terasi."),
  b(4, "Gosti idu na Draganin rođendan. — Gosti su na ___.", "Draganinom rođendanu", ["Draganinom rođendanu", "Draganin rođendan", "Draganinog rođendana"], "Гости идут на день рождения Драганы. — Гости на дне рождения Драганы.", "Мужской род в местном: прилагательное -om, существительное -u."),
  b(4, "Idem u novi stan. — Sad sam u ___.", "novom stanu", ["novom stanu", "novi stan", "novog stana"], "Иду в новую квартиру. — Теперь я в новой квартире.", "stan мужского рода: novom stanu."),
  b(4, "Idem u banku. — Sad sam u ___.", "banci", ["banci", "banku", "banke"], "Иду в банк. — Теперь я в банке.", "banka: перед -i k меняется на c, u banci."),
  b(4, "Idem u školu. — Sad sam u ___.", "školi", ["školi", "škole", "školu"], "Иду в школу. — Теперь я в школе.", "Где? — местный падеж: женский род на -a меняет -a на -i, u školi. škole — это «школы» или «из школы»."),
  b(4, "Idem u prodavnicu. — Sad sam u ___.", "prodavnici", ["prodavnici", "prodavnice", "prodavnicu"], "Иду в магазин. — Теперь я в магазине.", "prodavnica женского рода (на -a), хотя «магазин» по-русски мужской. Где? — u prodavnici."),
  b(4, "Idem u kuhinju. — Sad sam u ___.", "kuhinji", ["kuhinji", "kuhinje", "kuhinju"], "Иду на кухню. — Теперь я на кухне.", "kuhinja → u kuhinji (-a меняется на -i). По-сербски «в кухне»: u, а не na."),
  b(4, "Stavljam račun u knjigu. — Račun je u ___.", "knjizi", ["knjizi", "knjigi", "knjige"], "Кладу чек в книгу. — Чек в книге.", "knjiga: перед -i g меняется на z, u knjizi. Так же banka → u banci, ruka → u ruci."),

  // --- 5: кого → с кем ---
  b(5, "Vidim našeg suseda. — Pričam s ___.", "našim susedom", ["našim susedom", "našeg suseda", "našem susedu"], "Вижу нашего соседа. — Говорю с нашим соседом.", "S kim? — творительный: прилагательное -im, существительное -om."),
  b(5, "Imam novog prijatelja. — Idem u školu s ___.", "novim prijateljem", ["novim prijateljem", "novim prijateljom", "novog prijatelja"], "У меня новый друг. — Хожу в школу с новым другом.", "После мягкого lj окончание -em: prijateljem."),
  b(5, "Zovem svoju sestru. — Razgovaram sa ___.", "svojom sestrom", ["svojom sestrom", "svoju sestru", "svojoj sestri"], "Зову свою сестру. — Разговариваю со своей сестрой.", "Женский род в творительном: -om и -om, svojom sestrom."),
  b(5, "Čekam svoju baku. — Putujem sa ___.", "svojom bakom", ["svojom bakom", "svoju baku", "svojoj baki"], "Жду свою бабушку. — Еду со своей бабушкой.", "sa + творительный: svojom bakom."),
  b(5, "Ovo je naš autobus. — Uvek putujemo ___.", "autobusom", ["autobusom", "sa autobusom", "u autobusu"], "Это наш автобус. — Мы всегда ездим автобусом.", "Чем? (транспорт, средство) — творительный без предлога: autobusom."),
  b(5, "Imam karticu. — Plaćam ___.", "karticom", ["karticom", "sa karticom", "u kartici"], "У меня есть карта. — Плачу картой.", "Средство — без предлога: karticom. sa значит «вместе с»."),

  // --- 6: родительный ---
  b(6, "Milan želi da kupi lep notes. — U prodavnici nema ni jednog ___.", "lepog notesa", ["lepog notesa", "lep notes", "lepom notesu"], "Милан хочет купить красивый блокнот. — В магазине нет ни одного красивого блокнота.", "nema + родительный: прилагательное -og, существительное -a."),
  b(6, "Ovo je Milanov mlađi brat. — Idem kod ___.", "Milanovog mlađeg brata", ["Milanovog mlađeg brata", "Milanov mlađi brat", "Milanovom mlađem bratu"], "Это младший брат Милана. — Иду к младшему брату Милана.", "kod + родительный. После мягкого đ: mlađeg (-eg, не -og)."),
  b(6, "Vidiš svoju prijateljicu. — Ideš kod ___.", "svoje prijateljice", ["svoje prijateljice", "svoju prijateljicu", "svojoj prijateljici"], "Ты видишь свою подругу. — Идёшь к своей подруге.", "kod + родительный, женский род: -e и -e."),
  b(6, "Majka je u našoj kuhinji. — Ona izlazi iz ___.", "naše kuhinje", ["naše kuhinje", "našu kuhinju", "našoj kuhinji"], "Мама в нашей кухне. — Она выходит из нашей кухни.", "iz + родительный: naše kuhinje."),
  b(6, "Imam vremena. — Danas nemam ___.", "vremena", ["vremena", "vreme", "vremenu"], "У меня есть время. — Сегодня у меня нет времени.", "nemam + родительный: vreme → vremena."),
  b(6, "Ima li mleka? — Ne, nema ___.", "mleka", ["mleka", "mleko", "mleku"], "Молоко есть? — Нет, молока нет.", "nema + родительный: mleka."),

  // --- 7: дательный ---
  b(7, "Kupujem poklon ___.", "veseloj sestri", ["veseloj sestri", "veselu sestru", "vesele sestre"], "Покупаю подарок весёлой сестре.", "Кому? — дательный: женский род -oj и -i.", "vesela sestra"),
  b(7, "Pišem pismo ___.", "dobrom drugu", ["dobrom drugu", "dobrog druga", "dobrim drugom"], "Пишу письмо хорошему другу.", "Кому? — мужской род: -om и -u.", "dobar drug"),
  b(7, "Dajem kiriju ___.", "našem stanodavcu", ["našem stanodavcu", "našeg stanodavca", "našim stanodavcem"], "Отдаю аренду нашему хозяину квартиры.", "После š прилагательное на -em: našem. В stanodavac выпадает a: stanodavcu.", "naš stanodavac"),
  b(7, "___ se sviđa poklon.", "Dragani", ["Dragani", "Draganu", "Dragana"], "Драгане нравится подарок.", "Кому нравится? — дательный: Dragani.", "Dragana"),
  b(7, "Sviđa ___ se lančić.", "mu", ["mu", "ga", "njega"], "Ему нравится цепочка.", "Кому? — краткое дательное mu. ga — это «его» (кого?).", "on"),

  // --- 8: числа с прилагательными ---
  b(8, "Imam dva ___.", "nova filma", ["nova filma", "novih filmova", "novi filmovi"], "У меня два новых фильма.", "После 2, 3, 4 у мужского рода прилагательное и существительное на -a.", "nov film"),
  b(8, "Kupila sam dve ___.", "lepe haljine", ["lepe haljine", "lepih haljina", "lepa haljina"], "Я купила два красивых платья.", "После dve у женского рода всё на -e (родительный ед. числа).", "lepa haljina"),
  b(8, "U gradu ima pet ___.", "dobrih bioskopa", ["dobrih bioskopa", "dobra bioskopa", "dobri bioskopi"], "В городе пять хороших кинотеатров.", "После 5 и больше — родительный мн. числа: -ih и -a.", "dobar bioskop"),
  b(8, "Stan ima tri ___.", "velike sobe", ["velike sobe", "velikih soba", "velika soba"], "В квартире три большие комнаты.", "После 3 у женского рода: -e.", "velika soba"),
  b(8, "U razredu je dvadeset jedan ___.", "dobar đak", ["dobar đak", "dobra đaka", "dobrih đaka"], "В классе двадцать один хороший ученик.", "Число кончается на 1 — как после jedan: именительный ед. числа.", "dobar đak"),
  b(8, "Agencija ima četiri ___.", "slobodna stana", ["slobodna stana", "slobodnih stanova", "slobodni stanovi"], "У агентства четыре свободные квартиры.", "После 4 у мужского рода -a: slobodna stana.", "slobodan stan"),

  // --- 9: инфинитив → da ---
  b(9, "Želim gledati film. — Želim da ___ film.", "gledam", ["gledam", "gledati", "gleda"], "Хочу посмотреть фильм.", "Вместо инфинитива — da + глагол в том же лице: želim da gledam."),
  b(9, "Dragana želi pozvati drugarice. — Dragana želi da ___ drugarice.", "pozove", ["pozove", "pozovem", "pozvati"], "Драгана хочет пригласить подруг.", "Она → 3-е лицо: da pozove."),
  b(9, "Možemo ići zajedno. — Možemo da ___ zajedno.", "idemo", ["idemo", "idu", "ići"], "Мы можем пойти вместе.", "Мы → da idemo."),
  b(9, "Moram platiti račun. — Moram da ___ račun.", "platim", ["platim", "platiti", "plati"], "Мне надо оплатить счёт.", "Я → da platim."),
  b(9, "Može biti dosadno. — Može da ___ dosadno.", "bude", ["bude", "je", "biti"], "Может быть скучно.", "biti после da → bude (budem, budeš, bude…)."),
  b(9, "Hoću biti lekar. — Hoću da ___ lekar.", "budem", ["budem", "sam", "bude"], "Хочу быть врачом.", "Я → da budem. И lekar в именительном, не «врачом»."),

  // --- 10: прошедшее время ---
  b(10, "Danas jedem sladoled. — Juče sam ___ sladoled.", "jeo", ["jeo", "jedao", "jedio"], "Сегодня ем мороженое. — Вчера я ел мороженое.", "jesti: -sti отпадает → jeo, jela (как русское «ел»)."),
  b(10, "Danas mogu da dođem. — Juče nisam ___ da dođem.", "mogao", ["mogao", "mogo", "možao"], "Сегодня могу прийти. — Вчера я не мог прийти.", "moći: появляется g, как в русском «мог»: mogao, mogla."),
  b(10, "Ana danas ide u grad. — Ana je juče ___ u grad.", "išla", ["išla", "idela", "išao"], "Ана сегодня идёт в город. — Ана вчера ходила в город.", "ići → išao (м.), išla (ж.)."),
  b(10, "Danas kažem istinu. — Juče sam ___ istinu.", "rekao", ["rekao", "rečeo", "rekoo"], "Сегодня говорю правду. — Вчера я сказал правду.", "reći → rekao, rekla (ср. «изрёк»)."),
  b(10, "Milan se danas vraća. — Milan se juče ___.", "vratio", ["vratio", "je vratio", "vratilo"], "Милан сегодня возвращается. — Милан вчера вернулся.", "У возвратных в 3-м лице je перед se выпадает: Vratio se. В отрицании оба: Nije se vratio."),
  b(10, "Danas nalazim ključ. — Juče sam ___ ključ.", "našao", ["našao", "nađao", "naćao"], "Сегодня нахожу ключ. — Вчера я нашёл ключ.", "naći, как ići: našao, našla."),
  b(10, "Dragana danas dolazi. — Dragana je juče ___.", "došla", ["došla", "došao", "dođela"], "Драгана сегодня приходит. — Драгана вчера пришла.", "doći → došao (м.), došla (ж.)."),

  // --- 11: ne …, već … ---
  pk(11, "Возразите: «Milan živi u centru.» (на самом деле на окраине)", "Милан живёт не в центре, а на окраине.", ["Milan ne živi u centru, već na periferiji.", "Milan živi ne u centru, a periferiji.", "Milan ne živi u centru, već u periferiji."], "«не …, а …» = ne …, već …. И periferija — с na: na periferiji."),
  pk(11, "Возразите: «Ličiš na oca?» (на самом деле на деда)", "Я похож не на отца, а на деда.", ["Ne ličim na oca, već na dedu.", "Ne ličim na oca, već na deda.", "Ličim ne na oca, već dedu."], "ličiti na + винительный: na oca, na dedu (deda → dedu, как женский род)."),
  pk(11, "Возразите: «Stan je u prizemlju.» (на самом деле на втором этаже)", "Квартира не на первом этаже, а на втором.", ["Stan nije u prizemlju, već na spratu.", "Stan ne je u prizemlju, već na spratu.", "Stan nije u prizemlju, već u spratu."], "«не есть» = nije. na spratu — на (верхнем) этаже, prizemlje — первый этаж."),
  pk(11, "Возразите: «Dragana voli kuću.» (на самом деле квартиру)", "Драгана любит не дом, а квартиру.", ["Dragana ne voli kuću, već stan.", "Dragana ne voli kuću, već stana.", "Dragana voli ne kuću, a stan."], "ne перед глаголом, дальше već + то же падежное: kuću → stan (винительный)."),

  // --- 12: да, так / нет, не так ---
  pk(12, "Известно: Marko je iz Niša. Ответьте на «Marko je iz Beograda.»", "Утверждение: «Марко из Белграда». Марко из Ниша.", ["Ne, nije tako. Marko je iz Niša.", "Da, tako je. Marko je iz Beograda.", "Ne, nisam tako. Marko je iz Niša."], "Возразить: Ne, nije tako. И сказать, как на самом деле."),
  pk(12, "Известно: Ana radi u banci. Ответьте на «Ana radi u banci.»", "Утверждение: «Ана работает в банке». Ана работает в банке.", ["Da, tako je. Ana radi u banci.", "Ne, nije tako. Ana ne radi u banci.", "Da, nije tako. Ana radi u banci."], "Подтвердить: Da, tako je. И повторить утверждение."),
  pk(12, "Известно: stan nema terasu. Ответьте на «Stan ima terasu.»", "Утверждение: «В квартире есть терраса». Террасы нет.", ["Ne, nije tako. Stan nema terasu.", "Ne, nije tako. Stan ne ima terasu.", "Da, tako je. Stan ima terasu."], "«не имеет» — одним словом: nema."),
  pk(12, "Известно: kirija je 400 evra. Ответьте на «Kirija je 500 evra.»", "Утверждение: «Аренда 500 евро». Аренда 400 евро.", ["Ne, nije tako. Kirija je četiristo evra.", "Ne, nije tako. Kirija je četiri sto evra.", "Da, tako je. Kirija je petsto evra."], "400 = četiristo, одним словом."),

  // --- 13: родственники ---
  b(13, "Brat moje mame je moj ___.", "ujak", ["ujak", "stric", "teča"], "Брат моей мамы — мой дядя.", "Брат матери — ujak, брат отца — stric."),
  b(13, "Brat mog tate je moj ___.", "stric", ["stric", "ujak", "teča"], "Брат моего папы — мой дядя.", "Брат отца — stric."),
  b(13, "Sestra moje mame je moja ___.", "tetka", ["tetka", "strina", "ujna"], "Сестра моей мамы — моя тётя.", "Сестра отца или матери — tetka."),
  b(13, "Žena mog strica je moja ___.", "strina", ["strina", "ujna", "tetka"], "Жена моего дяди (брата отца) — моя тётя.", "Жена stric — strina."),
  b(13, "Žena mog ujaka je moja ___.", "ujna", ["ujna", "strina", "tetka"], "Жена моего дяди (брата матери) — моя тётя.", "Жена ujak — ujna."),
  b(13, "Muž moje tetke je moj ___.", "teča", ["teča", "ujak", "stric"], "Муж моей тёти — мой дядя.", "Муж tetka — teča (или tetak)."),

  // --- 14: напиши сам ---
  { s: 14, k: "type", h: "Milanov", ru: "Это сестра Милана.", a: ["Ovo je Milanova sestra.", "To je Milanova sestra."], n: "От мужского имени Milan образуется притяжательное прилагательное Milanov, с женским родом (sestra) — Milanova sestra." },
  { s: 14, k: "type", ru: "Банк закрыт по воскресеньям.", a: ["Banka je zatvorena nedeljom.", "Nedeljom je banka zatvorena."], n: "Регулярное действие по дням недели передаётся творительным падежом без предлога: nedeljom (по воскресеньям)." },
  { s: 14, k: "type", ru: "Мы живём в новой квартире.", a: ["Mi živimo u novom stanu.", "Živimo u novom stanu.", "U novom stanu živimo."], n: "Где? (местный падеж) для мужского рода (novi stan) имеет окончания -om / -u: u novom stanu." },
  { s: 14, k: "type", h: "želim / hoću", ru: "Я хочу снять квартиру.", a: ["Želim da iznajmim stan.", "Ja želim da iznajmim stan.", "Hoću da iznajmim stan.", "Ja hoću da iznajmim stan."], n: "Вместо русского инфинитива после želim / hoću используется da + настоящее время: da iznajmim stan." },
  { s: 14, k: "type", ru: "Да, так и есть.", a: ["Da, tako je.", "Tako je."], n: "Устойчивая фраза согласия: Da, tako je." },
  { s: 14, k: "type", ru: "Нет, это не так.", a: ["Ne, nije tako.", "Nije tako."], n: "Устойчивая фраза возражения: Ne, nije tako." }
];
module.exports = { STAGES: { 1: "Чей? Milanov, Draganin", 2: "u subotu или subotom", 3: "Вопросы и краткие ответы", 4: "Куда → где", 5: "Кого → с кем, чем", 6: "Родительный: нет, к кому, откуда", 7: "Дательный: кому", 8: "Числа с прилагательными", 9: "Инфинитив → da", 10: "Прошедшее время", 11: "не …, а … (ne …, već …)", 12: "Да, так / нет, не так", 13: "Родственники", 14: "Напиши сам" }, ITEMS: items };
