import "server-only";
import { asc } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { SCOPED_ROLES } from "./auth/rbac";
import type { SessionUser } from "./auth/session";

export type UnitRow = typeof s.orgUnits.$inferSelect;

/** All units, plus helpers for hierarchy paths and the signed-in user's scope. */
export async function loadUnits(user: SessionUser) {
  const units = await db.select().from(s.orgUnits).orderBy(asc(s.orgUnits.sort), asc(s.orgUnits.name));
  const byId = new Map(units.map((u) => [u.id, u]));
  const path = (id: string) => {
    const out: string[] = [];
    for (let u = byId.get(id), i = 0; u && i < 50; u = u.parentId ? byId.get(u.parentId) : undefined, i++) out.unshift(u.name);
    return out.join(" › ");
  };
  const within = (id: string | null | undefined, root: string) => {
    for (let cur = id, i = 0; cur && i < 50; cur = byId.get(cur)?.parentId, i++) if (cur === root) return true;
    return false;
  };
  const scoped = SCOPED_ROLES.includes(user.role);
  const inScope = (id: string | null | undefined) => !scoped || (!!user.scopeUnitId && within(id, user.scopeUnitId));
  const options = (filter: (u: UnitRow) => boolean = () => true): [string, string][] =>
    units.filter((u) => inScope(u.id) && filter(u)).map((u) => [u.id, path(u.id)]);
  return { units, byId, path, inScope, options, scoped };
}

export const fmtDate = (d?: Date | string | null) =>
  !d ? "—" : (typeof d === "string" ? new Date(d + "T00:00:00Z") : d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Karachi" });

export const STATUS_OPTIONS: [string, string][] = [["appointed", "Appointed"], ["elected", "Elected"], ["acting", "Acting"], ["suspended", "Suspended"], ["vacant", "Vacant"]];
export const KIND_LABELS: Record<string, string> = {
  national: "National", office: "Office", council: "Council", secretariat: "Secretariat", department: "Department", wing: "Sectoral wing",
  committee: "Committee", province: "Province", region: "Region", division: "Division", district: "District", city: "City / Tehsil", town: "Town / Zone", local: "Local business chapter",
};
