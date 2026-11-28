import { redirect } from "next/navigation";
import { asc } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { requireUser } from "@/lib/auth/session";
import { hasPermission, ROLE_LABELS, ROLE_PERMISSIONS, type Role } from "@/lib/auth/rbac";
import { fmtDate, loadUnits } from "@/lib/admin-data";
import { updateUser } from "../../actions/users";
import { InviteForm, ReissueForm } from "./invite-forms";
import { Button, Card, Flash, PageHead, Select } from "@/components/admin/ui";

export const metadata = { title: "Users & access" };

export default async function UsersPage({ searchParams }: { searchParams: Promise<{ msg?: string; error?: string }> }) {
  const sp = await searchParams;
  const user = await requireUser();
  if (!hasPermission(user.role, "users.manage")) redirect("/admin");
  const U = await loadUnits(user);
  const users = await db.select().from(s.users).orderBy(asc(s.users.name));
  const roles = Object.entries(ROLE_LABELS) as [Role, string][];
  return (
    <>
      <PageHead title="Users & access" sub="Who can sign in to the admin panel and what they can do. Access is deny-by-default; each role gets only the permissions listed below." />
      <Flash msg={sp.msg} error={sp.error} />
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-3">
          {users.map((u) => (
            <Card key={u.id}>
              <form action={updateUser} className="grid gap-3 md:grid-cols-[1.3fr_1fr_1fr_auto] md:items-end">
                <input type="hidden" name="id" value={u.id} />
                <div>
                  <div className="font-semibold text-[#1d2d25]">{u.name}{u.id === user.id && <span className="ml-2 text-[10px] uppercase tracking-[.12em] text-[#a8916a]">You</span>}</div>
                  <div className="text-xs text-[#66736c]">{u.email}</div>
                  <div className="mt-1 text-[11px] text-[#8a8f88]">{u.passwordHash ? `Last sign-in: ${fmtDate(u.lastLoginAt)}` : "Invitation pending"}</div>
                </div>
                <Select name="role" defaultValue={u.role} options={roles} aria-label="Role" />
                <Select name="scopeUnitId" defaultValue={u.scopeUnitId ?? ""} options={[["", "— Not scoped —"], ...U.options()]} aria-label="Scope" />
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-1.5 text-xs"><input type="checkbox" name="active" defaultChecked={u.active} /> Active</label>
                  <Button type="submit" variant="secondary">Save</Button>
                </div>
              </form>
              <div className="mt-3"><ReissueForm id={u.id} /></div>
            </Card>
          ))}
        </div>
        <div className="space-y-6">
          <Card title="Invite a user"><InviteForm roles={roles} units={U.options()} /></Card>
          <Card title="What each role can do">
            <ul className="space-y-2 text-xs text-[#52645a]">{roles.map(([r, l]) => <li key={r}><b className="text-[#1d2d25]">{l}:</b> {ROLE_PERMISSIONS[r].join(", ")}</li>)}</ul>
          </Card>
        </div>
      </div>
    </>
  );
}
