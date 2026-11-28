import type { Metadata } from "next";
import Link from "next/link";
import { SectionIntro } from "@/components/section-intro";
import { PositionCard, PositionList, SubNav, leadershipNav } from "@/components/org";
import { positionsIn, unitById } from "@/lib/org";

export const metadata: Metadata = { title: "National Secretariat" };

export default function SecretariatPage() {
  const all = positionsIn("secretariat");
  const [sg, asg] = all;
  const dsgs = all.filter((p) => p.title.startsWith("Deputy Secretary General"));
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Administration" title="National Secretariat." text={unitById("secretariat")?.summary} />
      <SubNav links={leadershipNav} current="/leadership/secretariat" />

      <section className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <PositionCard position={sg} />
        <PositionCard position={asg} />
        <div className="border border-[#e5dfd2] bg-[#f2efe6] p-7">
          <div className="eyebrow">Additional Secretary General</div>
          <ul className="mt-4 space-y-2 text-sm text-[#52645a]">{asg.responsibilities?.map((r) => <li key={r}>— {r}</li>)}</ul>
        </div>
      </section>

      <section className="mt-16 border border-[#e5dfd2] bg-white p-8">
        <div className="eyebrow">Deputy Secretary Generals</div>
        <div className="mt-4 md:columns-2 md:gap-10"><PositionList positions={dsgs} /></div>
      </section>

      <section className="mt-10 border border-[#e5dfd2] bg-white p-8">
        <div className="eyebrow">Secretary General’s Office</div>
        <p className="mt-3 text-sm leading-7 text-[#52645a]">Additional Secretary General · Deputy Secretary Generals · National Secretaries · Directors · Administrative Officers · Secretariat Staff</p>
        <Link href="/departments" className="mt-5 inline-block text-xs font-bold uppercase tracking-[.1em] text-[#8d733d]">The 15 national departments →</Link>
      </section>
    </div>
  );
}
