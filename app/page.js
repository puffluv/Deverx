import Link from "next/link";
import MediaPlayer from "../components/MediaPlayer";
import WorkCard from "../components/WorkCard";
import SiteHeader from "../components/SiteHeader";
import ReelBackground from "../components/ReelBackground";
import InteractiveTimeline from "../components/InteractiveTimeline";
import { getWorks } from "../lib/works";
import { getLang, i18n, withLang } from "../lib/i18n";

const processItems = {
  ru: [
    { title: "Бриф", text: "Определяю смысл, эмоцию и роль звука в структуре сцены." },
    { title: "Дизайн", text: "Строю архитектуру звука: фолея, атмосферы, акценты и ритм." },
    { title: "Микс", text: "Собираю плотный и чистый баланс под конкретную площадку." },
    { title: "Delivery", text: "Отдаю готовые версии для кино, web, reels и презентаций." }
  ],
  en: [
    { title: "Brief", text: "Define emotion, narrative role and sonic direction for each scene." },
    { title: "Design", text: "Build sound architecture: foley, ambience, impact and rhythm." },
    { title: "Mix", text: "Shape a clean, dense and platform-specific final mix." },
    { title: "Delivery", text: "Export release-ready versions for cinema, web and social formats." }
  ]
};

const philosophyItems = {
  ru: [
    { title: "Звук как сюжет", text: "Каждый элемент ведет историю вперед и управляет вниманием." },
    { title: "Эмоция до логики", text: "Сначала ощущение, потом объяснение. Звук должен работать без слов." },
    { title: "Точность в деталях", text: "От micro-foley до мастер-громкости: все подчинено общей идее." }
  ],
  en: [
    { title: "Sound as Story", text: "Every sonic detail advances narrative and controls attention." },
    { title: "Emotion First", text: "Feeling first, explanation second. Sound should work without words." },
    { title: "Precision in Detail", text: "From micro-foley to final loudness, every layer serves one vision." }
  ]
};

const clientBadges = ["Orbital Pictures", "Voltis", "Mode Ligne", "Spark Motion", "Nova Studio", "Pulse Ads"];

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

      <section className="hero" id="top">
        <ReelBackground
          className="hero-reel"
          overlayClass="hero-reel-overlay"
          sources={[
            { src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", type: "video/mp4" }
          ]}
        />
        <div className="hero-orb hero-orb-left" data-parallax data-speed="0.18" />
        <div className="hero-orb hero-orb-right" data-parallax data-speed="0.12" />
        <div className="container hero-grid">
          <div className="hero-copy">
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
              <Link className="btn btn-ghost" href={withLang("/about", lang)}>
                {t.home.ctaStart}
              </Link>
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

          <div className="hero-player-wrap" data-parallax data-speed="0.08">
            <MediaPlayer
              type={mainWork.media.type}
              title={`${mainWork.title} / Showreel`}
              poster={mainWork.media.poster}
              sources={[
                { src: mainWork.media.src, type: mainWork.media.type === "video" ? "video/mp4" : "audio/mpeg" },
                { src: mainWork.media.fallbackSrc, type: mainWork.media.type === "video" ? "video/mp4" : "audio/mpeg" }
              ]}
            />
          </div>
        </div>
      </section>

      <section className="ticker-section">
        <div className="container">
          <div className="ticker-track">
            <div className="ticker-run">
              {clientBadges.concat(clientBadges).map((item, idx) => (
                <span key={`run-a-${item}-${idx}`}>{item}</span>
              ))}
            </div>
            <div className="ticker-run" aria-hidden="true">
              {clientBadges.concat(clientBadges).map((item, idx) => (
                <span key={`run-b-${item}-${idx}`}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="manifesto" id="manifesto">
        <div className="container">
          <div className="section-head">
            <h2 className="title">{t.home.philosophy}</h2>
            <p className="subtitle">{t.home.philosophySub}</p>
          </div>
          <div className="manifesto-grid">
            {philosophyItems[lang].map((item) => (
              <article className="manifesto-card" key={item.title} data-parallax data-speed="0.05">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="showreel">
        <div className="container">
          <div className="section-head">
            <h2 className="title">{t.home.showreelTitle}</h2>
            <p className="subtitle">{t.home.showreelSub}</p>
          </div>

          <div className="media-grid">
            <MediaPlayer
              type={secondWork.media.type}
              title={`${secondWork.title} / Campaign Breakdown`}
              poster={secondWork.media.poster}
              sources={[
                { src: secondWork.media.src, type: secondWork.media.type === "video" ? "video/mp4" : "audio/mpeg" },
                { src: secondWork.media.fallbackSrc, type: secondWork.media.type === "video" ? "video/mp4" : "audio/mpeg" }
              ]}
            />
            <MediaPlayer
              type="audio"
              title={lang === "en" ? "Urban Pulse / Layers" : "Urban Pulse / Слои"}
              sources={[
                { src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", type: "audio/mpeg" }
              ]}
              showWave
            />
          </div>
        </div>
      </section>

      <section id="featured">
        <div className="container">
          <div className="section-head">
            <h2 className="title">{t.home.featuredTitle}</h2>
            <p className="subtitle">{t.home.featuredSub}</p>
          </div>
          <div className="works-grid">
            {featuredWorks.map((item) => (
              <WorkCard key={item.slug} item={item} lang={lang} />
            ))}
          </div>
          <div className="section-cta">
            <Link className="btn btn-primary" href={withLang("/works", lang)}>
              {t.common.allWorks}
            </Link>
          </div>
        </div>
      </section>

      <section id="process">
        <div className="container split-grid">
          <article className="panel-block">
            <div className="section-head compact">
              <h2 className="title">{t.home.processTitle}</h2>
            </div>
            <InteractiveTimeline steps={processItems[lang]} />
          </article>

          <article className="panel-block" id="contacts">
            <div className="section-head compact">
              <h2 className="title">{t.nav.contacts}</h2>
            </div>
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
          </article>
        </div>
      </section>

      <footer className="footer">
        <div className="container">{t.home.footer}</div>
      </footer>
    </main>
  );
}
