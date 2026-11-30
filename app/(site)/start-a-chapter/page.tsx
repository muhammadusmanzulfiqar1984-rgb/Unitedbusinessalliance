import type { Metadata } from "next";
import { SectionIntro } from "@/components/section-intro";
import { NominationForm } from "@/components/nomination-form";
import { RoleList } from "@/components/org";
import { geoLevels } from "@/lib/org-framework";

export const metadata: Metadata = { title: "Start a Chapter", description: "Bring United Business Alliance to your district, city or market." };

const steps = [
  ["Gather your business community", "Bring together traders, industrialists and professionals in your district, city, market or industrial estate who want a stronger voice."],
  ["Contact the Secretariat", "Send the form below. The Department of Organization will discuss the area, the people involved and the next steps with you."],
  ["Form the chapter", "UBA establishes the chapter under its constitution, with its own leadership and executive committee."],
  ["Represent your members", "Your chapter takes local issues to UBA’s provincial and national leadership, and to the authorities."],
];

export default function StartChapterPage() {
  const local = geoLevels.find((l) => l.level === 8);
  const district = geoLevels.find((l) => l.level === 5);
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Get involved" title="Start a UBA chapter in your area." text="National representation must be rooted in local participation. UBA is forming chapters in districts, cities, markets and industrial estates across Pakistan." />

      <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {steps.map(([t, d], i) => (
          <li key={t} className="border border-[#e5dfd2] bg-white p-6">
            <div className="font-serif text-3xl text-[#b99a55]">{i + 1}</div>
            <h2 className="mt-3 font-serif text-xl text-[#123b2d]">{t}</h2>
            <p className="mt-2 text-sm leading-6 text-[#66736c]">{d}</p>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-6">
          {district && <section className="border border-[#e5dfd2] bg-[#f8f6f0] p-7"><div className="eyebrow">A district chapter’s leadership</div><RoleList roles={district.leadership} /></section>}
          {local && <section className="border border-[#e5dfd2] bg-[#f8f6f0] p-7"><div className="eyebrow">Local business chapters</div><p className="mt-3 text-sm text-[#52645a]">Can be formed in: {local.where?.join(" · ")}.</p><RoleList roles={local.leadership} /></section>}
        </div>
        <div className="border border-[#e5dfd2] bg-white p-7 md:p-10">
          <div className="eyebrow">Request</div>
          <h2 className="mt-4 mb-8 font-serif text-3xl text-[#123b2d]">Start a chapter</h2>
          <NominationForm kind="chapter" />
        </div>
      </div>
    </div>
  );
}
