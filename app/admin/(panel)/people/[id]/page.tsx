import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { desc, eq } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { requireUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/rbac";
import { fmtDate, loadUnits } from "@/lib/admin-data";
import { archivePerson, restorePerson, setPublished, updatePerson, uploadPhoto } from "../../../actions/people";
import { Button, Card, Field, Flash, Input, PageHead, StatusPill, Table, Textarea } from "@/components/admin/ui";

export const metadata = { title: "Edit profile" };

export default async function PersonPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ msg?: string; error?: string }> }) {
  const { id } = await params;
  const sp = await searchParams;
  const user = await requireUser();
  const U = await loadUnits(user);
  const [p] = await db.select().from(s.officeBearers).where(eq(s.officeBearers.id, id)).limit(1);
  if (!p) notFound();
  const appts = await db.select({ a: s.appointments, title: s.positions.title, unitId: s.positions.unitId }).from(s.appointments)
    .innerJoin(s.positions, eq(s.positions.id, s.appointments.positionId)).where(eq(s.appointments.personId, id)).orderBy(desc(s.appointments.createdAt));
  const canEdit = hasPermission(user.role, "people.edit");
  const canPublish = hasPermission(user.role, "people.publish");
  const social = p.social ?? {};

  return (
    <>
      <Link href="/admin/people" className="text-xs font-semibold uppercase tracking-[.12em] text-[#9a7d42]">← Office-bearers</Link>
      <PageHead title={p.name} sub={p.archived ? "Archived former office-bearer" : p.published ? "Published on the website" : "Not published"} action={
        <div className="flex flex-wrap gap-2">
          {p.published && !p.archived && <Link href={`/leadership/${p.id}`} target="_blank" className="border border-[#d8c89e] px-3 py-2 text-[11px] font-bold uppercase tracking-[.12em] text-[#8d733d]">View public profile ↗</Link>}
          {canPublish && !p.archived && <form action={setPublished}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="published" value={String(!p.published)} /><Button variant={p.published ? "secondary" : "primary"}>{p.published ? "Unpublish" : "Publish"}</Button></form>}
        </div>
      } />
      <Flash msg={sp.msg} error={sp.error} />

      <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
        <Card title="Photograph">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#f0eee6]">{p.photoUrl && <Image src={p.photoUrl} alt={p.name} fill sizes="280px" className="object-cover object-top" />}</div>
          {canEdit && (
            <form action={uploadPhoto} className="mt-4 space-y-3">
              <input type="hidden" name="id" value={p.id} />
              <input type="file" name="photo" accept="image/jpeg,image/png,image/webp" required className="block w-full text-xs" />
              <p className="text-[11px] text-[#8a8f88]">JPEG, PNG or WebP, up to 5 MB. Portrait (4:5) works best.</p>
              <Button type="submit" variant="secondary" className="w-full">Upload photo</Button>
            </form>
          )}
        </Card>

        <Card title="Profile">
          <form action={updatePerson} className="grid gap-4 md:grid-cols-2">
            <input type="hidden" name="id" value={p.id} />
            <Field label="Full name"><Input name="name" defaultValue={p.name} required disabled={!canEdit} /></Field>
            <Field label="Business / Organisation"><Input name="organisation" defaultValue={p.organisation ?? ""} disabled={!canEdit} /></Field>
            <Field label="Sector"><Input name="sector" defaultValue={p.sector ?? ""} disabled={!canEdit} /></Field>
            <Field label="Province"><Input name="province" defaultValue={p.province ?? ""} disabled={!canEdit} /></Field>
            <Field label="District"><Input name="district" defaultValue={p.district ?? ""} disabled={!canEdit} /></Field>
            <Field label="City"><Input name="city" defaultValue={p.city ?? ""} disabled={!canEdit} /></Field>
            <div className="md:col-span-2"><Field label="Biography"><Textarea name="biography" rows={7} defaultValue={p.biography ?? ""} disabled={!canEdit} /></Field></div>
            <Field label="Contact email (optional, shown publicly)"><Input name="contactEmail" type="email" defaultValue={p.contactEmail ?? ""} disabled={!canEdit} /></Field>
            <Field label="Contact phone (optional, shown publicly)"><Input name="contactPhone" defaultValue={p.contactPhone ?? ""} disabled={!canEdit} /></Field>
            {["facebook", "linkedin", "x", "instagram", "website"].map((k) => (
              <Field key={k} label={`${k === "x" ? "X (Twitter)" : k[0].toUpperCase() + k.slice(1)} link (optional)`}><Input name={`social_${k}`} type="url" defaultValue={social[k] ?? ""} placeholder="https://" disabled={!canEdit} /></Field>
            ))}
            {canEdit && <div className="md:col-span-2"><Button type="submit">Save profile</Button></div>}
          </form>
        </Card>
      </div>

      <h2 className="mt-10 mb-4 text-[11px] font-bold uppercase tracking-[.16em] text-[#9a7d42]">Positions and history</h2>
      {appts.length ? (
        <Table head={["Position", "Unit", "Status", "Appointed", "Ended"]}>
          {appts.map(({ a, title, unitId }) => (
            <tr key={a.id}>
              <td className="px-4 py-3"><Link className="underline-offset-4 hover:underline" href={`/admin/positions/${encodeURIComponent(a.positionId)}`}>{title}</Link></td>
              <td className="px-4 py-3 text-xs text-[#66736c]">{U.path(unitId)}</td>
              <td className="px-4 py-3"><StatusPill status={a.endedAt ? "archived" : a.status} /></td>
              <td className="px-4 py-3 text-xs">{fmtDate(a.appointedOn)}</td>
              <td className="px-4 py-3 text-xs">{a.endedAt ? fmtDate(a.endedAt) : "Current"}</td>
            </tr>
          ))}
        </Table>
      ) : <p className="text-sm text-[#66736c]">Not appointed to any position. Assign one from <Link href="/admin/positions?show=vacant" className="underline">Positions</Link>.</p>}

      {canPublish && (
        <Card title="Archive" className="mt-10">
          {p.archived ? (
            <form action={restorePerson} className="flex items-center gap-4"><input type="hidden" name="id" value={p.id} /><p className="flex-1 text-sm text-[#66736c]">This person is archived as a former office-bearer.</p><Button variant="secondary">Restore</Button></form>
          ) : (
            <form action={archivePerson} className="flex flex-wrap items-center gap-4"><input type="hidden" name="id" value={p.id} /><p className="flex-1 text-sm text-[#66736c]">Archiving hides this profile and makes all their current positions vacant. Their appointment history is kept.</p><Button variant="danger">Archive former leader</Button></form>
          )}
        </Card>
      )}
    </>
  );
}
