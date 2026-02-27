import Link from "next/link";
import { withLang } from "../lib/i18n";

export default function WorkCard({ item, lang = "ru" }) {
  const summary = lang === "en" ? item.summaryEn : item.summaryRu;
  const contentType = lang === "en" ? item.contentTypeEn : item.contentType;

  return (
    <article className="work-card">
      <div className="work-card-image" style={{ backgroundImage: `url(${item.preview})` }} />
      <div className="work-card-body">
        <div className="work-card-meta">
          <span>{item.year}</span>
          <span>{item.category}</span>
        </div>
        <h3>{item.title}</h3>
        <p>{summary}</p>
        <div className="work-tags">
          <span>{contentType}</span>
          {item.services.slice(0, 2).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <Link href={withLang(`/works/${item.slug}`, lang)} className="btn btn-ghost">
          {lang === "en" ? "Open case" : "Открыть кейс"}
        </Link>
      </div>
    </article>
  );
}
