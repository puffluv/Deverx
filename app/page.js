import Link from "next/link";
import MediaPlayer from "../components/MediaPlayer";
import WorkCard from "../components/WorkCard";
import SiteHeader from "../components/SiteHeader";
import ReelBackground from "../components/ReelBackground";
import InteractiveTimeline from "../components/InteractiveTimeline";
import LeadForm from "../components/LeadForm";
import HeroEqualizer from "../components/HeroEqualizer";
import ScrollReveal from "../components/ScrollReveal";
import ScrollIndicator from "../components/ScrollIndicator";
import { getWorks } from "../lib/works";
import { getLang, i18n, withLang } from "../lib/i18n";

const processItems = {
  ru: [
    { title: "Анализ", text: "Я глубоко осмысляю сцену, чтобы ни одна деталь не осталась незамеченной." },
    { title: "Дизайн", text: "Создаю концепцию звука, создаю уникальные звуки и расставляю драматургические точки." },
    { title: "Сведение", text: "Собираю все элементы воедино, чтобы звук был плотным, чистым и с нужной громкостью." },
    { title: "Доставка", text: "Отправляю готовую работу заказчику." }
  ],
  en: [
    { title: "Analysis", text: "I deeply analyze the scene so that no detail goes unnoticed." },
    { title: "Design", text: "I create a sound concept, craft unique sounds and set dramatic accents." },
    { title: "Mix", text: "I bring all elements together for a dense, clean sound at the right loudness." },
    { title: "Delivery", text: "I deliver the finished work to the client." }
  ]
};


export default async function HomePage({ searchParams }) {
  const lang = getLang(searchParams);
  const t = i18n[lang];
  const fallbackWork = {
    slug: "fallback-work",
    title: "DEVERX Showreel",
    year: "2026",
    type: "Video",
    contentType: "Кинематограф",
    contentTypeEn: "Cinema",
    client: "DEVERX Studio",
    category: "Showreel",
    preview: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1400&q=80",
    summaryRu: "Демо-кейс на время загрузки основного контента.",
    summaryEn: "Demo case while primary content is loading.",
    services: ["Sound Design", "Mix"],
    challengeRu: "",
    challengeEn: "",
    solutionRu: "",
    solutionEn: "",
    resultRu: "",
    resultEn: "",
    media: {
      type: "video",
      src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      fallbackSrc: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      poster: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1400&q=80"
    }
  };

  const loadedWorks = await getWorks();
  const works = loadedWorks.length ? loadedWorks : [fallbackWork];
  const featuredWorks = works.slice(0, 3);
  const mainWork = works[0];
  const secondWork = works[1] || works[0];
  const [headingStart, headingEnd = ""] = t.home.heading.split(t.home.headingAccent);

  return (
    <main>
      <SiteHeader lang={lang} nav={t.nav} homeAnchors />

      <ScrollIndicator />

      <section className="hero hero-centered" id="top">
        <HeroEqualizer />
        <div className="hero-orb hero-orb-left" data-parallax data-speed="0.18" />
        <div className="hero-orb hero-orb-right" data-parallax data-speed="0.12" />
        <div className="hero-glow" />
        <div className="container">
          <div className="hero-copy hero-copy-center">
            <div className="label reveal delay-1">{t.home.label}</div>
            <h1>
              {headingStart}
              <span className="hero-highlight">{t.home.headingAccent}</span>
              {headingEnd}
            </h1>
            <p className="hero-sub">{t.home.sub}</p>
            <div className="hero-cta-row">
              <Link className="btn btn-primary" href={withLang("/works", lang)}>
                {t.home.ctaCases}
              </Link>
              <a className="btn btn-ghost" href="#contacts">
                {lang === "en" ? "Contact" : "Связаться"}
              </a>
            </div>
            <div className="hero-stats">
              <article className="stat">
                <h3>120+</h3>
                <p>{lang === "en" ? "Scenes with custom sound" : "Сцен с авторским саундом"}</p>
              </article>
              <article className="stat">
                <h3>35</h3>
                <p>{lang === "en" ? "Brands & production teams" : "Брендов и production-команд"}</p>
              </article>
              <article className="stat">
                <h3>7</h3>
                <p>{lang === "en" ? "Years in sound direction" : "Лет в sound direction"}</p>
              </article>
            </div>
          </div>
        </div>
        <div className="hero-line hero-line-left" />
        <div className="hero-line hero-line-right" />
      </section>


      <section id="showreel">
        <ScrollReveal>
          <div className="container">
            <div className="section-head">
              <h2 className="title">{t.home.showreelTitle}</h2>
              <p className="subtitle">{t.home.showreelSub}</p>
            </div>

            <MediaPlayer
              type={secondWork.media.type}
              title={`${secondWork.title} / Campaign Breakdown`}
              poster={secondWork.media.poster}
              sources={[
                { src: secondWork.media.src, type: secondWork.media.type === "video" ? "video/mp4" : "audio/mpeg" },
                { src: secondWork.media.fallbackSrc, type: secondWork.media.type === "video" ? "video/mp4" : "audio/mpeg" }
              ]}
            />
          </div>
        </ScrollReveal>
      </section>

      <section id="featured">
        <ScrollReveal>
          <div className="container">
            <div className="section-head">
              <h2 className="title">{t.home.featuredTitle}</h2>
              <p className="subtitle">{t.home.featuredSub}</p>
            </div>
            <div className="works-grid">
              {featuredWorks.map((item, i) => (
                <ScrollReveal key={item.slug} delay={i * 120}>
                  <WorkCard item={item} lang={lang} />
                </ScrollReveal>
              ))}
            </div>
            <div className="section-cta">
              <Link className="btn btn-primary" href={withLang("/works", lang)}>
                {t.common.allWorks}
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section id="process">
        <ScrollReveal>
          <div className="container">
            <div className="section-head">
              <h2 className="title">{lang === "en" ? "PROCESS" : "ПРОЦЕСС"}</h2>
            </div>
            <div className="process-block">
              <InteractiveTimeline steps={processItems[lang]} />
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section id="contacts" className="contacts-section">
        <ScrollReveal>
          <div className="container">
            <div className="contacts-horizontal">
            <div className="contacts-info">
              <h2 className="title small">{t.nav.contacts}</h2>
              <p className="subtitle">
                hello@deverx.studio<br />
                Telegram: @deverxsd<br />
                {lang === "en" ? "Moscow / Remote Worldwide" : "Москва / Remote Worldwide"}
              </p>
              <div className="btn-row">
                <a className="btn btn-primary" href="mailto:hello@deverx.studio">
                  {lang === "en" ? "Send email" : "Написать на почту"}
                </a>
                <Link className="btn btn-ghost" href={withLang("/about", lang)}>
                  {t.nav.about}
                </Link>
              </div>
            </div>
            <div className="contacts-brief">
              <h3 className="title small">{lang === "en" ? "Quick Brief" : "Быстрый бриф"}</h3>
              <LeadForm
                lang={lang}
                copy={{
                  name: lang === "en" ? "Name" : "Имя",
                  namePlaceholder: lang === "en" ? "Your name" : "Ваше имя",
                  telegram: lang === "en" ? "Telegram" : "Telegram",
                  telegramPlaceholder: lang === "en" ? "@username" : "@username",
                  message: lang === "en" ? "Project details" : "Описание проекта",
                  messagePlaceholder:
                    lang === "en"
                      ? "Goals, deadline, references, deliverables..."
                      : "Цель, сроки, референсы, нужные версии...",
                  submit: lang === "en" ? "Open Telegram brief" : "Открыть бриф в Telegram",
                  sending: lang === "en" ? "Opening..." : "Открываю...",
                  success: lang === "en" ? "Telegram chat opened with prefilled brief." : "Открылся Telegram с заполненным брифом.",
                  error: lang === "en" ? "Could not open Telegram. Try again." : "Не удалось открыть Telegram. Попробуйте еще раз."
                }}
              />
            </div>
          </div>
        </div>
        </ScrollReveal>
      </section>

      <footer className="footer">
        <div className="container">{t.home.footer}</div>
      </footer>
    </main>
  );
}
