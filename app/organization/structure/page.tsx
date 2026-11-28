import type { Metadata } from "next";
import { SectionIntro } from "@/components/section-intro";
import { SubNav, organisationNav } from "@/components/org";
import { OrgTree, type TreeNode } from "@/components/org-tree";
import { committees, departments, dsgPortfolios, geoLevels, personById, positionsIn, provinceId, provinces, wingGroups, type Position } from "@/lib/org";

export const metadata: Metadata = { title: "Organisational Structure" };

const leaf = (p: Position): TreeNode => ({ label: p.title, holder: personById(p.holderId)?.name, note: p.holderId ? undefined : "Vacant" });

function buildTree(): TreeNode {
  const national = positionsIn("national");
  const [chairman, president, svc] = national;
  const evcs = national.filter((p) => p.title.startsWith("Executive Vice Chairman"));
  const vcs = national.filter((p) => p.title.startsWith("Vice Chairman"));
  const [sg, asg] = positionsIn("secretariat");

  return {
    label: "Chairman", holder: personById(chairman.holderId)?.name, href: `/leadership/${chairman.holderId}`,
    children: [
      { label: "Office of the Chairman", children: positionsIn("office-chairman").map(leaf) },
      {
        label: "President", holder: personById(president.holderId)?.name, href: `/leadership/${president.holderId}`,
        children: [
          { label: "Office of the President", children: positionsIn("office-president").map(leaf) },
          leaf(svc),
          { label: "Executive Vice Chairmen", href: "/leadership", children: evcs.map(leaf) },
          { label: "Vice Chairmen", href: "/leadership", children: vcs.map(leaf) },
          { label: "National Executive Council", href: "/leadership/national-executive-council" },
          {
            label: "Secretary General", holder: personById(sg.holderId)?.name, note: sg.holderId ? undefined : "Vacant", href: "/leadership/secretariat",
            children: [
              leaf(asg),
              { label: "Deputy Secretary Generals", children: dsgPortfolios.map((p) => ({ label: `Deputy Secretary General — ${p}`, note: "Vacant" })) },
              { label: "National Departments", href: "/departments", children: departments.map((d) => ({ label: `Department of ${d.name}`, href: "/departments" })) },
              { label: "Sectoral Wings", href: "/wings", children: wingGroups.map((g) => ({ label: g.group, children: g.wings.map((w) => ({ label: `${w} Wing` })) })) },
              { label: "Standing Committees", href: "/committees", children: committees.map((c) => ({ label: c.name })) },
              {
                label: "Geographic Organisation", href: "/chapters",
                children: [
                  { label: "Provincial Chapters", href: "/chapters/provinces", children: provinces.map((p) => ({ label: p, children: positionsIn(provinceId(p)).filter((x) => x.holderId).map(leaf) })) },
                  ...geoLevels.filter((l) => l.level >= 3).map((l) => ({ label: l.name.replace("Organisation", "Chapters").replace("Local Business Chapter", "Local Chapters"), href: "/chapters/districts" })),
                ],
              },
            ],
          },
        ],
      },
    ],
  };
}

export default function StructurePage() {
  return (
    <div className="container py-20">
      <SectionIntro eyebrow="Governance framework" title="A clear national structure. Accountable at every level." text="The complete organisational hierarchy of United Business Alliance. Open any branch to see its offices; filled positions show the office-bearer." />
      <SubNav links={organisationNav} current="/organization/structure" />
      <div className="mt-12"><OrgTree root={buildTree()} /></div>
    </div>
  );
}
