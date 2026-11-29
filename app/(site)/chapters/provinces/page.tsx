import type { Metadata } from "next";
import { SectionIntro } from "@/components/section-intro";
import { PositionCard, PositionList, RoleList, SubNav, organisationNav } from "@/components/org";
import { getOrg } from "@/lib/org";
import { chapterSecretariat } from "@/lib/org-framework";

export const metadata: Metadata = { title: "Provincial Chapters" };
export const dynamic = "force-dynamic";

export default async function ProvincesPage() {
  const org = await getOrg();
  const provinces = org.unitsOfKind("province");
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Geographic organisation · Level 2" title="Provincial chapters." text={`UBA is organised in all ${provinces.length} provinces and territories. Each provincial chapter has its own leadership and executive council.`} />
      <SubNav links={organisationNav} current="/chapters/provinces" />

      <div className="mt-14 space-y-6">
        {provinces.map((prov) => {
          const list = org.positionsIn(prov.id);
          const leaders = list.filter((p) => p.holderId);
          const subChapters = org.units.filter((u) => u.parent === prov.id);
          return (
            <section key={prov.id} id={prov.id} className="scroll-mt-28 border border-[#e5dfd2] bg-white p-7 md:p-9">
              <h2 className="font-serif text-3xl text-[#123b2d]">{prov.name}</h2>
              <div className={`mt-6 grid gap-8 ${leaders.length ? "lg:grid-cols-[260px_1fr]" : ""}`}>
                {leaders.length > 0 && <div className="space-y-5">{leaders.map((p) => <PositionCard key={p.id} position={p} person={org.personById(p.holderId)} />)}</div>}
                <div className="md:columns-2 md:gap-10"><PositionList positions={list.filter((p) => !p.holderId)} org={org} /></div>
              </div>
              {subChapters.length > 0 && (
                <p className="mt-6 text-sm text-[#52645a]"><span className="eyebrow mr-3">Chapters</span>{subChapters.map((u) => u.name).join(" · ")}</p>
              )}
            </section>
          );
        })}
      </div>

      <section className="mt-14 border border-[#e5dfd2] bg-[#f2efe6] p-7">
        <div className="eyebrow">Chapter secretariat</div>
        <p className="mt-2 text-sm text-[#52645a]">Every established chapter maintains a General Secretary’s Office:</p>
        <RoleList roles={chapterSecretariat} />
      </section>
    </div>
  );
}
