"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, isNull } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { requirePermission } from "@/lib/auth/session";
import { audit } from "@/lib/audit";
import { geoLevels, provincialLeadership, wingLeadership } from "@/lib/org-framework";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const optStr = (f: FormData, k: string) => str(f, k) || null;
const lines = (f: FormData, k: string) => str(f, k).split("\n").map((l) => l.trim()).filter(Boolean);
const slugify = async (v: string) => v.toLowerCase().normalize("NFKD").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
const refreshPublic = () => revalidatePath("/", "layout");
const STATUSES = s.positionStatus.enumValues;

async function positionUnit(positionId: string) {
  const [p] = await db.select().from(s.positions).where(eq(s.positions.id, positionId)).limit(1);
  if (!p) throw new Error("Position not found");
  return p;
}

/** Assign an office-bearer (or change status). Ends the current appointment and records a new one, so history is kept. */
export async function assignPosition(form: FormData) {
  const positionId = str(form, "positionId");
  const pos = await positionUnit(positionId);
  const user = await requirePermission("leadership.manage", pos.unitId);

  let personId = optStr(form, "personId");
  const newName = str(form, "newPersonName");
  if (!personId && newName) {
    personId = await uniquePersonId(newName);
    await db.insert(s.officeBearers).values({ id: personId, name: newName });
    await audit(user, "person.create", "office_bearer", personId, { name: newName });
  }
  const status = str(form, "status") as (typeof STATUSES)[number];
  if (!STATUSES.includes(status)) throw new Error("Invalid status");
  if (!personId && status !== "vacant") redirect(`/admin/positions/${positionId}?error=${encodeURIComponent("Choose an office-bearer, or set the status to Vacant.")}`);

  const now = new Date();
  await db.update(s.appointments).set({ endedAt: now, endedReason: status === "vacant" ? "Position vacated" : "Replaced by new appointment" })
    .where(and(eq(s.appointments.positionId, positionId), isNull(s.appointments.endedAt)));
  if (status !== "vacant") {
    await db.insert(s.appointments).values({
      positionId, personId, status, createdBy: user.id,
      appointedOn: optStr(form, "appointedOn"), expiresOn: optStr(form, "expiresOn"),
      authority: optStr(form, "authority"), notification: optStr(form, "notification"), note: optStr(form, "note"),
    });
  }
  await audit(user, status === "vacant" ? "position.vacate" : "position.assign", "position", positionId, { personId, status });
  refreshPublic();
  redirect(`/admin/positions/${positionId}?msg=${encodeURIComponent(status === "vacant" ? "Position marked vacant." : "Appointment saved.")}`);
}

export async function updatePosition(form: FormData) {
  const positionId = str(form, "positionId");
  const pos = await positionUnit(positionId);
  const user = await requirePermission("leadership.manage", pos.unitId);
  const patch = { title: str(form, "title") || pos.title, rank: Number(str(form, "rank") || pos.rank), responsibilities: lines(form, "responsibilities"), published: form.get("published") === "on", archived: form.get("archived") === "on" };
  await db.update(s.positions).set(patch).where(eq(s.positions.id, positionId));
  await audit(user, "position.update", "position", positionId, patch);
  refreshPublic();
  redirect(`/admin/positions/${positionId}?msg=Position+updated.`);
}

export async function createPosition(form: FormData) {
  const unitId = str(form, "unitId");
  const user = await requirePermission("leadership.manage", unitId);
  const title = str(form, "title");
  if (!title) redirect(`/admin/units/${unitId}?error=Enter+a+position+title.`);
  let id = `${unitId}--${await slugify(title)}`;
  for (let i = 2; (await db.select({ id: s.positions.id }).from(s.positions).where(eq(s.positions.id, id))).length; i++) id = `${unitId}--${await slugify(title)}-${i}`;
  await db.insert(s.positions).values({ id, unitId, title, rank: Number(str(form, "rank") || 100) });
  await audit(user, "position.create", "position", id, { unitId, title });
  refreshPublic();
  redirect(`/admin/positions/${id}?msg=Position+created.`);
}

export async function createUnit(form: FormData) {
  const parentId = optStr(form, "parentId");
  const user = await requirePermission("units.manage", parentId);
  const name = str(form, "name");
  const kind = str(form, "kind") as (typeof s.unitKind.enumValues)[number];
  if (!name || !s.unitKind.enumValues.includes(kind)) redirect("/admin/units?error=Enter+a+name+and+type.");
  let id = `${kind}-${await slugify(name)}`;
  for (let i = 2; (await db.select({ id: s.orgUnits.id }).from(s.orgUnits).where(eq(s.orgUnits.id, id))).length; i++) id = `${kind}-${await slugify(name)}-${i}`;
  await db.insert(s.orgUnits).values({ id, name, kind, parentId, groupName: optStr(form, "groupName"), summary: optStr(form, "summary"), mandate: lines(form, "mandate"), province: optStr(form, "province"), sort: 1000 });
  // Optional: create the standard leadership positions for this kind of unit in one go.
  const template = form.get("standard") === "on" ? standardPositions(kind) : lines(form, "positions");
  if (template.length) {
    await db.insert(s.positions).values(template.map((title, i) => ({ id: `${id}--${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`, unitId: id, title, rank: i }))).onConflictDoNothing();
  }
  await audit(user, "unit.create", "org_unit", id, { name, kind, parentId, positions: template.length });
  refreshPublic();
  redirect(`/admin/units/${id}?msg=Unit+created.`);
}

export async function updateUnit(form: FormData) {
  const id = str(form, "id");
  const user = await requirePermission("units.manage", id);
  const parentId = optStr(form, "parentId");
  if (parentId === id) redirect(`/admin/units/${id}?error=A+unit+cannot+be+its+own+parent.`);
  if (parentId) await requirePermission("units.manage", parentId);
  const patch = { name: str(form, "name"), parentId, groupName: optStr(form, "groupName"), summary: optStr(form, "summary"), mandate: lines(form, "mandate"), sort: Number(str(form, "sort") || 0), published: form.get("published") === "on", archived: form.get("archived") === "on" };
  await db.update(s.orgUnits).set(patch).where(eq(s.orgUnits.id, id));
  await audit(user, "unit.update", "org_unit", id, patch);
  refreshPublic();
  redirect(`/admin/units/${id}?msg=Unit+updated.`);
}

async function uniquePersonId(name: string) {
  const base = await slugify(name);
  let id = base;
  for (let i = 2; (await db.select({ id: s.officeBearers.id }).from(s.officeBearers).where(eq(s.officeBearers.id, id))).length; i++) id = `${base}-${i}`;
  return id;
}

/** The standard leadership posts for each kind of unit, from UBA's organisational structure. */
function standardPositions(kind: string): string[] {
  const level: Record<string, number> = { region: 3, division: 4, district: 5, city: 6, town: 7, local: 8 };
  if (kind === "province") return provincialLeadership;
  if (kind === "wing") return wingLeadership;
  if (kind === "committee") return ["Convener"];
  if (level[kind]) return geoLevels.find((l) => l.level === level[kind])?.leadership ?? [];
  return [];
}
