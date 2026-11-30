/**
 * Fills descriptive content (unit summaries, committee mandates, portfolio
 * mandates) only where the field is still empty. Safe to re-run.
 *
 *   npm run db:content
 */
import { eq } from "drizzle-orm";
import { makeDb } from "./client-node";
import * as s from "./schema";
import { committeeMandates, departmentSummaries, portfolioMandates, wingSummaries } from "./content";

export async function applyContent(db: ReturnType<typeof makeDb>) {
  let n = 0;
  const units = await db.select().from(s.orgUnits);
  for (const u of units) {
    const key = u.kind === "department" ? u.name.replace(/^Department of /, "") : u.kind === "wing" ? u.name.replace(/ Wing$/, "") : null;
    const summary = key ? (u.kind === "department" ? departmentSummaries[key] : wingSummaries[key]) : undefined;
    if (summary && !u.summary) { await db.update(s.orgUnits).set({ summary }).where(eq(s.orgUnits.id, u.id)); n++; }
    const mandate = committeeMandates[u.name];
    if (mandate && !u.mandate.length) { await db.update(s.orgUnits).set({ mandate }).where(eq(s.orgUnits.id, u.id)); n++; }
  }
  const positions = await db.select().from(s.positions);
  for (const p of positions) {
    const m = portfolioMandates[p.title];
    if (m && !p.responsibilities.length) { await db.update(s.positions).set({ responsibilities: [m] }).where(eq(s.positions.id, p.id)); n++; }
  }
  return n;
}

if (process.argv[1]?.endsWith("apply-content.ts")) {
  applyContent(makeDb(process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL!))
    .then((n) => { console.log(`content fields filled: ${n}`); process.exit(0); })
    .catch((e) => { console.error(e); process.exit(1); });
}
