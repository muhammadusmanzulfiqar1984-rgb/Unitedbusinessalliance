import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "UBA position on the FPCCI elections 2026–2028" };

export default function ReleasePage() {
  return (
    <article className="container max-w-4xl py-20">
      <Link href="/news" className="text-xs font-semibold uppercase tracking-[.12em] text-[#9a7d42]">← Back to newsroom</Link>
      <div className="mt-12 border-b border-[#e5dfd2] pb-8">
        <div className="eyebrow">Statement · 28 November 2026</div>
        <h1 className="mt-5 font-serif text-4xl leading-tight text-[#123b2d] md:text-5xl">Business community first: UBA’s position on the FPCCI elections 2026–2028</h1>
        <div className="mt-6 text-xs tracking-[.12em] text-[#78827c]">LAHORE · UNITED BUSINESS ALLIANCE</div>
      </div>
      <div className="mt-10 space-y-6 text-[17px] leading-8 text-[#526258]">
        <p>United Business Alliance’s position on the FPCCI elections 2026–2028 is simple: a fair, transparent process that every member can trust. The institution comes first. Whoever the members choose, the process should be open, credible and worthy of the chambers and associations it serves.</p>
        <h2 className="pt-4 font-serif text-2xl text-[#123b2d]">On election day, be present.</h2>
        <p>FPCCI elections belong to the members of chambers and associations. UBA encourages every member to be present on election day, so the process stays credible.</p>
        <h2 className="pt-4 font-serif text-2xl text-[#123b2d]">Chambers carry the members’ voice.</h2>
        <p>A federation is only as strong as the chambers and associations that constitute it. Their role in the FPCCI elections is to represent their members, fully and fairly.</p>
        <h2 className="pt-4 font-serif text-2xl text-[#123b2d]">The agenda outlasts the election.</h2>
        <p>Whoever the members elect, the work of trade, industry and enterprise remains. UBA will work with the elected leadership on the business community’s agenda. The contest ends. The economy does not.</p>
        <h2 className="pt-4 font-serif text-2xl text-[#123b2d]">After the vote, one community.</h2>
        <p>Once the votes are counted, the business community has one task: to work together under the elected leadership of the federation. United Business Alliance will respect the result and work with whoever the members choose.</p>
        <p className="pt-8 font-semibold text-[#294537]">Mian Muhammad Usman, Chairman<br />Asim Raza Ahmed, President<br />United Business Alliance</p>
      </div>
    </article>
  );
}
