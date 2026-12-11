/* ==========================================================================
   САЛОН КРАСОТЫ «МТ» (Владимир, мкр. Веризино, ул. Новгородская, д. 1)
   Все контакты, график, услуги и цены взяты из открытых источников.
   Услуги, цены, фото и наличие можно редактировать в Панели менеджера (admin.html).
   ========================================================================== */

const MT_SALON_CONFIG = {
  id: "mt-salon-vladimir",
  brand: {
    name: "САЛОН КРАСОТЫ «МТ»",
    shortName: "МТ",
    tagline: "Сложное окрашивание AirTouch, стрижки, ногтевой сервис, брови и ресницы во Владимире",
    city: "Владимир",
    workingHours: "Пн–Пт 09:00 – 20:00 · Сб–Вс 10:00 – 20:00",
    award: "Хорошее место"
  },
  contacts: {
    phone: "+7 (905) 147-44-50",
    phoneHref: "tel:+79051474450",
    vkUrl: "https://vk.com/malinina_beauty_salon",
    yclientsUrl: "https://n489809.yclients.com/",
    telegramUsername: "",
    whatsappPhone: "",
    email: "",
    address: "г. Владимир, ул. Новгородская, д. 1 (1 этаж, ЖК «Веризино Лайф»)"
  },
  directions: [
    {
      category: "airtouch",
      eyebrow: "01 · КОЛОРИСТИКА И AIRTOUCH",
      title: "Сложное окрашивание и уход",
      desc: "Сложные техники окрашивания AirTouch, кератиновое выпрямление, ботокс для волос, нанопластика и уходовые процедуры.",
      priceFrom: "от 10 000 ₽",
      image: "./assets/images/colorist.jpg"
    },
    {
      category: "hair",
      eyebrow: "02 · ПАРИКМАХЕРСКИЙ ЗАЛ",
      title: "Женские, мужские и детские стрижки",
      desc: "Женские, мужские и детские стрижки, подравнивание, коррекция чёлки и укладки.",
      priceFrom: "от 600 ₽",
      image: "./assets/images/interior.jpg"
    },
    {
      category: "nails",
      eyebrow: "03 · НОГТЕВОЙ СЕРВИС",
      title: "Маникюр, педикюр и наращивание",
      desc: "Гигиенический маникюр, комплексы «Стандарт» и «Всё включено» (дизайн, френч, втирка), наращивание ногтей и полный педикюр с покрытием.",
      priceFrom: "от 1 300 ₽",
      image: "./assets/images/care.jpg"
    },
    {
      category: "brows",
      eyebrow: "04 · БРОВИ И РЕСНИЦЫ",
      title: "Архитектура бровей и ламинирование",
      desc: "Оформление и окрашивание бровей, долговременная укладка бровей, ламинирование ресниц и услуги визажиста.",
      priceFrom: "от 900 ₽",
      image: "./assets/images/interior.jpg"
    }
  ],
  categories: [
    { id: "all", label: "Все услуги" },
    { id: "airtouch", label: "AirTouch и окрашивание" },
    { id: "hair", label: "Стрижки" },
    { id: "nails", label: "Ногтевой сервис" },
    { id: "brows", label: "Брови и ресницы" }
  ],
  menu: [
    {
      id: "airtouch-mid",
      category: "airtouch",
      name: "AirTouch — средняя длина волос",
      weight: "",
      price: 10000,
      priceFrom: true,
      image: "./assets/images/colorist.jpg",
      available: true
    },
    {
      id: "airtouch-long",
      category: "airtouch",
      name: "AirTouch — длинные волосы",
      weight: "",
      price: 13000,
      priceFrom: true,
      image: "./assets/images/colorist.jpg",
      available: true
    },
    {
      id: "hair-care",
      category: "airtouch",
      name: "Кератиновое выпрямление, ботокс для волос, нанопластика",
      weight: "",
      price: null,
      priceFrom: false,
      image: "./assets/images/care.jpg",
      available: true
    },
    {
      id: "cut-women",
      category: "hair",
      name: "Женская стрижка",
      weight: "",
      price: 1000,
      priceFrom: true,
      image: "./assets/images/colorist.jpg",
      available: true
    },
    {
      id: "cut-men",
      category: "hair",
      name: "Мужская стрижка",
      weight: "",
      price: 800,
      priceFrom: true,
      image: "./assets/images/colorist.jpg",
      available: true
    },
    {
      id: "cut-kids",
      category: "hair",
      name: "Детская стрижка",
      weight: "",
      price: 900,
      priceFrom: false,
      image: "./assets/images/colorist.jpg",
      available: true
    },
    {
      id: "cut-bangs",
      category: "hair",
      name: "Подравнивание / коррекция чёлки",
      weight: "",
      price: 600,
      priceFrom: true,
      image: "./assets/images/colorist.jpg",
      available: true
    },
    {
      id: "nails-hygienic",
      category: "nails",
      name: "Гигиенический маникюр",
      weight: "",
      price: 1300,
      priceFrom: true,
      image: "./assets/images/care.jpg",
      available: true
    },
    {
      id: "nails-standard",
      category: "nails",
      name: "Комплекс «Стандарт» (снятие, маникюр, покрытие)",
      weight: "",
      price: 2300,
      priceFrom: false,
      image: "./assets/images/care.jpg",
      available: true
    },
    {
      id: "nails-allin",
      category: "nails",
      name: "Комплекс «Всё включено» (маникюр + дизайн / френч / втирка)",
      weight: "",
      price: 2450,
      priceFrom: false,
      image: "./assets/images/care.jpg",
      available: true
    },
    {
      id: "nails-ext",
      category: "nails",
      name: "Наращивание ногтей",
      weight: "",
      price: 2200,
      priceFrom: true,
      image: "./assets/images/care.jpg",
      available: true
    },
    {
      id: "pedicure-full",
      category: "nails",
      name: "Педикюр (полный комплекс с покрытием)",
      weight: "",
      price: 2600,
      priceFrom: false,
      image: "./assets/images/care.jpg",
      available: true
    },
    {
      id: "brows-shape",
      category: "brows",
      name: "Оформление / коррекция бровей",
      weight: "",
      price: 900,
      priceFrom: true,
      image: "./assets/images/interior.jpg",
      available: true
    },
    {
      id: "brows-base",
      category: "brows",
      name: "Пакет «База» (коррекция + окрашивание бровей)",
      weight: "",
      price: 1650,
      priceFrom: false,
      image: "./assets/images/interior.jpg",
      available: true
    },
    {
      id: "brows-lam",
      category: "brows",
      name: "Долговременная укладка бровей (комплекс)",
      weight: "",
      price: 1850,
      priceFrom: true,
      image: "./assets/images/interior.jpg",
      available: true
    },
    {
      id: "lashes-lam",
      category: "brows",
      name: "Ламинирование ресниц",
      weight: "",
      price: 2150,
      priceFrom: false,
      image: "./assets/images/interior.jpg",
      available: true
    }
  ],
  owner: {
    pin: "1234",
    telegramBot: {
      token: "",
      chatId: ""
    }
  }
};
