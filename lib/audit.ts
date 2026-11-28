import "server-only";
import { db, schema as s } from "@/db";
import type { SessionUser } from "./auth/session";

/** Append-only audit trail. Nothing in the app updates or deletes audit rows. */
export async function audit(user: SessionUser | null, action: string, targetType: string, targetId: string | null, detail: Record<string, unknown> = {}) {
  await db.insert(s.auditLogs).values({ actorId: user?.id ?? null, actorEmail: user?.email ?? null, action, targetType, targetId, detail });
}
