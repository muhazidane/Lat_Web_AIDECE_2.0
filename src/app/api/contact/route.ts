import { NextResponse } from "next/server";
import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

export const runtime = "nodejs";

const normalize = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

const isValidEmail = (value: string) => /\S+@\S+\.\S+/.test(value);

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return char;
    }
  });

export async function POST(request: Request) {
  let payload: Record<string, unknown>;

  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = normalize(payload.name);
  const email = normalize(payload.email);
  const company = normalize(payload.company);
  const phone = normalize(payload.phone);
  const message = normalize(payload.message);

  if (!name || !email || !company || !message) {
    return NextResponse.json(
      { error: "Missing required fields." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Invalid email." }, { status: 400 });
  }

  if (phone && !/^\+?[0-9\s-]+$/.test(phone)) {
    return NextResponse.json({ error: "Invalid phone." }, { status: 400 });
  }

  if (message.length < 10 || message.length > 2000) {
    return NextResponse.json(
      { error: "Message length is invalid." },
      { status: 400 }
    );
  }

  const fromAddress = process.env.AWS_SES_FROM;
  const toAddress = process.env.AWS_SES_TO || fromAddress;
  const region = process.env.AWS_SES_REGION || process.env.AWS_REGION;

  if (!fromAddress || !toAddress || !region) {
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 500 }
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = escapeHtml(company);
  const safePhone = escapeHtml(phone || "Not provided");
  const safeMessage = escapeHtml(message);

  const subject = `New website message from ${name}`;
  const textBody = `New message from AI.DECE website\n\nName: ${name}\nEmail: ${email}\nCompany: ${company}\nPhone: ${phone || "Not provided"}\n\nMessage:\n${message}\n`;
  const htmlBody = `
    <h2>New message from AI.DECE website</h2>
    <p><strong>Name:</strong> ${safeName}</p>
    <p><strong>Email:</strong> ${safeEmail}</p>
    <p><strong>Company:</strong> ${safeCompany}</p>
    <p><strong>Phone:</strong> ${safePhone}</p>
    <p><strong>Message:</strong></p>
    <p>${safeMessage.replace(/\n/g, "<br />")}</p>
  `;

  const client = new SESClient({ region });
  const command = new SendEmailCommand({
    Source: fromAddress,
    Destination: { ToAddresses: [toAddress] },
    ReplyToAddresses: [email],
    Message: {
      Subject: { Data: subject, Charset: "UTF-8" },
      Body: {
        Text: { Data: textBody, Charset: "UTF-8" },
        Html: { Data: htmlBody, Charset: "UTF-8" },
      },
    },
  });

  try {
    await client.send(command);
  } catch (error) {
    console.error("SES send error", error);
    return NextResponse.json(
      { error: "Failed to send message." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
