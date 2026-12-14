import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { projects } from "../../portfolio";
import { services } from "../../contact/services";

const maxBytes = 24000;
function reject(status: number) {
  return new Response(null, { status });
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return reject(415);
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return reject(403);
  const reader = request.body?.getReader();
  if (!reader) return reject(400);
  const bytes = new Uint8Array(maxBytes);
  let length = 0;
  let data: Record<string, unknown>;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.length > maxBytes) {
        await reader.cancel();
        return reject(413);
      }
      bytes.set(value, length);
      length += value.length;
    }
    data = JSON.parse(new TextDecoder().decode(bytes.subarray(0, length)));
  } catch {
    return reject(400);
  }
  if (data?.consent !== "on") return reject(400);
  const field = (key: string) =>
    typeof data[key] === "string" ? data[key].trim() : "";
  const name = field("name");
  const email = field("email").toLowerCase();
  const service = field("service");
  const example = field("example"),
    schedule = field("schedule"),
    budget = field("budget");
  if (
    (example && !projects.some((p) => p.name === example)) ||
    schedule.length > 80 ||
    budget.length > 80 ||
    [example, schedule, budget].some((value) => /[\r\n]/.test(value))
  )
    return reject(400);
  const message = field("message");
  if (
    !name ||
    name.length > 80 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !services.includes(service) ||
    message.length < 5 ||
    message.length > 3000
  )
    return reject(400);
  const folder = process.env.FLUXFORM_DATA_DIR || "data";
  let db: DatabaseSync | undefined;
  try {
    mkdirSync(folder, { recursive: true, mode: 0o700 });
    db = new DatabaseSync(join(folder, "inquiries.sqlite"), { timeout: 3000 });
    db.exec(`CREATE TABLE IF NOT EXISTS inquiries(
      id TEXT PRIMARY KEY, received INTEGER, name TEXT, email TEXT, service TEXT, message TEXT, consent INTEGER
    );
    DELETE FROM inquiries WHERE received < unixepoch('now','-90 days');`);
    const recent = db
      .prepare(
        `SELECT count(*) AS total, count(CASE WHEN email=? THEN 1 END) AS personal
      FROM inquiries WHERE received > unixepoch('now','-10 minutes')`,
      )
      .get(email);
    if (Number(recent?.personal) >= 3 || Number(recent?.total) >= 100)
      return reject(429);
    const id = crypto.randomUUID().slice(0, 13).toUpperCase();
    const brief = [
      example && "참고 프로젝트　" + example,
      schedule && "희망 일정　" + schedule,
      budget && "예산 범위　" + budget,
      message,
    ]
      .filter(Boolean)
      .join("\n");
    db.prepare("INSERT INTO inquiries VALUES(?,unixepoch(),?,?,?,?,1)").run(
      id,
      name,
      email,
      service,
      brief,
    );
    return Response.json({ id }, { status: 201 });
  } catch {
    console.error("문의 데이터베이스를 열거나 기록할 수 없습니다.");
    return reject(503);
  } finally {
    db?.close();
  }
}
