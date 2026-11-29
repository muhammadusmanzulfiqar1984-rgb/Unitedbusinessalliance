import type { Metadata } from "next";
import Image from "next/image";
import { SectionIntro } from "@/components/section-intro";
import { allianceMedia } from "@/lib/media";
import Link from "next/link";
import { SubNav, organisationNav } from "@/components/org";
import { getOrg } from "@/lib/org";

export const metadata: Metadata = { title: "Chapters" };

const members = [
  ["Regional Chambers", "Every city and province in the same conversation."],
  ["Women’s Chambers", "Equal weight in the national mandate."],
  ["Trade Associations", "Sector strength, shared purpose."],
];
const [manyChambers, industryFirst] = allianceMedia;

export const dynamic = "force-dynamic";

export default async function ChaptersPage() {
  const regions = (await getOrg()).unitsOfKind("province");
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="National presence" title="A national framework for regional business engagement." text="UBA’s chapter framework brings businesses into the Alliance across all of Pakistan’s regions." />
      <SubNav links={organisationNav} current="/chapters" />

      <section className="mt-14 grid items-center gap-10 lg:grid-cols-[2fr_3fr]">
        <div className="relative aspect-[4/5] overflow-hidden border border-[#e5dfd2]">
          <Image src={manyChambers.src} alt={manyChambers.alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
        </div>
        <div>
          <div className="eyebrow">The Alliance</div>
          <h2 className="mt-3 font-serif text-4xl leading-tight text-[#123b2d]">Many chambers. <span className="text-[#b99a55]">One mandate.</span></h2>
          <p className="mt-4 text-sm leading-7 text-[#66736c]">Regional chambers, women’s chambers and trade associations, under one Alliance.</p>
          <div className="mt-8 divide-y divide-[#e5dfd2] border-y border-[#e5dfd2]">
            {members.map(([title, text], i) => (
              <div key={title} className="flex gap-5 py-5">
                <span className="text-xs tracking-[.2em] text-[#b99a55]">0{i + 1}</span>
                <div><h3 className="font-serif text-xl text-[#123b2d]">{title}</h3><p className="mt-1 text-sm text-[#66736c]">{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <h2 className="mt-20 font-serif text-3xl text-[#123b2d]">Regional chapters</h2>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {regions.map((region, i) => (
          <Link key={region.id} href={`/chapters/provinces#${region.id}`} className="border border-[#e5dfd2] bg-white p-7 hover:border-[#b99a55]">
            <div className="eyebrow">REGION 0{i + 1}</div>
            <h3 className="mt-4 font-serif text-2xl text-[#123b2d]">{region.name}</h3>
            <p className="mt-3 text-xs leading-6 text-[#66736c]">Provincial chapter · leadership →</p>
          </Link>
        ))}
        <div className="relative min-h-[220px] overflow-hidden border border-[#e5dfd2] sm:col-span-2 lg:col-span-2">
          <Image src={industryFirst.src} alt={industryFirst.alt} fill sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover object-[50%_30%]" />
        </div>
      </div>
    </div>
  );
}
