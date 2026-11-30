import type { Metadata } from "next";
import Link from "next/link";
import { SectionIntro } from "@/components/section-intro";
import { RoleList, SubNav, organisationNav } from "@/components/org";
import { filled, getOrg } from "@/lib/org";
import { wingLeadership } from "@/lib/org-framework";

export const metadata: Metadata = { title: "Sectoral Wings" };
export const dynamic = "force-dynamic";

export default async function WingsPage() {
  const org = await getOrg();
  const total = org.unitsOfKind("wing").length;
  let n = 0;
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Sectoral representation" title="National sectoral wings." text={`${total} wings represent specific industries and business sectors. Each wing has its own leadership and executive structure.`} />
      <SubNav links={organisationNav} current="/wings" />

      <section className="mt-12 border border-[#e5dfd2] bg-[#f2efe6] p-7">
        <div className="eyebrow">Leadership of each national wing</div>
        <RoleList roles={wingLeadership} />
      </section>

      {org.wingGroups.map((g) => (
        <section key={g.group} className="mt-14">
          <h2 className="font-serif text-3xl text-[#123b2d]">{g.group}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {g.wings.map((w) => {
              n += 1;
              const leaders = filled(org.positionsIn(w.id));
              const lead = leaders[0];
              return (
                <article key={w.id} id={w.id} className="scroll-mt-28 flex flex-col border border-[#e5dfd2] bg-white p-6">
                  <div className="text-xs tracking-[.2em] text-[#b99a55]">{String(n).padStart(2, "0")}</div>
                  <h3 className="mt-3 font-serif text-xl text-[#123b2d]">{w.name}</h3>
                  {w.summary && <p className="mt-2 text-xs leading-5 text-[#66736c]">{w.summary}</p>}
                  {lead ? (
                    <p className="mt-2 text-xs text-[#52645a]">{lead.title}: <Link href={`/leadership/${lead.holderId}`} className="font-semibold text-[#123b2d]">{org.personById(lead.holderId)?.name}</Link>{leaders.length > 1 ? ` + ${leaders.length - 1} more` : ""}</p>
                  ) : (
                    <Link href={`/nominate?position=${encodeURIComponent(org.positionsIn(w.id)[0]?.id ?? "")}`} className="mt-3 inline-block text-[10px] font-bold uppercase tracking-[.14em] text-[#8d733d] hover:underline">Lead this wing →</Link>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
