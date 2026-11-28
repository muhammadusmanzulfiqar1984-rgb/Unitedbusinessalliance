import Link from "next/link";
import { redirect } from "next/navigation";
import { asc, desc } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { requireUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/rbac";
import { fmtDate, loadUnits } from "@/lib/admin-data";
import { createMember } from "../../actions/members";
import { MemberForm } from "./member-form";
import { Card, Field, Flash, Input, PageHead, Select, StatusPill, Table, Button } from "@/components/admin/ui";

export const metadata = { title: "Members" };

export default async function MembersPage({ searchParams }: { searchParams: Promise<{ msg?: string; error?: string; status?: string; category?: string; q?: string }> }) {
  const sp = await searchParams;
  const user = await requireUser();
  if (!hasPermission(user.role, "members.read")) redirect("/admin");
  const U = await loadUnits(user);
  const [cats, members] = await Promise.all([
    db.select().from(s.membershipCategories).orderBy(asc(s.membershipCategories.sort)),
    db.select().from(s.members).orderBy(desc(s.members.createdAt)),
  ]);
  const catName = new Map(cats.map((c) => [c.id, c.name]));
  const q = (sp.q ?? "").toLowerCase();
  const list = members.filter((m) => (!sp.status || m.status === sp.status) && (!sp.category || m.categoryId === sp.category) && (!q || `${m.name} ${m.organisation ?? ""} ${m.email ?? ""} ${m.city ?? ""}`.toLowerCase().includes(q)));
  const catOpts = cats.map((c) => [c.id, c.name] as [string, string]);

  return (
    <>
      <PageHead title="Members" sub="Membership register across the eight categories." />
      <Flash msg={sp.msg} error={sp.error} />
      <form className="mb-6 grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end">
        <Field label="Status"><Select name="status" defaultValue={sp.status ?? ""} options={[["", "All"], ["applied", "Applied"], ["under_review", "Under review"], ["active", "Active"], ["suspended", "Suspended"], ["lapsed", "Lapsed"], ["rejected", "Rejected"]]} /></Field>
        <Field label="Category"><Select name="category" defaultValue={sp.category ?? ""} options={[["", "All"], ...catOpts]} /></Field>
        <Field label="Search"><Input name="q" defaultValue={sp.q} placeholder="Name, organisation, email, city" /></Field>
        <Button type="submit" variant="secondary">Filter</Button>
      </form>
      <Table head={["Name", "Organisation", "Category", "Status", "City", "Joined", ""]}>
        {list.map((m) => (
          <tr key={m.id}>
            <td className="px-4 py-3 font-medium">{m.name}</td>
            <td className="px-4 py-3 text-xs">{m.organisation ?? "—"}</td>
            <td className="px-4 py-3 text-xs">{catName.get(m.categoryId)}</td>
            <td className="px-4 py-3"><StatusPill status={m.status} /></td>
            <td className="px-4 py-3 text-xs">{m.city ?? "—"}</td>
            <td className="px-4 py-3 text-xs">{fmtDate(m.joinedOn)}</td>
            <td className="px-4 py-3 text-right"><Link href={`/admin/members/${m.id}`} className="text-[11px] font-bold uppercase tracking-[.12em] text-[#8d733d]">Open →</Link></td>
          </tr>
        ))}
      </Table>
      {!list.length && <p className="mt-4 text-sm text-[#66736c]">No members match.</p>}
      {hasPermission(user.role, "members.manage") && (
        <Card title="Add a member" className="mt-8">
          <MemberForm action={createMember} categories={catOpts} chapters={U.options((u) => !["national", "office", "council", "department", "committee"].includes(u.kind))} submit="Add member" />
        </Card>
      )}
    </>
  );
}
