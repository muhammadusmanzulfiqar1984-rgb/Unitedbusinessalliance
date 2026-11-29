import Link from "next/link";
import type { ReactNode } from "react";

export const LEGAL_UPDATED = "30 November 2026";

export function LegalPage({ eyebrow, title, intro, sections, current }: { eyebrow: string; title: string; intro: ReactNode; sections: [string, ReactNode][]; current: string }) {
  const nav: [string, string][] = [["/privacy", "Privacy Policy"], ["/cookies", "Cookie Policy"], ["/terms", "Terms of Use"]];
  return (
    <article className="container max-w-4xl py-20">
      <div className="eyebrow">{eyebrow}</div>
      <div className="gold-rule mt-5" />
      <h1 className="section-title mt-6">{title}</h1>
      <p className="mt-3 text-xs uppercase tracking-[.14em] text-[#8a806c]">Last updated {LEGAL_UPDATED}</p>
      <nav className="mt-8 flex flex-wrap gap-2" aria-label="Legal pages">
        {nav.map(([href, l]) => <Link key={href} href={href} aria-current={href === current ? "page" : undefined} className={`border px-4 py-2 text-[11px] font-semibold uppercase tracking-[.14em] ${href === current ? "border-[#123b2d] bg-[#123b2d] text-white" : "border-[#d8c89e] text-[#8d733d] hover:bg-[#f2efe6]"}`}>{l}</Link>)}
      </nav>
      <div className="mt-10 text-[15px] leading-8 text-[#52645a]">{intro}</div>
      <ol className="mt-10 space-y-10">
        {sections.map(([h, body], i) => (
          <li key={h} id={h.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="scroll-mt-28 border-t border-[#e5dfd2] pt-8">
            <h2 className="font-serif text-2xl text-[#123b2d]"><span className="mr-3 text-[#b99a55]">{i + 1}.</span>{h}</h2>
            <div className="legal-body mt-4 space-y-4 text-[15px] leading-8 text-[#52645a]">{body}</div>
          </li>
        ))}
      </ol>
    </article>
  );
}

/** Simple table for listing cookies or data. */
export function LegalTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto border border-[#e5dfd2]">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-[#f8f6f0] text-[10px] uppercase tracking-[.14em] text-[#8a806c]"><tr>{head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-[#efe9dc] bg-white">{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="px-4 py-3 align-top">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
