import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { and, eq, gt, lt } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { newToken, sha256 } from "./password";
import { hasPermission, SCOPED_ROLES, type Permission } from "./rbac";

const COOKIE = "uba_admin_session";
const TTL_MS = 1000 * 60 * 60 * 8; // 8 hours

export type SessionUser = typeof s.users.$inferSelect;

export async function createSession(userId: string) {
  const { token, hash } = newToken();
  const expiresAt = new Date(Date.now() + TTL_MS);
  await db.insert(s.sessions).values({ id: hash, userId, expiresAt });
  await db.delete(s.sessions).where(lt(s.sessions.expiresAt, new Date()));
  (await cookies()).set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", expires: expiresAt });
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await db.delete(s.sessions).where(eq(s.sessions.id, sha256(token)));
  jar.delete(COOKIE);
}

export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const rows = await db
    .select({ user: s.users })
    .from(s.sessions)
    .innerJoin(s.users, eq(s.users.id, s.sessions.userId))
    .where(and(eq(s.sessions.id, sha256(token)), gt(s.sessions.expiresAt, new Date())))
    .limit(1);
  const user = rows[0]?.user;
  return user && user.active ? user : null;
});

/** For admin pages: signed-in user or redirect to login. */
export async function requireUser(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  return user;
}

export class Forbidden extends Error {}

/** Every server action calls this. Throws unless the user holds the permission (and, for scoped roles, the unit is inside their scope). */
export async function requirePermission(permission: Permission, unitId?: string | null): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) throw new Forbidden("Not signed in");
  if (!hasPermission(user.role, permission)) throw new Forbidden("Not permitted");
  if (SCOPED_ROLES.includes(user.role) && permission !== "leadership.read" && permission !== "people.read") {
    if (!user.scopeUnitId) throw new Forbidden("No scope assigned");
    if (unitId !== undefined && !(await isWithin(unitId, user.scopeUnitId))) throw new Forbidden("Outside your scope");
  }
  return user;
}

/** True if unit is the scope unit or one of its descendants. */
export async function isWithin(unitId: string | null, scopeUnitId: string): Promise<boolean> {
  if (!unitId) return false;
  const units = await db.select({ id: s.orgUnits.id, parentId: s.orgUnits.parentId }).from(s.orgUnits);
  const parent = new Map(units.map((u) => [u.id, u.parentId]));
  for (let cur: string | null | undefined = unitId, i = 0; cur && i < 50; cur = parent.get(cur), i++) if (cur === scopeUnitId) return true;
  return false;
}

export function canAct(user: SessionUser, permission: Permission) {
  return hasPermission(user.role, permission);
}
