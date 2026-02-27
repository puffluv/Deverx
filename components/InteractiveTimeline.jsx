"use client";

import { useEffect, useState } from "react";

export default function InteractiveTimeline({ steps }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % steps.length);
    }, 2600);

    return () => clearInterval(id);
  }, [steps.length]);

  const progress = steps.length > 1 ? active / (steps.length - 1) : 1;

  return (
    <div className="interactive-timeline" aria-label="Pipeline">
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
