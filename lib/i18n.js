export function getLang(searchParams) {
  const lang = typeof searchParams?.lang === "string" ? searchParams.lang : "ru";
  return lang === "en" ? "en" : "ru";
}

export function withLang(path, lang) {
  if (lang === "en") {
    return path.includes("?") ? `${path}&lang=en` : `${path}?lang=en`;
  }
  return path;
}

export const i18n = {
  ru: {
    brandA: "DEVERX",
    brandB: "SOUND",
    nav: {
      home: "Главная",
      showreel: "Шоу-рил",
      featured: "Избранное",
      process: "Процесс",
      works: "Работы",
      about: "Обо мне и услуги",
      contacts: "Контакты"
    },
    common: {
      language: "EN",
      allWorks: "Смотреть все работы",
      contact: "Связаться",
      launch: "Запустить проект"
    },
    works: {
      title: "КАТАЛОГ РАБОТ",
      subtitle: "Фильтруй проекты по типу контента и открывай подробные кейсы со своими плеерами.",
      searchLabel: "Поиск",
      searchPlaceholder: "Название, клиент или категория...",
      sortLabel: "Сортировка",
      sortNewest: "Сначала новые",
      sortOldest: "Сначала старые",
      sortClient: "По клиенту",
      found: "Найдено проектов"
    },
    home: {
      label: "DEVERX | Sound Designer & Audio Director",
      heading: "ЗВУК, КОТОРЫЙ УСИЛИВАЕТ КАДР И ДЕРЖИТ ВНИМАНИЕ",
      headingAccent: "УСИЛИВАЕТ КАДР",
      sub: "Работаю на стыке режиссуры и саунд-дизайна: превращаю монтаж в эмоциональный опыт. Подход DEVERX - это звуковой язык проекта, который запоминается с первого просмотра.",
      ctaCases: "Смотреть кейсы DEVERX",
      ctaStart: "Запустить проект",
      philosophy: "Философия DEVERX",
      philosophySub: "Звук, который держит внимание, усиливает визуал и формирует узнаваемый почерк проекта.",
      showreelTitle: "Шоу-рил и breakdown",
      showreelSub: "От рекламы до кинематографа: показываю не только итог, но и как рождается звуковая драматургия.",
      featuredTitle: "Избранные работы",
      featuredSub: "Открой кейс и посмотри задачу, решение и результат проекта.",
      processTitle: "Процесс",
      footer: "DEVERX, 2026. Sound Direction Portfolio."
    },
    about: {
      title: "ОБО МНЕ И УСЛУГИ",
      subtitle: "DEVERX - саунд-дизайнер и sound director. Помогаю брендам и студиям превращать визуал в эмоционально точный звуковой опыт.",
      offerTitle: "Ценностный оффер",
      offerText: "Вы получаете не только качественный звук, а систему, которая усиливает ритм, эмоцию и узнаваемость проекта на любой платформе.",
      packagesTitle: "Пакеты",
      timelineTitle: "Интерактивный pipeline",
      formTitle: "Быстрый бриф",
      formSub: "Оставь заявку - вернусь с оценкой, планом и сроками в течение 24 часов."
    }
  },
  en: {
    brandA: "DEVERX",
    brandB: "SOUND",
    nav: {
      home: "Home",
      showreel: "Showreel",
      featured: "Featured",
      process: "Process",
      works: "Works",
      about: "About & Services",
      contacts: "Contacts"
    },
    common: {
      language: "RU",
      allWorks: "View all works",
      contact: "Contact",
      launch: "Start project"
    },
    works: {
      title: "WORK LIBRARY",
      subtitle: "Filter projects by content type and open detailed case studies with custom players.",
      searchLabel: "Search",
      searchPlaceholder: "Title, client or category...",
      sortLabel: "Sort",
      sortNewest: "Newest first",
      sortOldest: "Oldest first",
      sortClient: "By client",
      found: "Projects found"
    },
    home: {
      label: "DEVERX | Sound Designer & Audio Director",
      heading: "SOUND THAT ELEVATES THE FRAME AND HOLDS ATTENTION",
      headingAccent: "ELEVATES THE FRAME",
      sub: "I work at the intersection of direction and sound design, turning edits into emotional experience. The DEVERX approach creates a memorable sonic language from the first second.",
      ctaCases: "View DEVERX case studies",
      ctaStart: "Start project",
      philosophy: "DEVERX Philosophy",
      philosophySub: "Sound that keeps attention, enhances visuals and builds a recognizable project signature.",
      showreelTitle: "Showreel & breakdown",
      showreelSub: "From advertising to cinematic storytelling: not just final outputs, but the process behind sonic dramaturgy.",
      featuredTitle: "Featured works",
      featuredSub: "Open each case and see challenge, approach and result.",
      processTitle: "Process",
      footer: "DEVERX, 2026. Sound Direction Portfolio."
    },
    about: {
      title: "ABOUT & SERVICES",
      subtitle: "DEVERX is a sound designer and sound director helping brands and studios transform visuals into emotionally precise sonic experiences.",
      offerTitle: "Value Offer",
      offerText: "You get more than high-quality sound. You get a cohesive sonic system that boosts rhythm, emotion and brand recognition across platforms.",
      packagesTitle: "Packages",
      timelineTitle: "Interactive pipeline",
      formTitle: "Quick brief",
      formSub: "Send your request and get scope, timeline and estimate within 24 hours."
    }
  }
};
