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

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hasAll = sections.every((s) => document.getElementById(s.id));
    setVisible(hasAll);
    if (!hasAll) return;

    const update = () => {
      const offset = window.scrollY + window.innerHeight * 0.4;
      let current = sections[0].id;

      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= offset) {
          current = s.id;
        }
      }

      setActiveId(current);
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!visible) return null;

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
