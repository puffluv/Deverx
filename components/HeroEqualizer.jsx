"use client";

import { useEffect, useRef } from "react";

const BAR_COUNT = 48;
const BASE_HEIGHT = 0.08;

export default function HeroEqualizer() {
  const ref = useRef(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const bars = svg.querySelectorAll("rect");
    const phases = Array.from({ length: BAR_COUNT }, () => Math.random() * Math.PI * 2);
    const speeds = Array.from({ length: BAR_COUNT }, () => 0.8 + Math.random() * 1.6);
    const amplitudes = Array.from({ length: BAR_COUNT }, (_, i) => {
      const center = BAR_COUNT / 2;
      const dist = Math.abs(i - center) / center;
      return 0.25 + (1 - dist) * 0.75;
    });

    let frame;
    const animate = (t) => {
      const time = t * 0.001;
      bars.forEach((bar, i) => {
        const wave = Math.sin(time * speeds[i] + phases[i]);
        const pulse = (wave + 1) / 2;
        const h = BASE_HEIGHT + pulse * amplitudes[i] * 0.92;
        bar.setAttribute("height", `${h * 100}%`);
        bar.setAttribute("y", `${(1 - h) * 50}%`);
      });
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const gap = 100 / BAR_COUNT;
  const barWidth = gap * 0.45;

  return (
    <svg
      ref={ref}
      className="hero-equalizer"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {Array.from({ length: BAR_COUNT }, (_, i) => (
        <rect
          key={i}
          x={`${i * gap + (gap - barWidth) / 2}%`}
          y="45%"
          width={`${barWidth}%`}
          height={`${BASE_HEIGHT * 100}%`}
          rx="0.6"
          fill="url(#eq-grad)"
        />
      ))}
      <defs>
        <linearGradient id="eq-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(200, 44, 102, 0.5)" />
          <stop offset="100%" stopColor="rgba(255, 255, 255, 0.08)" />
        </linearGradient>
      </defs>
    </svg>
  );
}
