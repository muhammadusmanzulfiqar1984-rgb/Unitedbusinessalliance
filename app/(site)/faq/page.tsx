import type { Metadata } from "next";
import Link from "next/link";
import { SectionIntro } from "@/components/section-intro";
import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = { title: "FAQ", description: "Frequently asked questions about United Business Alliance." };

const a = "text-[#8d733d] underline underline-offset-4";
const faqs: [string, React.ReactNode][] = [
  ["What is United Business Alliance?", <>An independent national platform that brings Pakistan’s business community together: traders, industrialists, exporters, SMEs, entrepreneurs, women and young business leaders, and professionals. Its purpose is set out in the <Link className={a} href="/manifesto">manifesto</Link>.</>],
  ["Who leads UBA?", <>UBA is led by its Chairman, Mian Muhammad Usman, and President, Asim Raza Ahmed, with the national office-bearers shown on the <Link className={a} href="/leadership">Leadership</Link> page. The full hierarchy is on the <Link className={a} href="/organization/structure">organisational structure</Link> page.</>],
  ["Is UBA part of FPCCI or any chamber?", <>No. UBA is an independent organisation and does not represent FPCCI or any chamber or association. It supports fair and transparent elections in all of the business community’s institutions and will work with whoever the members elect. See <Link className={a} href="/elections">UBA’s position on elections</Link>.</>],
  ["Is UBA connected to Pakistan Business Forum (PBF)?", <>No. Pakistan Business Forum is a separate organisation.</>],
  ["Who can join?", <>Companies, chambers and trade associations, business owners, SMEs, professionals, associates and overseas Pakistani businesspeople. There are eight <Link className={a} href="/membership">membership categories</Link>.</>],
  ["How do I apply for membership?", <>Write to {CONTACT.email}, call {CONTACT.phone}, or use the <Link className={a} href="/contact">contact form</Link> with the subject “Membership information”. The Secretariat will share eligibility, documentation and fee details.</>],
  ["How are office-bearers appointed?", <>Appointments are made under UBA’s constitution. Anyone can <Link className={a} href="/nominate">nominate</Link> a business leader, or themselves, for an open post; the Secretariat reviews every nomination.</>],
  ["Can I start UBA in my city or market?", <>Yes. UBA forms chapters in districts, cities, markets and industrial estates. See <Link className={a} href="/start-a-chapter">Start a chapter</Link>.</>],
  ["What are the sectoral wings?", <>Thirty wings represent specific sectors, from traders and exporters to textile, IT, energy and women entrepreneurs. See <Link className={a} href="/wings">Sectoral wings</Link>.</>],
  ["How can the media contact UBA?", <>Call {CONTACT.phone} or write to {CONTACT.email}. Official statements are published in the <Link className={a} href="/news">Newsroom</Link>.</>],
];

export default function FaqPage() {
  return (
    <div className="container max-w-4xl py-20">
      <SectionIntro eyebrow="Help" title="Frequently asked questions." />
      <div className="mt-12 divide-y divide-[#e5dfd2] border-y border-[#e5dfd2]">
        {faqs.map(([q, ans]) => (
          <details key={q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-xl text-[#123b2d] [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#d8c89e] text-[#9a7d42] transition group-open:rotate-45">+</span>
            </summary>
            <div className="mt-3 max-w-3xl text-[15px] leading-8 text-[#52645a]">{ans}</div>
          </details>
        ))}
      </div>
      <p className="mt-10 text-sm text-[#66736c]">Another question? <Link className={a} href="/contact">Contact the Secretariat</Link>.</p>
    </div>
  );
}
