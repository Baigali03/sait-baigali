const LANGS = ["kk", "ru", "en", "zh"];

const ui = {
  kk: {
    tagline: "Шығыс тағамдары",
    title: "Тянь-Шань",
    lead: "Лагман, ыстық тағамдар және үлкен дастархан.",
    address: "Ақтау қаласы, 6-шағын аудан, 25-үй",
    map: "Карта",
    call: "Қоңырау шалу",
    note: "Бағасы теңгемен",
    search: "Тағамды іздеу",
    empty: "Ештеңе табылмады",
    pageTitle: "Тянь-Шань — мәзір",
    langLabel: "Тіл",
    menuLabel: "Мәзір",
    kitchen: "Кухня",
    cart: "Себет",
    cartEmpty: "Себет бос",
    table: "Үстел нөмірі",
    note: "Ескерту",
    total: "Барлығы",
    order: "Тапсырыс беру",
    add: "Қосу",
    remove: "Жою",
    close: "Жабу",
    orderSuccess: "Тапсырыс қабылданды!",
    orderError: "Тапсырыс жіберілмеді. Қайталап көріңіз."
  },
  ru: {
    tagline: "Восточная кухня",
    title: "Тянь-Шань",
    lead: "Лагман, горячие блюда и еда на компанию.",
    address: "Актау, 6-й микрорайон, дом 25",
    map: "Карта",
    call: "Позвонить",
    note: "Цены в тенге",
    search: "Найти блюдо",
    empty: "Ничего не найдено",
    pageTitle: "Тянь-Шань — меню",
    langLabel: "Язык",
    menuLabel: "Меню",
    kitchen: "Кухня",
    cart: "Корзина",
    cartEmpty: "Корзина пуста",
    table: "Номер стола",
    note: "Комментарий",
    total: "Итого",
    order: "Оформить заказ",
    add: "Добавить",
    remove: "Удалить",
    close: "Закрыть",
    orderSuccess: "Заказ принят!",
    orderError: "Не удалось отправить заказ. Попробуйте ещё раз."
  },
  en: {
    tagline: "Eastern cuisine",
    title: "Tian Shan",
    lead: "Lagman, hot plates, and dishes to share.",
    address: "Aktau, Microdistrict 6, building 25",
    map: "Map",
    call: "Call",
    note: "Prices in tenge",
    search: "Search the menu",
    empty: "Nothing found",
    pageTitle: "Tian Shan — menu",
    langLabel: "Language",
    menuLabel: "Menu",
    kitchen: "Kitchen",
    cart: "Cart",
    cartEmpty: "Your cart is empty",
    table: "Table number",
    note: "Comment",
    total: "Total",
    order: "Place order",
    add: "Add",
    remove: "Remove",
    close: "Close",
    orderSuccess: "Order received!",
    orderError: "Could not send the order. Please try again."
  },
  zh: {
    tagline: "东方菜",
    title: "天山",
    lead: "拉面、热菜，以及适合分享的大份菜。",
    address: "阿克套市，第6小区，25号",
    map: "地图",
    call: "致电",
    note: "价格以坚戈计算",
    search: "搜索菜品",
    empty: "没有找到",
    pageTitle: "天山 — 菜单",
    langLabel: "语言",
    menuLabel: "菜单",
    kitchen: "厨房",
    cart: "购物车",
    cartEmpty: "购物车为空",
    table: "桌号",
    note: "备注",
    total: "总计",
    order: "提交订单",
    add: "添加",
    remove: "删除",
    close: "关闭",
    orderSuccess: "订单已接收！",
    orderError: "提交失败，请重试。"
  }
};

function item(price, names, sub) {
  const row = { price, name: {}, sub: {} };
  LANGS.forEach((lang, i) => {
    row.name[lang] = names[i];
    row.sub[lang] = typeof sub === "string" ? sub : sub ? sub[i] : "";
  });
  return row;
}

function priced(names, sub, variants) {
  const row = {
    name: {},
    sub: {},
    variants: variants.map((variant) => ({
      label: Object.fromEntries(LANGS.map((lang, i) => [lang, variant[i]])),
      price: variant[4]
    }))
  };
  LANGS.forEach((lang, i) => {
    row.name[lang] = names[i];
    row.sub[lang] = sub ? sub[i] : "";
  });
  return row;
}

const vol = {
  half: ["0,5 л", "0,5 л", "0.5 L", "0.5升"],
  shot: ["100 мл", "100 мл", "100 ml", "100毫升"],
  four: ["0,4 л", "0,4 л", "0.4 L", "0.4升"]
};

const menu = [
  {
    id: "hot",
    kk: "Ыстық салаттар",
    ru: "Горячие салаты",
    en: "Hot salads",
    zh: "热沙拉",
    groups: [
      {
        items: [
          item(2890, ["Темір табақтағы сиыр еті", "Говядина на железной пластине", "Sizzling beef", "铁板牛肉"], "Тебян ню ру"),
          item(2790, ["Темір табақтағы тауық еті", "Курица на железной пластине", "Sizzling chicken", "铁板鸡"], "Тебян жи"),
          item(3290, ["Қазан кебаб", "Казан-кебаб", "Kazan kebab", "卡赞烤肉"], "Казан кебаб"),
          item(2790, ["Ет қосылған фри", "Картофель фри с мясом", "Fries with meat", "肉配薯条"], "Фри с мясом"),
          item(2690, ["Қуырылған қарын", "Жареный рубец", "Stir-fried tripe", "炒羊肚"], "Қарын сай"),
          item(2450, ["Саумалдық, кеспе және ет", "Фунчоза со шпинатом и мясом", "Glass noodles with spinach and meat", "菠菜粉条肉"], "Босай фунтиао ру"),
          item(3190, ["Гунбао тауық", "Курица гунбао", "Kung pao chicken", "宫保鸡丁"], "Гунбао жидиң"),
          item(2790, ["Ганбян тауық", "Курица ганьбянь", "Dry-fried chicken", "干煸鸡"], "Ганбян джи"),
          item(2990, ["Көкөніспен ет", "Мясо с зелёными овощами", "Meat with greens", "青菜肉"], "Чиң сай ру"),
          item(3490, ["Көкөністі тефтели", "Фрикадельки с овощами", "Meatballs with vegetables", "丸子烧菜"], "Ванзы сай"),
          item(2990, ["Тәтті-қышқыл соустағы тауық", "Курица в кисло-сладком соусе", "Sweet-and-sour chicken", "糖醋鸡"], "Тансу жи"),
          item(2990, ["Қияр мен сиыр еті", "Говядина с огурцом", "Beef with cucumber", "黄瓜牛肉"], "Хуаң гуа нюру"),
          item(2990, ["Темір табақтағы көксерке", "Судак на железной пластине", "Sizzling pike-perch", "铁板梭鲈"], "Тебян судак"),
          item(2690, ["Темір табақтағы кефаль", "Кефаль на железной пластине", "Sizzling mullet", "铁板鲻鱼"], "Тебян кефаль"),
          item(4790, ["Гангодағы асшаян", "Креветки в сухом котле", "Dry-pot shrimp", "干锅虾"], "Ганго шиа"),
          item(3490, ["Ганго", "Сухой котёл", "Dry pot", "干锅"], "Ганго"),
          item(2990, ["Ащы тофу", "Острый тофу", "Mala tofu", "麻辣豆腐"], "Мала дуфу"),
          item(2490, ["Қызанақпен қуырылған жұмыртқа", "Помидоры с яйцом", "Tomato and egg", "西红柿炒鸡蛋"], "Шихуншы чау жидан"),
          item(2390, ["Тай стиліндегі ет", "Мясо по-тайски", "Thai-style meat", "泰式肉片"], "Мясо по-тайски"),
          item(2890, ["Сычуань бұрышымен тауық", "Курица с сычуаньским перцем", "Sichuan pepper chicken", "椒麻鸡"], "Жяума жи"),
          item(3190, ["Мойва", "Мойва", "Capelin", "毛鳞鱼"], "Мойва спашкы"),
          item(7490, ["Қойдың басы", "Баранья голова", "Sheep’s head", "羊头"], "Қойдың басы")
        ]
      }
    ]
  },
  {
    id: "share",
    kk: "Үлкен табақтар",
    ru: "Большие блюда",
    en: "Sharing plates",
    zh: "大份菜",
    note: {
      kk: "3–5 адамға",
      ru: "На 3–5 человек",
      en: "For 3–5 people",
      zh: "适合3–5人"
    },
    groups: [
      {
        items: [
          item(8400, ["Дапанжи, 3–4 адамға", "Дапанджи, 3–4 человека", "Big-plate chicken, 3–4 people", "大盘鸡（3–4人）"], "Дапан джи"),
          item(6900, ["Жуңпанжи, 3–4 адамға", "Чжунпанджи, 3–4 человека", "Medium-plate chicken, 3–4 people", "中盘鸡（3–4人）"], "Жуңпан джи"),
          item(12900, ["Хуншао сиыр еті", "Говядина хуншао", "Red-braised beef", "红烧牛肉"], "Хон шау нюру"),
          item(13400, ["Үлкен табақтағы ет", "Мясо на большом блюде", "Big-plate meat", "大盘肉"], "Дапанру"),
          item(12900, ["Қағаздағы балық", "Рыба в пергаменте", "Paper-wrapped fish", "纸包鱼"], "Жыбау үй"),
          item(7890, ["Үлкен малатан", "Малатан, большая порция", "Malatang, large", "麻辣烫（大份）"], "Малатаң")
        ]
      }
    ]
  },
  {
    id: "lagman",
    kk: "Лагман",
    ru: "Лагман",
    en: "Lagman",
    zh: "拉面",
    groups: [
      {
        items: [
          item(2490, ["Тянь-Шань лагманы", "Лагман «Тянь-Шань»", "Tian Shan lagman", "天山拉面"], "Тянь-шань лагман"),
          item(2490, ["Қуырдақты лагман", "Лагман с куырдаком", "Kuirdak lagman", "库尔达克拉面"], "Қуырдақ лагман"),
          item(2290, ["Гуйру лагман", "Лагман с гуйру", "Lagman with flash-fried meat", "过油肉拉面"], "Гуйру лагман"),
          item(2890, ["Гуйру лагман, қос ет", "Лагман с гуйру, двойное мясо", "Lagman with flash-fried meat, double portion", "过油肉拉面（双份肉）"], "Гуйру 2× мясо"),
          item(2490, ["Тауықты лагман", "Лагман с курицей", "Chicken lagman", "鸡肉拉面"], "Жиру лагман"),
          item(2290, ["Көкөністі лагман", "Овощной лагман", "Vegetable lagman", "素菜拉面"], "Суйру лагман"),
          item(2450, ["Ащы етпен лагман", "Лагман с острым мясом", "Chili-meat lagman", "辣子肉拉面"], "Лазыру лагман"),
          item(2450, ["Көкөніс пен ет қосылған лагман", "Лагман с мясом и зеленью", "Lagman with meat and greens", "青菜肉拉面"], "Чинсайру лагман"),
          item(2150, ["Картопты лагман", "Лагман с картофелем", "Potato lagman", "土豆丝拉面"], "Тудусыр лагман"),
          item(2390, ["Хау хо лагман", "Лагман хау хо", "Khau kho lagman", "哈乌霍拉面"], "Хау хо лагман"),
          item(2200, ["Қызанақ пен жұмыртқалы лагман", "Лагман с помидорами и яйцом", "Tomato and egg lagman", "西红柿鸡蛋拉面"], "Шихуңшыжидан лагман"),
          item(2490, ["Саңырауқұлақ пен ет қосылған лагман", "Лагман с грибами и мясом", "Mushroom and meat lagman", "蘑菇肉拉面"], "Могуру лагман"),
          item(2490, ["Мусю лагман", "Лагман мусю", "Moo shu lagman", "木须肉拉面"], "Мошуру лагман")
        ]
      },
      {
        kk: "Цомян",
        ru: "Цомян",
        en: "Fried noodles",
        zh: "炒面",
        items: [
          item(2590, ["Текше етпен цомян", "Жареная лапша с кубиками мяса", "Fried noodles with diced meat", "肉丁炒面"], "Дин-дин цомян"),
          item(2590, ["Ганбян цомян", "Жареная лапша ганьбянь", "Dry-fried noodles", "干煸炒面"], "Ганбян цомян"),
          item(2290, ["Көкөністі цомян", "Овощная жареная лапша", "Vegetable fried noodles", "素炒面"], "Суйру цомян")
        ]
      },
      {
        kk: "Ганфан",
        ru: "Ганфан",
        en: "Rice plates",
        zh: "干饭",
        items: [
          item(2490, ["Тянь-Шань ганфаны", "Ганфан «Тянь-Шань»", "Tian Shan rice plate", "天山干饭"], "Тянь-шань ганфан"),
          item(2290, ["Гуйру ганфан", "Ганфан с гуйру", "Rice plate with flash-fried meat", "过油肉干饭"], "Гуйру ганфан"),
          item(2290, ["Көкөністі ганфан", "Овощной ганфан", "Vegetable rice plate", "素菜干饭"], "Суйру ганфан")
        ]
      }
    ]
  },
  {
    id: "soup",
    kk: "Сорпалар",
    ru: "Супы",
    en: "Soups",
    zh: "汤品",
    groups: [
      {
        items: [
          item(2490, ["Тефтели сорпасы", "Суп с фрикадельками", "Meatball soup", "丸子汤"], "Ванзы таң"),
          item(2290, ["Тауықты рамен", "Рамен с курицей", "Chicken ramen", "鸡肉日式拉面"], "Рамен с курицей"),
          item(2490, ["Асшаянды рамен", "Рамен с креветками", "Shrimp ramen", "虾仁日式拉面"], "Рамен с креветкой"),
          item(2390, ["Сиыр етімен рамен", "Рамен с говядиной", "Beef ramen", "牛肉日式拉面"], "Рамен с говядиной"),
          item(2590, ["Ащы тұшпара", "Острые пельмени", "Spicy dumplings", "香辣水饺"], "Острые пельмени"),
          item(1890, ["Мампар", "Мампар", "Mampar, bread in broth", "泡馕"], "Мампар"),
          item(2190, ["Малатан", "Малатан", "Malatang", "麻辣烫"], "Малатаң"),
          item(2800, ["Балық сорпасы", "Рыбный суп", "Fish soup", "鱼汤"], "Балық сорпасы")
        ]
      }
    ]
  },
  {
    id: "salad",
    kk: "Салаттар",
    ru: "Салаты",
    en: "Salads",
    zh: "凉菜",
    groups: [
      {
        items: [
          item(1990, ["Тянь-Шань салаты", "Салат «Тянь-Шань»", "Tian Shan salad", "天山沙拉"], "Тянь-шань салат"),
          item(1750, ["Суық саумалдық", "Холодный шпинат", "Cold spinach", "凉拌菠菜"], "Лянбан босай"),
          item(1190, ["Ачучук", "Ачичук", "Achichuk, tomato and onion", "番茄洋葱沙拉"], "Ачучук"),
          item(1700, ["Суық ағашқұлақ", "Холодные древесные грибы", "Cold wood-ear mushrooms", "凉拌木耳"], "Лянбан муар"),
          item(1750, ["Суық сиыр еті", "Холодная говядина", "Cold beef", "凉拌牛肉"], "Лянбан нюру"),
          item(1790, ["Қарын салаты", "Салат из рубца", "Tripe salad", "肚丝沙拉"], "Қарын салат"),
          item(2190, ["Тұздықтағы брокколи", "Брокколи в соусе", "Broccoli in sauce", "酱汁西兰花"], "Брокколи соуспен"),
          item(1990, ["Тұздалған жержаңғақ", "Солёный арахис", "Salted peanuts", "盐水花生"], "Сленный архис"),
          item(1790, ["Қытай тұздығындағы иноки", "Эноки в китайском соусе", "Enoki in Chinese sauce", "酱汁金针菇"], "Иноки"),
          item(1290, ["Бағын салаты", "Салат «Багын»", "Bagyn salad", "巴根沙拉"], "Бағын салат")
        ]
      }
    ]
  },
  {
    id: "sides",
    kk: "Гарнирлер",
    ru: "Гарниры",
    en: "Sides",
    zh: "配菜",
    groups: [
      {
        items: [
          item(550, ["Күріш", "Рис", "Rice", "白饭"], ""),
          item(500, ["Лагман кеспесі", "Лапша для лагмана", "Lagman noodles", "拉面面条"], "Тесто лагман"),
          item(890, ["Дапанжи кеспесі", "Лапша для дапанджи", "Noodles for big-plate chicken", "大盘鸡面"], "Тесто дапанжи"),
          item(810, ["Картоп фри", "Картофель фри", "French fries", "薯条"], ""),
          item(990, ["Наггетс", "Наггетсы", "Chicken nuggets", "炸鸡块"], ""),
          item(200, ["Лазыжан", "Острый соус", "Chili sauce", "辣子酱"], "Лазыджан")
        ]
      },
      {
        kk: "Нан",
        ru: "Хлеб",
        en: "Bread",
        zh: "面饼",
        items: [
          item(250, ["Нан", "Лепёшка", "Nan bread", "馕"], ""),
          item(290, ["Пампушка", "Пампушка", "Pampushka", "小圆面包"], "")
        ]
      }
    ]
  },
  {
    id: "drinks",
    kk: "Сусындар",
    ru: "Напитки",
    en: "Drinks",
    zh: "饮品",
    groups: [
      {
        kk: "Шай",
        ru: "Чай",
        en: "Tea",
        zh: "茶",
        items: [
          item(1490, ["Көк шай", "Зелёный чай", "Green tea", "绿茶"], ""),
          item(1290, ["Сүтті шай", "Чай с молоком", "Milk tea", "奶茶"], ""),
          item(1890, ["Ташкент шайы", "Ташкентский чай", "Tashkent tea", "塔什干茶"], ""),
          item(390, ["Лимон", "Лимон", "Lemon", "柠檬"], "")
        ]
      },
      {
        kk: "Суық сусындар",
        ru: "Холодные напитки",
        en: "Cold drinks",
        zh: "冷饮",
        items: [
          item(550, ["Су, 1 л", "Вода, 1 л", "Water, 1 L", "水，1升"], ""),
          item(950, ["Cola, 1 л", "Cola, 1 л", "Cola, 1 L", "可乐，1升"], ""),
          item(950, ["Fanta, 1 л", "Fanta, 1 л", "Fanta, 1 L", "芬达，1升"], ""),
          item(1190, ["Шырын, 1 л", "Сок, 1 л", "Juice, 1 L", "果汁，1升"], ""),
          item(950, ["Fuze Tea", "Fuze Tea", "Fuze Tea", "馥萃茶"], "Fustea"),
          item(590, ["Сарыағаш", "Сарыагаш", "Saryagash mineral water", "萨雷阿加什矿泉水"], ""),
          item(990, ["Компот", "Компот", "Compote", "果饮"], "")
        ]
      },
      {
        kk: "Лимонадтар",
        ru: "Лимонады",
        en: "Lemonades",
        zh: "柠檬饮",
        items: [
          item(1990, ["Киви және алма", "Киви и яблоко", "Kiwi and apple", "猕猴桃苹果饮"], ""),
          item(1990, ["Манго және маракуйя", "Манго и маракуйя", "Mango and passion fruit", "芒果百香果饮"], ""),
          item(1990, ["Жидекті мохито", "Ягодный мохито", "Berry mojito", "浆果莫吉托"], "")
        ]
      }
    ]
  },
  {
    id: "bar",
    kk: "Ішімдіктер",
    ru: "Бар",
    en: "Bar",
    zh: "酒水",
    groups: [
      {
        kk: "Арақ-шарап",
        ru: "Крепкие напитки",
        en: "Spirits",
        zh: "烈酒",
        items: [
          priced(["Kyzylzhar Legend", "Kyzylzhar Legend", "Kyzylzhar Legend", "Kyzylzhar Legend"], ["арақ", "водка", "vodka", "伏特加"], [[...vol.half, 7000], [...vol.shot, 1200]]),
          priced(["Absolut", "Absolut", "Absolut", "Absolut"], ["арақ", "водка", "vodka", "伏特加"], [[...vol.half, 12000], [...vol.shot, 3200]]),
          priced(["Синяя Гора", "Синяя Гора", "Sinyaya Gora", "Синяя Гора"], ["арақ", "водка", "vodka", "伏特加"], [[...vol.four, 5000], [...vol.shot, 1400]]),
          priced(["Jameson", "Jameson", "Jameson", "Jameson"], ["виски", "виски", "whiskey", "威士忌"], [[...vol.half, 20000], [...vol.shot, 4400]]),
          priced(["Nemiroff Delikat", "Nemiroff Delikat", "Nemiroff Delikat", "Nemiroff Delikat"], ["арақ", "водка", "vodka", "伏特加"], [[...vol.half, 12000], [...vol.shot, 2400]]),
          priced(["Bio Organic", "Bio Organic", "Bio Organic", "Bio Organic"], ["арақ", "водка", "vodka", "伏特加"], [[...vol.half, 6000], [...vol.shot, 1400]])
        ]
      },
      {
        kk: "Сыра",
        ru: "Пиво",
        en: "Beer",
        zh: "啤酒",
        items: [
          priced(["Praga", "Praga", "Praga", "Praga"], ["сыра", "пиво", "beer", "啤酒"], [[...vol.half, 800]])
        ]
      },
      {
        kk: "Тіскебасар",
        ru: "Закуски",
        en: "Snacks",
        zh: "小食",
        items: [
          item(990, ["Пісте", "Фисташки", "Pistachios", "开心果"], ""),
          item(600, ["Жержаңғақ", "Арахис", "Peanuts", "花生"], ""),
          item(700, ["Чечил ірімшігі", "Сыр чечил", "Chechil cheese", "切奇尔奶酪"], ""),
          item(700, ["Чипсы", "Чипсы", "Chips", "薯片"], "")
        ]
      }
    ]
  }
];

let lang = "kk";
try {
  const saved = localStorage.getItem("ts-lang");
  if (LANGS.includes(saved)) lang = saved;
} catch (e) {}

const menuEl = document.getElementById("menu");
const catsEl = document.getElementById("cats");
const emptyEl = document.getElementById("empty");
const searchEl = document.getElementById("q");
const cartFab = document.getElementById("cart-fab");
const cartPanel = document.getElementById("cart-panel");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartItemsEl = document.getElementById("cart-items");
const cartEmptyEl = document.getElementById("cart-empty");
const cartForm = document.getElementById("cart-form");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const formMessageEl = document.getElementById("form-message");
const CART_KEY = "ts-cart";
const ORDERS_KEY = "ts-orders";
const isStaticHost = window.location.protocol === "file:" || window.location.hostname.endsWith("github.io");
const tableFromUrl = new URLSearchParams(window.location.search).get("table")?.trim() || "";

let cart = [];
try {
  const savedCart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  if (Array.isArray(savedCart)) cart = savedCart;
} catch (e) {}

function money(n) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + "\u00a0₸";
}

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function pricesHtml(row) {
  if (row.variants) {
    return row.variants
      .map((variant) => `<div class="price-line"><span class="size">${esc(variant.label[lang])}</span><span class="price">${money(variant.price)}</span><button class="order-btn" type="button" data-action="add" data-price="${variant.price}" data-label="${esc(variant.label[lang])}">${esc(ui[lang].add)}</button></div>`)
      .join("");
  }
  return `<div class="price-line"><span class="price">${money(row.price)}</span><button class="order-btn" type="button" data-action="add" data-price="${row.price}" data-label="${esc(row.name[lang])}">${esc(ui[lang].add)}</button></div>`;
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) {}
}

function cartTotal() {
  return cart.reduce((sum, entry) => sum + entry.price * entry.qty, 0);
}

function renderCart() {
  const copy = ui[lang];
  const count = cart.reduce((sum, entry) => sum + entry.qty, 0);
  cartCountEl.textContent = count;
  cartFab.hidden = count === 0;
  cartEmptyEl.hidden = cart.length !== 0;
  cartForm.hidden = cart.length === 0;
  cartTotalEl.textContent = money(cartTotal());
  const tableInput = document.getElementById("table-number");
  tableInput.value = tableFromUrl;
  tableInput.readOnly = Boolean(tableFromUrl);
  tableInput.parentElement.querySelector("#table-label").textContent =
    tableFromUrl ? `${ui[lang].table}: ${tableFromUrl}` : ui[lang].table;
  cartItemsEl.innerHTML = cart.map((entry, index) => `
    <article class="cart-item">
      <div>
        <p class="cart-item-name">${esc(entry.name)}</p>
        <p class="cart-item-price">${money(entry.price)}</p>
      </div>
      <div class="qty">
        <button type="button" data-cart-index="${index}" data-change="-1" aria-label="${esc(copy.remove)}">−</button>
        <span>${entry.qty}</span>
        <button type="button" data-cart-index="${index}" data-change="1" aria-label="${esc(copy.add)}">+</button>
      </div>
    </article>
  `).join("");
}

function openCart() {
  cartPanel.hidden = false;
  cartBackdrop.hidden = false;
  document.body.classList.add("cart-open");
  document.getElementById("cart-close").focus();
}

function closeCart() {
  cartPanel.hidden = true;
  cartBackdrop.hidden = true;
  document.body.classList.remove("cart-open");
  cartFab.focus();
}

function addToCart(name, price) {
  const existing = cart.find((entry) => entry.name === name && entry.price === price);
  if (existing) existing.qty += 1;
  else cart.push({ name, price, qty: 1 });
  saveCart();
  renderCart();
  openCart();
}

function render() {
  const copy = ui[lang];
  document.documentElement.lang = lang;
  document.title = copy.pageTitle;
  document.getElementById("tagline").textContent = copy.tagline;
  document.getElementById("title").textContent = copy.title;
  document.getElementById("lead").textContent = copy.lead;
  document.getElementById("address").textContent = copy.address;
  document.getElementById("map").textContent = copy.map;
  document.getElementById("call").setAttribute("aria-label", copy.call);
  document.getElementById("foot-name").textContent = copy.title;
  document.getElementById("foot-address").textContent = copy.address;
  document.getElementById("foot-note").textContent = copy.note;
  document.getElementById("search-label").textContent = copy.search;
  document.getElementById("kitchen-link").textContent = copy.kitchen;
  document.getElementById("cart-label").textContent = copy.cart;
  document.getElementById("cart-title").textContent = copy.cart;
  document.getElementById("cart-close").setAttribute("aria-label", copy.close);
  document.getElementById("cart-empty").textContent = copy.cartEmpty;
  document.getElementById("table-label").textContent = copy.table;
  document.getElementById("note-label").textContent = copy.note;
  document.getElementById("total-label").textContent = copy.total;
  document.getElementById("checkout-btn").textContent = copy.order;
  searchEl.placeholder = copy.search;
  emptyEl.textContent = copy.empty;
  document.getElementById("lang-group").setAttribute("aria-label", copy.langLabel);
  catsEl.setAttribute("aria-label", copy.menuLabel);

  document.querySelectorAll(".langs button").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.lang === lang ? "true" : "false");
  });

  catsEl.innerHTML = menu
    .map((section) => `<a href="#${section.id}" data-id="${section.id}">${esc(section[lang])}</a>`)
    .join("");

  menuEl.innerHTML = menu
    .map((section, index) => {
      const note = section.note ? `<p class="snote">${esc(section.note[lang])}</p>` : "";
      const groups = section.groups
        .map((group) => {
          const label = group.kk ? `<p class="glabel">${esc(group[lang])}</p>` : "";
          const items = group.items
            .map((row) => {
              const sub = row.sub[lang] && row.sub[lang] !== row.name[lang] ? `<p class="sub">${esc(row.sub[lang])}</p>` : "";
              const blob = LANGS.map((code) => `${row.name[code]} ${row.sub[code] || ""}`).join(" ");
              return `<article class="item" data-find="${esc(blob.toLowerCase())}" data-item-name="${esc(row.name[lang])}"><div><h3 class="name">${esc(row.name[lang])}</h3>${sub}</div><div class="prices">${pricesHtml(row)}</div></article>`;
            })
            .join("");
          return label + items;
        })
        .join("");
      const num = String(index + 1).padStart(2, "0");
      return `<section class="sec" id="${section.id}"><p class="idx">${num}</p><h2>${esc(section[lang])}</h2>${note}<div class="items">${groups}</div></section>`;
    })
    .join("");

  applyFilter();
  markActive();
  renderCart();
}

function applyFilter() {
  const query = searchEl.value.trim().toLowerCase();
  let shown = 0;
  menuEl.querySelectorAll(".sec").forEach((section) => {
    section.querySelectorAll(".item").forEach((row) => {
      const match = !query || row.dataset.find.includes(query) || row.textContent.toLowerCase().includes(query);
      row.hidden = !match;
      if (match) shown += 1;
    });
    section.querySelectorAll(".glabel").forEach((label) => {
      let node = label.nextElementSibling;
      let any = false;
      while (node && !node.classList.contains("glabel")) {
        if (node.classList.contains("item") && !node.hidden) any = true;
        node = node.nextElementSibling;
      }
      label.hidden = !any;
    });
    section.hidden = !section.querySelector(".item:not([hidden])");
  });
  emptyEl.hidden = shown !== 0;
}

function markActive() {
  const links = [...catsEl.querySelectorAll("a")];
  const line = 150;
  let current = links[0] ? links[0].dataset.id : "";
  menuEl.querySelectorAll(".sec").forEach((section) => {
    if (section.hidden) return;
    if (section.getBoundingClientRect().top <= line) current = section.id;
  });
  links.forEach((link) => link.classList.toggle("active", link.dataset.id === current));
}

document.querySelector(".langs").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  lang = button.dataset.lang;
  try { localStorage.setItem("ts-lang", lang); } catch (e) {}
  render();
});

menuEl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action='add']");
  if (!button) return;
  const item = button.closest(".item");
  const label = button.dataset.label || item.dataset.itemName;
  addToCart(label, Number(button.dataset.price));
});

cartItemsEl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-index]");
  if (!button) return;
  const index = Number(button.dataset.cartIndex);
  cart[index].qty += Number(button.dataset.change);
  if (cart[index].qty <= 0) cart.splice(index, 1);
  saveCart();
  renderCart();
});

cartFab.addEventListener("click", openCart);
document.getElementById("cart-close").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !cartPanel.hidden) closeCart();
});

cartForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!cart.length) return;
  const form = new FormData(cartForm);
  const order = {
    id: `TS-${Date.now().toString().slice(-7)}`,
    createdAt: new Date().toISOString(),
    table: String(form.get("table")).trim(),
    note: String(form.get("note")).trim(),
    items: cart.map((entry) => ({ ...entry })),
    total: cartTotal(),
    status: "new"
  };
  try {
    if (isStaticHost) {
      const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
      localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...(Array.isArray(orders) ? orders : [])]));
    } else {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order)
      });
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || "Order failed");
      }
    }
    cart = [];
    saveCart();
    renderCart();
    cartForm.reset();
    document.getElementById("table-number").value = tableFromUrl;
    formMessageEl.textContent = ui[lang].orderSuccess;
    setTimeout(closeCart, 900);
  } catch (e) {
    formMessageEl.textContent = ui[lang].orderError;
  }
});

searchEl.addEventListener("input", applyFilter);
window.addEventListener("scroll", markActive, { passive: true });
render();
