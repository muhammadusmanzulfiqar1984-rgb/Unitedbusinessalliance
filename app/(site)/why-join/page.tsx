import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Factory, Globe2, Landmark, Lightbulb, Scale, Sprout, Users } from "lucide-react";
import { SectionIntro } from "@/components/section-intro";

export const metadata: Metadata = { title: "Why Join UBA", description: "What United Business Alliance offers traders, industrialists, SMEs, exporters, women, youth and professionals." };

const benefits = [
  { icon: Landmark, title: "Representation that reaches the table", text: "UBA advocates for the legitimate rights and interests of business before government departments, regulators, chambers and national institutions." },
  { icon: Scale, title: "Fair tax and simpler rules", text: "A fair, transparent and predictable tax system, simpler procedures and fewer unnecessary compliance burdens." },
  { icon: Factory, title: "Industry, trade and investment", text: "Work on industrial growth, exports, supply chains, energy cost and the investment climate." },
  { icon: Building2, title: "A home for SMEs", text: "Better access to finance, markets, technology, skills and institutional support for small and medium enterprises." },
  { icon: Lightbulb, title: "Policy research and dialogue", text: "Evidence-based proposals on taxation, trade, industry, energy and finance, developed with members." },
  { icon: Globe2, title: "International connections", text: "Links with international business communities, delegations and overseas Pakistani business." },
  { icon: Users, title: "A national network", text: "Provincial, district, city and local chapters, plus thirty sectoral wings, connecting you with peers across Pakistan." },
  { icon: Sprout, title: "Room for the next generation", text: "Leadership and opportunities for women entrepreneurs, young business leaders and professionals." },
];

const audiences = ["Traders and retailers", "Industrialists and manufacturers", "Exporters and importers", "Small and medium enterprises", "Start-ups and entrepreneurs", "Women in business", "Young business leaders", "Professionals and experts", "Chambers and trade associations", "Overseas Pakistani business"];

export default function WhyJoinPage() {
  return (
    <div>
      <section className="bg-[#0b2a20] py-20 text-white">
        <div className="container max-w-4xl">
          <div className="eyebrow">Why join UBA</div>
          <h1 className="mt-6 font-serif text-5xl leading-tight md:text-6xl">One voice is heard.<br /><span className="text-[#d9c184]">Many scattered voices are not.</span></h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-8 text-white/75">United Business Alliance brings businesses of every size, sector and region onto one platform, so the concerns of the business community are represented with dignity, authority and purpose.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/membership" className="solid-button">Become a member</Link>
            <Link href="/manifesto" className="border border-[#d9c184]/60 px-5 py-3 text-[11px] font-bold uppercase tracking-[.12em] text-[#d9c184] hover:bg-white/5">Read the manifesto</Link>
          </div>
        </div>
      </section>

      <div className="container py-20">
        <SectionIntro eyebrow="What UBA does for members" title="A platform that works for business." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, text }) => (
            <article key={title} className="border border-[#e5dfd2] bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d8c89e] text-[#9a7d42]"><Icon size={20} /></div>
              <h2 className="mt-5 font-serif text-xl leading-snug text-[#123b2d]">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-[#66736c]">{text}</p>
            </article>
          ))}
        </div>

        <section className="mt-20 grid gap-10 border border-[#e5dfd2] bg-[#f8f6f0] p-8 md:grid-cols-[1fr_1.3fr] md:p-12">
          <div>
            <div className="eyebrow">Who UBA is for</div>
            <h2 className="mt-3 font-serif text-3xl text-[#123b2d]">Every business, every region.</h2>
            <p className="mt-4 text-sm leading-7 text-[#66736c]">Eight membership categories cover companies, institutions, businesses, SMEs, professionals, associates and overseas members.</p>
            <Link href="/membership" className="mt-6 inline-block text-[11px] font-bold uppercase tracking-[.14em] text-[#8d733d] hover:underline">Membership categories →</Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">{audiences.map((a) => <li key={a} className="flex items-center gap-3 border-b border-[#e5dfd2] pb-3 text-sm text-[#33463c]"><span className="h-1.5 w-1.5 rounded-full bg-[#b99a55]" />{a}</li>)}</ul>
        </section>

        <section className="mt-16 grid gap-5 md:grid-cols-3">
          {[["Become a member", "Join UBA in the category that fits your business.", "/membership"], ["Lead a portfolio", "Nominate yourself or a respected business leader.", "/nominate"], ["Start a chapter", "Bring UBA to your district, city or market.", "/start-a-chapter"]].map(([t, d, href]) => (
            <Link key={href} href={href} className="group border border-[#e5dfd2] bg-white p-7 hover:border-[#b99a55]">
              <h3 className="font-serif text-2xl text-[#123b2d]">{t}</h3>
              <p className="mt-2 text-sm text-[#66736c]">{d}</p>
              <span className="mt-5 inline-block text-[11px] font-bold uppercase tracking-[.14em] text-[#8d733d] group-hover:underline">Go →</span>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
