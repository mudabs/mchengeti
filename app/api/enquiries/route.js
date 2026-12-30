import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { company, propertyTypes, services } from "../../../lib/company";

export const runtime = "nodejs";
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
  const service = enquiry.services.map(id => serviceNames.get(id)).join(", ");
  // Names are single-line already, but strip line breaks before using one in a subject.
  const subject = `New enquiry: ${service} from ${enquiry.name.replace(/[\r\n]+/g, " ")}`;
  const rows = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone],
    ["Property address or area", enquiry.address],
    ["Type of property", enquiry.propertyType],
    ["Services required", service],
    ["Received", enquiry.receivedAt],
    ["Reference", enquiry.id],
  ];
  const text =
    rows.map(([label, value]) => `${label}: ${value}`).join("\n") +
    `\n\nAdditional information:\n${enquiry.message}\n`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#111315">
<h2 style="margin:0 0 16px">New website enquiry</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(
      ([label, value]) =>
        `<tr><td style="color:#374151;padding-right:16px">${label}</td><td><strong>${escapeHtml(value)}</strong></td></tr>`,
    )
    .join("")}</table>
<p style="margin:20px 0 6px;color:#374151">Additional information</p>
<p style="margin:0;white-space:pre-wrap">${escapeHtml(enquiry.message)}</p>
<p style="margin:24px 0 0;color:#374151;font-size:13px">Reply to this email to answer ${escapeHtml(enquiry.name)} directly.</p>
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
  const firstName = clean(data?.firstName);
  const surname = clean(data?.surname);
  const email = clean(data?.email);
  const phone = clean(data?.phone);
  const address = clean(data?.address);
  const propertyType = clean(data?.propertyType);
  const requested = data?.services;
  const message = clean(data?.message);
  const digits = phone.replace(/\D/g, "").length;
  if (
    !firstName || firstName.length > 80 ||
    !surname || surname.length > 80 ||
    !address || address.length > 200 ||
    [firstName, surname, address].some(value => /[\r\n]/.test(value)) ||
    email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    phone.length > 30 || !/^\+?[0-9 ()-]+$/.test(phone) ||
    digits < 7 || digits > 15 ||
    !propertyTypes.includes(propertyType) ||
    !Array.isArray(requested) || !requested.length ||
    requested.length > serviceNames.size ||
    !requested.every(id => serviceNames.has(id)) ||
    message.length > 2000
  ) {
    return Response.json(
      { error: "Check your contact details, property and services." },
      { status: 422 },
    );
  }
  const enquiry = {
    id: randomUUID(),
    receivedAt: new Date().toISOString(),
    firstName,
    surname,
    name: firstName + " " + surname,
    email,
    phone,
    address,
    propertyType,
    services: [...new Set(requested)],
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
