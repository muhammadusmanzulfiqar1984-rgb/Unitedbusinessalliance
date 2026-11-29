import type { Metadata } from "next";
import Link from "next/link";
import { SectionIntro } from "@/components/section-intro";
import { PositionCard, PositionList, SubNav, leadershipNav } from "@/components/org";
import { getOrg } from "@/lib/org";

export const metadata: Metadata = { title: "National Secretariat" };
export const dynamic = "force-dynamic";

export default async function SecretariatPage() {
  const org = await getOrg();
  const all = org.positionsIn("secretariat");
  const heads = all.filter((p) => p.title === "Secretary General" || p.title === "Additional Secretary General");
  const asg = all.find((p) => p.title === "Additional Secretary General");
  const rest = all.filter((p) => !heads.includes(p));
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Administration" title="National Secretariat." text={org.unitById("secretariat")?.summary} />
      <SubNav links={leadershipNav} current="/leadership/secretariat" />

      <section className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {heads.map((p) => <PositionCard key={p.id} position={p} person={org.personById(p.holderId)} />)}
        {asg && asg.responsibilities.length > 0 && (
          <div className="border border-[#e5dfd2] bg-[#f2efe6] p-7">
            <div className="eyebrow">Additional Secretary General</div>
            <ul className="mt-4 space-y-2 text-sm text-[#52645a]">{asg.responsibilities.map((r) => <li key={r}>— {r}</li>)}</ul>
          </div>
        )}
      </section>

      {rest.length > 0 && (
        <section className="mt-16 border border-[#e5dfd2] bg-white p-8">
          <div className="eyebrow">Deputy Secretary Generals</div>
          <div className="mt-4 md:columns-2 md:gap-10"><PositionList positions={rest} org={org} /></div>
        </section>
      )}

      <section className="mt-10 border border-[#e5dfd2] bg-white p-8">
        <div className="eyebrow">Secretary General’s Office</div>
        <p className="mt-3 text-sm leading-7 text-[#52645a]">Additional Secretary General · Deputy Secretary Generals · National Secretaries · Directors · Administrative Officers · Secretariat Staff</p>
        <Link href="/departments" className="mt-5 inline-block text-xs font-bold uppercase tracking-[.1em] text-[#8d733d]">The national departments →</Link>
      </section>
    </div>
  );
}
