import Link from "next/link";
import { db, schema as s } from "@/db";
import { requireUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/rbac";
import { KIND_LABELS, loadUnits, type UnitRow } from "@/lib/admin-data";
import { createUnit } from "../../actions/org";
import { Button, Card, Field, Flash, Input, PageHead, Select, Textarea } from "@/components/admin/ui";

export const metadata = { title: "Units & chapters" };

export default async function UnitsPage({ searchParams }: { searchParams: Promise<{ msg?: string; error?: string }> }) {
  const sp = await searchParams;
  const user = await requireUser();
  const U = await loadUnits(user);
  const posCount = new Map<string, number>();
  for (const p of await db.select({ unitId: s.positions.unitId }).from(s.positions)) posCount.set(p.unitId, (posCount.get(p.unitId) ?? 0) + 1);
  const children = (id: string | null) => U.units.filter((u) => u.parentId === id);
  const roots = U.scoped ? U.units.filter((u) => u.id === user.scopeUnitId) : children(null);

  const Row = ({ u, depth }: { u: UnitRow; depth: number }) => (
    <>
      <li className="flex items-center justify-between gap-4 border-b border-[#efe9dc] py-2" style={{ paddingLeft: depth * 20 }}>
        <span className={`text-sm ${u.archived ? "text-[#a8a8a0] line-through" : "text-[#1d2d25]"}`}>
          {depth > 0 && <span className="mr-2 text-[#c9b27a]">└</span>}{u.name}
          <span className="ml-2 text-[10px] uppercase tracking-[.12em] text-[#a8916a]">{KIND_LABELS[u.kind]} · {posCount.get(u.id) ?? 0} positions</span>
        </span>
        <Link href={`/admin/units/${u.id}`} className="shrink-0 text-[11px] font-bold uppercase tracking-[.12em] text-[#8d733d]">Open →</Link>
      </li>
      {children(u.id).map((c) => <Row key={c.id} u={c} depth={depth + 1} />)}
    </>
  );

  return (
    <>
      <PageHead title="Units & chapters" sub="The organisational hierarchy: offices, secretariat, departments, wings, committees and every geographic chapter. Create a new chapter under its parent." />
      <Flash msg={sp.msg} error={sp.error} />
      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card title="Hierarchy"><ul>{roots.map((u) => <Row key={u.id} u={u} depth={0} />)}</ul></Card>
        {hasPermission(user.role, "units.manage") && (
          <Card title="Create a unit or chapter">
            <form action={createUnit} className="space-y-4">
              <Field label="Name"><Input name="name" required placeholder="e.g. Lahore District" /></Field>
              <Field label="Type"><Select name="kind" defaultValue="district" options={Object.entries(KIND_LABELS).filter(([k]) => k !== "national")} /></Field>
              <Field label="Parent unit"><Select name="parentId" options={U.options()} /></Field>
              <Field label="Group (sectoral wings only)"><Input name="groupName" placeholder="e.g. Industry Wings" /></Field>
              <Field label="Summary (optional)"><Textarea name="summary" rows={2} /></Field>
              <Field label="Mandate (committees, one per line)"><Textarea name="mandate" rows={3} /></Field>
              <label className="flex items-start gap-2 text-sm"><input type="checkbox" name="standard" defaultChecked className="mt-1" /> <span>Add the standard leadership positions for this type<br /><span className="text-[11px] text-[#8a8f88]">For example, a District gets District Chairman, District President, Senior Vice Chairman and the rest of the district leadership.</span></span></label>
              <Button type="submit">Create</Button>
            </form>
          </Card>
        )}
      </div>
    </>
  );
}
