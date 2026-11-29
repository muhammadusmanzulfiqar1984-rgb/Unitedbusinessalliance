import Image from "next/image";
import Link from "next/link";

/**
 * Message from the Chairman. Every line here is Mian Muhammad Usman's own
 * published wording (UBA Facebook posts, November 2026); nothing is paraphrased.
 */
const lines = [
  "The business community is strongest when it stands together and speaks with one voice.",
  "Fair institutions are not a courtesy. They are the foundation of confidence and growth.",
  "Trade will belong to those who modernise it, with discipline, technology and a long view.",
];

export function ChairmanMessage() {
  return (
    <section className="bg-[#0b2a20] text-white">
      <div className="container grid items-center gap-12 py-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden border border-[#b99a55]/40">
          <Image src="/images/leadership/Mian-Muhammad-Usman-bw.jpg" alt="Mian Muhammad Usman, Chairman, United Business Alliance" fill sizes="(max-width: 1024px) 90vw, 40vw" className="object-cover object-top" />
        </div>
        <div>
          <div className="eyebrow">Message from the Chairman</div>
          <div className="gold-rule mt-5" />
          <p className="mt-8 font-serif text-4xl leading-tight md:text-5xl">We filled the gap.<br /><span className="text-[#d9c184]">The business community now has a voice that is its own.</span></p>
          <div className="mt-8 space-y-4 border-l-2 border-[#b99a55] pl-6">
            {lines.map((l) => <p key={l} className="font-serif text-lg leading-snug text-white/85">“{l}”</p>)}
          </div>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-white/15 pt-6">
            <div>
              <div className="font-serif text-xl">Mian Muhammad Usman</div>
              <div className="mt-1 text-[11px] uppercase tracking-[.2em] text-[#d9c184]">Chairman · United Business Alliance</div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/leadership/mian-muhammad-usman" className="border border-[#d9c184]/60 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[.12em] text-[#d9c184] hover:bg-white/5">Chairman’s profile</Link>
              <Link href="/manifesto" className="bg-[#b99a55] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[.12em] text-[#17251f] hover:bg-[#d0b575]">Read the manifesto</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
