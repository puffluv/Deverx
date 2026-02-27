"use client";

import { useEffect, useMemo, useRef, useState } from "react";

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function MediaPlayer({
  type = "video",
  poster,
  src,
  sources,
  title,
  className = "",
  showWave = false
}) {
  const mediaRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const percentage = useMemo(() => {
    if (!duration) return 0;
    return (currentTime / duration) * 100;
  }, [currentTime, duration]);

  useEffect(() => {
    const media = mediaRef.current;
    if (!media) return;

    const onLoaded = () => {
      setDuration(media.duration || 0);
      setCurrentTime(media.currentTime || 0);
    };

    const onTimeUpdate = () => {
      const current = media.currentTime || 0;
      const full = media.duration || 0;
      setCurrentTime(current);
      setDuration(full);
      setProgress(full ? (current / full) * 100 : 0);
    };

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onVolume = () => {
      setVolume(media.volume);
      setIsMuted(media.muted);
    };

    media.addEventListener("loadedmetadata", onLoaded);
    media.addEventListener("timeupdate", onTimeUpdate);
    media.addEventListener("play", onPlay);
    media.addEventListener("pause", onPause);
    media.addEventListener("ended", onPause);
    media.addEventListener("volumechange", onVolume);

    media.volume = volume;

    return () => {
      media.removeEventListener("loadedmetadata", onLoaded);
      media.removeEventListener("timeupdate", onTimeUpdate);
      media.removeEventListener("play", onPlay);
      media.removeEventListener("pause", onPause);
      media.removeEventListener("ended", onPause);
      media.removeEventListener("volumechange", onVolume);
    };
  }, [volume]);

  const pauseOtherMedia = () => {
    document.querySelectorAll("video, audio").forEach((mediaNode) => {
      if (mediaNode !== mediaRef.current) mediaNode.pause();
    });
  };

  const togglePlay = async () => {
    const media = mediaRef.current;
    if (!media) return;

    if (media.paused) {
      pauseOtherMedia();
      try {
        await media.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      media.pause();
    }
  };

  const toggleMute = () => {
    const media = mediaRef.current;
    if (!media) return;
    media.muted = !media.muted;
  };

  const handleSeek = (event) => {
    const value = Number(event.target.value);
    setProgress(value);
    const media = mediaRef.current;
    if (!media || !media.duration) return;
    media.currentTime = (value / 100) * media.duration;
  };

  const handleVolume = (event) => {
    const value = Number(event.target.value);
    const media = mediaRef.current;
    if (!media) return;
    media.volume = value;
    media.muted = value === 0;
    setVolume(value);
  };

  const requestFullscreen = () => {
    const media = mediaRef.current;
    if (!media || !media.requestFullscreen) return;
    media.requestFullscreen();
  };

  return (
    <article className={`player-shell ${className}`}>
      {showWave ? <div className="audio-wave" style={{ "--wave": `${percentage}%` }} /> : null}

      <div className="player-stage">
        {type === "video" ? (
          <video ref={mediaRef} poster={poster} preload="metadata" playsInline>
            {sources?.length
              ? sources.map((item) => <source key={item.src} src={item.src} type={item.type} />)
              : src
              ? <source src={src} type="video/mp4" />
              : null}
          </video>
        ) : (
          <audio ref={mediaRef} preload="metadata">
            {sources?.length
              ? sources.map((item) => <source key={item.src} src={item.src} type={item.type} />)
              : src
              ? <source src={src} type="audio/mpeg" />
              : null}
          </audio>
        )}
      </div>

      <div className="controls">
        <div className="controls-top">
          <p className="media-title">{title}</p>
          <p className="media-time">{formatTime(currentTime)} / {formatTime(duration)}</p>
        </div>

        <input
          className="progress"
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleSeek}
          aria-label="Seek"
        />

        <div className="controls-row">
          <div className="controls-left">
            <button type="button" className="icon-btn" onClick={togglePlay}>
              {isPlaying ? "Pause" : "Play"}
            </button>
            <button type="button" className="icon-btn" onClick={toggleMute}>
              {isMuted ? "Unmute" : "Mute"}
            </button>
          </div>

          <div className="controls-right">
            <input
              className="volume"
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolume}
              aria-label="Volume"
            />
            {type === "video" ? (
              <button type="button" className="icon-btn" onClick={requestFullscreen}>
                Full
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
