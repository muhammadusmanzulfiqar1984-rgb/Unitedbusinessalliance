import { redirect } from "next/navigation";
import { desc } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { requireUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/rbac";
import { PageHead, Table } from "@/components/admin/ui";

export const metadata = { title: "Audit log" };

export default async function AuditPage() {
  const user = await requireUser();
  if (!hasPermission(user.role, "audit.read")) redirect("/admin");
  const rows = await db.select().from(s.auditLogs).orderBy(desc(s.auditLogs.at)).limit(500);
  return (
    <>
      <PageHead title="Audit log" sub="Every sign-in and every change made in the admin panel. Entries cannot be edited or deleted. Latest 500 shown; times are Pakistan time." />
      <Table head={["When", "Who", "Action", "Target", "Details"]}>
        {rows.map((r) => (
          <tr key={r.id}>
            <td className="whitespace-nowrap px-4 py-3 text-xs">{r.at.toLocaleString("en-GB", { timeZone: "Asia/Karachi", dateStyle: "medium", timeStyle: "short" })}</td>
            <td className="px-4 py-3 text-xs">{r.actorEmail ?? "—"}</td>
            <td className="px-4 py-3 font-mono text-xs">{r.action}</td>
            <td className="px-4 py-3 text-xs">{r.targetType}{r.targetId ? ` · ${r.targetId}` : ""}</td>
            <td className="max-w-md truncate px-4 py-3 font-mono text-[11px] text-[#66736c]">{Object.keys(r.detail).length ? JSON.stringify(r.detail) : ""}</td>
          </tr>
        ))}
      </Table>
    </>
  );
}
