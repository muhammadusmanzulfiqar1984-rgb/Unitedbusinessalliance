import Link from "next/link";
import { notFound } from "next/navigation";
import { asc, desc, eq } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { requireUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/rbac";
import { fmtDate, loadUnits, STATUS_OPTIONS } from "@/lib/admin-data";
import { assignPosition, updatePosition } from "../../../actions/org";
import { Button, Card, Field, Flash, Input, PageHead, Select, StatusPill, Table, Textarea } from "@/components/admin/ui";

export const metadata = { title: "Manage position" };

export default async function PositionPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ msg?: string; error?: string }> }) {
  const { id: raw } = await params;
  const id = decodeURIComponent(raw);
  const sp = await searchParams;
  const user = await requireUser();
  const U = await loadUnits(user);
  const [pos] = await db.select().from(s.positions).where(eq(s.positions.id, id)).limit(1);
  if (!pos || !U.inScope(pos.unitId)) notFound();
  const [history, people] = await Promise.all([
    db.select().from(s.appointments).where(eq(s.appointments.positionId, id)).orderBy(desc(s.appointments.createdAt)),
    db.select({ id: s.officeBearers.id, name: s.officeBearers.name, archived: s.officeBearers.archived }).from(s.officeBearers).orderBy(asc(s.officeBearers.name)),
  ]);
  const current = history.find((h) => !h.endedAt);
  const nameOf = new Map(people.map((p) => [p.id, p.name]));
  const canManage = hasPermission(user.role, "leadership.manage");

  return (
    <>
      <Link href={`/admin/positions?unit=${encodeURIComponent(pos.unitId)}`} className="text-xs font-semibold uppercase tracking-[.12em] text-[#9a7d42]">← {U.byId.get(pos.unitId)?.name}</Link>
      <PageHead title={pos.title} sub={U.path(pos.unitId)} action={<StatusPill status={current?.status ?? "vacant"} />} />
      <Flash msg={sp.msg} error={sp.error} />

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <Card title={current ? `Current: ${current.personId ? nameOf.get(current.personId) : "—"}` : "Position vacant"}>
          {canManage ? (
            <form action={assignPosition} className="grid gap-4 sm:grid-cols-2">
              <input type="hidden" name="positionId" value={pos.id} />
              <Field label="Office-bearer"><Select name="personId" defaultValue={current?.personId ?? ""} options={[["", "— Choose —"], ...people.filter((p) => !p.archived).map((p) => [p.id, p.name] as [string, string])]} /></Field>
              <Field label="…or add a new person" hint="Creates a published profile you can complete later under Office-bearers."><Input name="newPersonName" placeholder="Full name" /></Field>
              <Field label="Status"><Select name="status" defaultValue={current?.status ?? "appointed"} options={STATUS_OPTIONS} /></Field>
              <Field label="Appointment authority"><Input name="authority" defaultValue={current?.authority ?? ""} placeholder="e.g. Chairman, NEC resolution 3/2026" /></Field>
              <Field label="Appointment date"><Input name="appointedOn" type="date" defaultValue={current?.appointedOn ?? ""} /></Field>
              <Field label="Expiry date (if any)"><Input name="expiresOn" type="date" defaultValue={current?.expiresOn ?? ""} /></Field>
              <Field label="Appointment notification"><Input name="notification" defaultValue={current?.notification ?? ""} placeholder="Notification no. or link" /></Field>
              <Field label="Note"><Input name="note" defaultValue={current?.note ?? ""} /></Field>
              <div className="flex flex-wrap gap-3 sm:col-span-2">
                <Button type="submit">Save appointment</Button>
              </div>
              <p className="text-[11px] text-[#8a8f88] sm:col-span-2">Saving always records a new appointment and closes the previous one, so the history below is preserved. Set status to <b>Vacant</b> to vacate the position.</p>
            </form>
          ) : <p className="text-sm text-[#66736c]">You have read-only access.</p>}
        </Card>

        {canManage && (
          <Card title="Position details">
            <form action={updatePosition} className="space-y-4">
              <input type="hidden" name="positionId" value={pos.id} />
              <Field label="Title"><Input name="title" defaultValue={pos.title} required /></Field>
              <Field label="Display order" hint="Lower numbers appear first."><Input name="rank" type="number" defaultValue={pos.rank} /></Field>
              <Field label="Responsibilities" hint="One per line. Shown on the office-bearer’s profile."><Textarea name="responsibilities" rows={6} defaultValue={pos.responsibilities.join("\n")} /></Field>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={pos.published} /> Shown on the public website</label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="archived" defaultChecked={pos.archived} /> Archived (position abolished)</label>
              <Button type="submit" variant="secondary">Save details</Button>
            </form>
          </Card>
        )}
      </div>

      <h2 className="mt-10 mb-4 text-[11px] font-bold uppercase tracking-[.16em] text-[#9a7d42]">Appointment history</h2>
      {history.length ? (
        <Table head={["Office-bearer", "Status", "Appointed", "Expires", "Authority", "Ended"]}>
          {history.map((h) => (
            <tr key={h.id}>
              <td className="px-4 py-3">{h.personId ? <Link className="underline-offset-4 hover:underline" href={`/admin/people/${h.personId}`}>{nameOf.get(h.personId)}</Link> : "—"}</td>
              <td className="px-4 py-3"><StatusPill status={h.endedAt ? "archived" : h.status} /></td>
              <td className="px-4 py-3 text-xs">{fmtDate(h.appointedOn)}</td>
              <td className="px-4 py-3 text-xs">{fmtDate(h.expiresOn)}</td>
              <td className="px-4 py-3 text-xs">{h.authority ?? "—"}</td>
              <td className="px-4 py-3 text-xs">{h.endedAt ? `${fmtDate(h.endedAt)} · ${h.endedReason ?? ""}` : "Current"}</td>
            </tr>
          ))}
        </Table>
      ) : <p className="text-sm text-[#66736c]">No appointments recorded yet.</p>}
    </>
  );
}
