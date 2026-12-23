import type { APIRoute } from "astro";
import { Resend } from "resend";

export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_TOPIC = 80;
const MAX_MESSAGE = 5000;

const json = (body: Record<string, unknown>, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const escapeHtml = (str: string) =>
  str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

export const POST: APIRoute = async ({ request }) => {
  // process.env reads Vercel runtime vars; import.meta.env reads local `astro dev` .env
  const apiKey = (
    process.env.RESEND_API_KEY ??
    import.meta.env.RESEND_API_KEY ??
    ""
  ).trim();
  const toEmail = (
    process.env.RESEND_TO_EMAIL ??
    import.meta.env.RESEND_TO_EMAIL ??
    ""
  ).trim();
  const fromEmail = (
    process.env.RESEND_FROM_EMAIL ??
    import.meta.env.RESEND_FROM_EMAIL ??
    "Portfolio Contact <onboarding@resend.dev>"
  ).trim();

  if (!apiKey || !toEmail) {
    console.error("Missing RESEND_API_KEY or RESEND_TO_EMAIL env vars.");
    return json({ error: "Email service is not configured yet." }, 500);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "Invalid request payload." }, 400);
  }

  // Silent honeypot trap so bots think submission succeeded
  const honeypot = typeof body._gotcha === "string" ? body._gotcha.trim() : "";
  if (honeypot) {
    return json({ ok: true }, 200);
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const topic =
    typeof body.topic === "string" && body.topic.trim()
      ? body.topic.trim()
      : "General question";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > MAX_NAME) {
    return json({ error: "Please enter a valid name." }, 400);
  }
  if (!EMAIL_RE.test(email) || email.length > MAX_EMAIL) {
    return json({ error: "Please enter a valid email address." }, 400);
  }
  if (topic.length > MAX_TOPIC) {
    return json({ error: "Invalid topic." }, 400);
  }
  if (!message || message.length > MAX_MESSAGE) {
    return json(
      { error: `Message must be between 1 and ${MAX_MESSAGE} characters.` },
      400
    );
  }

  const resend = new Resend(apiKey);
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeTopic = escapeHtml(topic);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");
  const cleanSubject = `[Portfolio] ${topic} — ${name}`.replace(/[\r\n]+/g, " ");

  const { data, error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: email,
    subject: cleanSubject,
    text: [`Name: ${name}`, `Email: ${email}`, `Topic: ${topic}`, "", message].join("\n"),
    html: `
      <div style="font-family: ui-sans-serif, system-ui, sans-serif; line-height: 1.6; color: #111827;">
        <h2 style="margin: 0 0 12px; font-size: 16px;">New portfolio message</h2>
        <p style="margin: 0 0 4px;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin: 0 0 4px;"><strong>Email:</strong> ${safeEmail}</p>
        <p style="margin: 0 0 16px;"><strong>Topic:</strong> ${safeTopic}</p>
        <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
        <p style="margin: 0;">${safeMessage}</p>
      </div>
    `,
  });

  if (error) {
    console.error("Resend error:", error);
    return json({ error: "Failed to send message. Please try again later." }, 502);
  }

  return json({ ok: true, id: data?.id }, 200);
};