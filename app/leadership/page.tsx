import type { Metadata } from "next";
import Link from "next/link";
import { SectionIntro } from "@/components/section-intro";
import { MediaGrid } from "@/components/media-grid";
import { PositionCard, PositionList, SubNav, leadershipNav } from "@/components/org";
import { leaderMedia } from "@/lib/media";
import { positionLabel, positionsIn, provinceId, provinces } from "@/lib/org";

export const metadata: Metadata = { title: "Leadership" };

export default function LeadershipPage() {
  const national = positionsIn("national");
  const [chairman, president, svc] = national;
  const evcs = national.filter((p) => p.title.startsWith("Executive Vice Chairman"));
  const vcs = national.filter((p) => p.title.startsWith("Vice Chairman"));
  const provincialChairs = provinces.map((p) => positionsIn(provinceId(p))[0]);
  const filledProvincial = provincialChairs.filter((p) => p?.holderId);

  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Governance" title="Leadership and accountability." text="The national office-bearers of United Business Alliance. Positions not yet filled are shown as vacant." />
      <SubNav links={leadershipNav} current="/leadership" />

      <section className="mt-14 grid gap-5 sm:grid-cols-2">
        <PositionCard position={chairman} size="lg" />
        <PositionCard position={president} size="lg" />
      </section>

      <section className="mt-16">
        <div className="eyebrow">Principal deputy to the President</div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><PositionCard position={svc} /></div>
      </section>

      <section className="mt-16">
        <div className="eyebrow">Executive Vice Chairmen</div>
        <h2 className="mt-3 font-serif text-3xl text-[#123b2d]">National portfolios</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{evcs.map((p) => <PositionCard key={p.id} position={p} />)}</div>
      </section>

      <section className="mt-16">
        <div className="eyebrow">Vice Chairmen</div>
        <h2 className="mt-3 font-serif text-3xl text-[#123b2d]">National Vice Chairmen</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{vcs.filter((p) => p.holderId).map((p) => <PositionCard key={p.id} position={p} />)}</div>
        <div className="mt-8 border border-[#e5dfd2] bg-white p-6 md:p-8">
          <h3 className="font-serif text-xl text-[#123b2d]">Vice Chairman portfolios</h3>
          <div className="mt-4 md:columns-2 md:gap-10"><PositionList positions={vcs.filter((p) => !p.holderId)} /></div>
        </div>
      </section>

      {filledProvincial.length > 0 && (
        <section className="mt-16">
          <div className="eyebrow">Provincial leadership</div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{filledProvincial.map((p) => <PositionCard key={p.id} position={{ ...p, title: positionLabel(p) }} />)}</div>
          <Link href="/chapters/provinces" className="mt-6 inline-block text-xs font-bold uppercase tracking-[.1em] text-[#8d733d]">All provincial chapters →</Link>
        </section>
      )}

      <section className="mt-20">
        <div className="eyebrow">In their words</div>
        <h2 className="mt-3 mb-8 font-serif text-3xl text-[#123b2d]">Messages from the leadership.</h2>
        <MediaGrid items={leaderMedia} columns={4} />
      </section>

      <p className="mt-8 max-w-4xl text-xs leading-6 text-[#7a817b]">Pakistan Business Forum (PBF) is a separate organisation.</p>
    </div>
  );
}
