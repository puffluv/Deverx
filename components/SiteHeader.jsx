"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function SiteHeader({ lang, nav, homeAnchors = true }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname, params]);

  const buildHref = (base) => {
    const query = new URLSearchParams(params.toString());
    if (lang === "en") query.set("lang", "en");
    else query.delete("lang");
    const q = query.toString();
    return q ? `${base}?${q}` : base;
  };

  const switchLangHref = () => {
    const query = new URLSearchParams(params.toString());
    if (lang === "en") query.delete("lang");
    else query.set("lang", "en");
    const q = query.toString();
    return q ? `${pathname}?${q}` : pathname;
  };

  const homeBase = lang === "en" ? "/?lang=en" : "/";
  const hash = (id) => `${homeBase}#${id}`;

  return (
    <header className="header">
      <div className="container header-row">
        <Link className="brand" href={buildHref("/")}>
          DEVERX<span>SOUND</span>
        </Link>

        <div className="header-right">
          <Link className="lang-switch nav-link-style" href={switchLangHref()}>
            {lang === "en" ? "RU" : "EN"}
          </Link>

          <button
            type="button"
            className={`menu-toggle ${open ? "open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <nav className={`nav ${open ? "nav-open" : ""}`}>
          <Link href={buildHref("/")}>{nav.home}</Link>
          <Link href={homeAnchors ? hash("showreel") : buildHref("/")}>{nav.showreel}</Link>
          <Link href={homeAnchors ? hash("featured") : buildHref("/")}>{nav.featured}</Link>
          <Link href={homeAnchors ? hash("process") : buildHref("/")}>{nav.process}</Link>
          <Link href={buildHref("/works")}>{nav.works}</Link>
          <Link href={buildHref("/about")}>{nav.about}</Link>
          <Link href={homeAnchors ? hash("contacts") : buildHref("/about")}>{nav.contacts}</Link>
          <Link className="lang-switch lang-switch-desktop" href={switchLangHref()}>
            {lang === "en" ? "RU" : "EN"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
