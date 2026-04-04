"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export default function InteractiveTimeline({ steps }) {
  const [active, setActive] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % steps.length);
    }, 2600);

    return () => clearInterval(id);
  }, [steps.length]);

  const updateTrackHeight = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const nodes = el.querySelectorAll(".timeline-node");
    if (nodes.length < 2) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    const containerTop = el.getBoundingClientRect().top;
    const firstCenter = first.getBoundingClientRect().top + first.offsetHeight / 2 - containerTop;
    const lastCenter = last.getBoundingClientRect().top + last.offsetHeight / 2 - containerTop;
    el.style.setProperty("--track-top", `${firstCenter}px`);
    el.style.setProperty("--track-h", `${lastCenter - firstCenter}px`);
  }, []);

  useEffect(() => {
    updateTrackHeight();
    window.addEventListener("resize", updateTrackHeight);
    return () => window.removeEventListener("resize", updateTrackHeight);
  }, [updateTrackHeight, steps]);

  const progress = steps.length > 1 ? active / (steps.length - 1) : 1;

  return (
    <div className="interactive-timeline" ref={containerRef} aria-label="Pipeline">
      <div className="timeline-track" />
      <div className="timeline-progress" style={{ "--timeline-progress": progress }} />
      {steps.map((step, idx) => (
        <article key={step.title} className={`timeline-node ${active === idx ? "active" : ""} ${active > idx ? "passed" : ""}`}>
          <span className="timeline-index">{String(idx + 1).padStart(2, "0")}</span>
          <span className="timeline-title">{step.title}</span>
          <span className="timeline-text">{step.text}</span>
        </article>
      ))}
    </div>
  );
}
