import type { Metadata } from "next";
import { SectionIntro } from "@/components/section-intro";
import { PositionList, SubNav, organisationNav } from "@/components/org";
import { getOrg } from "@/lib/org";

export const metadata: Metadata = { title: "National Departments" };
export const dynamic = "force-dynamic";

export default async function DepartmentsPage() {
  const org = await getOrg();
  const depts = org.unitsOfKind("department");
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="National Secretariat" title="National departments." text={`${depts.length} national departments carry out UBA’s work. Each is headed by a National Secretary or Director.`} />
      <SubNav links={organisationNav} current="/departments" />
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {depts.map((d, i) => (
          <section key={d.id} id={d.id} className="scroll-mt-28 border border-[#e5dfd2] bg-white p-7">
            <div className="eyebrow">Department {String(i + 1).padStart(2, "0")}</div>
            <h2 className="mt-3 font-serif text-2xl text-[#123b2d]">{d.name.replace(/^Department of /, "")}</h2>
            <div className="mt-4"><PositionList positions={org.positionsIn(d.id)} org={org} /></div>
          </section>
        ))}
      </div>
    </div>
  );
}
