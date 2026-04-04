"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { withLang } from "../lib/i18n";

export default function WorkCard({ item, lang = "ru" }) {
  const contentType = lang === "en" ? item.contentTypeEn : item.contentType;
  const videoSrc = item.media?.type === "video" ? item.media.src : null;
  const videoRef = useRef(null);
  const [hovering, setHovering] = useState(false);

  const onEnter = () => {
    if (!videoSrc) return;
    setHovering(true);
    videoRef.current?.play().catch(() => {});
  };

  const onLeave = () => {
    setHovering(false);
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <Link
      href={withLang(`/works/${item.slug}`, lang)}
      className="work-card-link"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <article className="work-card">
        <div className="work-card-image" style={{ backgroundImage: `url(${item.preview})` }}>
          {videoSrc && (
            <video
              ref={videoRef}
              className={`work-card-video ${hovering ? "visible" : ""}`}
              src={videoSrc}
              muted
              loop
              playsInline
              preload="none"
            />
          )}
        </div>
        <div className="work-card-body">
          <h3>{item.title}</h3>
          <div className="work-tags">
            <span>{contentType}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
