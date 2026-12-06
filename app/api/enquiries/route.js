import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { services } from "../../../lib/company";

export const runtime = "nodejs";
const allowed = new Set([...services.map((s) => s.id), "general"]);
const clean = (value) => (typeof value === "string" ? value.trim() : "");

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
  const id = randomUUID();
  const directory =
    process.env.MCHENGETI_ENQUIRY_DIR ||
    path.join(process.cwd(), ".data", "enquiries");
  try {
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await writeFile(
      path.join(directory, id + ".json"),
      JSON.stringify(
        {
          id,
          receivedAt: new Date().toISOString(),
          name,
          email,
          service,
          message,
        },
        null,
        2,
      ),
      { flag: "wx", mode: 0o600 },
    );
  } catch {
    return Response.json(
      { error: "Unable to store enquiry." },
      { status: 503 },
    );
  }
  return Response.json({ id }, { status: 201 });
}
