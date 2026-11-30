"use server";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema as s } from "@/db";
import { requirePermission } from "@/lib/auth/session";
import { audit } from "@/lib/audit";

const STATUSES = s.nominationStatus.enumValues;

export async function reviewNomination(form: FormData) {
  const id = String(form.get("id") ?? "");
  const [n] = await db.select().from(s.nominations).where(eq(s.nominations.id, id)).limit(1);
  if (!n) redirect("/admin/nominations?error=Not+found.");
  let unitId: string | undefined;
  if (n.positionId) {
    const [p] = await db.select({ unitId: s.positions.unitId }).from(s.positions).where(eq(s.positions.id, n.positionId)).limit(1);
    unitId = p?.unitId;
  }
  const user = await requirePermission("leadership.manage", unitId);
  const status = String(form.get("status")) as (typeof STATUSES)[number];
  if (!STATUSES.includes(status)) redirect("/admin/nominations?error=Invalid+status.");
  const reviewNote = String(form.get("reviewNote") ?? "").trim().slice(0, 1000) || null;
  await db.update(s.nominations).set({ status, reviewNote, reviewedBy: user.id, updatedAt: new Date() }).where(eq(s.nominations.id, id));
  await audit(user, "nomination.review", "nomination", id, { status });
  redirect("/admin/nominations?msg=Saved.");
}
