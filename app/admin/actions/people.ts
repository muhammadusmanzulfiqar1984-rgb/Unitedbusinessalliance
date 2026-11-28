"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, isNull } from "drizzle-orm";
import { put } from "@vercel/blob";
import { db, schema as s } from "@/db";
import { Forbidden, isWithin, requirePermission, type SessionUser } from "@/lib/auth/session";
import { SCOPED_ROLES } from "@/lib/auth/rbac";
import { audit } from "@/lib/audit";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const opt = (f: FormData, k: string) => str(f, k) || null;
const refreshPublic = () => revalidatePath("/", "layout");
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_PHOTO = 5 * 1024 * 1024;

/** Scoped admins may only edit people who hold (or held) a position inside their scope, or nobody's position yet. */
async function assertPersonInScope(user: SessionUser, personId: string) {
  if (!SCOPED_ROLES.includes(user.role)) return;
  const rows = await db.select({ unitId: s.positions.unitId }).from(s.appointments)
    .innerJoin(s.positions, eq(s.positions.id, s.appointments.positionId))
    .where(eq(s.appointments.personId, personId));
  if (!rows.length) return;
  for (const r of rows) if (await isWithin(r.unitId, user.scopeUnitId!)) return;
  throw new Forbidden("Outside your scope");
}

export async function createPerson(form: FormData) {
  const user = await requirePermission("people.edit");
  const name = str(form, "name");
  if (!name) redirect("/admin/people?error=Enter+a+name.");
  const base = name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
  let id = base;
  for (let i = 2; (await db.select({ id: s.officeBearers.id }).from(s.officeBearers).where(eq(s.officeBearers.id, id))).length; i++) id = `${base}-${i}`;
  await db.insert(s.officeBearers).values({ id, name, published: false });
  await audit(user, "person.create", "office_bearer", id, { name });
  redirect(`/admin/people/${id}?msg=Profile+created.+It+stays+unpublished+until+you+publish+it.`);
}

export async function updatePerson(form: FormData) {
  const id = str(form, "id");
  const user = await requirePermission("people.edit");
  await assertPersonInScope(user, id);
  const social: Record<string, string> = {};
  for (const k of ["facebook", "linkedin", "x", "instagram", "website"]) { const v = str(form, `social_${k}`); if (v) social[k] = v; }
  const patch = {
    name: str(form, "name"), province: opt(form, "province"), district: opt(form, "district"), city: opt(form, "city"),
    organisation: opt(form, "organisation"), sector: opt(form, "sector"), biography: opt(form, "biography"),
    contactEmail: opt(form, "contactEmail"), contactPhone: opt(form, "contactPhone"), social, updatedAt: new Date(),
  };
  if (!patch.name) redirect(`/admin/people/${id}?error=Name+is+required.`);
  await db.update(s.officeBearers).set(patch).where(eq(s.officeBearers.id, id));
  await audit(user, "person.update", "office_bearer", id, { fields: Object.keys(patch) });
  refreshPublic();
  redirect(`/admin/people/${id}?msg=Profile+saved.`);
}

export async function setPublished(form: FormData) {
  const id = str(form, "id");
  const user = await requirePermission("people.publish");
  await assertPersonInScope(user, id);
  const published = str(form, "published") === "true";
  await db.update(s.officeBearers).set({ published, updatedAt: new Date() }).where(eq(s.officeBearers.id, id));
  await audit(user, published ? "person.publish" : "person.unpublish", "office_bearer", id);
  refreshPublic();
  redirect(`/admin/people/${id}?msg=${published ? "Profile+published." : "Profile+unpublished."}`);
}

/** Archive a former leader: hides the profile and ends their current appointments (history is kept). */
export async function archivePerson(form: FormData) {
  const id = str(form, "id");
  const user = await requirePermission("people.publish");
  await assertPersonInScope(user, id);
  await db.update(s.appointments).set({ endedAt: new Date(), endedReason: "Office-bearer archived" })
    .where(and(eq(s.appointments.personId, id), isNull(s.appointments.endedAt)));
  await db.update(s.officeBearers).set({ archived: true, published: false, updatedAt: new Date() }).where(eq(s.officeBearers.id, id));
  await audit(user, "person.archive", "office_bearer", id);
  refreshPublic();
  redirect(`/admin/people/${id}?msg=Archived.+Their+positions+are+now+vacant.`);
}

export async function restorePerson(form: FormData) {
  const id = str(form, "id");
  const user = await requirePermission("people.publish");
  await db.update(s.officeBearers).set({ archived: false, updatedAt: new Date() }).where(eq(s.officeBearers.id, id));
  await audit(user, "person.restore", "office_bearer", id);
  redirect(`/admin/people/${id}?msg=Restored.+Publish+the+profile+and+re-assign+positions+as+needed.`);
}

export async function uploadPhoto(form: FormData) {
  const id = str(form, "id");
  const user = await requirePermission("people.edit");
  await assertPersonInScope(user, id);
  const file = form.get("photo");
  if (!(file instanceof File) || file.size === 0) redirect(`/admin/people/${id}?error=Choose+a+photo.`);
  if (!PHOTO_TYPES.includes(file.type)) redirect(`/admin/people/${id}?error=Use+a+JPEG,+PNG+or+WebP+image.`);
  if (file.size > MAX_PHOTO) redirect(`/admin/people/${id}?error=Photo+must+be+5+MB+or+smaller.`);
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const blob = await put(`leadership/${id}.${ext}`, file, { access: "public", addRandomSuffix: true, contentType: file.type });
  await db.insert(s.media).values({ url: blob.url, pathname: blob.pathname, contentType: file.type, size: file.size, uploadedBy: user.id });
  await db.update(s.officeBearers).set({ photoUrl: blob.url, updatedAt: new Date() }).where(eq(s.officeBearers.id, id));
  await audit(user, "person.photo", "office_bearer", id, { url: blob.url });
  refreshPublic();
  redirect(`/admin/people/${id}?msg=Photo+updated.`);
}
