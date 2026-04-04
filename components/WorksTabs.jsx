"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import WorkCard from "./WorkCard";

const tabs = {
  ru: [
    { label: "Все", value: "all", title: "Весь каталог", subtitle: "Полная библиотека работ: реклама, кино и анимационные проекты.", stageClass: "stage-all" },
    { label: "Реклама", value: "ads", title: "Рекламные проекты", subtitle: "Высокая плотность, четкий ритм и акцент на бренд-сигнатуру.", stageClass: "stage-ads" },
    { label: "Кинематограф", value: "cinema", title: "Кинематограф", subtitle: "Саунд-драматургия, атмосфера и динамика для сторителлинга.", stageClass: "stage-cinema" },
    { label: "Мультипликация", value: "animation", title: "Мультипликация", subtitle: "Персонажные эффекты, эмоции и выразительный Foley.", stageClass: "stage-animation" }
  ],
  en: [
    { label: "All", value: "all", title: "Full library", subtitle: "Complete collection: advertising, cinematic and animation projects.", stageClass: "stage-all" },
    { label: "Advertising", value: "ads", title: "Advertising", subtitle: "High-impact pacing with clear brand sonic signature.", stageClass: "stage-ads" },
    { label: "Cinema", value: "cinema", title: "Cinema", subtitle: "Sonic dramaturgy, atmosphere and narrative dynamics.", stageClass: "stage-cinema" },
    { label: "Animation", value: "animation", title: "Animation", subtitle: "Character SFX, emotional cues and expressive foley.", stageClass: "stage-animation" }
  ]
};

const typeMap = {
  ru: { ads: "Реклама", cinema: "Кинематограф", animation: "Мультипликация" },
  en: { ads: "Advertising", cinema: "Cinema", animation: "Animation" }
};

export default function WorksTabs({ works, initialTab = "all", lang = "ru", copy }) {
  const currentTabs = tabs[lang] || tabs.ru;
  const [activeTab, setActiveTab] = useState(currentTabs.some((t) => t.value === initialTab) ? initialTab : "all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [scrollProgress, setScrollProgress] = useState(0);

  const tabRowRef = useRef(null);
  const activeButtonRef = useRef(null);
  const searchRef = useRef(null);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });

  const activeTabConfig = useMemo(() => currentTabs.find((tab) => tab.value === activeTab) || currentTabs[0], [activeTab, currentTabs]);

  const filteredByTab = useMemo(() => {
    if (activeTab === "all") return works;
    const wanted = typeMap[lang]?.[activeTab] || typeMap.ru[activeTab];
    return works.filter((item) => {
      const typeLabel = lang === "en" ? item.contentTypeEn : item.contentType;
      return typeLabel === wanted;
    });
  }, [activeTab, works, lang]);

  const filteredWorks = useMemo(() => {
    const filtered = filteredByTab.filter((item) => {
      const haystack = `${item.title} ${item.client} ${item.category} ${item.summaryRu} ${item.summaryEn}`.toLowerCase();
      const searchMatch = search.trim() ? haystack.includes(search.trim().toLowerCase()) : true;
      return searchMatch;
    });

    if (sortBy === "newest") return [...filtered].sort((a, b) => Number(b.year) - Number(a.year));
    if (sortBy === "oldest") return [...filtered].sort((a, b) => Number(a.year) - Number(b.year));
    return filtered;
  }, [filteredByTab, search, sortBy, lang]);

  const updatePill = () => {
    if (!tabRowRef.current || !activeButtonRef.current) return;
    const rowRect = tabRowRef.current.getBoundingClientRect();
    const btnRect = activeButtonRef.current.getBoundingClientRect();
    setPillStyle({ left: btnRect.left - rowRect.left, width: btnRect.width, opacity: 1 });
  };

  useEffect(() => {
    updatePill();
    const onResize = () => updatePill();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeTab]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const value = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      setScrollProgress(Math.max(0, Math.min(100, value)));
    };

    const onKeyDown = (event) => {
      if (event.key === "/" && document.activeElement !== searchRef.current) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div className="tabs-shell">
      <div className="works-scroll-progress" aria-hidden="true">
        <span style={{ width: `${scrollProgress}%` }} />
      </div>

      <section className={`tab-stage ${activeTabConfig.stageClass}`}>
        <div className="tab-stage-overlay" />
        <div className="tab-stage-content">
          <p className="tab-stage-label">Focus Category</p>
          <h2>{activeTabConfig.title}</h2>
          <p>{activeTabConfig.subtitle}</p>
        </div>
      </section>

      <div className="tabs-row" ref={tabRowRef} role="tablist" aria-label="Content type tabs">
        <span className="tab-pill" style={pillStyle} />
        {currentTabs.map((tab) => (
          <button
            type="button"
            role="tab"
            key={tab.value}
            ref={activeTab === tab.value ? activeButtonRef : null}
            aria-selected={activeTab === tab.value}
            className={`tab-btn ${activeTab === tab.value ? "active" : ""}`}
            onClick={() => setActiveTab(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="works-toolbar">
        <label className="search-box" htmlFor="works-search">
          <span>{copy.searchLabel}</span>
          <input
            id="works-search"
            ref={searchRef}
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={copy.searchPlaceholder}
          />
        </label>

        <label className="sort-box" htmlFor="works-sort">
          <span>{copy.sortLabel}</span>
          <select id="works-sort" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="newest">{copy.sortNewest}</option>
            <option value="oldest">{copy.sortOldest}</option>
          </select>
        </label>
      </div>

      <div>
        <p className="results-count">{copy.found}: {filteredWorks.length}</p>
        <div className="works-grid works-grid-full works-grid-animated">
          {filteredWorks.map((item) => (
            <WorkCard key={item.slug} item={item} lang={lang} />
          ))}
        </div>
      </div>
    </div>
  );
}
