import { NextResponse } from "next/server";

function normalizeTelegramTarget() {
  if (process.env.TELEGRAM_CHAT_ID) {
    return process.env.TELEGRAM_CHAT_ID;
  }

  if (process.env.TELEGRAM_CHAT_USERNAME) {
    const username = process.env.TELEGRAM_CHAT_USERNAME.replace(/^@/, "").trim();
    return username ? `@${username}` : null;
  }

  if (process.env.TELEGRAM_CHAT_LINK) {
    const match = process.env.TELEGRAM_CHAT_LINK.match(/t\.me\/([A-Za-z0-9_]+)/);
    if (match?.[1]) return `@${match[1]}`;
  }

  return null;
}

async function sendTelegram(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const target = normalizeTelegramTarget();
  if (!token || !target) return { ok: false, reason: "telegram_not_configured" };

  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: target, text, parse_mode: "HTML" })
  });

  return { ok: res.ok };
}

async function sendResendEmail(subject, html, replyTo) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_EMAIL_TO;
  const from = process.env.LEAD_EMAIL_FROM || "onboarding@resend.dev";
  if (!apiKey || !to) return { ok: false, reason: "email_not_configured" };

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ from, to, subject, html, reply_to: replyTo })
  });

  return { ok: res.ok };
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const projectType = String(body.projectType || "").trim();
    const message = String(body.message || "").trim();
    const lang = body.lang === "en" ? "en" : "ru";

    if (!name || !email || !message) {
      return NextResponse.json({ ok: false, error: "invalid_payload" }, { status: 400 });
    }

    const subject = lang === "en" ? `New lead for DEVERX: ${projectType}` : `Новая заявка для DEVERX: ${projectType}`;
    const text = [
      `<b>${subject}</b>`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Type: ${projectType}`,
      `Message: ${message}`
    ].join("\n");

    const html = `
      <h2>${subject}</h2>
      <p><b>Name:</b> ${name}</p>
      <p><b>Email:</b> ${email}</p>
      <p><b>Type:</b> ${projectType}</p>
      <p><b>Message:</b><br/>${message.replace(/\n/g, "<br/>")}</p>
    `;

    const [telegramResult, emailResult] = await Promise.all([
      sendTelegram(text),
      sendResendEmail(subject, html, email)
    ]);

    return NextResponse.json({
      ok: true,
      sent: {
        telegram: telegramResult.ok,
        email: emailResult.ok
      }
    });
  } catch {
    return NextResponse.json({ ok: false, error: "server_error" }, { status: 500 });
  }
}
