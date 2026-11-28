import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionIntro } from "@/components/section-intro";
import { MediaGrid } from "@/components/media-grid";
import { allianceMedia, leaderMedia } from "@/lib/media";

export const metadata: Metadata = { title: "Organisational Structure" };

const levels = [
  ["01", "Founding Council", "Collective founding and governance authority, subject to the adopted constitution."],
  ["02", "National Executive Leadership", "Chairman · President · Senior Vice Chairman · Vice Chairmen · Secretary General"],
  ["03", "National Secretariat", "Secretariat coordination · Finance · Communications · Policy and research"],
  ["04", "Regional Chapters", "Punjab · Sindh · Khyber Pakhtunkhwa · Balochistan · ICT · Gilgit-Baltistan · AJK"],
  ["05", "Sectoral & Member Representation", "Business enterprises · Industry · Exporters · SMEs · Chambers and trade associations"],
];
const delivery = allianceMedia[3];
const leadershipVoices = [leaderMedia[0], leaderMedia[3], leaderMedia[5]];

export default function StructurePage() {
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Governance framework" title="A clear national structure. Accountable at every level." text="UBA’s organisational framework, from the Founding Council and national leadership to regional chapters and member representation, governed by its constitution." />

      <div className="mt-16 grid items-start gap-12 lg:grid-cols-[3fr_2fr]">
        <div>
          {levels.map(([number, title, desc], i) => (
            <div key={number}>
              <div className={(i === 0 ? "bg-[#123b2d] text-white border-[#b99a55]" : i === 1 ? "bg-[#f2efe6] border-[#d8c89e]" : "bg-white border-[#e5dfd2]") + " border p-7 text-center"}>
                <div className="eyebrow">LEVEL {number}</div>
                <h2 className={"mt-3 font-serif text-2xl " + (i === 0 ? "text-white" : "text-[#123b2d]")}>{title}</h2>
                <p className={"mt-3 text-xs leading-6 " + (i === 0 ? "text-white/65" : "text-[#66736c]")}>{desc}</p>
              </div>
              {i < levels.length - 1 && <div className="mx-auto h-7 w-px bg-[#b99a55]" />}
            </div>
          ))}
        </div>
        <div className="relative aspect-[4/5] overflow-hidden border border-[#e5dfd2] lg:sticky lg:top-28">
          <Image src={delivery.src} alt={delivery.alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
        </div>
      </div>

      <section className="mt-20">
        <div className="eyebrow">National executive leadership</div>
        <h2 className="mt-3 mb-8 font-serif text-3xl text-[#123b2d]">The voices leading the Alliance.</h2>
        <MediaGrid items={leadershipVoices} />
        <Link href="/leadership" className="mt-8 inline-block text-xs font-bold uppercase tracking-[.1em] text-[#8d733d]">Meet the full leadership →</Link>
      </section>
    </div>
  );
}
