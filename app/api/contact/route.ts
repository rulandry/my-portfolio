import nodemailer from "nodemailer";

export const runtime = "nodejs";

type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 3;

// Best-effort limit per server instance; serverless instances do not share it.
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);
  return false;
}

function asText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ");
}

function validate(body: unknown): { data?: ContactPayload; error?: string } {
  if (!body || typeof body !== "object") {
    return { error: "Invalid request." };
  }

  const raw = body as Record<string, unknown>;
  const data: ContactPayload = {
    name: singleLine(asText(raw.name)),
    email: asText(raw.email),
    subject: singleLine(asText(raw.subject)),
    message: asText(raw.message),
    website: asText(raw.website),
  };

  if (data.name.length < 2 || data.name.length > 100) {
    return { error: "Please enter your name (2-100 characters)." };
  }
  if (data.email.length > 254 || !EMAIL_PATTERN.test(data.email)) {
    return { error: "Please enter a valid email address." };
  }
  if (data.subject.length < 3 || data.subject.length > 200) {
    return { error: "Please enter a subject (3-200 characters)." };
  }
  if (data.message.length < 10 || data.message.length > 2000) {
    return { error: "Please enter a message (10-2000 characters)." };
  }

  return { data };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid request." }, { status: 400 });
  }

  const { data, error } = validate(body);
  if (!data) {
    return Response.json({ message: error }, { status: 400 });
  }

  // Honeypot: bots fill the hidden "website" field. Pretend success and drop it.
  if (data.website) {
    return Response.json({ message: "Message sent successfully." });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return Response.json(
      { message: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  const { GMAIL_USER, GMAIL_APP_PASSWORD, MAIL_TO } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !MAIL_TO) {
    console.error("Contact form: email environment variables are missing.");
    return Response.json(
      { message: "Messaging is not configured yet. Please use email or phone." },
      { status: 503 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${GMAIL_USER}>`,
      to: MAIL_TO,
      replyTo: { name: data.name, address: data.email },
      subject: `Portfolio Contact: ${data.subject}`,
      text: [
        "New portfolio contact message",
        "",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Subject: ${data.subject}`,
        "",
        "Message:",
        data.message,
      ].join("\n"),
    });

    return Response.json({ message: "Message sent successfully." });
  } catch (err) {
    console.error("Contact form: failed to send email.", err);
    return Response.json(
      { message: "Your message could not be sent. Please try email or phone." },
      { status: 502 }
    );
  }
}
