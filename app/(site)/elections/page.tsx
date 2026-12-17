import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SectionIntro } from "@/components/section-intro";
import { MediaGrid } from "@/components/media-grid";
import { fivePriorities, fpcciMedia } from "@/lib/media";
import { ELECTION_SOURCE, MILESTONES, UBA_CANDIDATES, UBA_ELECTION_POINTS, UBA_HEADLINE } from "@/lib/election";

export const metadata: Metadata = { title: "Elections", description: "United Business Alliance’s position on elections in the business community’s institutions: chambers, associations and federations." };

const principles = [
  ["Fair", "Every election in the business community’s institutions should follow a transparent process that every member can trust."],
  ["Member-owned", "Chambers and associations belong to their members. Their role in any election is to represent those members, fully and fairly."],
  ["Present", "Elections stay credible when every eligible member takes part. UBA encourages members to be present on election day."],
  ["Constructive", "Whoever the members choose, UBA will respect the result and work with the elected leadership on the business community’s agenda."],
];

const bodies = [
  ["Federation of Pakistan Chambers of Commerce & Industry", "The apex federation of chambers and trade associations."],
  ["Chambers of commerce & industry", "City and regional chambers across Pakistan."],
  ["Women’s chambers", "Chambers representing women entrepreneurs."],
  ["Small chambers", "Chambers serving smaller cities and towns."],
  ["Trade associations", "Sector and product associations representing their industries."],
  ["Market and trader bodies", "Associations of traders in markets and bazaars."],
];

export default function ElectionsPage() {
  return (
    <div className="container py-20">
      <SectionIntro
        eyebrow="Business institutions"
        title="Elections in the business community: one voice, a fair process."
        text="Chambers of commerce, trade associations and federations are the business community’s own institutions. UBA stands for fair, transparent elections in all of them, and for working with whoever the members elect."
      />

      <section className="mt-14 grid overflow-hidden border border-[#e5dfd2] bg-[#123b2d] md:grid-cols-[2fr_3fr]">
        <div className="relative aspect-[4/5] bg-[#0f3226] md:aspect-auto md:min-h-[420px]">
          <Image src="/images/leadership/Mian-Muhammad-Usman-bw.jpg" alt="Mian Muhammad Usman, Chairman, United Business Alliance" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover object-top" />
        </div>
        <div className="flex flex-col justify-center p-8 md:p-12">
          <div className="eyebrow">From the Chairman</div>
          <blockquote className="mt-5 font-serif text-2xl leading-snug text-white md:text-3xl">
            <span className="text-[#b99a55]">“</span>The business community deserves leadership that earns its vote. UBA enters these elections with a bold candidate, a clear agenda and one aim: an FPCCI that works for every member.<span className="text-[#b99a55]">”</span>
          </blockquote>
          <div className="mt-8 border-t border-white/15 pt-5">
            <div className="font-serif text-lg text-white">Mian Muhammad Usman</div>
            <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#b99a55]">Chairman · United Business Alliance</div>
          </div>
        </div>
      </section>

      <section id="result" className="mt-14 grid scroll-mt-32 items-center gap-10 border border-[#e5dfd2] bg-white p-6 md:grid-cols-[2fr_3fr] md:p-10">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden border-2 border-[#b99a55]">
          <Image src="/images/elections/ayesha-farooqui-elected-vp-women.jpg" alt="Congratulations Ayesha Farooqui, Vice President (Women), FPCCI" fill sizes="(max-width: 768px) 100vw, 420px" className="object-cover" priority />
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[.2em] text-[#c8102e]">FPCCI elections 2027–2028 · Result</div>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-[#123b2d] md:text-5xl">Ayesha Farooqui elected Vice President (Women), FPCCI.</h2>
          <p className="mt-5 max-w-xl text-[15px] leading-7 text-[#52645a]">In United Business Alliance’s first election, its candidate Ayesha Farooqui won the seat of Vice President (Women) by 14 votes. UBA thanks every voter and the women’s chambers across Pakistan, and congratulates all winners.</p>
        </div>
      </section>

      <section id="fpcci" className="mt-14 scroll-mt-32">
        <div className="relative overflow-hidden bg-[#06180f] text-white">
          <video className="absolute inset-0 h-full w-full object-cover opacity-35" autoPlay muted loop playsInline preload="metadata" poster="/images/elections/ayesha-women/video-poster.jpg" aria-hidden>
            <source src="/videos/campaign-loop.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(217,193,132,.28),transparent_55%),linear-gradient(90deg,#06180f_10%,rgba(6,24,15,.55)_60%,rgba(6,24,15,.85))]" />
          <div className="relative grid gap-10 p-8 md:p-14 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#c8102e] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[.2em]"><span className="h-2 w-2 animate-pulse rounded-full bg-white" aria-hidden />FPCCI elections 2027–2028</div>
              <h2 className="mt-6 font-serif text-[clamp(40px,6vw,72px)] leading-[1.02] tracking-[-.03em]">Ayesha Farooqui.<br /><span className="bg-gradient-to-r from-[#f3dfa2] via-[#d9c184] to-[#b99a55] bg-clip-text text-transparent">A stronger voice for women in business.</span></h2>
              <p className="mt-6 max-w-xl text-[16px] leading-8 text-white/80">UBA nominee for Vice President (Women), FPCCI. Every woman in business deserves a fair hearing. Hear the appeal. Let the business community decide.</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#campaign" className="solid-button">Watch the film</a>
                <a href="#candidates" className="inline-flex items-center border border-[#d9c184]/70 px-5 py-3 text-xs font-bold uppercase tracking-[.08em] text-[#d9c184] hover:bg-white/5">Meet Ayesha Farooqui</a>
              </div>
            </div>
            <div className="flex flex-col items-center gap-8">
              <a href="#candidates" className="group w-[220px] text-center md:w-[280px]">
                <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-full border-[3px] border-[#d9c184] shadow-[0_0_0_8px_rgba(217,193,132,.15),0_25px_70px_rgba(0,0,0,.55)] transition duration-500 group-hover:scale-105">
                  <Image src="/images/elections/ayesha-portrait.jpg" alt="Ayesha Farooqui, UBA nominee for Vice President (Women), FPCCI" fill sizes="280px" className="object-cover" />
                </div>
                <div className="mt-5 font-serif text-2xl">Ayesha Farooqui</div>
                <div className="mt-1 text-[10px] font-bold uppercase tracking-[.16em] text-[#d9c184]">Vice President (Women)</div>
              </a>
              <div className="border border-[#d9c184]/50 bg-black/30 px-8 py-4 text-center backdrop-blur">
                <div className="text-[10px] font-bold uppercase tracking-[.25em] text-[#d9c184]">Polling day</div>
                <div className="font-serif text-4xl text-white">17 December</div>
              </div>
            </div>
          </div>
          <div className="relative h-1 bg-gradient-to-r from-[#c8102e] via-[#d9c184] to-[#123b2d]" />
        </div>
        <div className="mt-8 overflow-hidden border border-[#8f0d16] bg-[#c8102e] text-white">
          <div className="p-8 md:p-10">
            <div className="inline-flex items-center gap-2 bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-[.18em] text-[#c8102e]"><span className="h-2 w-2 animate-pulse rounded-full bg-[#c8102e]" aria-hidden />Breaking</div>
            <h3 className="mt-5 font-serif text-3xl leading-tight md:text-4xl">{UBA_HEADLINE.replace(" in the FPCCI elections 2027–28", "")}.</h3>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/90">United Business Alliance has fielded Ayesha Farooqui as its candidate for Vice President (Women) in the FPCCI elections 2027–2028.</p>
          </div>
        </div>
        <div id="candidates" className="mt-6 grid max-w-xl scroll-mt-32 gap-6">
          {UBA_CANDIDATES.map((c, i) => (
            <article key={c.name} className="flex flex-col border border-[#e5dfd2] bg-white">
              <div className="relative aspect-square bg-[#123b2d]">
                <Image src={c.poster} alt={`${c.name}, UBA candidate for ${c.seat}, FPCCI elections`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="text-[10px] font-bold uppercase tracking-[.18em] text-[#c8102e]">UBA candidate 0{i + 1} · {c.seat}</div>
                <h4 className="mt-2 font-serif text-2xl text-[#123b2d]">{c.name}</h4>
                <p className="mt-2 text-sm italic text-[#66736c]">{c.line}</p>
                {c.href && <Link href={c.href} className="mt-4 text-[10px] font-bold uppercase tracking-[.14em] text-[#8d733d] hover:underline">View profile →</Link>}
              </div>
            </article>
          ))}
        </div>
        <div id="campaign" className="mt-14 scroll-mt-32">
          <h3 className="mb-8 font-serif text-2xl text-[#123b2d]">The campaign</h3>
          <video className="mb-6 block w-full border-2 border-[#b99a55] bg-[#123b2d]" autoPlay muted loop playsInline controls preload="auto" poster="/images/elections/ayesha-women/campaign-poster.jpg" aria-label="Ayesha Farooqui: UBA nominee for Vice President (Women), campaign film">
            <source src="/videos/ayesha-campaign.mp4" type="video/mp4" />
          </video>
          <div id="campaign-films" className="mb-8 grid scroll-mt-32 gap-6 md:grid-cols-2">
            <video className="block w-full border border-[#e5dfd2] bg-[#123b2d]" controls playsInline preload="none" poster="/images/elections/campaign/video-poster.jpg" aria-label="UBA campaign film">
              <source src="/videos/uba-campaign-16x9.mp4" type="video/mp4" />
            </video>
            <video className="block w-full border border-[#e5dfd2] bg-[#123b2d]" controls playsInline preload="none" poster="/images/elections/ayesha-women/video-poster.jpg" aria-label="Ayesha Farooqui: women in business campaign film">
              <source src="/videos/ayesha-women-rights-16x9.mp4" type="video/mp4" />
            </video>
          </div>
          <MediaGrid items={fpcciMedia} columns={4} />
        </div>

        <p className="mt-6 max-w-3xl text-sm leading-7 text-[#66736c]">UBA’s position for the Federation of Pakistan Chambers of Commerce & Industry elections: a fair, transparent process every member can trust. Read the full <Link href="/news/fpcci-elections-2026" className="text-[#8d733d] underline underline-offset-4">statement</Link>.</p>

        <div id="schedule" className="mt-12 scroll-mt-32">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h3 className="font-serif text-3xl text-[#123b2d]">Official election schedule</h3>
            <a href={ELECTION_SOURCE} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold uppercase tracking-[.14em] text-[#8d733d] hover:underline">Source: FPCCI ↗</a>
          </div>
          <ol className="mt-6 overflow-hidden border border-[#e5dfd2] bg-white">
            {MILESTONES.map((m, i) => (
              <li key={m.due} className={`grid gap-1 border-b border-[#efe9dc] px-5 py-4 last:border-b-0 md:grid-cols-[260px_1fr] md:gap-6 ${i === 0 || m.short.startsWith("Polling") ? "bg-[#fdf3f3]" : ""}`}>
                <div className={`text-sm font-semibold ${i === 0 || m.short.startsWith("Polling") ? "text-[#b00d26]" : "text-[#123b2d]"}`}>{m.when}</div>
                <div className="text-sm leading-6 text-[#52645a]">{m.title}</div>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-xs leading-5 text-[#7a817b]">Times are Pakistan Standard Time. As FPCCI’s schedule notes, if any of these working days becomes a holiday, the next working day applies. Always confirm with FPCCI’s official notices.</p>
        </div>

        <div className="mt-14 border-l-4 border-[#c8102e] bg-[#123b2d] p-8 text-white md:p-10">
          <div className="text-[11px] font-bold uppercase tracking-[.2em] text-[#f3b4bd]">United Business Alliance in the FPCCI elections</div>
          <ul className="mt-5 space-y-3">
            {UBA_ELECTION_POINTS.map((t) => <li key={t} className="flex gap-3 text-[15px] leading-7 text-white/90"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d9c184]" />{t}.</li>)}
          </ul>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[2fr_3fr]">
          <div>
            <h3 className="font-serif text-3xl leading-tight text-[#123b2d]">What business needs next.</h3>
            <p className="mt-4 text-sm leading-7 text-[#66736c]">Five priorities the business community needs from the next FPCCI leadership.</p>
          </div>
          <ol className="divide-y divide-[#e5dfd2] border-y border-[#e5dfd2]">
            {fivePriorities.map(([title, text], i) => (
              <li key={title} className="flex gap-5 py-5">
                <span className="text-xs tracking-[.2em] text-[#b99a55]">0{i + 1}</span>
                <div><h4 className="font-serif text-xl text-[#123b2d]">{title}</h4><p className="mt-1 text-sm text-[#66736c]">{text}</p></div>
              </li>
            ))}
          </ol>
        </div>

      </section>

      <section className="mt-16">
        <div className="eyebrow">Our principles</div>
        <h2 className="mt-3 font-serif text-3xl text-[#123b2d]">What UBA stands for in every election.</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(([title, text]) => (
            <article key={title} className="border border-[#e5dfd2] bg-white p-7">
              <h3 className="font-serif text-2xl text-[#123b2d]">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#66736c]">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 border border-[#e5dfd2] bg-[#f8f6f0] p-8 md:p-10">
        <div className="eyebrow">Where this applies</div>
        <h2 className="mt-3 font-serif text-3xl text-[#123b2d]">The business community’s institutions.</h2>
        <ul className="mt-8 grid gap-x-10 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
          {bodies.map(([t, d]) => (
            <li key={t} className="border-t border-[#e5dfd2] pt-4">
              <div className="font-serif text-lg text-[#123b2d]">{t}</div>
              <div className="mt-1 text-sm text-[#66736c]">{d}</div>
            </li>
          ))}
        </ul>
      </section>


      <div className="mt-14 max-w-3xl border-l-2 border-[#b99a55] bg-[#f2efe6] p-8 md:p-10">
        <h2 className="font-serif text-2xl text-[#123b2d]">Accuracy before advocacy.</h2>
        <p className="mt-4 text-sm leading-8 text-[#66736c]">
          Election schedules, eligibility and candidate information should always be taken from the official notices of the body holding the election. UBA does not represent FPCCI or any chamber, association or election commission, and nothing on this website implies their endorsement or affiliation.
        </p>
      </div>
    </div>
  );
}
