import SiteHeader from "../../components/SiteHeader";
import LeadForm from "../../components/LeadForm";
import InteractiveTimeline from "../../components/InteractiveTimeline";
import ReelBackground from "../../components/ReelBackground";
import { getLang, i18n, withLang } from "../../lib/i18n";

const packages = {
  ru: [
    { name: "Start", price: "от 900$", text: "Короткие рекламные ролики и social контент. Sound design + финальный mix." },
    { name: "Signature", price: "от 1900$", text: "Полный sound direction для бренд-фильма или кинематографичного проекта." },
    { name: "Series", price: "по запросу", text: "Долгий цикл: эпизоды, кампании и единая звуковая система на сезон." }
  ],
  en: [
    { name: "Start", price: "from $900", text: "Short-form advertising and social content. Sound design + final mix." },
    { name: "Signature", price: "from $1900", text: "Full sound direction for branded films and cinematic projects." },
    { name: "Series", price: "custom", text: "Long cycle: episodic campaigns with unified sonic system." }
  ]
};

const steps = {
  ru: [
    { title: "Бриф", text: "Цели, аудитория и желаемый эмоциональный результат." },
    { title: "Дизайн", text: "Концепция звука, слои и ключевые драматургические точки." },
    { title: "Микс", text: "Сведение, баланс, loudness и подготовка версий." },
    { title: "Delivery", text: "Передача материалов и интеграция в финальный production." }
  ],
  en: [
    { title: "Brief", text: "Goals, audience and expected emotional outcome." },
    { title: "Design", text: "Sonic concept, layering and key dramatic accents." },
    { title: "Mix", text: "Mixing, balance, loudness and versioning." },
    { title: "Delivery", text: "Final handoff and integration into production pipeline." }
  ]
};

export default function AboutPage({ searchParams }) {
  const lang = getLang(searchParams);
  const t = i18n[lang];

  return (
    <main>
      <SiteHeader lang={lang} nav={t.nav} homeAnchors={false} />

      <section className="about-hero">
        <ReelBackground
          className="about-reel"
          overlayClass="about-reel-overlay"
          sources={[
            { src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", type: "video/mp4" }
          ]}
        />
        <div className="container">
          <div className="label">DEVERX / Services</div>
          <h1>{t.about.title}</h1>
          <p className="hero-sub">{t.about.subtitle}</p>
        </div>
      </section>

      <section>
        <div className="container split-grid">
          <article className="panel-block">
            <h2 className="title small">{t.about.offerTitle}</h2>
            <p className="subtitle">{t.about.offerText}</p>
          </article>
          <article className="panel-block">
            <h2 className="title small">{t.about.timelineTitle}</h2>
            <InteractiveTimeline steps={steps[lang]} />
          </article>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <h2 className="title">{t.about.packagesTitle}</h2>
          </div>
          <div className="packages-grid">
            {packages[lang].map((pack) => (
              <article className="package-card" key={pack.name}>
                <h3>{pack.name}</h3>
                <p className="package-price">{pack.price}</p>
                <p>{pack.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contacts">
        <div className="container split-grid">
          <article className="panel-block">
            <h2 className="title small">{t.about.formTitle}</h2>
            <p className="subtitle">{t.about.formSub}</p>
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
          </article>

          <article className="panel-block">
            <h2 className="title small">{lang === "en" ? "Quick contacts" : "Быстрые контакты"}</h2>
            <p className="subtitle">
              hello@deverx.studio<br />
              Telegram: @deverxsd<br />
              {lang === "en" ? "Moscow / Remote Worldwide" : "Москва / Remote Worldwide"}
            </p>
            <div className="btn-row">
              <a className="btn btn-primary" href="mailto:hello@deverx.studio">
                {lang === "en" ? "Email now" : "Написать сейчас"}
              </a>
              <a className="btn btn-ghost" href={withLang("/works", lang)}>
                {lang === "en" ? "Open works" : "Открыть работы"}
              </a>
            </div>
          </article>
        </div>
      </section>

      <footer className="footer">
        <div className="container">{lang === "en" ? "DEVERX, 2026. About & Services." : "DEVERX, 2026. Обо мне и услуги."}</div>
      </footer>
    </main>
  );
}
