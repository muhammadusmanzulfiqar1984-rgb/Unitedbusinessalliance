"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { and, eq, ne } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { newToken } from "@/lib/auth/password";
import { requirePermission } from "@/lib/auth/session";
import { SCOPED_ROLES, type Role } from "@/lib/auth/rbac";
import { audit } from "@/lib/audit";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const INVITE_DAYS = 7;
export type InviteState = { error?: string; link?: string; email?: string } | undefined;

async function origin() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "https";
  return `${proto}://${host}`;
}

async function issueInvite(userId: string) {
  const { token, hash } = newToken();
  await db.update(s.users).set({ inviteTokenHash: hash, inviteExpiresAt: new Date(Date.now() + INVITE_DAYS * 86_400_000) }).where(eq(s.users.id, userId));
  return `${await origin()}/admin/setup?token=${token}`;
}

function readRole(form: FormData): { role: Role; scopeUnitId: string | null; error?: string } {
  const role = str(form, "role") as Role;
  if (!s.role.enumValues.includes(role)) return { role: "viewer", scopeUnitId: null, error: "Choose a role." };
  const scopeUnitId = str(form, "scopeUnitId") || null;
  if (SCOPED_ROLES.includes(role) && !scopeUnitId) return { role, scopeUnitId, error: "This role needs a unit to manage (its scope)." };
  return { role, scopeUnitId: SCOPED_ROLES.includes(role) ? scopeUnitId : null };
}

/** Creates the account and returns a one-time link, shown once to the admin who invited them. */
export async function inviteUser(_: InviteState, form: FormData): Promise<InviteState> {
  const admin = await requirePermission("users.manage");
  const email = str(form, "email").toLowerCase();
  const name = str(form, "name");
  const { role, scopeUnitId, error } = readRole(form);
  if (!email || !name) return { error: "Enter a name and email." };
  if (error) return { error };
  const existing = await db.select({ id: s.users.id }).from(s.users).where(eq(s.users.email, email)).limit(1);
  if (existing.length) return { error: "A user with this email already exists. Use “New invite link” on their row instead." };
  const [u] = await db.insert(s.users).values({ email, name, role, scopeUnitId }).returning({ id: s.users.id });
  const link = await issueInvite(u.id);
  await audit(admin, "user.invite", "user", u.id, { email, role, scopeUnitId });
  return { link, email };
}

export async function reissueInvite(_: InviteState, form: FormData): Promise<InviteState> {
  const admin = await requirePermission("users.manage");
  const id = str(form, "id");
  const [u] = await db.select().from(s.users).where(eq(s.users.id, id)).limit(1);
  if (!u) return { error: "User not found." };
  const link = await issueInvite(id);
  await audit(admin, "user.invite_reissued", "user", id);
  return { link, email: u.email };
}

export async function updateUser(form: FormData) {
  const admin = await requirePermission("users.manage");
  const id = str(form, "id");
  const { role, scopeUnitId, error } = readRole(form);
  if (error) redirect(`/admin/users?error=${encodeURIComponent(error)}`);
  const active = form.get("active") === "on";
  if (id === admin.id && (role !== admin.role || !active)) redirect("/admin/users?error=You+cannot+change+your+own+role+or+deactivate+yourself.");
  if (role !== "super_admin" || !active) {
    const others = await db.select({ id: s.users.id }).from(s.users).where(and(eq(s.users.role, "super_admin"), eq(s.users.active, true), ne(s.users.id, id)));
    const [target] = await db.select().from(s.users).where(eq(s.users.id, id)).limit(1);
    if (target?.role === "super_admin" && !others.length) redirect("/admin/users?error=There+must+always+be+at+least+one+active+Super+Administrator.");
  }
  await db.update(s.users).set({ role, scopeUnitId, active }).where(eq(s.users.id, id));
  if (!active) await db.delete(s.sessions).where(eq(s.sessions.userId, id));
  await audit(admin, "user.update", "user", id, { role, scopeUnitId, active });
  redirect("/admin/users?msg=User+updated.");
}
