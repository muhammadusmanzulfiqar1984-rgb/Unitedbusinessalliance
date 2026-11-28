import "server-only";
import { cache } from "react";
import { asc, isNull } from "drizzle-orm";
import { db, schema as s } from "@/db";

/**
 * Public read model of UBA's organisation, loaded from the database.
 * Office-bearers are never hard-coded: everything here comes from org_units,
 * positions, office_bearers and the current (endedAt = null) appointments.
 * Unpublished or archived rows are left out of the public site; a position whose
 * holder is unpublished shows as POSITION VACANT.
 */

export type PositionStatus = (typeof s.positionStatus.enumValues)[number];
export type UnitKind = (typeof s.unitKind.enumValues)[number];

export type Person = {
  id: string; name: string; photo?: string; province?: string; district?: string; city?: string;
  organisation?: string; sector?: string; biography?: string; appointmentDate?: string;
  contactEmail?: string; contactPhone?: string; social: Record<string, string>;
};
export type Position = { id: string; title: string; unit: string; rank: number; holderId?: string; status: PositionStatus; appointedOn?: string; responsibilities: string[] };
export type Unit = { id: string; name: string; kind: UnitKind; parent?: string; groupName?: string; summary?: string; mandate: string[]; province?: string; sort: number };

const opt = <T,>(v: T | null) => (v ?? undefined) as T | undefined;

export const getOrg = cache(async () => {
  const [unitRows, positionRows, peopleRows, current] = await Promise.all([
    db.select().from(s.orgUnits).orderBy(asc(s.orgUnits.sort), asc(s.orgUnits.name)),
    db.select().from(s.positions).orderBy(asc(s.positions.rank)),
    db.select().from(s.officeBearers),
    db.select().from(s.appointments).where(isNull(s.appointments.endedAt)),
  ]);

  const people: Person[] = peopleRows.filter((p) => p.published && !p.archived).map((p) => ({
    id: p.id, name: p.name, photo: opt(p.photoUrl), province: opt(p.province), district: opt(p.district), city: opt(p.city),
    organisation: opt(p.organisation), sector: opt(p.sector), biography: opt(p.biography),
    contactEmail: opt(p.contactEmail), contactPhone: opt(p.contactPhone), social: p.social ?? {},
  }));
  const visible = new Set(people.map((p) => p.id));
  const currentBy = new Map(current.map((a) => [a.positionId, a]));

  const units: Unit[] = unitRows.filter((u) => u.published && !u.archived).map((u) => ({
    id: u.id, name: u.name, kind: u.kind, parent: opt(u.parentId), groupName: opt(u.groupName), summary: opt(u.summary),
    mandate: u.mandate ?? [], province: opt(u.province), sort: u.sort,
  }));
  const unitIds = new Set(units.map((u) => u.id));

  const positions: Position[] = positionRows.filter((p) => p.published && !p.archived && unitIds.has(p.unitId)).map((p) => {
    const a = currentBy.get(p.id);
    const held = a?.personId && visible.has(a.personId) && a.status !== "vacant" && a.status !== "archived";
    return {
      id: p.id, title: p.title, unit: p.unitId, rank: p.rank, responsibilities: p.responsibilities ?? [],
      holderId: held ? a!.personId! : undefined, status: held ? a!.status : "vacant", appointedOn: held ? opt(a!.appointedOn) : undefined,
    };
  });

  const personById = (id?: string) => people.find((p) => p.id === id);
  const unitById = (id: string) => units.find((u) => u.id === id);
  const positionsIn = (unitId: string) => positions.filter((p) => p.unit === unitId).sort((a, b) => a.rank - b.rank);
  const unitsOfKind = (kind: UnitKind) => units.filter((u) => u.kind === kind);
  const positionsHeldBy = (personId: string) => positions.filter((p) => p.holderId === personId);
  const positionLabel = (p: Position) => {
    const u = unitById(p.unit);
    return u && u.kind !== "national" ? `${p.title}, ${u.name}` : p.title;
  };
  const wingGroups = [...new Set(unitsOfKind("wing").map((w) => w.groupName ?? "Other wings"))].map((group) => ({
    group, wings: unitsOfKind("wing").filter((w) => (w.groupName ?? "Other wings") === group),
  }));

  return { people, units, positions, personById, unitById, positionsIn, unitsOfKind, positionsHeldBy, positionLabel, wingGroups };
});

export type Org = Awaited<ReturnType<typeof getOrg>>;
export const filled = (list: Position[]) => list.filter((p) => p.holderId);
