"use server";
import { and, eq, gt, or } from "drizzle-orm";
import { db, schema as s } from "@/db";

export type SubmitState = { ok?: boolean; error?: string } | undefined;

const clip = (f: FormData, k: string, max: number) => String(f.get(k) ?? "").trim().slice(0, max);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+0-9][0-9\s-]{6,19}$/;

/** Public form: nominate someone (or yourself) for a post, or ask to start a chapter. */
export async function submitNomination(_: SubmitState, form: FormData): Promise<SubmitState> {
  // Hidden trap field: real visitors never fill it in.
  if (clip(form, "company_website", 200)) return { ok: true };

  const kind = clip(form, "kind", 20) === "chapter" ? "chapter" : "position";
  const name = clip(form, "name", 120);
  const phone = clip(form, "phone", 20);
  const email = clip(form, "email", 160).toLowerCase();
  const positionId = clip(form, "positionId", 200) || null;
  const chapterArea = clip(form, "chapterArea", 160) || null;

  if (name.length < 3) return { error: "Please enter a full name." };
  if (!phone && !email) return { error: "Please give a phone number or an email address so the Secretariat can reach you." };
  if (phone && !PHONE.test(phone)) return { error: "Please check the phone number." };
  if (email && !EMAIL.test(email)) return { error: "Please check the email address." };
  if (kind === "position" && !positionId) return { error: "Please choose the post." };
  if (kind === "chapter" && !chapterArea) return { error: "Please enter the city, district or market for the chapter." };

  if (positionId) {
    const [p] = await db.select({ id: s.positions.id }).from(s.positions).where(eq(s.positions.id, positionId)).limit(1);
    if (!p) return { error: "Please choose the post from the list." };
  }

  // At most 3 submissions per phone or email per hour.
  const since = new Date(Date.now() - 3_600_000);
  const who = [phone ? eq(s.nominations.phone, phone) : undefined, email ? eq(s.nominations.email, email) : undefined].filter(Boolean);
  const recent = await db.$count(s.nominations, and(gt(s.nominations.createdAt, since), or(...(who as never[]))));
  if (recent >= 3) return { error: "We have received your submissions. The Secretariat will be in touch." };

  await db.insert(s.nominations).values({
    kind, positionId: kind === "position" ? positionId : null, name, phone: phone || null, email: email || null,
    organisation: clip(form, "organisation", 160) || null, province: clip(form, "province", 60) || null,
    city: clip(form, "city", 80) || null, chapterArea, message: clip(form, "message", 2000) || null,
  });
  return { ok: true };
}
