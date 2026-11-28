import type { Metadata } from "next";
import Link from "next/link";
import { SectionIntro } from "@/components/section-intro";
import { RoleList, SubNav, organisationNav } from "@/components/org";
import { districtChapters, geoLevels } from "@/lib/org";

export const metadata: Metadata = { title: "District Chapters" };

export default function DistrictsPage() {
  const district = geoLevels.find((l) => l.level === 5)!;
  const below = geoLevels.filter((l) => l.level > 2);
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Geographic organisation" title="District and local chapters." text="Below the provinces, UBA organises by region, division, district, city or tehsil, town or zone, and local business chapter." />
      <SubNav links={organisationNav} current="/chapters/districts" />

      <section className="mt-14 border border-[#e5dfd2] bg-white p-8">
        <div className="eyebrow">District chapters</div>
        {districtChapters.length ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{districtChapters.map((d) => <li key={d.name} className="border border-[#e5dfd2] p-4"><div className="font-serif text-lg text-[#123b2d]">{d.name}</div><div className="text-xs text-[#8a806c]">{d.province}</div></li>)}</ul>
        ) : (
          <p className="mt-3 text-sm leading-7 text-[#52645a]">District chapters are being formed. To help establish UBA in your district, <Link href="/contact" className="font-semibold text-[#8d733d] underline underline-offset-4">contact the Secretariat</Link>.</p>
        )}
        <h3 className="mt-8 font-serif text-xl text-[#123b2d]">District leadership</h3>
        <RoleList roles={district.leadership} />
      </section>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {below.filter((l) => l.level !== 5).map((l) => (
          <section key={l.level} className="border border-[#e5dfd2] bg-white p-7">
            <div className="eyebrow">Level {l.level}</div>
            <h2 className="mt-3 font-serif text-2xl text-[#123b2d]">{l.name}</h2>
            {l.note && <p className="mt-2 text-sm text-[#66736c]">{l.note}</p>}
            {l.where && <p className="mt-2 text-sm text-[#66736c]">May be established in: {l.where.join(" · ")}.</p>}
            <RoleList roles={l.leadership} />
          </section>
        ))}
      </div>
    </div>
  );
}
