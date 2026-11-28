import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { requireUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/rbac";
import { loadUnits } from "@/lib/admin-data";
import { updateMember } from "../../../actions/members";
import { MemberForm } from "../member-form";
import { Card, Flash, PageHead, StatusPill } from "@/components/admin/ui";

export const metadata = { title: "Member" };

export default async function MemberPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ msg?: string; error?: string }> }) {
  const { id } = await params;
  const sp = await searchParams;
  const user = await requireUser();
  if (!hasPermission(user.role, "members.read")) redirect("/admin");
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const U = await loadUnits(user);
  const [m] = await db.select().from(s.members).where(eq(s.members.id, id)).limit(1);
  if (!m) notFound();
  const cats = await db.select().from(s.membershipCategories).orderBy(asc(s.membershipCategories.sort));
  return (
    <>
      <Link href="/admin/members" className="text-xs font-semibold uppercase tracking-[.12em] text-[#9a7d42]">← Members</Link>
      <PageHead title={m.name} sub={m.organisation ?? undefined} action={<StatusPill status={m.status} />} />
      <Flash msg={sp.msg} error={sp.error} />
      <Card>
        <MemberForm action={updateMember} member={m} categories={cats.map((c) => [c.id, c.name])} chapters={U.options((u) => !["national", "office", "council", "department", "committee"].includes(u.kind))} submit="Save member" disabled={!hasPermission(user.role, "members.manage")} />
      </Card>
    </>
  );
}
