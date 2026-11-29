import type { Metadata } from "next";
import { SectionIntro } from "@/components/section-intro";
import { SubNav, organisationNav } from "@/components/org";
import { OrgTree, type TreeNode } from "@/components/org-tree";
import { getOrg, type Org, type Unit, type UnitKind } from "@/lib/org";

export const metadata: Metadata = { title: "Organisational Structure" };
export const revalidate = 3600;

const pageFor: Partial<Record<UnitKind, string>> = {
  department: "/departments", wing: "/wings", committee: "/committees", province: "/chapters/provinces",
  region: "/chapters/districts", division: "/chapters/districts", district: "/chapters/districts", city: "/chapters/districts", town: "/chapters/districts", local: "/chapters/districts",
};

function buildTree(org: Org): TreeNode {
  const leaf = (p: Org["positions"][number]): TreeNode => {
    const person = org.personById(p.holderId);
    return { label: p.title, holder: person?.name, href: person ? `/leadership/${person.id}` : undefined, note: person ? undefined : "Vacant" };
  };
  /** A unit with its positions and, recursively, its sub-units. */
  const unitNode = (u: Unit, label = u.name): TreeNode => ({
    label, href: pageFor[u.kind] ? `${pageFor[u.kind]}#${u.id}` : undefined,
    children: [...org.positionsIn(u.id).map(leaf), ...org.units.filter((c) => c.parent === u.id).map((c) => unitNode(c))],
  });
  const group = (label: string, href: string, kind: UnitKind): TreeNode => ({ label, href, children: org.unitsOfKind(kind).map((u) => unitNode(u)) });

  const national = org.positionsIn("national");
  const find = (t: string) => national.find((p) => p.title === t);
  const chairman = find("Chairman");
  const president = find("President");
  const secretariat = org.positionsIn("secretariat");
  const sg = secretariat.find((p) => p.title === "Secretary General");
  const office = (id: string) => (org.unitById(id) ? [unitNode(org.unitById(id)!)] : []);
  const withHolder = (p: typeof chairman, children: TreeNode[]): TreeNode => ({ ...leaf(p!), children });

  return withHolder(chairman, [
    ...office("office-chairman"),
    withHolder(president, [
      ...office("office-president"),
      ...national.filter((p) => p.title === "Senior Vice Chairman").map(leaf),
      { label: "Executive Vice Chairmen", href: "/leadership", children: national.filter((p) => p.title.startsWith("Executive Vice Chairman")).map(leaf) },
      { label: "Vice Chairmen", href: "/leadership", children: national.filter((p) => p.title.startsWith("Vice Chairman") || p.title.startsWith("Additional Vice Chairman")).map(leaf) },
      { label: "National Executive Council", href: "/leadership/national-executive-council" },
      {
        ...(sg ? leaf(sg) : { label: "Secretary General" }), href: "/leadership/secretariat",
        children: [
          ...secretariat.filter((p) => p !== sg).map(leaf),
          group("National Departments", "/departments", "department"),
          { label: "Sectoral Wings", href: "/wings", children: org.wingGroups.map((g) => ({ label: g.group, children: g.wings.map((w) => unitNode(w)) })) },
          group("Standing Committees", "/committees", "committee"),
          { label: "Geographic Organisation", href: "/chapters", children: [group("Provincial Chapters", "/chapters/provinces", "province")] },
        ],
      },
    ]),
  ]);
}

export default async function StructurePage() {
  const org = await getOrg();
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Governance framework" title="A clear national structure. Accountable at every level." text="The complete organisational hierarchy of United Business Alliance. Open any branch to see its offices; filled positions show the office-bearer." />
      <SubNav links={organisationNav} current="/organization/structure" />
      <div className="mt-12"><OrgTree root={buildTree(org)} /></div>
    </div>
  );
}
