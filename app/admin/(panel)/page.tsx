import Link from "next/link";
import { desc, isNull } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { requireUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/rbac";
import { Card, PageHead } from "@/components/admin/ui";

export default async function Dashboard() {
  const user = await requireUser();
  const [positions, current, people, units, members, recent] = await Promise.all([
    db.$count(s.positions), db.$count(s.appointments, isNull(s.appointments.endedAt)), db.$count(s.officeBearers),
    db.$count(s.orgUnits), db.$count(s.members),
    hasPermission(user.role, "audit.read") ? db.select().from(s.auditLogs).orderBy(desc(s.auditLogs.at)).limit(8) : Promise.resolve([]),
  ]);
  const stats: [string, number, string][] = [
    ["Positions", positions, "/admin/positions"], ["Filled", current, "/admin/positions?show=filled"], ["Vacant", positions - current, "/admin/positions?show=vacant"],
    ["Office-bearers", people, "/admin/people"], ["Units & chapters", units, "/admin/units"], ["Members", members, "/admin/members"],
  ];
  return (
    <>
      <PageHead title={`Welcome, ${user.name.split(" ")[0]}`} sub="Manage UBA’s leadership, organisational structure and membership. Changes to leadership appear on the public website straight away." />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {stats.map(([l, n, href]) => <Link key={l} href={href} className="border border-[#e5dfd2] bg-white p-5 hover:border-[#b99a55]"><div className="font-serif text-3xl text-[#123b2d]">{n}</div><div className="mt-1 text-[11px] font-semibold uppercase tracking-[.12em] text-[#8a806c]">{l}</div></Link>)}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card title="Common tasks">
          <ul className="space-y-2 text-sm">
            <li><Link className="text-[#123b2d] underline-offset-4 hover:underline" href="/admin/nominations?status=new">Review new nominations and chapter requests</Link></li>
            <li><Link className="text-[#123b2d] underline-offset-4 hover:underline" href="/admin/positions?show=vacant">Fill a vacant position</Link></li>
            <li><Link className="text-[#123b2d] underline-offset-4 hover:underline" href="/admin/people">Add or edit an office-bearer profile and photo</Link></li>
            <li><Link className="text-[#123b2d] underline-offset-4 hover:underline" href="/admin/units">Create a district, city or local chapter</Link></li>
            <li><a className="text-[#123b2d] underline-offset-4 hover:underline" href="/admin/directory">Download the leadership directory (CSV)</a></li>
          </ul>
        </Card>
        {recent.length > 0 && (
          <Card title="Recent activity">
            <ul className="space-y-2 text-xs text-[#52645a]">{recent.map((r) => <li key={r.id}><span className="text-[#8a806c]">{r.at.toLocaleString("en-GB", { timeZone: "Asia/Karachi", dateStyle: "medium", timeStyle: "short" })}</span> · {r.actorEmail ?? "system"} · {r.action} {r.targetId ?? ""}</li>)}</ul>
          </Card>
        )}
      </div>
    </>
  );
}
