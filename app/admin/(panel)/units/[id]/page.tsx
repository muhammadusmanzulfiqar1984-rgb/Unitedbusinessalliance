import Link from "next/link";
import { notFound } from "next/navigation";
import { asc, eq, isNull } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { requireUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/rbac";
import { KIND_LABELS, loadUnits } from "@/lib/admin-data";
import { createPosition, updateUnit } from "../../../actions/org";
import { Button, Card, Field, Flash, Input, PageHead, Select, StatusPill, Table, Textarea } from "@/components/admin/ui";

export const metadata = { title: "Unit" };

export default async function UnitPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ msg?: string; error?: string }> }) {
  const { id } = await params;
  const sp = await searchParams;
  const user = await requireUser();
  const U = await loadUnits(user);
  const u = U.byId.get(id);
  if (!u || !U.inScope(id)) notFound();
  const [positions, current, people] = await Promise.all([
    db.select().from(s.positions).where(eq(s.positions.unitId, id)).orderBy(asc(s.positions.rank)),
    db.select().from(s.appointments).where(isNull(s.appointments.endedAt)),
    db.select({ id: s.officeBearers.id, name: s.officeBearers.name }).from(s.officeBearers),
  ]);
  const cur = new Map(current.map((a) => [a.positionId, a]));
  const nameOf = new Map(people.map((p) => [p.id, p.name]));
  const canUnits = hasPermission(user.role, "units.manage");
  const canLead = hasPermission(user.role, "leadership.manage");
  const subUnits = U.units.filter((x) => x.parentId === id);

  return (
    <>
      <Link href="/admin/units" className="text-xs font-semibold uppercase tracking-[.12em] text-[#9a7d42]">← Units & chapters</Link>
      <PageHead title={u.name} sub={`${KIND_LABELS[u.kind]} · ${U.path(id)}`} />
      <Flash msg={sp.msg} error={sp.error} />

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Table head={["Position", "Office-bearer", "Status", ""]}>
            {positions.map((p) => {
              const a = cur.get(p.id);
              return (
                <tr key={p.id} className={p.archived || !p.published ? "opacity-60" : ""}>
                  <td className="px-4 py-3 font-medium">{p.title}</td>
                  <td className="px-4 py-3">{a?.personId ? nameOf.get(a.personId) : "—"}</td>
                  <td className="px-4 py-3"><StatusPill status={a?.status ?? "vacant"} /></td>
                  <td className="px-4 py-3 text-right"><Link href={`/admin/positions/${encodeURIComponent(p.id)}`} className="text-[11px] font-bold uppercase tracking-[.12em] text-[#8d733d]">Manage →</Link></td>
                </tr>
              );
            })}
          </Table>
          {canLead && (
            <Card title="Add a position to this unit">
              <form action={createPosition} className="flex flex-wrap items-end gap-3">
                <input type="hidden" name="unitId" value={id} />
                <div className="min-w-56 flex-1"><Field label="Title"><Input name="title" required /></Field></div>
                <div className="w-28"><Field label="Order"><Input name="rank" type="number" defaultValue={100} /></Field></div>
                <Button type="submit">Add</Button>
              </form>
            </Card>
          )}
          {subUnits.length > 0 && (
            <Card title="Sub-units">
              <ul className="space-y-1 text-sm">{subUnits.map((x) => <li key={x.id}><Link href={`/admin/units/${x.id}`} className="underline-offset-4 hover:underline">{x.name}</Link> <span className="text-[10px] uppercase tracking-[.12em] text-[#a8916a]">{KIND_LABELS[x.kind]}</span></li>)}</ul>
            </Card>
          )}
        </div>

        {canUnits && (
          <Card title="Unit details">
            <form action={updateUnit} className="space-y-4">
              <input type="hidden" name="id" value={id} />
              <Field label="Name"><Input name="name" defaultValue={u.name} required /></Field>
              <Field label="Parent unit"><Select name="parentId" defaultValue={u.parentId ?? ""} options={[["", "— None (top level) —"], ...U.options((x) => x.id !== id)]} /></Field>
              <Field label="Group (sectoral wings)"><Input name="groupName" defaultValue={u.groupName ?? ""} /></Field>
              <Field label="Summary"><Textarea name="summary" rows={3} defaultValue={u.summary ?? ""} /></Field>
              <Field label="Mandate (one per line)"><Textarea name="mandate" rows={4} defaultValue={u.mandate.join("\n")} /></Field>
              <Field label="Display order"><Input name="sort" type="number" defaultValue={u.sort} /></Field>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={u.published} /> Shown on the public website</label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="archived" defaultChecked={u.archived} /> Archived</label>
              <Button type="submit" variant="secondary">Save unit</Button>
            </form>
          </Card>
        )}
      </div>
    </>
  );
}
