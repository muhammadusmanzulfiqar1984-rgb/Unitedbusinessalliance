import { and, asc, eq, isNull } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { getCurrentUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/rbac";
import { loadUnits } from "@/lib/admin-data";
import { audit } from "@/lib/audit";

export const dynamic = "force-dynamic";

const csv = (v: unknown) => {
  const t = v == null ? "" : String(v);
  // Quote everything; neutralise spreadsheet formula injection.
  return `"${(/^[=+\-@]/.test(t) ? `'${t}` : t).replace(/"/g, '""')}"`;
};

/** Leadership directory as CSV: every position, its unit path and current holder. */
export async function GET() {
  const user = await getCurrentUser();
  if (!user || !hasPermission(user.role, "directory.export")) return new Response("Not permitted", { status: 403 });
  const U = await loadUnits(user);
  const rows = await db.select({ p: s.positions, a: s.appointments, person: s.officeBearers })
    .from(s.positions)
    .leftJoin(s.appointments, and(eq(s.appointments.positionId, s.positions.id), isNull(s.appointments.endedAt)))
    .leftJoin(s.officeBearers, eq(s.officeBearers.id, s.appointments.personId))
    .orderBy(asc(s.positions.unitId), asc(s.positions.rank));
  const head = ["Unit", "Position", "Status", "Office-bearer", "Organisation", "Province", "District", "City", "Appointed on", "Expires on", "Authority", "Email", "Phone"];
  const lines = rows.filter((r) => U.inScope(r.p.unitId) && !r.p.archived).map(({ p, a, person }) => [
    U.path(p.unitId), p.title, a?.status ?? "vacant", person?.name ?? "POSITION VACANT", person?.organisation, person?.province, person?.district, person?.city,
    a?.appointedOn, a?.expiresOn, a?.authority, person?.contactEmail, person?.contactPhone,
  ].map(csv).join(","));
  await audit(user, "directory.export", "directory", null, { rows: lines.length });
  return new Response("﻿" + [head.map(csv).join(","), ...lines].join("\r\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="uba-leadership-directory-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "no-store" },
  });
}
