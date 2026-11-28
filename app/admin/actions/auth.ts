"use server";
import { redirect } from "next/navigation";
import { and, eq, gt } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { hashPassword, MIN_PASSWORD_LENGTH, sha256, verifyPassword } from "@/lib/auth/password";
import { createSession, destroySession, getCurrentUser } from "@/lib/auth/session";
import { audit } from "@/lib/audit";

export type FormState = { error?: string } | undefined;

const MAX_FAILS = 5;
const LOCK_MINUTES = 15;
const GENERIC = "Email or password is incorrect.";

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { error: GENERIC };

  const [user] = await db.select().from(s.users).where(eq(s.users.email, email)).limit(1);
  const ok = await verifyPassword(password, user?.passwordHash);

  if (!user || !user.active) return { error: GENERIC };
  if (user.lockedUntil && user.lockedUntil > new Date()) {
    return { error: `Too many failed attempts. Try again after ${user.lockedUntil.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" })} (Pakistan time).` };
  }
  if (!ok) {
    const fails = user.failedLogins + 1;
    await db.update(s.users).set({ failedLogins: fails, lockedUntil: fails >= MAX_FAILS ? new Date(Date.now() + LOCK_MINUTES * 60_000) : null }).where(eq(s.users.id, user.id));
    await audit(null, "auth.login_failed", "user", user.id, { email });
    return { error: GENERIC };
  }

  await db.update(s.users).set({ failedLogins: 0, lockedUntil: null, lastLoginAt: new Date() }).where(eq(s.users.id, user.id));
  await createSession(user.id);
  await audit(user, "auth.login", "user", user.id);
  redirect("/admin");
}

export async function acceptInvite(_: FormState, form: FormData): Promise<FormState> {
  const token = String(form.get("token") ?? "");
  const password = String(form.get("password") ?? "");
  const confirm = String(form.get("confirm") ?? "");
  if (password.length < MIN_PASSWORD_LENGTH) return { error: `Use at least ${MIN_PASSWORD_LENGTH} characters.` };
  if (password !== confirm) return { error: "The two passwords do not match." };

  const [user] = await db.select().from(s.users)
    .where(and(eq(s.users.inviteTokenHash, sha256(token)), gt(s.users.inviteExpiresAt, new Date()))).limit(1);
  if (!user) return { error: "This invitation link is invalid or has expired. Ask an administrator for a new one." };

  await db.update(s.users).set({ passwordHash: await hashPassword(password), inviteTokenHash: null, inviteExpiresAt: null, failedLogins: 0, lockedUntil: null }).where(eq(s.users.id, user.id));
  await audit(user, "auth.invite_accepted", "user", user.id);
  await createSession(user.id);
  redirect("/admin");
}

export async function logout() {
  const user = await getCurrentUser();
  await destroySession();
  if (user) await audit(user, "auth.logout", "user", user.id);
  redirect("/admin/login");
}
