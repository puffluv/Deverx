"use client";

import { useEffect, useState } from "react";

export default function UltraEffects() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lowPower = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || (navigator.deviceMemory && navigator.deviceMemory <= 4);

    if (lowPower || !finePointer || reduceMotion) {
      document.documentElement.classList.add("motion-lite");
      return;
    }
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const ring = document.querySelector(".ultra-cursor-ring");
    const dot = document.querySelector(".ultra-cursor-dot");

    if (!ring || !dot) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId;
    ring.classList.remove("is-active", "is-strong");

    const animateCursor = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(animateCursor);
    };

    const interactiveSelector = "a, button, input, textarea, select, [role='button'], [role='tab'], .work-card";
    const strongSelector = ".btn, button, .tab-btn, .chip-btn, .icon-btn, .content-quick-tab";

    const handleMouseMove = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      const target = document.elementFromPoint(event.clientX, event.clientY);
      const isInteractive = Boolean(target?.closest(interactiveSelector));
      const isStrong = Boolean(target?.closest(strongSelector));
      ring.classList.toggle("is-active", isInteractive);
      ring.classList.toggle("is-strong", isStrong);
    };

    document.addEventListener("mousemove", handleMouseMove);
    const resetCursorState = () => ring.classList.remove("is-active", "is-strong");
    const onVisibilityChange = () => {
      if (document.hidden) resetCursorState();
    };
    window.addEventListener("blur", resetCursorState);
    document.addEventListener("mouseleave", resetCursorState);
    document.addEventListener("visibilitychange", onVisibilityChange);

    const magneticSelector = ".btn, .content-quick-tab, .nav a, .tab-btn, .chip-btn, .icon-btn";
    const magneticEls = Array.from(document.querySelectorAll(magneticSelector));

    const magneticMove = (event) => {
      const el = event.currentTarget;
      const rect = el.getBoundingClientRect();
      const relX = event.clientX - rect.left - rect.width / 2;
      const relY = event.clientY - rect.top - rect.height / 2;
      el.style.setProperty("--mag-x", `${relX * 0.14}px`);
      el.style.setProperty("--mag-y", `${relY * 0.18}px`);
    };

    const magneticLeave = (event) => {
      const el = event.currentTarget;
      el.style.setProperty("--mag-x", "0px");
      el.style.setProperty("--mag-y", "0px");
    };

    magneticEls.forEach((el) => {
      el.addEventListener("mousemove", magneticMove);
      el.addEventListener("mouseleave", magneticLeave);
    });

    const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));

    const applyParallax = () => {
      const viewportH = window.innerHeight;
      parallaxEls.forEach((el) => {
        const speed = Number(el.getAttribute("data-speed") || 0.08);
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const delta = center - viewportH / 2;
        const moveY = -delta * speed * 0.18;
        el.style.setProperty("--parallax-y", `${moveY.toFixed(2)}px`);
      });
    };

    const onScroll = () => applyParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    applyParallax();
    animateCursor();

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("blur", resetCursorState);
      document.removeEventListener("mouseleave", resetCursorState);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      magneticEls.forEach((el) => {
        el.removeEventListener("mousemove", magneticMove);
        el.removeEventListener("mouseleave", magneticLeave);
      });
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <span className="ultra-cursor-ring" aria-hidden="true" />
      <span className="ultra-cursor-dot" aria-hidden="true" />
    </>
  );
}
