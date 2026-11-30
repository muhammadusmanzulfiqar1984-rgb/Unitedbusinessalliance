import type { Metadata } from "next";
import Link from "next/link";
import { SectionIntro } from "@/components/section-intro";
import { NominationForm, type PositionGroup } from "@/components/nomination-form";
import { getOrg } from "@/lib/org";

export const metadata: Metadata = { title: "Nominations", description: "Nominate a business leader, or put yourself forward, for a United Business Alliance post." };
export const dynamic = "force-dynamic";

export default async function NominatePage({ searchParams }: { searchParams: Promise<{ position?: string }> }) {
  const { position } = await searchParams;
  const org = await getOrg();
  const open = (ids: string[], pick: (title: string) => boolean = () => true) =>
    ids.flatMap((id) => org.positionsIn(id)).filter((p) => !p.holderId && pick(p.title));
  const lead = (kind: Parameters<typeof org.unitsOfKind>[0], titles: string[]) =>
    org.unitsOfKind(kind).flatMap((u) => org.positionsIn(u.id).filter((p) => titles.includes(p.title) && !p.holderId).map((p) => [p.id, `${u.name} · ${p.title}`] as [string, string]));

  const groups: PositionGroup[] = [
    { group: "National portfolios", options: open(["national"], (t) => t.startsWith("Executive Vice Chairman") || t.startsWith("Vice Chairman")).map((p) => [p.id, p.title] as [string, string]) },
    { group: "National Secretariat", options: open(["secretariat"]).map((p) => [p.id, p.title] as [string, string]) },
    { group: "Provincial leadership", options: lead("province", ["Provincial Chairman", "Provincial President"]) },
    { group: "Sectoral wings", options: lead("wing", ["National President"]) },
    { group: "Departments", options: org.unitsOfKind("department").flatMap((u) => { const p = org.positionsIn(u.id)[0]; return p && !p.holderId ? [[p.id, `${u.name.replace(/^Department of /, "")} · ${p.title}`] as [string, string]] : []; }) },
    { group: "Standing committees", options: lead("committee", ["Convener"]) },
  ].filter((g) => g.options.length);

  // A link to any other open post still pre-selects it.
  const listed = new Set(groups.flatMap((g) => g.options.map(([v]) => v)));
  const extra = position && !listed.has(position) ? org.positions.find((p) => p.id === position && !p.holderId) : undefined;
  if (extra) groups.unshift({ group: "Selected post", options: [[extra.id, org.positionLabel(extra)]] });

  return (
    <div className="container grid gap-14 py-20 lg:grid-cols-[.9fr_1.1fr]">
      <div>
        <SectionIntro eyebrow="Get involved" title="Help build UBA’s national team." text="UBA is appointing business leaders to its national portfolios, provincial chapters, sectoral wings, departments and committees. Nominate someone who should lead, or put yourself forward." />
        <ul className="mt-10 space-y-4 text-sm leading-7 text-[#52645a]">
          <li><b className="text-[#123b2d]">Who should be nominated?</b> Respected traders, industrialists, exporters, professionals and entrepreneurs with standing in their sector or city.</li>
          <li><b className="text-[#123b2d]">What happens next?</b> The Secretariat reviews every nomination and contacts the nominee. Appointments are made under UBA’s constitution.</li>
          <li><b className="text-[#123b2d]">Want to start UBA in your area?</b> <Link href="/start-a-chapter" className="text-[#8d733d] underline underline-offset-4">Start a chapter</Link>.</li>
        </ul>
      </div>
      <div className="border border-[#e5dfd2] bg-white p-7 md:p-10">
        <div className="eyebrow">Nomination</div>
        <h2 className="mt-4 mb-8 font-serif text-3xl text-[#123b2d]">Nominate for a post</h2>
        <NominationForm kind="position" groups={groups} preselect={position} />
      </div>
    </div>
  );
}
