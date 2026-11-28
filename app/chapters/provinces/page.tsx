import type { Metadata } from "next";
import { SectionIntro } from "@/components/section-intro";
import { PositionCard, PositionList, RoleList, SubNav, organisationNav } from "@/components/org";
import { chapterSecretariat, positionsIn, provinceId, provinces } from "@/lib/org";

export const metadata: Metadata = { title: "Provincial Chapters" };

export default function ProvincesPage() {
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Geographic organisation · Level 2" title="Provincial chapters." text="UBA is organised in all seven provinces and territories. Each provincial chapter has its own leadership and executive council." />
      <SubNav links={organisationNav} current="/chapters/provinces" />

      <div className="mt-14 space-y-6">
        {provinces.map((name) => {
          const list = positionsIn(provinceId(name));
          const leaders = list.filter((p) => p.holderId);
          return (
            <section key={name} id={provinceId(name)} className="scroll-mt-28 border border-[#e5dfd2] bg-white p-7 md:p-9">
              <h2 className="font-serif text-3xl text-[#123b2d]">{name}</h2>
              <div className={`mt-6 grid gap-8 ${leaders.length ? "lg:grid-cols-[260px_1fr]" : ""}`}>
                {leaders.length > 0 && <div className="space-y-5">{leaders.map((p) => <PositionCard key={p.id} position={p} />)}</div>}
                <div className="md:columns-2 md:gap-10"><PositionList positions={list.filter((p) => !p.holderId)} /></div>
              </div>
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
