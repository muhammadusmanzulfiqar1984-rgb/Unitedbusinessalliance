import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { requireUser } from "@/lib/auth/session";
import { fmtDate, loadUnits } from "@/lib/admin-data";
import { PageHead, StatusPill, Table } from "@/components/admin/ui";

export const metadata = { title: "Appointment history" };

export default async function HistoryPage() {
  const user = await requireUser();
  const U = await loadUnits(user);
  const rows = await db.select({ a: s.appointments, title: s.positions.title, unitId: s.positions.unitId, person: s.officeBearers.name })
    .from(s.appointments)
    .innerJoin(s.positions, eq(s.positions.id, s.appointments.positionId))
    .leftJoin(s.officeBearers, eq(s.officeBearers.id, s.appointments.personId))
    .orderBy(desc(s.appointments.createdAt)).limit(1000);
  const visible = rows.filter((r) => U.inScope(r.unitId));
  return (
    <>
      <PageHead title="Appointment history" sub="Every appointment ever recorded, newest first. Changing leadership never deletes a record; it closes the old appointment and opens a new one." />
      <Table head={["Recorded", "Office-bearer", "Position", "Status", "Appointed", "Authority", "Ended"]}>
        {visible.map(({ a, title, unitId, person }) => (
          <tr key={a.id}>
            <td className="px-4 py-3 text-xs">{fmtDate(a.createdAt)}</td>
            <td className="px-4 py-3">{a.personId ? <Link href={`/admin/people/${a.personId}`} className="underline-offset-4 hover:underline">{person}</Link> : "—"}</td>
            <td className="px-4 py-3"><Link href={`/admin/positions/${encodeURIComponent(a.positionId)}`} className="underline-offset-4 hover:underline">{title}</Link><div className="text-[11px] text-[#8a806c]">{U.path(unitId)}</div></td>
            <td className="px-4 py-3"><StatusPill status={a.endedAt ? "archived" : a.status} /></td>
            <td className="px-4 py-3 text-xs">{fmtDate(a.appointedOn)}</td>
            <td className="px-4 py-3 text-xs">{a.authority ?? "—"}</td>
            <td className="px-4 py-3 text-xs">{a.endedAt ? `${fmtDate(a.endedAt)} · ${a.endedReason ?? ""}` : "Current"}</td>
          </tr>
        ))}
      </Table>
    </>
  );
}
