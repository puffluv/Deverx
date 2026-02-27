import Link from "next/link";
import { notFound } from "next/navigation";
import MediaPlayer from "../../../components/MediaPlayer";
import SiteHeader from "../../../components/SiteHeader";
import ReelBackground from "../../../components/ReelBackground";
import ABAudioPlayer from "../../../components/ABAudioPlayer";
import { getLang, i18n, withLang } from "../../../lib/i18n";
import { getWorkBySlug, getWorks } from "../../../lib/works";

export async function generateStaticParams() {
  const works = await getWorks();
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params, searchParams }) {
  const lang = getLang(searchParams);
  const item = await getWorkBySlug(params.slug);
  if (!item) {
    return { title: lang === "en" ? "Case not found | DEVERX" : "Кейс не найден | DEVERX" };
  }

  const summary = lang === "en" ? item.summaryEn : item.summaryRu;

  return {
    title: `${item.title} | DEVERX`,
    description: summary,
    openGraph: {
      title: `${item.title} | DEVERX`,
      description: summary,
      images: [{ url: `/works/${item.slug}/opengraph-image` }]
    }
  };
}

export default async function WorkDetailsPage({ params, searchParams }) {
  const lang = getLang(searchParams);
  const t = i18n[lang];
  const item = await getWorkBySlug(params.slug);

  if (!item) notFound();

  const allWorks = await getWorks();
  const related = allWorks.filter((work) => work.slug !== item.slug).slice(0, 2);

  const summary = lang === "en" ? item.summaryEn : item.summaryRu;
  const narrative = lang === "en" ? item.narrativeEn : item.narrativeRu;
  const challenge = lang === "en" ? item.challengeEn : item.challengeRu;
  const solution = lang === "en" ? item.solutionEn : item.solutionRu;
  const result = lang === "en" ? item.resultEn : item.resultRu;

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: item.title,
    creator: { "@type": "Person", name: "DEVERX" },
    dateCreated: item.year,
    genre: lang === "en" ? item.contentTypeEn : item.contentType,
    description: summary,
    image: item.preview,
    inLanguage: lang === "en" ? "en" : "ru"
  };

  return (
    <main>
      <SiteHeader lang={lang} nav={t.nav} homeAnchors={false} />

      <section className="work-page-hero">
        <ReelBackground
          className="case-reel"
          overlayClass="case-reel-overlay"
          sources={[
            { src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", type: "video/mp4" }
          ]}
        />
        <div className="container split-grid">
          <div>
            <div className="label">Case Study</div>
            <h1>{item.title}</h1>
            <p className="hero-sub">{summary}</p>
            <div className="meta-list">
              <span>{item.year}</span>
              <span>{item.client}</span>
              <span>{item.category}</span>
            </div>
            <div className="work-tags">
              {item.services.map((service) => (
                <span key={service}>{service}</span>
              ))}
            </div>
          </div>

          <MediaPlayer
            type={item.media.type}
            title={`${item.title} / Player`}
            poster={item.media.poster}
            sources={[
              { src: item.media.src, type: item.media.type === "video" ? "video/mp4" : "audio/mpeg" },
              { src: item.media.fallbackSrc, type: item.media.type === "video" ? "video/mp4" : "audio/mpeg" }
            ]}
            showWave={item.media.type === "audio"}
          />
        </div>
      </section>

      <section>
        <div className="container split-grid">
          <article className="panel-block">
            <h2 className="title small">{lang === "en" ? "Challenge" : "Задача"}</h2>
            <p className="subtitle">{challenge}</p>
          </article>
          <article className="panel-block">
            <h2 className="title small">{lang === "en" ? "Approach" : "Решение"}</h2>
            <p className="subtitle">{solution}</p>
          </article>
        </div>
      </section>

      <section>
        <div className="container panel-block">
          <h2 className="title small">{lang === "en" ? "Result" : "Результат"}</h2>
          <p className="subtitle">{result}</p>
        </div>
      </section>

      <section>
        <div className="container split-grid">
          <article className="panel-block">
            <h2 className="title small">{lang === "en" ? "Narrative" : "Нарратив"}</h2>
            <p className="subtitle">{narrative}</p>
          </article>
          <article className="panel-block">
            <h2 className="title small">{lang === "en" ? "Team & Tools" : "Команда и инструменты"}</h2>
            <div className="meta-stack">
              {item.team?.map((entry) => (
                <p key={`${entry.role}-${entry.name}`}><b>{entry.role}:</b> {entry.name}</p>
              ))}
              <p className="subtitle">{item.tools?.join(" • ")}</p>
            </div>
            <div className="credits-links">
              {item.credits?.map((credit) => (
                <a key={credit.label} className="btn btn-ghost" href={credit.url} target="_blank" rel="noreferrer">
                  {credit.label}
                </a>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section>
        <div className="container">
          <ABAudioPlayer
            beforeSrc={item.beforeAudio || item.audioFallback}
            afterSrc={item.afterAudio || item.audioFallback}
            fallbackSrc={item.audioFallback}
            labels={{
              title: lang === "en" ? "Before / After comparison" : "Сравнение Before / After",
              subtitle:
                lang === "en"
                  ? "Switch between rough design and final mix to hear difference in clarity and impact."
                  : "Переключайся между черновой версией и финальным миксом, чтобы услышать разницу в читаемости и плотности.",
              before: lang === "en" ? "Before" : "До",
              after: lang === "en" ? "After" : "После",
              play: lang === "en" ? "Play" : "Слушать",
              pause: lang === "en" ? "Pause" : "Пауза"
            }}
          />
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <h2 className="title">{lang === "en" ? "Related projects" : "Похожие проекты"}</h2>
          </div>
          <div className="related-grid">
            {related.map((relatedItem) => (
              <Link key={relatedItem.slug} href={withLang(`/works/${relatedItem.slug}`, lang)} className="related-card">
                <div
                  className="related-image"
                  style={{ backgroundImage: `linear-gradient(180deg, rgba(4,7,11,0.0), rgba(4,7,11,0.78)), url(${relatedItem.preview})` }}
                />
                <div className="related-body">
                  <h3>{relatedItem.title}</h3>
                  <p>{lang === "en" ? relatedItem.summaryEn : relatedItem.summaryRu}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="section-cta">
            <Link className="btn btn-primary" href={withLang("/works", lang)}>
              {lang === "en" ? "All works" : "Все работы"}
            </Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <footer className="footer">
        <div className="container">{lang === "en" ? "DEVERX, 2026. Case Study." : "DEVERX, 2026. Кейс."}</div>
      </footer>
    </main>
  );
}
