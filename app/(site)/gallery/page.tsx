import type { Metadata } from "next";
import { SectionIntro } from "@/components/section-intro";
import { MediaGrid } from "@/components/media-grid";
import { allianceMedia, fpcciMedia, launchMedia, leaderMedia, storyMedia } from "@/lib/media";

export const metadata: Metadata = { title: "Gallery" };

const sections = [
  { id: "launch", eyebrow: "The launch", title: "We filled the gap.", text: "The series that introduced United Business Alliance: a voice for the business community that is its own.", items: launchMedia, columns: 5 as const, square: true },
  { id: "journey", eyebrow: "Our story", title: "The road to the Alliance.", text: "Moments from the Chairman’s years in the business community, from BMP’s first FPCCI campaign to the Senate.", items: storyMedia, columns: 4 as const },
  { id: "leadership", eyebrow: "Leadership", title: "Messages from the leadership.", text: "The Chairman, President and Vice Chairmen of United Business Alliance in their own words.", items: leaderMedia, columns: 4 as const },
  { id: "fpcci", eyebrow: "FPCCI elections 2026–2028", title: "One voice, a fair process.", text: "UBA’s campaign for fair, transparent FPCCI elections.", items: fpcciMedia, columns: 4 as const },
  { id: "alliance", eyebrow: "The Alliance", title: "What we stand for.", text: "Industry, chambers and associations, and leadership that delivers.", items: allianceMedia, columns: 4 as const },
];

export default function GalleryPage() {
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Gallery" title="A record of engagement and institutional work." text="Photographs, leadership messages and campaign material from United Business Alliance. Select any image to view it in full." />
      <nav className="mt-10 flex flex-wrap gap-3" aria-label="Gallery sections">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="border border-[#d8c89e] px-4 py-2 text-[11px] font-semibold uppercase tracking-[.14em] text-[#8d733d] hover:bg-[#f2efe6]">{s.eyebrow}</a>
        ))}
      </nav>
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="mt-20 scroll-mt-28">
          <div className="eyebrow">{s.eyebrow}</div>
          <h2 className="mt-3 font-serif text-3xl text-[#123b2d]">{s.title}</h2>
          <p className="mt-3 mb-8 max-w-2xl text-sm leading-7 text-[#66736c]">{s.text}</p>
          <MediaGrid items={s.items} columns={s.columns} square={"square" in s && s.square} />
        </section>
      ))}
    </div>
  );
}
