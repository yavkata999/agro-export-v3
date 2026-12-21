import type { Product } from "../types";

const lawnMin = "2.70";

export const gradinskiProdukti: Product[] = [
  // ID 981
  {
    id: "azofoska-techna-tor",
    category: "gradinski-produkti",
    name: "Азофоска Течна тор",
    brand: "Azofoska",
    shortDescription:
      "Мощен универсален тор за бърз старт и здравословно развитие. 1 бутилка е достатъчна за 5 декара!",
    price: "3.84 евро с ДДС",
    priceNote: "Цената е за 1 брой и е валидна при закупуване на цял стек (6 бр.).",
    longDescription:
      "Азофоска е легендарен продукт сред градинарите, известен със своята ефективност. Тази течна формула осигурява мигновено усвояване на хранителните вещества, което я прави идеална за стартиране на разсади и подсилване на зеленчуци и цветя в активна вегетация. Балансираният състав гарантира не само буен растеж, но и повишена устойчивост на болести.\n\nНАЧИН НА УПОТРЕБА:\n• Преди засяване: 10 мл на 1 л вода\n• За разсад: 10 мл на 1 л вода\n• Зеленчуци: 2 мл на 1 л вода (на всеки 2 седмици)\n• Декоративни растения: 5 мл на 1 л вода (на всеки 2 седмици)\n• Дървета и храсти: 4 мл на 1 л вода (на всеки 7 дни)\n\nСЪСТАВ:\nТечен минерален тор NPK 10-5.5-8 с микроелементи.",
    packaging: "1.2 кг (6 бр./стек)",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729858581/azofoska_granulirana_butilka_techna_1_2kg_86e978882f.png",
    ],
    features: [
      "Мигновен ефект върху растенията",
      "Изключително икономичен (1 бутилка за 5 декара)",
      "Универсално решение за всичко",
      "Подсилва имунната система",
    ],
    applications: [
      "Зеленчукови лехи",
      "Балконски и градински цветя",
      "Овощни дръвчета",
      "Производство на разсад",
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730190944/Azofoska_mocna_uniwersalny_nawoz_ogrodniczy_2022_12_06_NIEBEZP_BG_78894417f1_e329971bca.pdf",
      },
    ],
  },
  // ID 982
  {
    id: "florovit-gradina-kompleks",
    category: "gradinski-produkti",
    name: "Градина Комплекс",
    brand: "Florovit",
    shortDescription:
      "Иновативен тор със силиций за по-силни и устойчиви растения.",
    price: `От 2.76 € с ДДС`,
    priceNote: `Цени за 1 бр. с ДДС: 1 кг – 2.76 € (при закупуване на кашон 10 бр.) | 3 кг – 7.53 € (при закупуване на кашон 10 бр.)`,
    longDescription:
      "Това не е просто тор, а „хранителна добавка“ за вашата градина. Уникалната формула на Флоровит Градина Комплекс включва силиций – елемент, който изгражда по-здрави клетъчни стени. Това прави растенията физически по-устойчиви на суша, вятър и механични повреди, като същевременно осигурява всички необходими макроелементи за обилен урожай.\n\nСЪСТАВ:\nМинерален тор NPK (Mg) 12.0-11.0-18.0 (+3.0) с микроелементи.",
    packaging: "1 кг, 3 кг, 5 кг, 10 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729858765/florovit_gradina_kompleks_1kg_e231de6217.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729858765/florovit_gradina_kompleks_3kg_9399714837.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729858765/florovit_gradina_kompleks_5kg_2d283a52ff.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729858765/florovit_gradina_kompleks_10kg_f61b397d75.png",
    ],
    features: [
      "Силициева технология за здравина",
      "Повишава устойчивостта на стрес",
      "Стимулира обилен цъфтеж",
      "Намалява податливостта на болести",
    ],
    applications: [
      "Всички градински култури",
      "Овощни градини",
      "Зеленчукопроизводство",
    ],
    downloads: [
      {
        label: "Таблица за дозиране",
        url: "https://drive.google.com/file/d/1jMmsStcECywpAL3-mSFMeFQYqJEGcYCY/view?usp=sharing",
      },
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730201381/Florovit_nawoz_Ogrod_Complex_2021_11_07_BG_bb42bd280f_9c2df6f46f.pdf",
      },
    ],
  },
  // ID 983
  {
    id: "florovit-tor-za-gradinski-cvetya",
    category: "gradinski-produkti",
    name: "Тор за градински цветя",
    brand: "Florovit",
    shortDescription:
      "Специализирана храна за експлозия от цветове в градината.",
    longDescription:
      "Създаден, за да превърне градината ви в цветен оазис. Този комплексен тор осигурява точното съотношение на калий и фосфор, необходимо за образуването на повече цветни пъпки и по-ярки цветове. Подходящ за едногодишни и многогодишни цветя, като им помага да цъфтят по-дълго и по-обилно.\n\nМЕТОД НА ПРИЛАГАНЕ:\n• Преди засаждане: 10-15 г/растение или 20-30 г/м²\n• Растящи растения: 15-30 г/растение или 30-40 г/м² (3 пъти на сезон)\n\nСЪСТАВ:\nNPK (Mg) 11.0-11.0-18.5 (+3.5) с микроелементи.",
    packaging: "1 кг, 3 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729859020/florovit_tor_za_gradinski_cvetya_1kg_3d841cb882.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729858994/florovit_tor_za_gradinski_cvetya_3kg_f62e14b3af.png",
    ],
    features: [
      "Стимулира залагането на пъпки",
      "Прави цветовете по-ярки",
      "Удължава периода на цъфтеж",
      "Лесно усвоими гранули",
    ],
    applications: ["Цветни лехи и бордюри", "Рози и божури", "Луковични цветя"],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730201431/Florovit_nawoz_do_kwiatow_ogrodowych_2022_12_07_BG_fcdf59ae01_8dd0f0e050.pdf",
      },
    ],
  },
  // ID 984
  {
    id: "florovit-universalen-esenen-tor",
    category: "gradinski-produkti",
    name: "Универсален гранулиран есенен тор",
    brand: "Florovit",
    shortDescription:
      "Подгответе градината за зимата и осигурете силен старт напролет.",
    longDescription:
      "Есенното торене е ключово за оцеляването на многогодишните растения. Тази формула с ниско съдържание на азот и високо съдържание на калий помага на растенията да 'узреят' и да се закалят преди студовете. Същевременно обогатява почвата, за да осигури летящ старт през пролетта.\n\nДОЗИРОВКА:\n• Есенно подхранване: 20-30 г/м² (Септември-Октомври)\n• Подготовка на почвата: 20-30 г/м² след прибиране на реколтата\n\nСЪСТАВ:\nNPK (Mg) 4.0-11.0-24.0 (+3.4) с микроелементи.",
    packaging: "1 кг, 3 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729859201/florovit_universalen_esenen_tor_1kg_742e180da6.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729859201/florovit_universalen_esenen_tor_3kg_86ef56c63e.png",
    ],
    features: [
      "Предпазва от измръзване",
      "Укрепва кореновата система",
      "Възстановява почвения запас",
      "Универсално приложение",
    ],
    applications: [
      "Овощни и декоративни дървета",
      "Храсти и жив плет",
      "Многогодишни цветя",
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730201506/Florovit_nawoz_jesienny_uniwersalny_2022_10_19_NIEBEZP_BG_2499e38017_d1f87d4b5d.pdf",
      },
    ],
  },
  // ID 985
  {
    id: "florovit-esenen-tor-za-trevni-ploshti",
    category: "gradinski-produkti",
    name: "Гранулиран есенен тор за тревни площи",
    brand: "Florovit",
    shortDescription: "За здрава, зелена морава през зимата и защита от мъх.",
    longDescription:
      "Специализирана грижа за тревата преди зимния покой. Формулата спира растежа на листната маса, но укрепва корена и сгъстява дерната. Високото съдържание на желязо действа като щит срещу появата на мъх през влажните есенни и зимни месеци.\n\nПРИЛОЖЕНИЕ:\n• Есен: 30-40 г/м² (Август-Октомври)\n• Пролет: 30-40 г/м² (преди вегетация)\n\nСЪСТАВ:\nNPK 4.4-5.2-19.0 с високо съдържание на желязо.",
    packaging: "1 кг, 3 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729859462/florovit_granuriran_esenen_tor_za_trevni_ploshti_1kg_9b97c27f40.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729859462/florovit_granuriran_esenen_tor_za_trevni_ploshti_3kg_e24783cef5.png",
    ],
    features: [
      "Контрол над мъха (Желязо)",
      "Предпазва от зимни болести",
      "Запазва зеления цвят по-дълго",
      "Сгъстява тревния килим",
    ],
    applications: ["Всички видове тревни площи", "Спортни терени", "Паркове"],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730202032/Florovit_nawoz_jesienny_do_trawnikow_2022_10_19_NIEBEZP_BG_df73e63139_ccaf5700da.pdf",
      },
    ],
  },
  // ID 986
  {
    id: "florovit-esenen-tor-za-iglolistni",
    category: "gradinski-produkti",
    name: "Гранулиран есенен тор за иглолистни растения",
    brand: "Florovit",
    shortDescription:
      "Предотвратява покафеняването и подготвя иглолистните за студа.",
    longDescription:
      "Иглолистните растения са вечнозелени и страдат от зимното изсушаване. Този тор осигурява калий и магнезий, които помагат на растението да регулира водния си баланс и да запази наситения си зелен цвят дори при минусови температури.\n\nДОЗИРОВКА:\n• 5 г на 1 метър височина на растението\n• Прилага се два пъти (Юли-Септември) през 4-6 седмици\n\nСЪСТАВ:\nNPK (Mg) 4.5-8.0-27.0 (+3.0) с желязо.",
    packaging: "1 кг, 3 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729867104/florovit_granuliran_esenen_tor_za_iglolistni_1kg_9ea5ecb03f.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729867104/florovit_granuliran_esenen_tor_za_iglolistni_3kg_41861fe5dc.png",
    ],
    features: [
      "Спира зимното покафеняване",
      "Подобрява студоустойчивостта",
      "Поддържа водния баланс",
      "Подходящ и за широколистни вечнозелени",
    ],
    applications: ["Туи и кипариси", "Ели и борове", "Тис и хвойна"],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730202225/Florovit_nawoz_jesienny_do_iglakow_2022_10_19_NIEBEZP_BG_b9db934470_8e91141ca4.pdf",
      },
    ],
  },
  // ID 987
  {
    id: "florovit-aktivator-za-kompost",
    category: "gradinski-produkti",
    name: "Гранулиран активатор за компост",
    brand: "Florovit",
    shortDescription:
      "Превърнете градинските отпадъци в ценен хумус по-бързо и без миризма.",
    price: "6.36 евро с ДДС",
    priceNote: "Цената е за 1 брой (опаковка от 2 кг).",
    longDescription:
      "Специална формула, която стимулира развитието на полезните бактерии в компостера. Ускорява процеса на разграждане на листа, трева и кухненски отпадъци, като същевременно неутрализира неприятните миризми. Резултатът е богат, хомогенен компост за вашата градина.\n\nЕФЕКТИВНОСТ:\n1 кг е достатъчен за 4 м³ биомаса.\n\nНАЧИН НА УПОТРЕБА:\nПоръсете всеки слой (20-25 см) с 25-30 г/м².\n\nСЪСТАВ:\n32% Азот (N), 7.5% Магнезий (MgO).",
    packaging: "1 кг, 2 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1730529772/florovit_aktivator_za_kompost_karton_1kg_82c50423f0.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1730529814/florovit_aktivator_za_kompost_karton_2kg_5e941cf19b.png",
    ],
    features: [
      "Драстично съкращава времето за компостиране",
      "Премахва лошите миризми",
      "Обогатява крайния продукт с магнезий",
      "Лесен за дозиране",
    ],
    applications: [
      "Домашни компостери",
      "Купища с листа",
      "Органични отпадъци",
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730202295/Florovit_aktywator_kompostu_2022_12_14_BG_3793be2f31_4888b09d12.pdf",
      },
    ],
  },
  // ID 988
  {
    id: "florovit-smlyan-dolomit",
    category: "gradinski-produkti",
    name: "Смлян доломит",
    brand: "Florovit",
    shortDescription:
      "Естествен източник на калций и магнезий за здрава почва.",
    price: "7.53 € с ДДС",
    priceNote: "Цената е за 1 бр. с ДДС за разфасовка от 10 кг (валидна при закупуване от склад).",
    longDescription:
      "Доломитът е 'витаминът' за вашата почва. Той не само коригира киселинността, но и внася ценен магнезий, който е ключов за фотосинтезата. Резултатът е по-здрави растения, по-качествена реколта и по-добра структура на почвата. Напълно натурален продукт.\n\nДОЗИРОВКА:\n0.8 - 2.1 кг на 10 м² (в зависимост от pH).\n\nСЪДЪРЖАНИЕ:\nКалций (CaO) ~ 29%, Магнезий (MgO) ~ 19%.",
    packaging: "5 кг, 10 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1730552224/dolomit_5kg_ecb6c57660.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1730552237/dolomit_10kg_0a48d2060a.png",
    ],
    features: [
      "Богат на Магнезий",
      "Коригира киселинността",
      "Фино смлян за бърз ефект",
      "Подходящ за Био земеделие",
    ],
    applications: [
      "Зеленчукови градини",
      "Овощни насаждения",
      "Есенна обработка на почвата",
    ],
    downloads: [
      {
        label: "Таблица за дозиране",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730202465/Florovit_Smlyan_dolomit_6db9743854_a604a1250e.pdf",
      },
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730202511/Florovit_dolomit_mielony_2022_12_07_BG_2b5bf01381_f1e8aa2a90.pdf",
      },
    ],
  },
  // ID 989
  {
    id: "florovit-var-za-varosvane",
    category: "gradinski-produkti",
    name: "Вар с лепило за варосване",
    brand: "Florovit",
    shortDescription: "Професионална защита на стволовете с подобрена адхезия.",
    longDescription:
      "Забравете за варта, която пада след първия дъжд. Флоровит предлага формула с естествени лепила, която остава върху кората по-дълго. Отразява слънцето, предпазва от напукване (морозобойни) и създава физическа бариера срещу вредители и болести.\n\nУПОТРЕБА:\nРазтворете в 2.4 л вода. Нанасяйте в сухи дни (над 4°C).\n\nДОЗИРОВКА:\n2-3 кг/100 м² (ако се ползва за обезкисляване).",
    packaging: "1.2 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729887554/florovit_var_s_lepilo_za_varosvane_na_dyrveta_i_hrasti_1_2kg_8c5b078be3.png",
    ],
    features: [
      "Изключително дълготрайно покритие",
      "Предпазва от температурни амплитуди",
      "Лесна за нанасяне смес",
      "Двойно действие (варосване/обезкисляване)",
    ],
    applications: ["Овощни градини", "Паркови дървета", "Храсти"],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730202984/Florovit_wapno_do_bielenia_pni_i_odkwaszania_podlozy_2022_12_22_BG_01f402d188_ff4840515a.pdf",
      },
    ],
  },
  // ID 990
  {
    id: "florovit-dalgodeistvasht-iglolistni",
    category: "gradinski-produkti",
    name: "Дългодействащ тор за иглолистни (100 дни)",
    brand: "Florovit",
    shortDescription:
      "Интелигентно хранене за вечнозелени растения – едно торене за цял сезон.",
    price: "3.69 € с ДДС",
    priceNote: "Цената е за 1 бр. с ДДС за разфасовка от 1 кг (валидна при закупуване на кашон от 12 бр.).",
    longDescription:
      "Спестете време и усилия с тази 'умна' формула. Гранулите освобождават хранителни вещества постепенно в продължение на 100 дни, осигурявайки постоянен и балансиран растеж без риск от преторяване. Магнезият гарантира наситен зелен цвят.\n\nДОЗИРОВКА:\n• Подготовка: 20-30 г/растение\n• Растящи растения: 30-50 г/растение\n\nСЪСТАВ:\nNPK (Mg) 15.0-7.0-16.0 (+4.0) с желязо.",
    packaging: "1 кг (12 бр./кашон)",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729887959/dalgodeistvasht_za_iglolistni_1kg_37e84f6626.png",
    ],
    features: [
      "Технология с бавно освобождаване",
      "Спестява труд (1-2 пъти годишно)",
      "Равномерен и плътен растеж",
      "Против пожълтяване",
    ],
    applications: [
      "Туи и кипариси",
      "Живи плетове",
      "Скъпи декоративни видове",
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730203067/Florovit_Dlugodzialajacy_nawoz_do_iglakow_100_dni_2022_12_12_BG_e3121b9c6f_b0abd6351c.pdf",
      },
    ],
  },
  // ID 991
  {
    id: "florovit-dalgodeistvasht-rozi",
    category: "gradinski-produkti",
    name: "Дългодействащ тор за рози (100 дни)",
    brand: "Florovit",
    shortDescription:
      "Професионална грижа за царицата на цветята с удължено действие.",
    price: "От 3.69 € с ДДС",
    priceNote: "Цената е за 1 бр. с ДДС за разфасовка от 1 кг (валидна при закупуване на кашон от 12 бр.).",
    longDescription:
      "Розите са взискателни, но с този тор грижата е лесна. Едно приложение храни вашите рози в продължение на 3 месеца, осигурявайки енергия за непрекъснат цъфтеж и силни стъбла. Балансираната формула прави цветовете по-едри и ароматни.\n\nДОЗИРОВКА:\n• Нови насаждения: 10-20 г/растение\n• Стари рози: 30-50 г/растение\n\nСЪСТАВ:\nNPK (Mg) 13.0-11.0-16.0 (+4.0) с микроелементи.",
    packaging: "1 кг (12 бр./кашон), 3 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729888270/dalgodeistvasht_za_rozi_1kg_1f0121d4b1.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729919784/za_rozi_i_drugi_1kg_4235ec5004.png",
    ],
    features: [
      "Обилен и продължителен цъфтеж",
      "Здрави и лъскави листа",
      "Само 1-2 торене на сезон",
      "Удобен за употреба",
    ],
    applications: [
      "Розариуми",
      "Пълзящи и храстови рози",
      "Други цъфтящи храсти",
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730203179/Florovit_dlugodzialajacy_nawoz_do_roz_i_innych_krzewow_kwitnacych_100_dni_2022_12_15_BG_49db794390_2088ec271d.pdf",
      },
    ],
  },
  // ID 992
  {
    id: "florovit-pro-natura-konski-tor",
    category: "gradinski-produkti",
    name: "Гранулиран конски тор",
    brand: "Florovit Pro Natura",
    shortDescription:
      "Силата на традиционния оборски тор, но чист, без миризма и лесен за употреба.",
    price: "13.80 € с ДДС",
    priceNote: "Цената е за 1 бр. с ДДС за разфасовка от 20 Л (валидна при закупуване от склад).",
    longDescription:
      "100% натурален подобрител на почвата. Възстановява хумусния слой, активира почвения живот и подобрява структурата на земята. Благодарение на гранулирането е лесен за разпръскване, няма неприятна миризма и е гарантирано чист от семена на плевели.\n\nСЪСТАВ:\nОрганични вещества мин. 60%, NPK ~ 1.7-2.0-1.7.\n\nПРИЛОЖЕНИЕ:\nОт Март до Ноември.",
    packaging: "5 л, 20 л",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729888685/Florovit_pro_natura_granuliran_konski_5_L_942fb57448.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729888685/Florovit_pro_natura_granuliran_konski_10_L_4fa4629268.png",
    ],
    features: [
      "100% Органичен и безопасен",
      "Възстановява изтощени почви",
      "Задържа влагата",
      "Без патогени и плевели",
    ],
    applications: ["Био градинарство", "Зеленчукови лехи", "Оранжерии"],
    downloads: [
      {
        label: "Таблица за дозиране",
        url: "https://drive.google.com/file/d/1gDi54fndmE041N3OC6hVrazaoG2NVjlr/view?usp=sharing",
      },
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730203232/Florovit_PRO_natura_obornik_konski_granulowany_2022_12_14_BG_40f36b8f65_ee7828d3b4.pdf",
      },
    ],
  },
  // ID 993
  {
    id: "florovit-granuliran-za-treva-s-jelyazo",
    category: "gradinski-produkti",
    name: "Тор за тревни площи с високо съдържание на желязо",
    brand: "Florovit",
    shortDescription: "Двойна сила: премахва мъха и възстановява тревата.",
    price: `От ${lawnMin} € с ДДС`,
    priceNote: `Цени за 1 бр. с ДДС: 1 кг – ${lawnMin} € (при закупуване на кашон 10 бр.) | 5 кг – 11.82 € | 10 кг – 23.00 €.`,
    longDescription:
      "Ако моравата ви страда от мъх, това е решението. Високата концентрация на желязо бързо изгаря мъха, докато азотът стимулира тревата да се сгъсти и да заеме оголените места. Резултатът е плътна, наситено зелена ливада без конкуренция.\n\nДОЗИРОВКА:\n30 г/м² на всеки 3 седмици (Април-Август).\n\nСЪСТАВ:\nNPK 16.0-5.2-5.2 с високо съдържание на Желязо и Сяра.",
    packaging: "1 кг (10 бр./кашон), 5 кг, 10 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729889559/florovit_granuliran_za_trevni_ploshti_s_jelyazo_1kg_a883be7965.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729889559/florovit_granuliran_za_trevni_ploshti_s_jelyazo_5kg_9c1f9a0acf.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1774252545/florovit_granuliran_za_trevni_ploshti_s_jelyazo_10kg.png"
    ],
    features: [
      "Ефективен срещу мъх",
      "Видимо по-зелена трева",
      "Стимулира братенето",
      "Бързо действие",
    ],
    applications: [
      "Сенчести и влажни морави",
      "Стари тревни площи",
      "Реновация на трева",
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730203282/Florovit_nawoz_do_trawnikow_mistrzowski_trawnik_2023_11_30_NIEBEZP_BG_a674c05b48_1579d60f0a.pdf",
      },
    ],
  },
  // ID 994
  {
    id: "florovit-tor-protiv-pokafenyavane",
    category: "gradinski-produkti",
    name: "Тор против покафеняване на игличките",
    brand: "Florovit",
    shortDescription:
      "Спасителна доза магнезий за възстановяване на зелените иглички.",
    longDescription:
      "Покафеняването на иглолистните често не е болест, а липса на магнезий. Този специализиран тор бързо възстановява дефицита и връща наситения зелен цвят. Може да се използва както почвено, така и чрез пръскане за незабавен ефект.\n\nПРИЛОЖЕНИЕ:\n• Почвено: 25 г/м²\n• Листно (пръскане): 500 г в 10 л вода (5% разтвор)\n\nСЪСТАВ:\nМагнезиев сулфат (Mg-S 16-32).",
    packaging: "1 кг, 3 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729890150/protiv_pokafenqvane_na_iglite_1kg_3597646cb1.png",
    ],
    features: [
      "Спира изсъхването на иглите",
      "Възстановява хлорофила",
      "Действа бързо",
      "Спасява растенията",
    ],
    applications: [
      "Всички иглолистни",
      "Растения с магнезиев дефицит",
      "Живи плетове",
    ],
    downloads: [
      {
        label: "Таблица за дозиране",
        url: "https://drive.google.com/file/d/152Q0vpXh0rYwhF-iXZWJH3Kq7Hb6-cbF/view?usp=sharing",
      },
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730203400/Florovit_nawoz_przeciwko_brazowieniu_igiel_2022_12_07_BG_adcaecbc19_2de7bc7715.pdf",
      },
    ],
  },
  // ID 995 (NEW)
  {
    id: "florovit-tor-za-borovinki",
    category: "gradinski-produkti",
    name: "Тор за боровинки и други ацидофилни растения",
    brand: "Florovit",
    shortDescription:
      "Подкисляващ тор за богата реколта от боровинки и здрави киселюбиви растения.",
    longDescription:
      "Специализиран тор с подкисляващо действие, жизненоважен за боровинките, които изискват ниско pH (3.8-4.8). Предотвратява хлорозата, стимулира растежа и гарантира едри и вкусни плодове. Формулата е с бавноподвижни в почвата хранителни вещества, което предотвратява измиването им.\n\nПРИЛОЖЕНИЕ:\n• Боровинки: 3 пъти годишно (Април-Юни) по 20-35 г/м²\n• Рододендрони: 20-30 г на растение (Март-Април)\n\nСЪСТАВ:\nNPK (Mg) 12.0–6.0–13.0 (+2.6) с микроелементи.",
    packaging: "1 кг, 3 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729918400/za_borovinki_i_drugi_acidofilni_1kg_925b1da6c3.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729918400/za_borovinki_i_drugi_acidofilni_3kg_e518f67c71.png",
    ],
    features: [
      "Подкислява почвата ефективно",
      "Предотвратява пожълтяване (хлороза)",
      "Без нитрати",
      "Устойчив на измиване",
    ],
    applications: ["Боровинки", "Рододендрони", "Азалии", "Папрати"],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730203471/Florovit_nawoz_do_borowek_i_innych_roslin_kwasnolubnych_2022_12_06_BG_7d43b50cf0_257a684610.pdf",
      },
    ],
  },
  // ID 996 (NEW)
  {
    id: "florovit-tor-za-iglolistni-regular",
    category: "gradinski-produkti",
    name: "Тор за иглолистни",
    brand: "Florovit",
    shortDescription:
      "Комплексна грижа за интензивен растеж и наситен цвят на всички иглолистни.",
    longDescription:
      "Класическа формула, осигуряваща всички микро и макроелементи за декоративни иглолистни като тис, смърч, бор и кипарис. Редовната употреба намалява риска от обезцветяване и гарантира плътен хабитус.\n\nДОЗИРОВКА:\n• Дървета и храсти: 4-15 г на растение (Април, Юни, Август)\n• За растения над 1м: 30-40 г на метър височина (веднъж пролетта)\n\nСЪСТАВ:\nNPK (Mg) 8.0-8.5-20.0 (+6.0) с желязо.",
    packaging: "1 кг, 3 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729918567/za_iglolistni_1kg_b5585380bb.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729918567/za_iglolistni_3kg_ad594330b1.png",
    ],
    features: [
      "Балансирано хранене",
      "Намалява обезцветяването",
      "Подходящ и за широколистни",
      "Икономична употреба",
    ],
    applications: ["Всички видове иглолистни", "Декоративни храсти"],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730203525/Florovit_nawoz_do_iglakow_2021_07_27_BG_d320f436c6_0803d985e9.pdf",
      },
    ],
  },
  // ID 997
  {
    id: "florovit-tor-za-domati-i-piper",
    category: "gradinski-produkti",
    name: "Тор за домати и пипер",
    brand: "Florovit",
    shortDescription: "Специализирана формула за вкусни и здрави зеленчуци.",
    longDescription:
      "Доматите и пиперът имат специфични нужди, които този тор покрива напълно. Балансираният състав гарантира силни растения, обилен цъфтеж и правилно завръзване на плодовете. Резултатът: по-голяма реколта с по-добър вкус и аромат.\n\nПРИЛОЖЕНИЕ:\n• Преди засаждане: 50 г/м²\n• Подхранване (2-3 пъти): 30-40 г/м²\n\nСЪСТАВ:\nNPK (Mg) 10.0-8.5-21.0 (+3.0) с микроелементи.",
    packaging: "1 кг, 3 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729918786/za_domati_i_piper_1kg_9156d5466e.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729918787/za_domati_i_piper_3kg_db0d8cb49c.png",
    ],
    features: [
      "Увеличава добива",
      "Подобрява вкусовите качества",
      "Предпазва от върхово гниене",
      "За открити площи и оранжерии",
    ],
    applications: ["Домати и Пипер", "Патладжани", "Тиквички"],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730203669/Florovit_nawoz_do_pomidorow_i_papryki_2022_12_07_BG_e550e4af0f_d192743eb4.pdf",
      },
    ],
  },
  // ID 998
  {
    id: "florovit-tor-za-rododendroni",
    category: "gradinski-produkti",
    name: "Тор за рододендрони, ерика и хортензии",
    brand: "Florovit",
    shortDescription: "За буен цъфтеж на всички киселюбиви растения.",
    longDescription:
      "Рододендроните и хортензиите изискват кисела среда, за да усвояват храната. Този тор не само ги храни, но и поддържа оптималното pH на почвата. Високото съдържание на калий гарантира дълъг и обилен цъфтеж с наситени багри.\n\nДОЗИРОВКА:\n• Рододендрони: 20-30 г/м² (Април и Юли)\n• Хортензии: 40-80 г/м² (Април и Юли)\n\nСЪСТАВ:\nNPK (Mg) 10.7-6.0-13.5 (+4.0) с микроелементи.",
    packaging: "1 кг, 3 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729919629/za_rododendron_1kg_480f18b872.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729919629/za_rododendron_3kg_7349f6aefd.png",
    ],
    features: [
      "Поддържа кисело pH",
      "Предпазва от хлороза (пожълтяване)",
      "Стимулира залагането на пъпки",
      "Удължава живота на цвета",
    ],
    applications: [
      "Рододендрони и Азалии",
      "Хортензии (подсилва синия цвят)",
      "Калуна и Ерика",
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730203724/Florovit_nawoz_do_rododendronow_2022_12_06_NIEBEZP_BG_c2a0587525_af628be6e2.pdf",
      },
    ],
  },
  // ID 999 (NEW)
  {
    id: "florovit-tor-za-rozi-regular",
    category: "gradinski-produkti",
    name: "Тор за рози и други цъфтящи растения",
    brand: "Florovit",
    shortDescription:
      "Класическа формула за интензивен растеж и обилен цъфтеж.",
    longDescription:
      "Балансиран тор с високо съдържание на минерали, адаптиран към специфичните нужди на розите. Стимулира избиването на нови странични леторасти и гарантира наситени цветове на листата и цветовете. Подходящ също за далии, божури, гладиоли и други градински цветя.\n\nДОЗИРОВКА:\nПрилага се от пролетта до средата на август, на интервали от 3-4 седмици. Един килограм е достатъчен за около 36 рози.\n\nСЪСТАВ:\nNPK (Mg) 12.4-10.5-12.5 (+2.4) с микроелементи.",
    packaging: "1 кг, 3 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729919784/za_rozi_i_drugi_1kg_4235ec5004.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729919785/za_rozi_i_drugi_3kg_04367d0b05.png",
    ],
    features: [
      "Интензивен растеж",
      "Стимулира страничните пъпки",
      "Ярки и трайни цветове",
      "Универсален за цъфтящи храсти",
    ],
    applications: ["Всички видове рози", "Божури и далии", "Гладиоли и лилии"],
    downloads: [
      {
        label: "Таблица за дозиране",
        url: "https://drive.google.com/file/d/1CV3FynEkV90zwVTwGJA6Fia3117tLkDR/view?usp=sharing",
      },
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730203817/Florovit_nawoz_do_roz_i_innych_roslin_kwitnacych_2022_12_06_NIEBEZP_BG_b9db8c2c77_ed7cef1343.pdf",
      },
    ],
  },
  // ID 1000
  {
    id: "florovit-tor-za-yagodi",
    category: "gradinski-produkti",
    name: "Тор за ягоди и ягодоплодни",
    brand: "Florovit",
    shortDescription: "За сладки и ароматни плодове без нитрати.",
    longDescription:
      "Специализирана формула без нитрати, създадена за здравето на вашите плодове. Гарантира обилен цъфтеж и предпазва листата от пожълтяване (хлороза). Ягодите и малините стават по-едри, по-сладки и по-устойчиви на транспорт.\n\nДОЗИРОВКА:\n• Първа година: 0.5 кг/10 м²\n• Следващи години: 0.25 кг/10 м² (Пролет)\n\nСЪСТАВ:\nNPK (Mg) 12.8-8.5-17.2 (+2.5) с микроелементи.",
    packaging: "1 кг, 3 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729919976/za_yagodi_i_yagodoplodni_1kg_7c88866709.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729919976/za_yagodi_i_yagodoplodni_3kg_a5818a317d.png",
    ],
    features: [
      "Безопасен (без нитрати)",
      "Подобрява вкуса",
      "Увеличава добива",
      "Предотвратява хлороза",
    ],
    applications: ["Ягодови насаждения", "Малини и къпини", "Касис и арония"],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730203885/Florovit_nawoz_do_truskawek_2022_10_19_NIEBEZP_BG_2149b0cec5_5fbe344be0.pdf",
      },
    ],
  },
  // ID 1001
  {
    id: "florovit-tor-za-tui",
    category: "gradinski-produkti",
    name: "Тор за туи",
    brand: "Florovit",
    shortDescription: "За бързо растящ, плътен и зелен жив плет.",
    longDescription:
      "Искате гъст жив плет, който скрива гледката? Този тор е ключът. Специално балансиран за нуждите на туите, той стимулира интензивен растеж и сгъстяване, като същевременно предпазва игличките от покафеняване благодарение на микроелементите.\n\nПРИЛОЖЕНИЕ:\nТри пъти на сезон (Април, Юни, Август). Доза: 30-40 г на 1 м височина на растението.\n\nСЪСТАВ:\nNPK (Mg) 11.5-6.0-11.0 (+5.0) с желязо.",
    packaging: "1 кг, 3 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729920606/za_tui_1kg_566d08f763.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729920606/za_tui_3kg_2820c89208.png",
    ],
    features: [
      "Ускорява растежа",
      "Прави плета непрогледен",
      "Наситен зелен цвят",
      "Специално за туи",
    ],
    applications: ["Живи плетове от туя", "Смарагд и Брабант", "Кипариси"],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730203932/Florovit_nawoz_do_tui_zywotnikow_2022_10_19_NIEBEZP_BG_9968cd2861_b99313c13d.pdf",
      },
    ],
  },
  // ID 1002
  {
    id: "florovit-tor-za-lozya",
    category: "gradinski-produkti",
    name: "Тор за лозя",
    brand: "Florovit",
    shortDescription: "За едри гроздове и здрави лози.",
    longDescription:
      "Лозата е 'калиеволюбиво' растение, а този тор е създаден точно за нея. Ниското съдържание на хлор гарантира здравето на растението, докато балансът от елементи увеличава захарността на гроздето и добива. Подходящ както за винени, така и за десертни сортове.\n\nДОЗИРОВКА:\n• Преди засаждане: 1-1.5 кг/10 м²\n• Плододаващи лози: 45-60 г/растение (пролет и преди цъфтеж)\n\nСЪСТАВ:\nNPK (Mg) 12.5-8.5-17.0 (+2.5) с микроелементи.",
    packaging: "1 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729920756/za_lozya_1kg_a0b265d0f1.png",
    ],
    features: [
      "Повишава захарността",
      "Без хлориди (безопасен)",
      "Подобрява устойчивостта на суша",
      "Универсален за дребни плодове",
    ],
    applications: ["Лозя и асма", "Малини и къпини", "Касис"],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730203984/Florovit_nawoz_do_winorosli_2022_10_19_NIEBEZP_BG_753e7680b7_2b4b1fd6e2.pdf",
      },
    ],
  },
  // ID 1003
  {
    id: "florovit-podkislyavasht-tor",
    category: "gradinski-produkti",
    name: "Подкисляващ тор",
    brand: "Florovit",
    shortDescription: "Бързо коригиране на pH за любителите на кисела почва.",
    price: "2.70 € с ДДС",
    priceNote: "Цената е за 1 бр. с ДДС валидна при закупуване на кашон (10 бр.).",
    longDescription:
      "Ако вашите боровинки или рододендрони жълтеят и не растат, вероятно почвата не е достатъчно кисела. Този тор ефективно понижава pH и създава перфектната среда за ацидофилните растения, като същевременно ги подхранва с азот и сяра.\n\nПРИЛОЖЕНИЕ:\n• Подготовка: 12 г на 10 л субстрат\n• Растящи растения: 15 г/м²\n• Като разтвор: 10 г в 10 л вода за поливане\n\nСЪСТАВ:\nN (S) 20.8 (+60.5).",
    packaging: "1 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729920950/podkislyavasht_1kg_1d79ffbb73.png",
    ],
    features: [
      "Бързо понижава pH",
      "Отключва микроелементите в почвата",
      "Лесно разтворим",
      "Двойно действие (подкислява + храни)",
    ],
    applications: [
      "Боровинки и Брусници",
      "Рододендрони и Азалии",
      "Иглолистни",
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730204030/Florovit_nawoz_zakwaszajacy_2022_12_07_BG_d86ea1e0c3_acd6377b35.pdf",
      },
    ],
  },
  // ID 1004 (NEW)
  {
    id: "florovit-tor-za-treva-protiv-mah-intervencionen",
    category: "gradinski-produkti",
    name: "Гранулиран тор за защита на тревни площи от мъх /Fe/",
    brand: "Florovit",
    shortDescription:
      "Високоефективна интервенция при мъх в тревата. Видим ефект след 24 часа.",
    longDescription:
      "Мощно средство за моменти, когато мъхът е превзел моравата. Може да се използва както като гранули (разпръскване), така и като разтвор (поливане). Освен че премахва мъха, подхранва тревата и възстановява наситения ѝ зелен цвят.\n\nДОЗИРОВКА:\n• Разпръскване: 20 г/м²\n• Поливане: 100 г в 10 л вода (за 5 м²)\n\nСЪСТАВ:\nМинерален тор с микроелементи.",
    packaging: "1 кг, 2 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729921133/large_za_zashtita_na_trevni_ploshti_ot_muh_1kg_6ff3e6f3d2.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729921101/za_zashtita_na_trevni_ploshti_ot_muh_2kg_6d052dbdf0.png",
    ],
    features: [
      "Действа до 24 часа",
      "Разтворим във вода",
      "Превантивно и лечебно действие",
      "Унищожава мъха",
    ],
    applications: ["Занемарени морави", "Влажни и сенчести зони"],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730204115/Florovit_interwencyjny_nawoz_do_trawnikow_2021_07_16_NIEBEZP_BG_87d19770db_3f05c38cfc.pdf",
      },
    ],
  },
  // ID 1005
  {
    id: "florovit-var-za-trevni-ploshti",
    category: "gradinski-produkti",
    name: "Вар макро гранули за тревни площи с мъх",
    brand: "Florovit",
    shortDescription:
      "Трайно решение срещу мъха чрез промяна на почвената реакция.",
    longDescription:
      "Мъхът обича кисела почва, тревата - не. Тази гранулирана вар атакува корена на проблема, като неутрализира киселинността. Така създавате условия, в които тревата процъфтява, а мъхът изчезва естествено. Подобрява и структурата на почвата.\n\nУПОТРЕБА:\nПрилага се Март или Септември-Октомври. Дозата зависи от pH на почвата (виж таблицата на опаковката).\n\nСЪСТАВ:\nВар тор (калциев карбонат).",
    packaging: "5 кг, 10 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729921538/var_za_trevni_ploshti_5kg_991cd64e62.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729921538/var_za_trevni_ploshti_10kg_d60d341565.png",
    ],
    features: [
      "Премахва причината за мъха",
      "Обезпрашени гранули",
      "Подобрява усвояването на торове",
      "Безопасна за тревата",
    ],
    applications: [
      "Кисели почви",
      "Сенчести морави",
      "Възстановяване на тревни площи",
    ],
    downloads: [
      {
        label: "Таблица за дозиране",
        url: "https://drive.google.com/file/d/14RG56I1nms5c-afT0grnAZ3QkOYx-MID/view?usp=sharing",
      },
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730204209/Florovit_wapno_nawozowe_do_trawnikow_2022_10_20_BG_06eeb43222_34cdd27a59.pdf",
      },
    ],
  },
  // ID 1006 (NEW)
  {
    id: "florovit-bio-aktivator-kompost",
    category: "gradinski-produkti",
    name: "Био активатор за компост",
    brand: "Florovit",
    shortDescription:
      "Биопрепарат с естествени микроорганизми за бърз и качествен компост.",
    price: "5.00 евро с ДДС",
    priceNote: "Цената е валидна при закупуване на стек от 4 бр.",
    longDescription:
      "Екологично чист продукт, съдържащ полезни микроорганизми, които ускоряват разграждането на органичната материя. Повишава температурата в компостера, което помага за унищожаването на патогени и семена на плевели. Подходящ за био земеделие.\n\nДОЗИРОВКА:\n100 г/м³. Една опаковка (500г) стига за 5 м³.\n\nСЪСТАВ:\nСмес от микроорганизми върху органичен носител.",
    packaging: "500 мл",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729922329/bioaktivator_500ml_bfbe0f600d.png",
    ],
    features: [
      "За био земеделие",
      "Унищожава патогени",
      "Ускорява процеса",
      "Създава плодороден хумус",
    ],
    applications: ["Домашни компостери", "Био ферми"],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730204254/Florovit_bioaktywator_kompostu_2022_12_16_BG_96cef04835_607fca6d14.pdf",
      },
    ],
  },
  // ID 1007
  {
    id: "florovit-agro-mikroelementen-miks",
    category: "gradinski-produkti",
    name: "АГРО Микроелементен тор микс",
    brand: "Florovit AGRO",
    shortDescription:
      "Коктейл от микроелементи за коригиране на дефицити и супер реколта.",
    price: "10.00 евро с ДДС",
    priceNote: "Цената е за 1 брой (опаковка от 5 л).",
    longDescription:
      "Мощен концентрат за професионалисти. Доставя всички ключови микроелементи (Бор, Мед, Желязо, Манган, Цинк), които често липсват в почвата и ограничават добива. Идеален за листно подхранване (бърз ефект) или капково напояване.\n\nДОЗИРОВКА:\n200-500 л работен разтвор на хектар (според културата).\n\nСЪСТАВ:\nMg-S тор с пълен пакет микроелементи.",
    packaging: "5 л, 20 л",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729922507/agro_mix_mikroelementi_5l_e6f844e2b2.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729922507/agro_mix_mikroelementi_20l_cdcb568082.png",
    ],
    features: [
      "Предотвратява хлорози",
      "Повишава качеството на плода",
      "Силно концентриран",
      "Лесно усвоим",
    ],
    applications: ["Интензивно земеделие", "Овощни градини", "Хидропоника"],
    downloads: [
      {
        label: "Таблица за дозиране",
        url: "https://drive.google.com/file/d/1YqTd5boMHLMJ2DaNX9ebOwdOHuATeKNS/view?usp=sharing",
      },
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730204307/Florovit_AGRO_nawoz_mix_mikroelementy_2022_05_05_NIEBEZP_BG_2524ed66c0_3ac231e8a2.pdf",
      },
    ],
  },
  // ID 1008
  {
    id: "florovit-agro-bazaltov-tor",
    category: "gradinski-produkti",
    name: "АГРО Гранулиран базалтов тор",
    brand: "Florovit AGRO",
    shortDescription:
      "Силата на вулканичната скала за трайно плодородие на почвата.",
    price: `От 3.60 € с ДДС`,
    priceNote: `Цени за 1 бр. с ДДС: 5 кг – 3.60 € | 10 кг – 6.81 €.`,
    longDescription:
      "Естествен почвен подобрител, който работи дългосрочно. Базалтовото брашно реминерализира изтощените почви, подобрява структурата им и задържането на вода. Силицият в него прави растенията по-устойчиви на вредители и болести.\n\nСВОЙСТВА:\n• Съдържа силициев диоксид (имунизира растенията)\n• Подобрява аерацията\n• Намалява миризмите при компостиране",
    packaging: "5 кг, 10 кг, 25 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1730551641/bazalt_5kg_8bbf2e2473.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1730551637/bazalt_10kg_bbfdb13315.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729922661/bazalt_25kg_8b4b1aedf1.png",
    ],
    features: [
      "Реминерализира почвата",
      "Напълно екологичен",
      "Подобрява вкусовите качества",
      "Дълготраен ефект",
    ],
    applications: [
      "Био производство",
      "Възстановяване на почви",
      "Обогатяване на компост",
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730204383/Florovit_Agro_bazalt_granulowany2022_12_20_BG_345ad26f5b.pdf",
      },
    ],
  },
  // ID 1009
  {
    id: "florovit-pro-natura-gradinski-sapun",
    category: "gradinski-produkti",
    name: "Градински сапун с калий и чесън",
    brand: "Florovit Pro Natura",
    shortDescription: "Естествена защита и хигиена за вашите растения.",
    price: "2.99 € с ДДС",
    priceNote: "Цената е за 1 бр. с ДДС валидна при закупуване на стек (6 бр.).",
    longDescription:
      "Безопасна алтернатива на тежката химия. Този калиев сапун с добавен екстракт от чесън действа двойно – почиства растенията от замърсявания (медена роса, прах) и отблъсква вредители като листни въшки и акари. Подходящ за дезинфекция на инструменти.\n\nУПОТРЕБА:\n• Измиване: 10-30 мл на 1 л вода\n• Пръскане: 10-30 мл на 1 л вода",
    packaging: "600 мл (6 бр./стек)",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729922949/sapun_s_kalii_600ml_1708a183c2.png",
    ],
    features: [
      "Безвреден за хора и пчели",
      "Отблъсква вредители",
      "Почистващо действие",
      "Биоразградим",
    ],
    applications: [
      "Борба с листни въшки",
      "Почистване на саксии",
      "Домашни растения",
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730204448/Florovit_Pro_natura_mydlo_ogrodnicze_potasowe_2020_05_04_NIEBEZP_BG_33256c271c.pdf",
      },
    ],
  },
  // ID 1010
  {
    id: "florovit-tor-barzo-deistvie-treva",
    category: "gradinski-produkti",
    name: "Тор за тревни площи с бързо действие",
    brand: "Florovit",
    shortDescription: "Експресно събуждане и позеленяване на моравата.",
    longDescription:
      "Когато искате бърз резултат, това е вашият тор. Специалната формула освобождава хранителните вещества веднага, предизвиквайки буен растеж и наситен зелен цвят само за няколко дни. Перфектен за старт на сезона или за бързо възстановяване преди парти.\n\nДОЗИРОВКА:\n20 г/м² (Март-Юни).\n\nСЪСТАВ:\nNP (Mg) 19.0-6.0 (+2.5) с високо съдържание на желязо.",
    packaging: "1 кг, 5 кг, 10 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729923204/za_trevi_byrz_efekt_1kg_b7d597b1bd.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729923204/za_trevi_byrz_efekt_5kg_ff99fb57d0.png",
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729923203/za_trevi_byrz_efekt_10kg_9b09fb46f9.png",
    ],
    features: [
      "Видим ефект до дни",
      "Идеален за пролетен старт",
      "Лесно разтворим",
      "Уплътнява тревата",
    ],
    applications: [
      "Представителни морави",
      "Спортни игрища",
      "Възстановяване след косене",
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730204501/Florovit_nawoz_do_trawnikow_szybki_efekt_2021_07_27_NIEBEZP_BG_a52ab88856.pdf",
      },
    ],
  },
  // ID 1011
  {
    id: "florovit-gel-za-domashni-rasteniya",
    category: "gradinski-produkti",
    name: "Гел тор за домашни и балконски растения",
    brand: "Florovit",
    shortDescription: "Супер концентрат за здрави и красиви стайни цветя.",
    price: "3.33 € с ДДС",
    priceNote: "Цената е за 1 бр. с ДДС валидна при закупуване на цял стек(5 бр.).",
    longDescription:
      "Иновативна гелообразна формула, която е ултра-ефективна и лесна за дозиране. Една капачка е достатъчна, за да осигури на вашите стайни и балконски цветя всичко необходимо за силен растеж и ярки цветове. Не се утаява и се разтваря мигновено.\n\nДОЗИРОВКА:\n5 мл на 1 л вода. Веднъж седмично (Април-Октомври).\n\nСЪСТАВ:\nNPK 6.0-6.0-6.0 с микроелементи.",
    packaging: "800 мл",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1729923509/gel_za_domashni_i_balkonski_800ml_f6d5b48d31.png",
    ],
    features: [
      "Удобна капачка-дозатор",
      "Висока концентрация (икономичен)",
      "Комплексно хранене",
      "За всички видове в саксии",
    ],
    applications: [
      "Орхидеи и палми",
      "Цъфтящи балконски цветя",
      "Зелени стайни растения",
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1730204546/Florovit_zel_nawoz_do_kwiatow_domowych_i_balkonowych_2022_12_19_NIEBEZP_BG_16865d4b58.pdf",
      },
    ],
  },
  {
    id: "florovit-gel-tor-za-surfinii",
    category: "gradinski-produkti",
    name: "Гел тор за сурфинии",
    brand: "Florovit",
    shortDescription: "Иновативен гел концентрат за каскадни петунии и сурфинии с дълготраен ефект.",
    price: "3.33 € с ДДС",
    priceNote: "Цената е за 1 бр. с ДДС валидна при закупуване на цял стек(5 бр.).",
    longDescription:
      "Силно концентриран минерален гел, който осигурява пълноценно хранене на сурфинии, петунии и други взискателни балконски цветя. Гъстата текстура позволява лесно и точно дозиране, като се разтваря напълно и мигновено във водата. Формулата стимулира образуването на множество цветни пъпки и гарантира непрекъснат каскаден цъфтеж до късна есен.\n\nДОЗИРОВКА:\n5 мл на 1 л вода. Използвайте 1-2 пъти седмично по време на активния вегетационен период.\n\nСЪСТАВ:\nСпециализиран NPK комплекс, обогатен с повишено съдържание на желязо срещу пожълтяване на листата.",
    packaging: "800 мл",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1785934887/gel_tor_za_surfinii_800ml.png"
    ],
    features: [
      "Гъста гел формула (супер концентрат)",
      "Предпазва листата от хлороза",
      "Стимулира обилен каскаден цъфтеж",
      "Удобна капачка-дозатор"
    ],
    applications: [
      "Сурфинии и каскадни петунии",
      "Вербени и калибрахоа",
      "Всякакви цъфтящи балконски цветя"
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1789041692/Florovit_%C5%BCel_naw%C3%B3z_do_surfinii_2022_12_15_BG_ctgxoz.pdf"
      }
    ]
  },
  {
    id: "florovit-techen-tor-za-hortenzii",
    category: "gradinski-produkti",
    name: "Течен тор за хортензии",
    brand: "Florovit",
    shortDescription: "Специализиран тор за изобилен цъфтеж и наситени цветове на всички видове хортензии.",
    price: "3.21 € с ДДС",
    priceNote: "Цената е за 1 бр. с ДДС валидна при закупуване на стек (9 бр.).",
    longDescription:
      "Многокомпонентен минерален тор, създаден специално за високите хранителни нужди на хортензиите. Редовното му използване гарантира правилен растеж, силна коренова система и великолепен, дълготраен цъфтеж. Предпазва растенията от хранителни дефицити и спомага за образуването на едри и пищни съцветия.\n\nДОЗИРОВКА:\n10 мл от тора се разтварят в 1.2 л вода. Поливайте растенията веднъж седмично от април до август.\n\nСЪСТАВ:\nБалансиран NPK комплекс с добавени жизненоважни микроелементи (желязо, манган, цинк) за оптимално здраве.",
    packaging: "1.1 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1785935240/techen_tor_za_hortenzii_1000.png"
    ],
    features: [
      "Удължава периода на цъфтеж",
      "Осигурява наситени и ярки цветове",
      "Бързо усвоим от кореновата система",
      "Подпомага здравословния растеж на храста"
    ],
    applications: [
      "Едролистни хортензии",
      "Метличести хортензии",
      "Дървовидни и увивни хортензии"
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1789041774/Florovit_naw%C3%B3z_p%C5%82ynny_do_hortensji_2022_11_17_BG_xnoo35.pdf"
      }
    ]
  }, {
    id: "florovit-techen-tor-za-rozi",
    category: "gradinski-produkti",
    name: "Течен тор за рози и други цъфтящи растения",
    brand: "Florovit",
    shortDescription: "Осигурява здрави храсти и красиви, ароматни цветове на всички сортове рози.",
    price: "3.21 € с ДДС",
    priceNote: "Цената е за 1 бр. с ДДС валидна при закупуване на стек (9 бр.).",
    longDescription:
      "Висококачествен течен тор, перфектно балансиран за специфичните хранителни изисквания на розите и цъфтящите храсти. Насърчава развитието на силни стъбла, пищна листна маса и изобилие от едри цветове. Редовното подхранване повишава устойчивостта на растенията към болести, вредители и неблагоприятни климатични условия.\n\nДОЗИРОВКА:\n10 мл на 1 л вода. Поливайте на всеки 7-14 дни от ранна пролет до края на лятото (август).\n\nСЪСТАВ:\nNPK торов разтвор с добавени микроелементи за максимално подхранване и жизненост.",
    packaging: "1.1 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1785935486/techen_tor_za_rozi_1000.png"
    ],
    features: [
      "Стимулира образуването на нови пъпки",
      "Повишава устойчивостта на болести",
      "Подходящ за всички видове рози",
      "Гарантира продължителен и ароматен цъфтеж"
    ],
    applications: [
      "Храстовидни и увивни рози",
      "Миниатюрни и щамбови рози",
      "Други цъфтящи градински храсти"
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1789041813/Florovit_p%C5%82ynny_do_r%C3%B3%C5%BC_i_innych_ro%C5%9Blin_kwitn%C4%85cych_2022_10_21_BG_gcv7dt.pdf"
      }
    ]
  }, {
    id: "florovit-techen-tor-za-rododendroni",
    category: "gradinski-produkti",
    name: "Течен тор за рододендрони",
    brand: "Florovit",
    shortDescription: "Поддържа оптимално рН на почвата и предпазва от хлороза киселолюбивите растения.",
    price: "3.21 € с ДДС",
    priceNote: "Цената е за 1 бр. с ДДС валидна при закупуване на стек (9 бр.).",
    longDescription:
      "Специализиран течен тор, предназначен за рододендрони, азалии, ерика, хортензии и други ацидофилни (киселолюбиви) растения. Формулата му е разработена да поддържа ниско pH на почвата, което е критично за правилното усвояване на хранителните вещества от тези видове. Ефективно предпазва листата от пожълтяване (хлороза) и осигурява богат и продължителен цъфтеж.\n\nДОЗИРОВКА:\n10 мл на 1 л вода. Прилага се на всеки 14 дни през периода на вегетация (от април до август).\n\nСЪСТАВ:\nСпециализиран минерален състав с повишено съдържание на желязо и подкиселяващи почвата агенти.",
    packaging: "1.1 кг",
    images: [
      "https://res.cloudinary.com/dggelqxji/image/upload/v1785935756/techen_tor_za_rododendroni_1_1kg.png"
    ],
    features: [
      "Поддържа необходимата киселинност на почвата",
      "Лекува и предпазва от хлороза (пожълтяване)",
      "Подпомага развитието на кореновата система",
      "Увеличава броя и размера на цветовете"
    ],
    applications: [
      "Рододендрони и азалии",
      "Ерика и калуна",
      "Ацидофилни растения и боровинки"
    ],
    downloads: [
      {
        label: "Информация за безопасност",
        url: "https://res.cloudinary.com/dggelqxji/image/upload/v1789041858/Florovit_naw%C3%B3z_p%C5%82ynny_do_rododendron%C3%B3w_2025_12_15_BG_r1mm44.pdf"
      }
    ]
  }
];
