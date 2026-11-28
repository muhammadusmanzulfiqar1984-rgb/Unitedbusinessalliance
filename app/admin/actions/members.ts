"use server";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { requirePermission } from "@/lib/auth/session";
import { audit } from "@/lib/audit";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const opt = (f: FormData, k: string) => str(f, k) || null;
const STATUSES = s.memberStatus.enumValues;

function fields(form: FormData) {
  const status = str(form, "status") as (typeof STATUSES)[number];
  return {
    name: str(form, "name"), organisation: opt(form, "organisation"), categoryId: str(form, "categoryId"),
    status: STATUSES.includes(status) ? status : "applied",
    email: opt(form, "email"), phone: opt(form, "phone"), province: opt(form, "province"), city: opt(form, "city"),
    sector: opt(form, "sector"), chapterId: opt(form, "chapterId"), notes: opt(form, "notes"), joinedOn: opt(form, "joinedOn"),
  };
}

export async function createMember(form: FormData) {
  const user = await requirePermission("members.manage");
  const data = fields(form);
  if (!data.name || !data.categoryId) redirect("/admin/members?error=Enter+a+name+and+category.");
  const [row] = await db.insert(s.members).values(data).returning({ id: s.members.id });
  await audit(user, "member.create", "member", row.id, { name: data.name, categoryId: data.categoryId });
  redirect(`/admin/members/${row.id}?msg=Member+added.`);
}

export async function updateMember(form: FormData) {
  const user = await requirePermission("members.manage");
  const id = str(form, "id");
  const data = fields(form);
  if (!data.name) redirect(`/admin/members/${id}?error=Name+is+required.`);
  await db.update(s.members).set({ ...data, updatedAt: new Date() }).where(eq(s.members.id, id));
  await audit(user, "member.update", "member", id, { status: data.status, categoryId: data.categoryId });
  redirect(`/admin/members/${id}?msg=Member+saved.`);
}
