"use client";

import { useState } from "react";

const presets = {
  ru: ["Реклама", "Кинематограф", "Мультипликация"],
  en: ["Advertising", "Cinema", "Animation"]
};

export default function LeadForm({ lang = "ru", copy }) {
  const [type, setType] = useState(presets[lang][0]);
  const [status, setStatus] = useState("idle");

  const submit = (event) => {
    event.preventDefault();
    setStatus("loading");

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const telegram = String(formData.get("telegram") || "").trim().replace(/^@+/, "");
    const message = String(formData.get("message") || "").trim();
    const locale = lang === "en" ? "EN" : "RU";

    const text =
      lang === "en"
        ? [
            "New brief request",
            `Type: ${type}`,
            `Name: ${name}`,
            `Telegram: @${telegram}`,
            `Language: ${locale}`,
            "",
            "Details:",
            message
          ].join("\n")
        : [
            "Новый бриф",
            `Тип проекта: ${type}`,
            `Имя: ${name}`,
            `Telegram: @${telegram}`,
            `Язык: ${locale}`,
            "",
            "Детали:",
            message
          ].join("\n");

    try {
      const url = `https://t.me/deverxsd?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus("success");
      event.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="lead-form" onSubmit={submit}>
      <div className="lead-presets">
        {presets[lang].map((item) => (
          <button type="button" key={item} className={`chip-btn ${type === item ? "active" : ""}`} onClick={() => setType(item)}>
            {item}
          </button>
        ))}
      </div>

      <label>
        <span>{copy.name}</span>
        <input name="name" required placeholder={copy.namePlaceholder} />
      </label>

      <label>
        <span>{copy.telegram}</span>
        <input name="telegram" required placeholder={copy.telegramPlaceholder} />
      </label>

      <label>
        <span>{copy.message}</span>
        <textarea name="message" rows="5" required placeholder={copy.messagePlaceholder} />
      </label>

      <button type="submit" className="btn btn-primary" disabled={status === "loading"}>
        {status === "loading" ? copy.sending : copy.submit}
      </button>

      {status === "success" ? <p className="form-status ok">{copy.success}</p> : null}
      {status === "error" ? <p className="form-status bad">{copy.error}</p> : null}
    </form>
  );
}
