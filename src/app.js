// ===== EDIT THIS PART: name (3 languages) and email =====
var SITE_NAME = {                     // <- put your real name in each language
  kk: "Ернарұлы Амандық",   // Kazakh (Cyrillic)
  ru: "Ернарулы Амандык",   // Russian (Cyrillic)
  en: "Yernaruly Amandyk"    // English (Latin letters)
};
var SITE_EMAIL = "amandykernaruly@gmail.com";   // <- put an email you are OK to publish
// =================================

var T = {
  ru: {
    title:"Личный сайт студента KBTU", desc:"Личный сайт студента KBTU: образование, интересы, планы.",
    skip:"К содержимому", nav_intro:"Главная", nav_education:"Образование", nav_subjects:"Предметы", nav_activities:"Интересы",
    nav_projects:"Проекты", nav_plans:"Планы", nav_contact:"Контакты", nav_privacy:"Приватность",
    intro_role:"Студент 3 курса KBTU",
    intro_text:"Учусь на специальности «Вычислительная техника и программное обеспечение», создаю анимацию в SFM и хочу стать разработчиком приложений.",
    edu_title:"Образование", edu_kbtu:"3 курс, специальность «Вычислительная техника и программное обеспечение».", edu_schools:"Школы",
    edu_s3:"JOO High School (частная школа)", edu_s3_g:"10–11 классы", edu_s2:"Средняя школа № 33", edu_s2_g:"6–9 классы",
    edu_s1:"Школа № 154 имени И.К. Мандокки", edu_s1_g:"1–5 классы",
    sub_title:"Пройденные предметы", sub_text:"Пока я прошёл только обязательный минимум программы своего курса. Элективных дисциплин ещё нет — список пополнится, когда я их пройду.",
    act_title:"Интересы и достижения", act_int_h:"Интересы", act_int:"Читаю развлекательный контент и слушаю музыку самых разных жанров.",
    act_ach_h:"Достижения", act_ach1:"3 место на математической олимпиаде «Кенгуру».",
    act_ach2:"В частной школе помогал учителям: объяснял материал младшим ученикам и одноклассникам.",
    act_ext_h:"Внеучебная активность", act_ext:"Начал заниматься анимацией в программе SFM (Source Filmmaker).",
    prj_ue_h:"Игра в Unreal Engine", prj_ue:"Учебный игровой проект на Blueprints: уровень с респавном и чекпоинтами, зоной победы, переключателями и препятствиями, собираемыми предметами (монеты, щит, смена размера), полоской здоровья и жизнями на экране, лазанием по лестнице и стенам. Сейчас делаю бой с боссом.", prj_other_h:"Другие проекты",
    prj_title:"Проекты", prj_1:"Анимация в SFM — учебные работы; публичной ссылки пока нет.",
    prj_2:"Этот сайт — создан с помощью ИИ (vibe coding) по документированному процессу: требования, дизайн, тесты, запуск.",
    prj_3:"Автоматический переводчик для игр на Ren'Py — сделал по просьбе знакомого.",
    pl_title:"Планы на будущее", pl_1:"Работать в сфере разработки приложений для ПК, в основном для Windows, а в идеале — для всех операционных систем.",
    pl_2:"Если не получится найти работу — поступить в магистратуру и после неё снова попробовать устроиться в сфере разработки.", pl_3:"Если и так не получится или меня не возьмут — работать учителем и на полставки фрилансером, чтобы улучшать портфолио для будущих работ.",
    ct_title:"Контакты", ct_text:"Лучший способ связаться — написать на почту:",
    pv_title:"Приватность", pv_text:"На сайте нет номера телефона, домашнего адреса, оценок и документов. Я публикую только те сведения, которыми готов делиться.",
    footer:"TSIS #01 · Software Engineering"
  },
  kk: {
    title:"KBTU студентінің жеке сайты", desc:"KBTU студентінің жеке сайты: білімі, қызығушылықтары, жоспарлары.",
    skip:"Мазмұнға өту", nav_intro:"Басты бет", nav_education:"Білім", nav_subjects:"Пәндер", nav_activities:"Қызығушылықтар",
    nav_projects:"Жобалар", nav_plans:"Жоспарлар", nav_contact:"Байланыс", nav_privacy:"Құпиялылық",
    intro_role:"KBTU 3 курс студенті",
    intro_text:"«Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығында оқимын, SFM бағдарламасында анимация жасаймын және қолданба әзірлеушісі болғым келеді.",
    edu_title:"Білім", edu_kbtu:"3 курс, «Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығы.", edu_schools:"Мектептер",
    edu_s3:"JOO High School (жеке мектеп)", edu_s3_g:"10–11 сыныптар", edu_s2:"№ 33 орта мектеп", edu_s2_g:"6–9 сыныптар",
    edu_s1:"И.К. Мандокки атындағы № 154 мектеп", edu_s1_g:"1–5 сыныптар",
    sub_title:"Оқыған пәндер", sub_text:"Әзірге мен курсымның тек міндетті минимумын оқыдым. Таңдау пәндері (элективтер) әлі жоқ — оларды оқыған соң тізім толықтырылады.",
    act_title:"Қызығушылықтар және жетістіктер", act_int_h:"Қызығушылықтар", act_int:"Көңіл көтеретін контент оқимын және әртүрлі жанрдағы музыка тыңдаймын.",
    act_ach_h:"Жетістіктер", act_ach1:"«Кенгуру» математикалық олимпиадасында 3-орын.",
    act_ach2:"Жеке мектепте мұғалімдерге көмектестім: кіші сынып оқушыларына да, сыныптастарыма да материалды түсіндірдім.",
    act_ext_h:"Сабақтан тыс белсенділік", act_ext:"SFM (Source Filmmaker) бағдарламасында анимация жасауды бастадым.",
    prj_ue_h:"Unreal Engine ойыны", prj_ue:"Blueprints-та жасалған оқу ойын жобасы: респаун мен чекпоинттары бар деңгей, жеңіс аймағы, ауыстырып-қосқыштар мен кедергілер, жиналатын заттар (монеталар, қалқан, өлшемді өзгерту), экрандағы денсаулық пен өмір көрсеткіштері, баспалдақ пен қабырғаға өрмелеу. Қазір босспен ұрыс жасап жатырмын.", prj_other_h:"Басқа жобалар",
    prj_title:"Жобалар", prj_1:"SFM анимациясы — оқу жұмыстары; әзірге жария сілтеме жоқ.",
    prj_2:"Осы сайт — жасанды интеллект көмегімен (vibe coding) құжатталған процесс бойынша жасалды: талаптар, дизайн, тестілеу, іске қосу.",
    prj_3:"Ren'Py ойындарына арналған автоматты аудармашы — таныстың өтініші бойынша жасадым.",
    pl_title:"Болашақ жоспарлары", pl_1:"Компьютерге арналған қолданбалар әзірлеу саласында жұмыс істеу, негізінен Windows үшін, ал мінсіз жағдайда — барлық операциялық жүйелер үшін.",
    pl_2:"Жұмыс табылмаса — магистратураға түсіп, оны аяқтағаннан кейін әзірлеу саласында қайтадан жұмыс табуға тырысу.", pl_3:"Ол да болмаса немесе мені алмаса — мұғалім болып және жарты ставкаға фрилансер ретінде жұмыс істеу, болашақ жұмыстар үшін портфолионы жақсарту мақсатында.",
    ct_title:"Байланыс", ct_text:"Байланысудың ең жақсы жолы — поштаға жазу:",
    pv_title:"Құпиялылық", pv_text:"Сайтта телефон нөмірі, үй мекенжайы, бағалар және құжаттар жоқ. Мен тек бөлісуге дайын мәліметтерді ғана жариялаймын.",
    footer:"TSIS #01 · Software Engineering"
  },
  en: {
    title:"Personal website of a KBTU student", desc:"Personal website of a KBTU student: education, interests, plans.",
    skip:"Skip to content", nav_intro:"Home", nav_education:"Education", nav_subjects:"Subjects", nav_activities:"Interests",
    nav_projects:"Projects", nav_plans:"Plans", nav_contact:"Contact", nav_privacy:"Privacy",
    intro_role:"3rd-year student at KBTU",
    intro_text:"I study Computer Engineering and Software, make animations in SFM, and want to become an application developer.",
    edu_title:"Education", edu_kbtu:"3rd year, major: Computer Engineering and Software.", edu_schools:"Schools",
    edu_s3:"JOO High School (private school)", edu_s3_g:"Grades 10–11", edu_s2:"Secondary School No. 33", edu_s2_g:"Grades 6–9",
    edu_s1:"School No. 154 named after I.K. Mandokki", edu_s1_g:"Grades 1–5",
    sub_title:"Completed subjects", sub_text:"So far I have completed only the mandatory minimum of my year. I have no elective courses yet — the list will grow when I take them.",
    act_title:"Interests and achievements", act_int_h:"Interests", act_int:"I read entertaining content and listen to music of many different genres.",
    act_ach_h:"Achievements", act_ach1:"3rd place in the Kangaroo math olympiad.",
    act_ach2:"At my private school I helped teachers by explaining lessons to younger students and to my classmates.",
    act_ext_h:"Extracurricular activities", act_ext:"I started making animations in SFM (Source Filmmaker).",
    prj_ue_h:"Unreal Engine game", prj_ue:"A learning game project built with Blueprints: a level with respawn and checkpoints, a win zone, switches and obstacles, collectibles (coins, shield, size change), health and lives on the HUD, and ladder and wall climbing. I am now building a boss fight.", prj_other_h:"Other projects",
    prj_title:"Projects", prj_1:"SFM animation — practice work; there is no public link yet.",
    prj_2:"This website — built with AI help (vibe coding) in a documented process: requirements, design, tests, launch.",
    prj_3:"Automatic translator for Ren'Py games — made at the request of an acquaintance.",
    pl_title:"Future plans", pl_1:"Work in PC application development, mainly for Windows and ideally for all operating systems.",
    pl_2:"If I cannot find a job, start a master's degree and then try again to find a job in development.", pl_3:"If that fails or I am not hired, work as a teacher and part-time as a freelancer to improve my portfolio for future jobs.",
    ct_title:"Contact", ct_text:"The best way to reach me is by email:",
    pv_title:"Privacy", pv_text:"This site has no phone number, home address, grades or documents. I publish only details I am comfortable sharing.",
    footer:"TSIS #01 · Software Engineering"
  }
};

function setLang(lang) {
  var d = T[lang] || T.ru;
  document.documentElement.setAttribute("lang", lang);
  document.title = d.title;
  document.getElementById("name").textContent = SITE_NAME[lang] || SITE_NAME.ru;
  var m = document.querySelector('meta[name="description"]');
  if (m) m.setAttribute("content", d.desc);
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var k = el.getAttribute("data-i18n");
    if (d[k] !== undefined) el.textContent = d[k];
  });
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
  });
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

var em = document.getElementById("email");
em.textContent = SITE_EMAIL;
em.setAttribute("href", "mailto:" + SITE_EMAIL);

document.querySelectorAll("[data-lang]").forEach(function (b) {
  b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
});

var start = "ru";
try { var s = localStorage.getItem("lang"); if (T[s]) start = s; } catch (e) {}
setLang(start);
