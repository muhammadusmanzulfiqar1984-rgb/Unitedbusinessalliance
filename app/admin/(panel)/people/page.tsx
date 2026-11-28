import Link from "next/link";
import { asc, isNull } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { requireUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/rbac";
import { createPerson } from "../../actions/people";
import { Button, Card, Field, Flash, Input, PageHead, StatusPill, Table } from "@/components/admin/ui";

export const metadata = { title: "Office-bearers" };

export default async function PeoplePage({ searchParams }: { searchParams: Promise<{ msg?: string; error?: string; archived?: string }> }) {
  const sp = await searchParams;
  const user = await requireUser();
  const [people, current, positions] = await Promise.all([
    db.select().from(s.officeBearers).orderBy(asc(s.officeBearers.name)),
    db.select().from(s.appointments).where(isNull(s.appointments.endedAt)),
    db.select({ id: s.positions.id, title: s.positions.title }).from(s.positions),
  ]);
  const titleOf = new Map(positions.map((p) => [p.id, p.title]));
  const held = (id: string) => current.filter((a) => a.personId === id).map((a) => titleOf.get(a.positionId)).join(", ");
  const list = people.filter((p) => (sp.archived ? p.archived : !p.archived));

  return (
    <>
      <PageHead title="Office-bearers" sub="Profiles shown on the Leadership pages. New profiles stay unpublished until you publish them." action={<Link href={sp.archived ? "/admin/people" : "/admin/people?archived=1"} className="text-[11px] font-bold uppercase tracking-[.12em] text-[#8d733d]">{sp.archived ? "Show current" : "Show archived (former leaders)"}</Link>} />
      <Flash msg={sp.msg} error={sp.error} />
      {hasPermission(user.role, "people.edit") && (
        <Card title="Add a profile" className="mb-6">
          <form action={createPerson} className="flex flex-wrap items-end gap-3">
            <div className="min-w-64 flex-1"><Field label="Full name"><Input name="name" required /></Field></div>
            <Button type="submit">Create profile</Button>
          </form>
        </Card>
      )}
      <Table head={["Name", "Positions held", "Public", ""]}>
        {list.map((p) => (
          <tr key={p.id}>
            <td className="px-4 py-3 font-medium">{p.name}</td>
            <td className="px-4 py-3 text-xs text-[#66736c]">{held(p.id) || "—"}</td>
            <td className="px-4 py-3"><StatusPill status={p.archived ? "archived" : p.published ? "published" : "vacant"} /></td>
            <td className="px-4 py-3 text-right"><Link href={`/admin/people/${p.id}`} className="text-[11px] font-bold uppercase tracking-[.12em] text-[#8d733d]">Edit →</Link></td>
          </tr>
        ))}
      </Table>
    </>
  );
}
