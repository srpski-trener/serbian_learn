// Source for the se quiz. Stages: 1 нужен ли se, 2 форма глагола, 3 где стоит se, 4 безличное se.
// Blank items: t with ___, a = answer, o = options ("без se" = nothing goes in the gap). Pick items: k "pick", o sentences, ai right index.
const NONE = "без se";
const YN = ["se", NONE];
module.exports = { NONE, STAGES: { 1: "Нужен ли se?", 2: "Форма глагола", 3: "Где стоит se", 4: "Безличное se", 5: "Напиши сам" }, ITEMS: [
  // --- 1: нужен ли se ---
  { s: 1, t: "Ja ___ zovem Mihail.", a: "se", o: YN, ru: "Меня зовут Михаил.", n: "zvati se = называться. Дословно «я себя зову Михаил»." },
  { s: 1, t: "Kako ___ zoveš?", a: "se", o: YN, ru: "Как тебя зовут?", n: "Kako se zoveš? Без se получится «как ты зовёшь (кого-то)?»" },
  { s: 1, t: "Ja ___ budim u sedam.", a: "se", o: YN, ru: "Я просыпаюсь в семь.", n: "buditi se = просыпаться (будить себя). Как в русском: будить / будиться." },
  { s: 1, t: "Ja ___ budim dete u sedam.", a: NONE, o: YN, ru: "Я бужу ребёнка в семь.", n: "Здесь будят кого-то другого (dete), поэтому se не нужен." },
  { s: 1, t: "Ana ___ tušira ujutru.", a: "se", o: YN, ru: "Ана принимает душ утром.", n: "tuširati se = принимать душ (дословно «душить себя водой»)." },
  { s: 1, t: "Mi ___ selimo u novi stan.", a: "se", o: YN, ru: "Мы переезжаем в новую квартиру.", n: "seliti se = переезжать. Без se seliti значит «перевозить кого-то»." },
  { s: 1, t: "Oni ___ useljavaju u subotu.", a: "se", o: YN, ru: "Они въезжают в субботу.", n: "useljavati se = въезжать в квартиру. А выезжать = iseljavati se." },
  { s: 1, t: "Ja ___ odmaram vikendom.", a: "se", o: YN, ru: "Я отдыхаю по выходным.", n: "Не как в русском: «отдыхать» без -ся, а в сербском odmarati se." },
  { s: 1, t: "Da li ___ sećaš Marka?", a: "se", o: YN, ru: "Ты помнишь Марко?", n: "Не как в русском: «помнить» без -ся, а в сербском sećati se. Кого помнишь, стоит в родительном падеже: Marka." },
  { s: 1, t: "Deca ___ igraju u parku.", a: "se", o: YN, ru: "Дети играют в парке.", n: "Не как в русском: дети играют = igrati se." },
  { s: 1, t: "Momci ___ igraju fudbal subotom.", a: NONE, o: YN, ru: "Парни играют в футбол по субботам.", n: "Если сказано, во что играют (fudbal, tenis), говорят igrati fudbal без se. А просто «играть» как дети = igrati se." },
  { s: 1, t: "Film ___ počinje u osam.", a: NONE, o: YN, ru: "Фильм начинается в восемь.", n: "Не как в русском: «начинается», но в сербском počinjati без se: film počinje." },
  { s: 1, t: "Čas ___ završava u devet.", a: "se", o: YN, ru: "Урок заканчивается в девять.", n: "završavati se = заканчиваться. А вот «начинаться» = počinjati без se." },
  { s: 1, t: "Danas ___ ostajem kod kuće.", a: NONE, o: YN, ru: "Сегодня я остаюсь дома.", n: "Не как в русском: «остаюсь», но в сербском ostajati без se." },
  { s: 1, t: "Nadam ___ da je stan slobodan.", a: "se", o: YN, ru: "Надеюсь, что квартира свободна.", n: "nadati se = надеяться, как и в русском с -ся." },
  { s: 1, t: "Zašto ___ smeješ?", a: "se", o: YN, ru: "Почему ты смеёшься?", n: "smejati se = смеяться." },
  { s: 1, t: "On ___ bavi sportom.", a: "se", o: YN, ru: "Он занимается спортом.", n: "baviti se = заниматься (чем-то): baviti se sportom, baviti se nekretninama." },
  { s: 1, t: "Kako ___ osećaš danas?", a: "se", o: YN, ru: "Как ты себя чувствуешь сегодня?", n: "osećati se = чувствовать себя." },
  { s: 1, t: "Ja ___ šetam svako veče.", a: NONE, o: YN, ru: "Я гуляю каждый вечер.", n: "šetati = гулять, без se, как и в русском." },
  { s: 1, t: "Plašim ___ pasa.", a: "se", o: YN, ru: "Я боюсь собак.", n: "plašiti se = бояться. Чего боишься, стоит в родительном падеже: pasa." },
  { s: 1, t: "Ja ___ učim srpski.", a: NONE, o: YN, ru: "Я учу сербский.", n: "učiti что-то = учить, без se." },
  { s: 1, t: "Vraćam ___ kući u šest.", a: "se", o: YN, ru: "Я возвращаюсь домой в шесть.", n: "vraćati se = возвращаться." },
  { s: 1, t: "Šta ___ dešava?", a: "se", o: YN, ru: "Что происходит?", n: "Не как в русском: «происходит» без -ся, а в сербском dešavati se." },

  // --- 2: форма глагола ---
  { s: 2, h: "vi", t: "Kako se ___?", a: "zovete", o: ["zovete", "zovemo", "zovu", "zoveš"], ru: "Как вас зовут?", n: "zvati se: zovem se, zoveš se, zove se, zovemo se, zovete se, zovu se." },
  { s: 2, t: "Moja sestra se ___ Ana.", a: "zove", o: ["zove", "zovem", "zovu", "zoveš"], ru: "Мою сестру зовут Ана.", n: "Sestra = ona, значит zove se." },
  { s: 2, t: "Oni se ___ u Novi Sad.", a: "sele", o: ["sele", "selimo", "seli", "seliš"], ru: "Они переезжают в Нови-Сад.", n: "seliti se: selim se, seliš se, seli se, selimo se, selite se, sele se." },
  { s: 2, t: "Mi se ___ sutra u devet.", a: "vidimo", o: ["vidimo", "vidite", "vide", "vidiš"], ru: "Мы увидимся завтра в девять.", n: "videti se = видеться. Vidimo se! = Увидимся!" },
  { s: 2, t: "Ti se ___ rano, zar ne?", a: "budiš", o: ["budiš", "budim", "budi", "budite"], ru: "Ты рано просыпаешься, да?", n: "buditi se: budim se, budiš se, budi se…" },
  { s: 2, t: "Deca se ___ u dvorištu.", a: "igraju", o: ["igraju", "igra", "igramo", "igraš"], ru: "Дети играют во дворе.", n: "Deca требует глагол во множественном числе: deca se igraju." },
  { s: 2, h: "ja", t: "Dobro se ___ prvog dana u Beogradu.", a: "sećam", o: ["sećam", "sećaš", "seća", "sećaju"], ru: "Я хорошо помню первый день в Белграде.", n: "sećati se: sećam se, sećaš se, seća se, sećamo se, sećate se, sećaju se." },
  { s: 2, h: "vi", t: "Da li se ___ ovde?", a: "odmarate", o: ["odmarate", "odmaramo", "odmaraju", "odmaraš"], ru: "Вы здесь отдыхаете?", n: "odmarati se: odmaram se, odmaraš se, odmara se, odmaramo se, odmarate se, odmaraju se." },
  { s: 2, h: "ti", t: "Kako se ___ posle selidbe?", a: "osećaš", o: ["osećaš", "osećam", "oseća", "osećate"], ru: "Как ты себя чувствуешь после переезда?", n: "osećati se: osećam se, osećaš se, oseća se…" },
  { s: 2, t: "Moj komšija se ___ nekretninama.", a: "bavi", o: ["bavi", "bavim", "bave", "baviš"], ru: "Мой сосед занимается недвижимостью.", n: "Komšija = on, значит bavi se." },
  { s: 2, h: "vi", t: "Kada se ___ kući?", a: "vraćate", o: ["vraćate", "vraćamo", "vraćaju", "vraća"], ru: "Когда вы возвращаетесь домой?", n: "vraćati se: vraćam se, vraćaš se, vraća se, vraćamo se, vraćate se, vraćaju se." },
  { s: 2, h: "mi", t: "U ponedeljak se ___ u novi stan.", a: "useljavamo", o: ["useljavamo", "useljavate", "useljavaju", "useljava"], ru: "В понедельник мы въезжаем в новую квартиру." },

  // --- 3: где стоит se ---
  { s: 3, k: "pick", ru: "Меня зовут Марко.", o: ["Zovem se Marko.", "Se zovem Marko.", "Ja zovem se Marko."], ai: 0, n: "se никогда не стоит первым. Оно встаёт на второе место: Zovem se Marko или Ja se zovem Marko." },
  { s: 3, k: "pick", ru: "Как вас зовут?", o: ["Kako se zovete?", "Kako zovete se?", "Se kako zovete?"], ai: 0, n: "Вопросительное слово первое, se сразу за ним: Kako se zovete?" },
  { s: 3, k: "pick", g: { mi: ["P", "мне"] }, ru: "Мне нравится квартира.", o: ["Sviđa mi se stan.", "Sviđa se mi stan.", "Mi se sviđa stan."], ai: 0, n: "sviđati se = нравиться. Когда рядом mi (мне) и se, mi идёт раньше: Sviđa mi se. Начинать с mi нельзя: короткое mi тоже не стоит первым." },
  { s: 3, k: "pick", g: { mi: ["P", "мне"] }, ru: "Квартира мне очень нравится.", o: ["Stan mi se jako sviđa.", "Stan se mi jako sviđa.", "Stan jako mi se sviđa."], ai: 0, n: "Короткие слова держатся вместе сразу после первого слова: сначала mi, потом se. Stan mi se jako sviđa." },
  { s: 3, k: "pick", ru: "Я не помню адрес.", o: ["Ne sećam se adrese.", "Ne se sećam adrese.", "Se ne sećam adrese."], ai: 0, n: "ne стоит прямо перед глаголом, а se уходит за глагол: Ne sećam se. «Ne se…» не бывает." },
  { s: 3, k: "pick", ru: "Мы увидимся завтра?", o: ["Da li se vidimo sutra?", "Da li vidimo se sutra?", "Se vidimo li sutra?"], ai: 0, n: "После da li сразу идёт se: Da li se vidimo sutra? Можно и так: Vidimo li se sutra?" },
  { s: 3, k: "pick", ru: "Он сегодня отдыхает.", o: ["On se danas odmara.", "On danas odmara se.", "Se on danas odmara."], ai: 0, n: "se встаёт после первого слова (здесь on), даже если глагол дальше: On se danas odmara." },
  { s: 3, k: "pick", ru: "Мы въезжаем в понедельник.", o: ["Useljavamo se u ponedeljak.", "Se useljavamo u ponedeljak.", "Useljavamo u ponedeljak se."], ai: 0, n: "Глагол первый, se сразу за ним: Useljavamo se u ponedeljak." },
  { s: 3, k: "pick", ru: "Как ты себя чувствуешь?", o: ["Kako se osećaš?", "Kako osećaš se?", "Kako osećaš?"], ai: 0, n: "se нужно, и оно стоит вторым, сразу после kako: Kako se osećaš?" },

  // --- 4: безличное se ---
  { s: 4, t: "Stan ___ izdaje.", a: "se", o: YN, ru: "Квартира сдаётся.", n: "izdavati se = сдаваться в аренду. Так пишут в объявлениях." },
  { s: 4, k: "pick", ru: "Сдаётся квартира (объявление).", o: ["Izdaje se stan.", "Se izdaje stan.", "Izdaje stan."], ai: 0, n: "Типичное объявление: Izdaje se stan. Prodaje se stan. se идёт вторым словом." },
  { s: 4, t: "Kako ___ ovo kaže na srpskom?", a: "se", o: YN, ru: "Как это сказать по-сербски?", n: "Kako se kaže…? = как говорится, как сказать. Очень полезный вопрос." },
  { s: 4, t: "Ovde ___ ne puši.", a: "se", o: YN, ru: "Здесь не курят.", n: "Безличное se значит «здесь так принято» или «здесь нельзя»: Ovde se ne puši." },
  { s: 4, t: "Kirija ___ plaća unapred.", a: "se", o: YN, ru: "Аренда оплачивается заранее.", n: "plaća se = оплачивается. Хозяева часто говорят: kirija se plaća unapred." },
  { s: 4, t: "U ovoj banci ___ govori engleski.", a: "se", o: YN, ru: "В этом банке говорят по-английски.", n: "govori se = говорят (вообще, все). Так же: ovde se govori ruski." },
  { s: 4, t: "Ovde se ___ samo gotovinom.", a: "plaća", o: ["plaća", "plaćam", "plaćaju", "plaćamo"], ru: "Здесь платят только наличными.", n: "Безличное se всегда с формой «он/она/оно»: plaća se, kaže se, govori se." },
  { s: 4, t: "Kako se ___ do centra?", a: "ide", o: ["ide", "idem", "idu", "ideš"], ru: "Как добраться до центра?", n: "Kako se ide do…? = как пройти, как добраться до…? Дословно «как идётся»." },
  { s: 4, t: "Stanovi ___ brzo iznajmljuju u centru.", a: "se", o: YN, ru: "Квартиры в центре быстро сдаются.", n: "iznajmljivati se = сдаваться. Квартир много, поэтому форма множественного числа: iznajmljuju se." },

  // --- 5: напиши сам ---
  { s: 5, k: "type", ru: "Меня зовут Михаил.", a: ["Zovem se Mihail.", "Ja se zovem Mihail.", "Mihail se zovem."], n: "zvati se = называться. Частица se стоит на втором месте: Zovem se Mihail или Ja se zovem Mihail." },
  { s: 5, k: "type", h: "vi", ru: "Как вас зовут?", a: ["Kako se zovete?", "Kako se vi zovete?"], n: "После вопросительного слова kako частица se сразу на втором месте: Kako se zovete?" },
  { s: 5, k: "type", ru: "Мне нравится квартира.", a: ["Sviđa mi se stan.", "Stan mi se sviđa.", "Meni se sviđa stan.", "Meni se stan sviđa."], g: { mi: ["P", "мне"] }, n: "sviđati se = нравиться. В цепочке коротких слов сначала кому (mi), потом se: Sviđa mi se stan (или с полной формой в начале: Meni se sviđa stan)." },
  { s: 5, k: "type", ru: "Сдаётся квартира.", a: ["Izdaje se stan.", "Stan se izdaje."], n: "Безличное и возвратное выражение в объявлениях: Izdaje se stan (или Stan se izdaje)." },
  { s: 5, k: "type", ru: "Я не помню.", a: ["Ne sećam se.", "Ja se ne sećam."], n: "sećati se = помнить. Отрицание ne идёт прямо перед глаголом, поэтому без местоимения se встаёт после глагола: Ne sećam se (а с местоимением — вторым словом: Ja se ne sećam)." },
  { s: 5, k: "type", ru: "Здесь не курят.", a: ["Ovde se ne puši."], n: "Безличное запрещение с se: Ovde se ne puši (se на втором месте, ne перед глаголом)." }
] };
