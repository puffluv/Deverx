"use client";

import { useEffect, useRef, useState } from "react";

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function ABAudioPlayer({ beforeSrc, afterSrc, fallbackSrc, labels }) {
  const beforeRef = useRef(null);
  const afterRef = useRef(null);
  const [active, setActive] = useState("before");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const currentRef = active === "before" ? beforeRef : afterRef;
  const inactiveRef = active === "before" ? afterRef : beforeRef;

  useEffect(() => {
    const current = currentRef.current;
    const inactive = inactiveRef.current;
    if (!current || !inactive) return;

    const playing = !inactive.paused || !current.paused;
    const time = inactive.currentTime || current.currentTime || 0;

    inactive.pause();
    current.currentTime = time;

    if (playing) {
      current.play();
      setIsPlaying(true);
    }

    const sync = () => {
      setCurrentTime(current.currentTime || 0);
      setDuration(current.duration || 0);
    };

    current.addEventListener("timeupdate", sync);
    current.addEventListener("loadedmetadata", sync);

    return () => {
      current.removeEventListener("timeupdate", sync);
      current.removeEventListener("loadedmetadata", sync);
    };
  }, [active]);

  const togglePlay = async () => {
    const media = currentRef.current;
    if (!media) return;

    if (media.paused) {
      await media.play();
      setIsPlaying(true);
    } else {
      media.pause();
      setIsPlaying(false);
    }
  };

  const seek = (event) => {
    const media = currentRef.current;
    if (!media || !media.duration) return;
    const next = (Number(event.target.value) / 100) * media.duration;
    media.currentTime = next;
    setCurrentTime(next);
  };

  return (
    <article className="ab-audio panel-block">
      <div className="ab-head">
        <h3>{labels.title}</h3>
        <p>{labels.subtitle}</p>
      </div>

      <div className="ab-toggle">
        <button className={`chip-btn ${active === "before" ? "active" : ""}`} onClick={() => setActive("before")} type="button">
          {labels.before}
        </button>
        <button className={`chip-btn ${active === "after" ? "active" : ""}`} onClick={() => setActive("after")} type="button">
          {labels.after}
        </button>
      </div>

      <input className="progress" type="range" min="0" max="100" value={duration ? (currentTime / duration) * 100 : 0} onChange={seek} />

      <div className="ab-controls">
        <button className="btn btn-primary" type="button" onClick={togglePlay}>
          {isPlaying ? labels.pause : labels.play}
        </button>
        <span className="media-time">{formatTime(currentTime)} / {formatTime(duration)}</span>
      </div>

      <audio ref={beforeRef} preload="metadata">
        <source src={beforeSrc} type="audio/mpeg" />
        {fallbackSrc ? <source src={fallbackSrc} type="audio/mpeg" /> : null}
      </audio>
      <audio ref={afterRef} preload="metadata">
        <source src={afterSrc} type="audio/mpeg" />
        {fallbackSrc ? <source src={fallbackSrc} type="audio/mpeg" /> : null}
      </audio>
    </article>
  );
}
