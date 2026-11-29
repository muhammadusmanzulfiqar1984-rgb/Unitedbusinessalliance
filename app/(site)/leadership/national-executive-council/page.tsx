import type { Metadata } from "next";
import { SectionIntro } from "@/components/section-intro";
import { PositionCard, RoleList, SubNav, leadershipNav } from "@/components/org";
import { filled, getOrg } from "@/lib/org";
import { necComposition, necResponsibilities } from "@/lib/org-framework";

export const metadata: Metadata = { title: "National Executive Council" };
export const dynamic = "force-dynamic";

export default async function NecPage() {
  const org = await getOrg();
  const members = [
    ...filled(org.positionsIn("national")),
    ...filled(org.positionsIn("secretariat")),
    ...org.unitsOfKind("province").flatMap((u) => filled(org.positionsIn(u.id)).filter((p) => p.title === "Provincial President")),
    ...org.unitsOfKind("wing").flatMap((u) => filled(org.positionsIn(u.id)).filter((p) => p.title === "National President")),
  ];
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Governance" title="National Executive Council." text="The principal national executive and organisational governance body of United Business Alliance, presided over by the Chairman." />
      <SubNav links={leadershipNav} current="/leadership/national-executive-council" />

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <section className="border border-[#e5dfd2] bg-white p-8">
          <div className="eyebrow">Composition</div>
          <RoleList roles={necComposition} />
        </section>
        <section className="border border-[#e5dfd2] bg-[#123b2d] p-8 text-white">
          <div className="eyebrow">Responsibilities</div>
          <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-sm text-white/80 sm:grid-cols-2">
            {necResponsibilities.map((r) => <li key={r} className="flex gap-2"><span className="text-[#d9c184]">·</span>{r}</li>)}
          </ul>
        </section>
      </div>

      <section className="mt-16">
        <div className="eyebrow">Current members</div>
        <h2 className="mt-3 font-serif text-3xl text-[#123b2d]">Office-bearers on the Council</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{members.map((p) => <PositionCard key={p.id} position={{ ...p, title: org.positionLabel(p) }} person={org.personById(p.holderId)} />)}</div>
        <p className="mt-6 text-xs leading-6 text-[#7a817b]">Further members join as the Secretary General, national secretaries, wing presidents and provincial presidents are appointed.</p>
      </section>
    </div>
  );
}
