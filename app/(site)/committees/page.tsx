import type { Metadata } from "next";
import { SectionIntro } from "@/components/section-intro";
import { PositionList, SubNav, organisationNav } from "@/components/org";
import { getOrg } from "@/lib/org";

export const metadata: Metadata = { title: "Standing Committees" };
export const dynamic = "force-dynamic";

export default async function CommitteesPage() {
  const org = await getOrg();
  const list = org.unitsOfKind("committee");
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Governance" title="National standing committees." text={`${list.length} standing committees, each with a defined mandate.`} />
      <SubNav links={organisationNav} current="/committees" />
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((c, i) => (
          <section key={c.id} id={c.id} className="scroll-mt-28 flex flex-col border border-[#e5dfd2] bg-white p-7">
            <div className="eyebrow">Committee {String(i + 1).padStart(2, "0")}</div>
            <h2 className="mt-3 font-serif text-2xl text-[#123b2d]">{c.name}</h2>
            {c.mandate.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.mandate.map((m) => <li key={m} className="border border-[#e5dfd2] bg-[#f8f6f0] px-3 py-1 text-xs text-[#52645a]">{m}</li>)}
              </ul>
            )}
            <div className="mt-auto pt-5"><PositionList positions={org.positionsIn(c.id)} org={org} /></div>
          </section>
        ))}
      </div>
    </div>
  );
}
