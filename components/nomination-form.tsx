"use client";
import { useActionState } from "react";
import { submitNomination } from "@/app/(site)/actions/nominations";

const field = "mt-2 w-full border border-[#ddd6c7] bg-[#fbfaf7] px-4 py-3 text-sm outline-none focus:border-[#b99a55]";
const label = "block text-xs font-semibold tracking-wide text-[#405349]";
const PROVINCES = ["Punjab", "Sindh", "Khyber Pakhtunkhwa", "Balochistan", "Islamabad Capital Territory", "Gilgit-Baltistan", "Azad Jammu & Kashmir", "Overseas"];

export type PositionGroup = { group: string; options: [string, string][] };

export function NominationForm({ kind, groups = [], preselect }: { kind: "position" | "chapter"; groups?: PositionGroup[]; preselect?: string }) {
  const [state, action, pending] = useActionState(submitNomination, undefined);
  if (state?.ok) {
    return (
      <div role="status" className="border-l-2 border-[#b99a55] bg-[#f2efe6] p-6 text-[#2c4237]">
        <p className="font-serif text-2xl text-[#123b2d]">Thank you.</p>
        <p className="mt-2 text-sm leading-7">{kind === "chapter" ? "Your request to start a chapter has reached the Secretariat." : "Your nomination has reached the Secretariat."} We will contact you on the details you gave.</p>
      </div>
    );
  }
  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="kind" value={kind} />
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden"><label>Company website<input name="company_website" tabIndex={-1} autoComplete="off" /></label></div>
      {state?.error && <p role="alert" className="border-l-2 border-[#a33a26] bg-[#fbefec] px-4 py-3 text-sm text-[#7d2b1c]">{state.error}</p>}

      {kind === "position" ? (
        <label className={label}>Post
          <select name="positionId" required defaultValue={preselect ?? ""} className={field}>
            <option value="" disabled>Choose a post</option>
            {groups.map((g) => <optgroup key={g.group} label={g.group}>{g.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</optgroup>)}
          </select>
        </label>
      ) : (
        <label className={label}>City, district or market for the chapter<input name="chapterArea" required maxLength={160} className={field} placeholder="e.g. Faisalabad, or Shah Alam Market Lahore" /></label>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>{kind === "position" ? "Name of nominee" : "Your name"}<input name="name" required maxLength={120} autoComplete="name" className={field} /></label>
        <label className={label}>Business / Organisation<input name="organisation" maxLength={160} autoComplete="organization" className={field} /></label>
        <label className={label}>Phone / WhatsApp<input name="phone" type="tel" maxLength={20} autoComplete="tel" className={field} placeholder="03xx-xxxxxxx" /></label>
        <label className={label}>Email<input name="email" type="email" maxLength={160} autoComplete="email" className={field} /></label>
        <label className={label}>Province
          <select name="province" defaultValue="" className={field}><option value="">Choose</option>{PROVINCES.map((p) => <option key={p}>{p}</option>)}</select>
        </label>
        <label className={label}>City<input name="city" maxLength={80} autoComplete="address-level2" className={field} /></label>
      </div>
      <label className={label}>{kind === "position" ? "Why this person? Experience and role in the business community" : "Tell us about the businesses and people ready to form the chapter"}<textarea name="message" rows={5} maxLength={2000} className={field} /></label>
      <p className="text-[11px] leading-5 text-[#7a847e]">Give a phone number or email so the Secretariat can reach you. Submissions are reviewed by UBA; see our <a href="/privacy" className="underline">Privacy Policy</a>.</p>
      <button type="submit" disabled={pending} className="solid-button">{pending ? "Sending…" : kind === "position" ? "Submit nomination" : "Send request"}</button>
    </form>
  );
}
