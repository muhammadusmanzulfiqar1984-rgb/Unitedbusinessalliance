import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Mail, Phone } from "lucide-react";
import { SectionIntro } from "@/components/section-intro";
import { MediaGrid } from "@/components/media-grid";
import { PositionCard, SubNav, leadershipNav } from "@/components/org";
import { leaderMedia } from "@/lib/media";
import { CONTACT } from "@/lib/contact";
import { getOrg, type Position } from "@/lib/org";

export const metadata: Metadata = { title: "Leadership" };
export const dynamic = "force-dynamic";

export default async function LeadershipPage() {
  const org = await getOrg();
  const national = org.positionsIn("national");
  const provincial = org.unitsOfKind("province").flatMap((u) => org.positionsIn(u.id));

  // Core leadership: every filled post, one card per person (their highest post), in order of rank.
  const filled = [...national, ...provincial].filter((p) => p.holderId);
  const seen = new Map<string, { position: Position; others: string[] }>();
  for (const p of filled) {
    const entry = seen.get(p.holderId!);
    if (entry) entry.others.push(org.positionLabel(p));
    else seen.set(p.holderId!, { position: { ...p, title: org.positionLabel(p) }, others: [] });
  }
  const core = [...seen.values()];
  const [top, rest] = [core.slice(0, 2), core.slice(2)];

  // National portfolios still open for nomination.
  const open = national.filter((p) => !p.holderId && (p.title.startsWith("Executive Vice Chairman") || p.title.startsWith("Vice Chairman")));
  const evc = open.filter((p) => p.title.startsWith("Executive"));
  const vc = open.filter((p) => !p.title.startsWith("Executive"));
  const sgFilled = org.positionsIn("secretariat").find((p) => p.title === "Secretary General" && p.holderId);

  const Portfolio = ({ p }: { p: Position }) => (
    <article className="flex w-full flex-col border border-[#e5dfd2] bg-white p-5 transition hover:border-[#b99a55]">
      <div className="text-[10px] font-semibold uppercase tracking-[.16em] text-[#9a7d42]">{p.title.split(" — ")[0]}</div>
      <h3 className="mt-2 font-serif text-lg leading-snug text-[#123b2d]">{p.title.split(" — ")[1] ?? p.title}</h3>
      {p.responsibilities[0] && <p className="mt-2 text-xs leading-5 text-[#66736c]">{p.responsibilities[0]}</p>}
      <Link href={`/nominate?position=${encodeURIComponent(p.id)}`} className="mt-auto pt-4 text-[10px] font-bold uppercase tracking-[.14em] text-[#8d733d] hover:underline">Nominations open →</Link>
    </article>
  );

  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Governance" title="Leadership and accountability." text="The office-bearers leading United Business Alliance, and the national portfolios now open for nomination." />
      <SubNav links={leadershipNav} current="/leadership" />

      <section className="mt-14">
        <div className="eyebrow">Core leadership</div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {top.map(({ position, others }) => <PositionCard key={position.id} position={position} person={org.personById(position.holderId)} size="lg" also={others.join(" · ") || undefined} />)}
        </div>
        {rest.length > 0 && (
          <div className="mt-5 flex flex-wrap justify-center gap-5">
            {rest.map(({ position, others }) => (
              <div key={position.id} className="w-full sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-60px)/4)]">
                <PositionCard position={position} person={org.personById(position.holderId)} also={others.join(" · ") || undefined} />
              </div>
            ))}
          </div>
        )}
      </section>

      {!sgFilled && (
        <section className="mt-16 grid gap-8 border border-[#e5dfd2] bg-[#123b2d] p-8 text-white md:grid-cols-[1.2fr_1fr] md:p-10">
          <div>
            <div className="eyebrow">Office of the Secretary General</div>
            <h2 className="mt-3 font-serif text-3xl">National Secretariat</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">The Secretariat is UBA’s administrative centre. It coordinates the national departments, chapters and membership, and is the first point of contact for members, media and institutions.</p>
            <Link href="/leadership/secretariat" className="mt-6 inline-block text-[11px] font-bold uppercase tracking-[.14em] text-[#d9c184] hover:underline">About the Secretariat →</Link>
          </div>
          <ul className="space-y-4 self-center text-sm text-white/85">
            <li className="flex gap-3"><Building2 size={17} className="mt-0.5 shrink-0 text-[#d9c184]" /><span><span className="block text-[10px] uppercase tracking-[.16em] text-white/50">{CONTACT.officeLabel}</span>{CONTACT.address}</span></li>
            <li className="flex gap-3"><Phone size={17} className="mt-0.5 shrink-0 text-[#d9c184]" /><a href={CONTACT.phoneHref} className="hover:text-[#d9c184]">{CONTACT.phone}</a></li>
            <li className="flex gap-3"><Mail size={17} className="mt-0.5 shrink-0 text-[#d9c184]" /><a href={`mailto:${CONTACT.email}`} className="hover:text-[#d9c184]">{CONTACT.email}</a></li>
          </ul>
        </section>
      )}

      {open.length > 0 && (
        <section className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="eyebrow">National portfolios</div>
              <h2 className="mt-3 font-serif text-3xl text-[#123b2d]">Building the national team.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#66736c]">UBA is appointing leaders to its national portfolios. Business leaders with experience in these areas are invited to put themselves forward, or to nominate someone.</p>
            </div>
            <Link href="/nominate" className="solid-button">Nominate</Link>
          </div>
          {evc.length > 0 && (
            <>
              <h3 className="mt-10 mb-4 text-[11px] font-bold uppercase tracking-[.16em] text-[#8a806c]">Executive Vice Chairmen</h3>
              <div className="flex flex-wrap justify-center gap-4">{evc.map((p) => <div key={p.id} className="flex w-full sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-48px)/4)]"><Portfolio p={p} /></div>)}</div>
            </>
          )}
          {vc.length > 0 && (
            <>
              <h3 className="mt-10 mb-4 text-[11px] font-bold uppercase tracking-[.16em] text-[#8a806c]">Vice Chairmen</h3>
              <div className="flex flex-wrap justify-center gap-4">{vc.map((p) => <div key={p.id} className="flex w-full sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-48px)/4)]"><Portfolio p={p} /></div>)}</div>
            </>
          )}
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
