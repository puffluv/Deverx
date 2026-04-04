"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "top", label: "Hero" },
  { id: "showreel", label: "Showreel" },
  { id: "featured", label: "Portfolio" },
  { id: "process", label: "Process" },
  { id: "contacts", label: "Contacts" },
];

export default function ScrollIndicator() {
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const els = sections
      .map((s) => ({ id: s.id, el: document.getElementById(s.id) }))
      .filter((s) => s.el);

    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: 0.25 }
    );

    els.forEach((s) => observer.observe(s.el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="scroll-indicator" aria-label="Section navigation">
      {sections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className={`scroll-dot ${activeId === s.id ? "active" : ""}`}
          title={s.label}
        >
          <span className="scroll-dot-label">{s.label}</span>
        </a>
      ))}
    </nav>
  );
}
