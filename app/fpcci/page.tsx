import Image from "next/image";
import type { Metadata } from "next";
import { SectionIntro } from "@/components/section-intro";

export const metadata: Metadata = { title: "FPCCI Elections" };

const positions = [
  ["Fair", "A transparent electoral process that every FPCCI member can trust."],
  ["United", "Pakistan’s business community is strongest when it speaks with one voice."],
  ["Constructive", "Whoever the members choose, UBA will work with the elected leadership on the business community’s agenda."],
];

export default function FpcciPage() {
  return (
    <div className="container py-20">
      <SectionIntro
        eyebrow="Business institutions"
        title="FPCCI elections: one voice, a fair process."
        text="As the Federation of Pakistan Chambers of Commerce & Industry (FPCCI) heads into its elections, UBA stands for a fair, transparent process that every member can trust."
      />

      <section className="mt-14 grid overflow-hidden border border-[#e5dfd2] bg-[#123b2d] md:grid-cols-[2fr_3fr]">
        <div className="relative aspect-[4/5] bg-[#0f3226] md:aspect-auto md:min-h-[420px]">
          <Image
            src="/images/leadership/Raza Ahmed.jpg"
            alt="Asim Raza Ahmed, President, United Business Alliance"
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover object-top"
          />
        </div>
        <div className="flex flex-col justify-center p-8 md:p-12">
          <div className="eyebrow">From the President</div>
          <blockquote className="mt-5 font-serif text-2xl leading-snug text-white md:text-3xl">
            <span className="text-[#b99a55]">“</span>Pakistan’s business community is strongest when it speaks with one voice. UBA stands for fair representation, dialogue and an agenda that puts the national economy first.<span className="text-[#b99a55]">”</span>
          </blockquote>
          <div className="mt-8 border-t border-white/15 pt-5">
            <div className="font-serif text-lg text-white">Asim Raza Ahmed</div>
            <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#b99a55]">President · United Business Alliance</div>
          </div>
        </div>
      </section>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {positions.map(([title, text]) => (
          <article key={title} className="border border-[#e5dfd2] bg-white p-7">
            <div className="eyebrow">Our position</div>
            <h2 className="mt-3 font-serif text-2xl text-[#123b2d]">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-[#66736c]">{text}</p>
          </article>
        ))}
      </div>

      <div className="mt-14 max-w-3xl border-l-2 border-[#b99a55] bg-[#f2efe6] p-8 md:p-10">
        <h2 className="font-serif text-2xl text-[#123b2d]">Accuracy before advocacy.</h2>
        <p className="mt-4 text-sm leading-8 text-[#66736c]">
          Election schedules, eligibility and candidate information should be taken from official FPCCI notices. This website does not represent FPCCI and does not imply its endorsement or affiliation.
        </p>
      </div>
    </div>
  );
}
