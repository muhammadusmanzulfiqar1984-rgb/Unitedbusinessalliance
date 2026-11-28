import type { Metadata } from "next";
import { SectionIntro } from "@/components/section-intro";
import { RoleList, SubNav, organisationNav } from "@/components/org";
import { filled, positionsIn, wingGroups, wingId, wingLeadership } from "@/lib/org";

export const metadata: Metadata = { title: "Sectoral Wings" };

export default function WingsPage() {
  let n = 0;
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Sectoral representation" title="National sectoral wings." text="Thirty wings represent specific industries and business sectors. Each wing has its own leadership and executive structure." />
      <SubNav links={organisationNav} current="/wings" />

      <section className="mt-12 border border-[#e5dfd2] bg-[#f2efe6] p-7">
        <div className="eyebrow">Leadership of each national wing</div>
        <RoleList roles={wingLeadership} />
      </section>

      {wingGroups.map((g) => (
        <section key={g.group} className="mt-14">
          <h2 className="font-serif text-3xl text-[#123b2d]">{g.group}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {g.wings.map((w) => {
              n += 1;
              const leaders = filled(positionsIn(wingId(w)));
              return (
                <article key={w} id={wingId(w)} className="scroll-mt-28 border border-[#e5dfd2] bg-white p-6">
                  <div className="text-xs tracking-[.2em] text-[#b99a55]">{String(n).padStart(2, "0")}</div>
                  <h3 className="mt-3 font-serif text-xl text-[#123b2d]">{w} Wing</h3>
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-[.16em] text-[#a8916a]">{leaders.length ? `${leaders.length} office-bearer${leaders.length > 1 ? "s" : ""}` : "National President — position vacant"}</p>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
