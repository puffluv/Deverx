import SiteHeader from "../../components/SiteHeader";
import LeadForm from "../../components/LeadForm";
import InteractiveTimeline from "../../components/InteractiveTimeline";
import ReelBackground from "../../components/ReelBackground";
import { getLang, i18n, withLang } from "../../lib/i18n";

const steps = {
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
        <div className="container">
          <div className="section-head">
            <h2 className="title">{t.about.timelineTitle}</h2>
          </div>
          <div className="process-block">
            <InteractiveTimeline steps={steps[lang]} />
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
