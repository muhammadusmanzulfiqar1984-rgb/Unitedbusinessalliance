import type { Metadata } from "next";
import Link from "next/link";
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
            {d.summary && <p className="mt-2 text-sm leading-6 text-[#66736c]">{d.summary}</p>}
            <div className="mt-4"><PositionList positions={org.positionsIn(d.id)} org={org} /></div>
            {!org.positionsIn(d.id).some((p) => p.holderId) && <Link href={`/nominate?position=${encodeURIComponent(org.positionsIn(d.id)[0]?.id ?? "")}`} className="mt-4 inline-block text-[10px] font-bold uppercase tracking-[.14em] text-[#8d733d] hover:underline">Nominate a department head →</Link>}
          </section>
        ))}
      </div>
    </div>
  );
}
