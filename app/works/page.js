import WorksTabs from "../../components/WorksTabs";
import SiteHeader from "../../components/SiteHeader";
import ReelBackground from "../../components/ReelBackground";
import { getWorks } from "../../lib/works";
import { getLang, i18n } from "../../lib/i18n";

export async function generateMetadata({ searchParams }) {
  const lang = getLang(searchParams);
  return {
    title: lang === "en" ? "Works | DEVERX" : "Работы | DEVERX",
    description:
      lang === "en"
        ? "DEVERX works: advertising, cinematic and animation projects with custom players."
        : "Каталог работ DEVERX: реклама, кинематограф и мультипликация."
  };
}

export default async function WorksPage({ searchParams }) {
  const lang = getLang(searchParams);
  const t = i18n[lang];
  const initialTab = typeof searchParams?.tab === "string" ? searchParams.tab : "all";
  const works = await getWorks();

  return (
    <main>
      <SiteHeader lang={lang} nav={t.nav} homeAnchors={false} />

      <section className="works-hero">
        <ReelBackground
          className="works-reel"
          overlayClass="works-reel-overlay"
          sources={[
            { src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", type: "video/mp4" }
          ]}
        />
        <div className="container">
          <div className="label">Project Library</div>
          <h1>{t.works.title}</h1>
          <p className="hero-sub">{t.works.subtitle}</p>
        </div>
      </section>

      <section>
        <div className="container">
          <WorksTabs
            works={works}
            initialTab={initialTab}
            lang={lang}
            copy={{
              searchLabel: t.works.searchLabel,
              searchPlaceholder: t.works.searchPlaceholder,
              sortLabel: t.works.sortLabel,
              sortNewest: t.works.sortNewest,
              sortOldest: t.works.sortOldest,
              sortClient: t.works.sortClient,
              found: t.works.found
            }}
          />
        </div>
      </section>

      <footer className="footer">
        <div className="container">{lang === "en" ? "DEVERX, 2026. Curated Works." : "DEVERX, 2026. Каталог работ."}</div>
      </footer>
    </main>
  );
}
