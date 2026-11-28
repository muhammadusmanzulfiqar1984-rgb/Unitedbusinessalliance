import type { Metadata } from "next";
import Link from "next/link";
import { mission, vision } from "@/lib/manifesto";

export const metadata: Metadata = { title: "Manifesto", description: "One Vision. One Voice. A Stronger Business Community. The manifesto of United Business Alliance." };

const intro = [
  "Business is not merely the pursuit of profit. It is the foundation of employment, prosperity, investment, innovation, national progress and economic independence.",
  "The strength of a nation is reflected in the strength of its traders, industrialists, entrepreneurs, investors, manufacturers, exporters, professionals and institutions. When the business community stands united, its voice becomes stronger, its interests are better represented, and its contribution to national development becomes greater.",
  "The United Business Alliance (UBA) is founded upon the principle that the business community deserves a united, independent, credible and forward-looking platform—one that brings together diverse sectors, regions, generations and commercial interests under a common vision.",
  "We believe that unity must be organised, representation must be meaningful, leadership must be responsible, and advocacy must produce results.",
];


const principles = [
  ["Unity", "Bringing together businesses of every size, sector, region and background."],
  ["Representation", "Ensuring that the concerns and aspirations of the business community are represented at every relevant forum."],
  ["Integrity", "Promoting transparency, ethical conduct, accountability and responsible leadership."],
  ["Independence", "Maintaining an independent institutional identity and the freedom to advocate for the legitimate interests of business."],
  ["Merit", "Recognising leadership, experience, contribution, competence and commitment."],
  ["Inclusivity", "Giving representation to traders, industrialists, SMEs, entrepreneurs, women in business, youth, professionals and overseas Pakistani business communities."],
  ["National Interest", "Advancing commercial interests while contributing to Pakistan's economic strength and prosperity."],
];

const commitments = [
  ["A United Business Community", "We shall work towards bringing traders, manufacturers, industrialists, exporters, importers, entrepreneurs, investors, SMEs and professionals onto one common platform, overcoming divisions of sector, geography and personal interest."],
  ["Strong and Effective Representation", "We shall advocate for the legitimate rights and interests of the business community before government departments, regulatory authorities, chambers, trade bodies and national institutions."],
  ["Pro-Business Economic Policies", "We shall promote policies that encourage investment, economic growth, industrial expansion, commercial stability, exports, productivity and employment."],
  ["Taxation and Regulatory Reform", "We shall advocate for a fair, transparent, predictable and rational taxation system, simplified regulatory procedures, reduced unnecessary compliance burdens and an environment in which businesses can operate with confidence."],
  ["Trade, Industry and Investment", "We shall encourage industrial development, domestic investment, international trade, export growth, manufacturing, supply-chain development and the expansion of Pakistan's commercial capabilities."],
  ["Small and Medium Enterprises", "We recognise SMEs as the backbone of Pakistan's economy. UBA shall work towards greater access to finance, markets, technology, skills, business opportunities and institutional support for small and medium enterprises."],
  ["Entrepreneurship and Innovation", "We shall support entrepreneurs, startups, emerging businesses, digital enterprises and the next generation of business leaders."],
  ["Women in Business", "We shall promote meaningful participation, representation, leadership and commercial opportunities for women entrepreneurs and business professionals."],
  ["Youth and Future Leadership", "We shall encourage young entrepreneurs, professionals and future business leaders to participate in national economic affairs and organisational leadership."],
  ["Agriculture and Agro-Industry", "We shall promote the integration of agriculture, food processing, agro-industries, rural enterprise, value addition, modern technology and agricultural trade into Pakistan's economic growth."],
  ["International Trade and Global Connectivity", "We shall strengthen international business relationships, encourage foreign investment, promote Pakistani products and enterprises globally, and build meaningful relationships with international business organisations."],
  ["Institutional Reform and Good Governance", "We shall support effective institutions, transparent governance, accountability, merit-based leadership, professional administration and constructive institutional engagement."],
  ["Business Dignity and Protection", "We shall stand for the dignity, security, legitimate rights and fair treatment of the business community and advocate against unjust practices, arbitrary decisions and unnecessary obstacles to lawful enterprise."],
  ["Economic Dialogue and Policy Research", "We shall develop constructive dialogue, research, proposals and practical recommendations on taxation, trade, industry, investment, employment, energy, finance and economic development."],
  ["A National Organisational Network", "We shall establish and strengthen UBA's organisational presence across provinces, divisions, districts, cities, business sectors and local chapters—ensuring that national representation is rooted in genuine local participation."],
];

const leadership = [
  "We believe leadership is a responsibility, not a privilege.",
  "The Chairman shall provide the highest institutional leadership, strategic direction and constitutional oversight of the Alliance.",
  "The President shall lead the national executive, coordinate organisational affairs and translate the Alliance's vision into action.",
  "The National Executive Council, Secretariat, provincial leadership, sectoral wings, committees and local chapters shall function within a clear institutional framework founded upon responsibility, discipline, consultation and accountability.",
  "UBA shall be built not around individuals alone, but around an enduring institution.",
];

const promise = ["We shall listen before we speak.", "We shall represent before we claim.", "We shall organise before we demand.", "We shall advocate with reason, negotiate with dignity, and act with determination."];

export default function ManifestoPage() {
  return (
    <article>
      <header className="bg-[#0b2a20] py-20 text-white">
        <div className="container max-w-4xl">
          <div className="eyebrow">Manifesto · United Business Alliance (UBA)</div>
          <h1 className="mt-6 font-serif text-5xl leading-tight md:text-6xl">One Vision. One Voice.<br /><span className="text-[#d9c184]">A Stronger Business Community.</span></h1>
          <div className="mt-10 space-y-5 text-[17px] leading-8 text-white/75">{intro.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </header>

      <div className="container max-w-5xl py-20">
        <section className="grid gap-6 md:grid-cols-2">
          <div className="border border-[#e5dfd2] bg-white p-8"><div className="eyebrow">Our vision</div><p className="mt-4 font-serif text-xl leading-snug text-[#123b2d]">{vision}</p></div>
          <div className="border border-[#e5dfd2] bg-white p-8"><div className="eyebrow">Our mission</div><p className="mt-4 font-serif text-xl leading-snug text-[#123b2d]">{mission}</p></div>
        </section>

        <section className="mt-20">
          <div className="eyebrow">Our principles</div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map(([t, d]) => <div key={t} className="border border-[#e5dfd2] bg-[#f8f6f0] p-6"><h2 className="font-serif text-xl text-[#123b2d]">{t}</h2><p className="mt-2 text-sm leading-6 text-[#5d6c64]">{d}</p></div>)}
          </div>
        </section>

        <section className="mt-20">
          <div className="eyebrow">Our commitment</div>
          <ol className="mt-6 divide-y divide-[#e5dfd2] border-y border-[#e5dfd2]">
            {commitments.map(([t, d], i) => (
              <li key={t} className="grid gap-2 py-6 md:grid-cols-[60px_260px_1fr] md:gap-6">
                <span className="font-serif text-2xl text-[#b99a55]">{i + 1}.</span>
                <h3 className="font-serif text-xl text-[#123b2d]">{t}</h3>
                <p className="text-sm leading-7 text-[#5d6c64]">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-20 grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <div><div className="eyebrow">Our leadership philosophy</div><p className="mt-4 font-serif text-3xl leading-tight text-[#123b2d]">Leadership is a responsibility, not a privilege.</p></div>
          <div className="space-y-4 text-sm leading-7 text-[#52645a]">{leadership.map((p) => <p key={p}>{p}</p>)}<Link href="/organization/structure" className="inline-block pt-2 text-xs font-bold uppercase tracking-[.1em] text-[#8d733d]">See the organisational structure →</Link></div>
        </section>
      </div>

      <section className="bg-[#123b2d] py-20 text-white">
        <div className="container max-w-4xl">
          <div className="eyebrow">Our promise</div>
          <div className="mt-6 space-y-2 font-serif text-3xl leading-snug">{promise.map((p) => <p key={p}>{p}</p>)}</div>
          <p className="mt-8 max-w-3xl text-[17px] leading-8 text-white/75">We shall seek constructive engagement rather than confrontation for its own sake; solutions rather than slogans; unity rather than division; and measurable progress rather than empty promises.</p>
          <p className="mt-4 max-w-3xl text-[17px] leading-8 text-white/75">We believe that a stronger business community creates a stronger economy—and a stronger economy creates a stronger Pakistan.</p>
          <div className="mt-12 border-t border-white/15 pt-8">
            <div className="font-serif text-2xl">United Business Alliance</div>
            <div className="mt-2 text-[#d9c184]">One Vision. One Voice. A Stronger Business Community.</div>
            <div className="mt-1 text-sm italic text-white/60">United in purpose. Strong in representation. Committed to prosperity.</div>
          </div>
        </div>
      </section>
    </article>
  );
}
