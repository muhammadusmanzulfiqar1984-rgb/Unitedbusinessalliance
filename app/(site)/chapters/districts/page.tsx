import type { Metadata } from "next";
import Link from "next/link";
import { SectionIntro } from "@/components/section-intro";
import { PositionList, RoleList, SubNav, organisationNav } from "@/components/org";
import { getOrg, type UnitKind } from "@/lib/org";
import { geoLevels } from "@/lib/org-framework";

export const metadata: Metadata = { title: "District Chapters" };
export const dynamic = "force-dynamic";

const localKinds: UnitKind[] = ["region", "division", "district", "city", "town", "local"];

export default async function DistrictsPage() {
  const org = await getOrg();
  const district = geoLevels.find((l) => l.level === 5)!;
  const established = org.units.filter((u) => localKinds.includes(u.kind));
  const provinceOf = (id?: string): string | undefined => {
    const u = id ? org.unitById(id) : undefined;
    return !u ? undefined : u.kind === "province" ? u.name : provinceOf(u.parent);
  };
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Geographic organisation" title="District and local chapters." text="Below the provinces, UBA organises by region, division, district, city or tehsil, town or zone, and local business chapter." />
      <SubNav links={organisationNav} current="/chapters/districts" />

      <section className="mt-14 border border-[#e5dfd2] bg-white p-8">
        <div className="eyebrow">Established chapters</div>
        {established.length ? (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {established.map((u) => (
              <article key={u.id} id={u.id} className="scroll-mt-28 border border-[#e5dfd2] p-6">
                <div className="text-[10px] font-semibold uppercase tracking-[.16em] text-[#a8916a]">{u.kind} chapter · {provinceOf(u.parent) ?? ""}</div>
                <h3 className="mt-2 font-serif text-xl text-[#123b2d]">{u.name}</h3>
                <div className="mt-3"><PositionList positions={org.positionsIn(u.id)} org={org} /></div>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm leading-7 text-[#52645a]">District chapters are being formed. To help establish UBA in your district, <Link href="/contact" className="font-semibold text-[#8d733d] underline underline-offset-4">contact the Secretariat</Link>.</p>
        )}
        <h3 className="mt-8 font-serif text-xl text-[#123b2d]">District leadership</h3>
        <RoleList roles={district.leadership} />
      </section>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {geoLevels.filter((l) => l.level > 2 && l.level !== 5).map((l) => (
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
