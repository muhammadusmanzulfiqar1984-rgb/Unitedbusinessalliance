import Link from "next/link";
import { redirect } from "next/navigation";
import { desc } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { requireUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/rbac";
import { fmtDate, loadUnits } from "@/lib/admin-data";
import { reviewNomination } from "../../actions/nominations";
import { Button, Flash, PageHead, Select, StatusPill } from "@/components/admin/ui";

export const metadata = { title: "Nominations" };
const STATUS: [string, string][] = [["new", "New"], ["reviewing", "Reviewing"], ["accepted", "Accepted"], ["declined", "Declined"]];

export default async function NominationsPage({ searchParams }: { searchParams: Promise<{ msg?: string; error?: string; status?: string; kind?: string }> }) {
  const sp = await searchParams;
  const user = await requireUser();
  if (!hasPermission(user.role, "leadership.read")) redirect("/admin");
  const U = await loadUnits(user);
  const [rows, positions] = await Promise.all([
    db.select().from(s.nominations).orderBy(desc(s.nominations.createdAt)).limit(500),
    db.select({ id: s.positions.id, title: s.positions.title, unitId: s.positions.unitId }).from(s.positions),
  ]);
  const pos = new Map(positions.map((p) => [p.id, p]));
  const canManage = hasPermission(user.role, "leadership.manage");
  const list = rows.filter((n) => {
    const p = n.positionId ? pos.get(n.positionId) : undefined;
    if (U.scoped && !(p && U.inScope(p.unitId))) return false;
    return (!sp.status || n.status === sp.status) && (!sp.kind || n.kind === sp.kind);
  });
  return (
    <>
      <PageHead title="Nominations & chapter requests" sub="Submitted through the website’s Nominate and Start a chapter pages. Accepting a nomination does not appoint anyone: open the post and appoint the person when the decision is made." />
      <Flash msg={sp.msg} error={sp.error} />
      <form className="mb-6 flex flex-wrap items-end gap-3">
        <div className="w-44"><Select name="kind" defaultValue={sp.kind ?? ""} options={[["", "All types"], ["position", "Nominations"], ["chapter", "Chapter requests"]]} aria-label="Type" /></div>
        <div className="w-44"><Select name="status" defaultValue={sp.status ?? ""} options={[["", "All statuses"], ...STATUS]} aria-label="Status" /></div>
        <Button type="submit" variant="secondary">Filter</Button>
      </form>
      {!list.length && <p className="text-sm text-[#66736c]">Nothing yet. Submissions from the website appear here.</p>}
      <div className="space-y-4">
        {list.map((n) => {
          const p = n.positionId ? pos.get(n.positionId) : undefined;
          return (
            <article key={n.id} className="border border-[#e5dfd2] bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[.14em] text-[#9a7d42]">{n.kind === "chapter" ? `Chapter request · ${n.chapterArea}` : p ? `${p.title} · ${U.path(p.unitId)}` : "Nomination"}</div>
                  <h2 className="mt-1 font-serif text-xl text-[#123b2d]">{n.name}{n.organisation ? <span className="text-sm text-[#66736c]"> · {n.organisation}</span> : null}</h2>
                  <div className="mt-1 text-xs text-[#52645a]">{[n.phone, n.email, n.city, n.province].filter(Boolean).join(" · ")}</div>
                </div>
                <div className="text-right"><StatusPill status={n.status} /><div className="mt-1 text-[11px] text-[#8a806c]">{fmtDate(n.createdAt)}</div></div>
              </div>
              {n.message && <p className="mt-3 whitespace-pre-line text-sm leading-6 text-[#33463c]">{n.message}</p>}
              {canManage && (
                <form action={reviewNomination} className="mt-4 flex flex-wrap items-end gap-3 border-t border-[#efe9dc] pt-4">
                  <input type="hidden" name="id" value={n.id} />
                  <div className="w-40"><Select name="status" defaultValue={n.status} options={STATUS} aria-label="Status" /></div>
                  <input name="reviewNote" defaultValue={n.reviewNote ?? ""} placeholder="Internal note" className="min-w-56 flex-1 border border-[#d9d2c2] px-3 py-2.5 text-sm" />
                  <Button type="submit" variant="secondary">Save</Button>
                  {p && <Link href={`/admin/positions/${encodeURIComponent(p.id)}`} className="text-[11px] font-bold uppercase tracking-[.12em] text-[#8d733d]">Open post →</Link>}
                </form>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
