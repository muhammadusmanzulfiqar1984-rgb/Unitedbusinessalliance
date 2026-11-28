import Link from "next/link";
import { asc, isNull } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { requireUser } from "@/lib/auth/session";
import { loadUnits } from "@/lib/admin-data";
import { Button, Field, Flash, Input, PageHead, Select, StatusPill, Table } from "@/components/admin/ui";

export const metadata = { title: "Positions" };

export default async function PositionsPage({ searchParams }: { searchParams: Promise<{ unit?: string; show?: string; q?: string; msg?: string; error?: string }> }) {
  const sp = await searchParams;
  const user = await requireUser();
  const U = await loadUnits(user);
  const [positions, current, people] = await Promise.all([
    db.select().from(s.positions).orderBy(asc(s.positions.rank)),
    db.select().from(s.appointments).where(isNull(s.appointments.endedAt)),
    db.select({ id: s.officeBearers.id, name: s.officeBearers.name }).from(s.officeBearers),
  ]);
  const cur = new Map(current.map((a) => [a.positionId, a]));
  const name = new Map(people.map((p) => [p.id, p.name]));
  const unit = sp.unit ?? (U.scoped ? "" : "national");
  const q = (sp.q ?? "").toLowerCase();
  const rows = positions.filter((p) => {
    if (!U.inScope(p.unitId)) return false;
    if (unit && p.unitId !== unit) return false;
    const a = cur.get(p.id);
    if (sp.show === "vacant" && a) return false;
    if (sp.show === "filled" && !a) return false;
    if (q && !`${p.title} ${a?.personId ? name.get(a.personId) : ""}`.toLowerCase().includes(q)) return false;
    return true;
  });

  return (
    <>
      <PageHead title="Positions & appointments" sub="Every position exists whether or not someone holds it. Open a position to appoint an office-bearer, change status, or mark it vacant." />
      <Flash msg={sp.msg} error={sp.error} />
      <form className="mb-6 grid gap-3 md:grid-cols-[2fr_1fr_1fr_auto] md:items-end">
        <Field label="Unit"><Select name="unit" defaultValue={unit} options={[["", "All units"], ...U.options()]} /></Field>
        <Field label="Show"><Select name="show" defaultValue={sp.show ?? ""} options={[["", "All"], ["vacant", "Vacant only"], ["filled", "Filled only"]]} /></Field>
        <Field label="Search"><Input name="q" defaultValue={sp.q} placeholder="Title or name" /></Field>
        <Button type="submit" variant="secondary">Filter</Button>
      </form>
      <p className="mb-3 text-xs text-[#8a806c]">{rows.length} position{rows.length === 1 ? "" : "s"}</p>
      <Table head={["Position", "Unit", "Office-bearer", "Status", ""]}>
        {rows.slice(0, 500).map((p) => {
          const a = cur.get(p.id);
          return (
            <tr key={p.id} className={p.archived || !p.published ? "opacity-60" : ""}>
              <td className="px-4 py-3 font-medium text-[#1d2d25]">{p.title}</td>
              <td className="px-4 py-3 text-xs text-[#66736c]">{U.path(p.unitId)}</td>
              <td className="px-4 py-3">{a?.personId ? name.get(a.personId) : <span className="text-[#a8916a]">—</span>}</td>
              <td className="px-4 py-3"><StatusPill status={a?.status ?? "vacant"} /></td>
              <td className="px-4 py-3 text-right"><Link href={`/admin/positions/${encodeURIComponent(p.id)}`} className="text-[11px] font-bold uppercase tracking-[.12em] text-[#8d733d]">Manage →</Link></td>
            </tr>
          );
        })}
      </Table>
    </>
  );
}
