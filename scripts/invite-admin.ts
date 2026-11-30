/**
 * Create the first Super Administrator (or re-issue their invite) and write a
 * one-time setup link to a private file. The link is not printed.
 *
 *   npm run admin:invite -- --email you@example.com --name "Full Name" --base https://site.example [--out path]
 */
import { writeFileSync, chmodSync } from "node:fs";
import { createHash, randomBytes } from "node:crypto";
import { eq } from "drizzle-orm";
import { makeDb } from "../db/client-node";
import * as s from "../db/schema";

const arg = (k: string) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : undefined; };
const email = arg("email")?.trim().toLowerCase();
const name = arg("name")?.trim();
const base = (arg("base") ?? "").replace(/\/$/, "");
const out = arg("out") ?? ".admin-invite.txt";
if (!email || !name || !base) { console.error("Usage: --email <email> --name <name> --base <https://site>"); process.exit(1); }

async function main() {
  const db = makeDb(process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL!);
  const token = randomBytes(32).toString("base64url");
  const hash = createHash("sha256").update(token).digest("hex");
  const expires = new Date(Date.now() + 7 * 86_400_000);
  const [existing] = await db.select().from(s.users).where(eq(s.users.email, email!)).limit(1);
  if (existing) {
    await db.update(s.users).set({ inviteTokenHash: hash, inviteExpiresAt: expires, role: "super_admin", active: true }).where(eq(s.users.id, existing.id));
  } else {
    await db.insert(s.users).values({ email: email!, name: name!, role: "super_admin", inviteTokenHash: hash, inviteExpiresAt: expires });
  }
  await db.insert(s.auditLogs).values({ action: "user.invite", targetType: "user", targetId: email!, detail: { role: "super_admin", via: "cli" } });
  writeFileSync(out, `${base}/admin/setup?token=${token}\n`, { mode: 0o600 });
  chmodSync(out, 0o600);
  console.log(`Super Administrator invite for ${email} written to ${out} (valid 7 days, works once).`);
  process.exit(0);
}
main().catch((e) => { console.error(e); process.exit(1); });
