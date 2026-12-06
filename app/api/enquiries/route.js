import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { company, services } from "../../../lib/company";

export const runtime = "nodejs";
const allowed = new Set([...services.map((s) => s.id), "general"]);
const serviceNames = new Map([
  ...services.map((s) => [s.id, s.name]),
  ["general", "General enquiry"],
]);
const clean = (value) => (typeof value === "string" ? value.trim() : "");
const escapeHtml = (value) =>
  value.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

// Emails the enquiry to the control room through Resend (https://resend.com).
async function sendWithResend(enquiry) {
  const to = (process.env.ENQUIRY_TO_EMAIL || "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  if (!to.length) throw new Error("ENQUIRY_TO_EMAIL is not set.");
  const from =
    process.env.ENQUIRY_FROM_EMAIL ||
    `${company.name} Website <onboarding@resend.dev>`;
  const service = serviceNames.get(enquiry.service) || enquiry.service;
  // Names are single-line already, but strip line breaks before using one in a subject.
  const subject = `New enquiry: ${service} from ${enquiry.name.replace(/[\r\n]+/g, " ")}`;
  const rows = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Service", service],
    ["Received", enquiry.receivedAt],
    ["Reference", enquiry.id],
  ];
  const text =
    rows.map(([label, value]) => `${label}: ${value}`).join("\n") +
    `\n\nMessage:\n${enquiry.message}\n`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#172d25">
<h2 style="margin:0 0 16px">New website enquiry</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(
      ([label, value]) =>
        `<tr><td style="color:#4e6057;padding-right:16px">${label}</td><td><strong>${escapeHtml(value)}</strong></td></tr>`,
    )
    .join("")}</table>
<p style="margin:20px 0 6px;color:#4e6057">Message</p>
<p style="margin:0;white-space:pre-wrap">${escapeHtml(enquiry.message)}</p>
<p style="margin:24px 0 0;color:#4e6057;font-size:13px">Reply to this email to answer ${escapeHtml(enquiry.name)} directly.</p>
</div>`;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": enquiry.id,
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: enquiry.email,
      subject,
      text,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Resend responded ${response.status}: ${detail}`);
  }
}

// Local development fallback: saves each enquiry as a JSON file.
async function saveToDisk(enquiry) {
  const directory =
    process.env.MCHENGETI_ENQUIRY_DIR ||
    path.join(process.cwd(), ".data", "enquiries");
  await mkdir(directory, { recursive: true, mode: 0o700 });
  await writeFile(
    path.join(directory, enquiry.id + ".json"),
    JSON.stringify(enquiry, null, 2),
    { flag: "wx", mode: 0o600 },
  );
}

export async function POST(request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "Expected JSON." }, { status: 415 });
  }
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }
  const name = clean(data?.name),
    email = clean(data?.email),
    requestedService = clean(data?.service),
    message = clean(data?.message);
  const service =
    requestedService === "armed-response" ? "rapid-response" : requestedService;
  if (
    !name ||
    name.length > 100 ||
    /[\r\n]/.test(name) ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !allowed.has(service) ||
    !message ||
    message.length > 2000
  ) {
    return Response.json(
      { error: "Check your name, email, service and message." },
      { status: 422 },
    );
  }
  const enquiry = {
    id: randomUUID(),
    receivedAt: new Date().toISOString(),
    name,
    email,
    service,
    message,
  };
  try {
    if (process.env.RESEND_API_KEY) {
      await sendWithResend(enquiry);
    } else if (process.env.VERCEL) {
      // Vercel's filesystem is read-only, so files would never be kept.
      throw new Error(
        "RESEND_API_KEY is not set. Add it in Vercel → Settings → Environment Variables.",
      );
    } else {
      await saveToDisk(enquiry);
    }
  } catch (error) {
    console.error("Enquiry delivery failed:", error);
    return Response.json(
      { error: "Unable to deliver enquiry." },
      { status: 503 },
    );
  }
  return Response.json({ id: enquiry.id }, { status: 201 });
}
