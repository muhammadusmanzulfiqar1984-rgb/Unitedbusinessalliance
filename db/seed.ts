/**
 * Loads UBA's organisational structure into the database.
 * Safe to re-run: existing rows are left alone, and a position only gets its
 * seed appointment if it has no current appointment.
 *
 *   npm run db:seed
 */
import { makeDb } from "./client-node";
import { applyContent } from "./apply-content";
import { and, isNull } from "drizzle-orm";
import * as s from "./schema";
import { allPositions, allUnits, committees, committeeId, membershipCategories, people, wingGroups, wingId } from "./seed-data";

const db = makeDb(process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL!);

const groupOf = new Map(wingGroups.flatMap((g) => g.wings.map((w) => [wingId(w), g.group] as const)));
const mandateOf = new Map(committees.map((c) => [committeeId(c.name), c.mandate] as const));

async function main() {
  // Units in insertion order so parents exist before children.
  const unitRows = allUnits.map((u, i) => ({
    id: u.id, name: u.name, kind: u.kind, parentId: u.parent ?? null, summary: u.summary ?? null,
    groupName: groupOf.get(u.id) ?? null, mandate: mandateOf.get(u.id) ?? [],
    province: u.kind === "province" ? u.name : null, sort: i,
  }));
  for (const row of unitRows) await db.insert(s.orgUnits).values(row).onConflictDoNothing();

  for (let i = 0; i < allPositions.length; i += 100) {
    const chunk = allPositions.slice(i, i + 100).map((p) => ({ id: p.id, unitId: p.unit, title: p.title, rank: p.rank, responsibilities: p.responsibilities ?? [] }));
    await db.insert(s.positions).values(chunk).onConflictDoNothing();
  }

  for (const p of people) {
    await db.insert(s.officeBearers).values({ id: p.id, name: p.name, photoUrl: p.photo ?? null, province: p.province ?? null }).onConflictDoNothing();
  }

  const current = await db.select({ positionId: s.appointments.positionId }).from(s.appointments).where(isNull(s.appointments.endedAt));
  const taken = new Set(current.map((r) => r.positionId));
  for (const p of allPositions.filter((p) => p.holderId && !taken.has(p.id))) {
    await db.insert(s.appointments).values({ positionId: p.id, personId: p.holderId!, status: "appointed", authority: "Initial roster (as published by UBA)" });
  }

  await db.insert(s.membershipCategories)
    .values(membershipCategories.map(([name, description], i) => ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, ""), name, description, sort: i })))
    .onConflictDoNothing();

  await applyContent(db);

  const counts = await Promise.all([
    db.$count(s.orgUnits), db.$count(s.positions), db.$count(s.officeBearers),
    db.$count(s.appointments, and(isNull(s.appointments.endedAt))), db.$count(s.membershipCategories),
  ]);
  console.log(`units=${counts[0]} positions=${counts[1]} office_bearers=${counts[2]} current_appointments=${counts[3]} membership_categories=${counts[4]}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
