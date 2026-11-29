/**
 * UBA organisational data: the single source for every structure page.
 *
 * Shaped like the planned database (docs/DATABASE.md): people, positions and
 * organisational units with parent-child links. When the Postgres + admin
 * phase lands, these exports are replaced by queries with the same shape and
 * the pages do not change.
 *
 * Rules: never invent names. A position with no holder renders POSITION VACANT.
 * Deputy titles use "Chairman" (Senior Vice Chairman, Executive Vice Chairman,
 * Vice Chairman), per UBA's naming.
 */

export type PositionStatus = "appointed" | "elected" | "acting" | "vacant" | "suspended" | "archived";

export type Person = {
  id: string;
  name: string;
  photo?: string;
  province?: string;
  district?: string;
  city?: string;
  organisation?: string;
  sector?: string;
  biography?: string;
  appointmentDate?: string;
};

export type Position = {
  id: string;
  title: string;
  unit: string;
  rank: number;
  holderId?: string;
  status: PositionStatus;
  responsibilities?: string[];
};

export type Unit = { id: string; name: string; parent?: string; kind: UnitKind; summary?: string };
export type UnitKind = "national" | "office" | "council" | "secretariat" | "department" | "wing" | "committee" | "province" | "region" | "division" | "district" | "city" | "town" | "local";

// ---------------------------------------------------------------- people
export const people: Person[] = [
  { id: "mian-muhammad-usman", name: "Mian Muhammad Usman", photo: "/images/leadership/Mian-Muhammad-Usman-2026.jpg" },
  { id: "asim-raza-ahmed", name: "Asim Raza Ahmed", photo: "/images/leadership/Asim-Raza-Ahmed-2026.jpg" },
  { id: "chaudhary-abdul-rauf", name: "Chaudhary Abdul Rauf", photo: "/images/leadership/Chaudhary-Abdul-Rauf-2026.jpg" },
  { id: "ayesha-farooqui", name: "Ayesha Farooqui", photo: "/images/leadership/Ayesha-Farooqui.jpg" },
  { id: "malik-muhammad-naseer", name: "Malik Muhammad Naseer", photo: "/images/leadership/Malik-Muhammad-Naseer.jpg" },
  { id: "chaudhary-muhammad-asad", name: "Chaudhary Muhammad Asad", photo: "/images/leadership/Chaudhary Asad.jpg", province: "Punjab" },
];

// ---------------------------------------------------------------- helpers
const slug = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const positions: Position[] = [];
const units: Unit[] = [];
function unit(id: string, name: string, kind: UnitKind, parent?: string, summary?: string) {
  units.push({ id, name, kind, parent, summary });
  return id;
}
function pos(unitId: string, title: string, rank: number, extra: Partial<Position> = {}) {
  const p: Position = { id: `${unitId}--${slug(title)}`, title, unit: unitId, rank, status: extra.holderId ? "appointed" : "vacant", ...extra };
  positions.push(p);
  return p;
}

// ---------------------------------------------------------------- I. supreme national leadership
unit("national", "National Leadership", "national", undefined, "Chairman, President and the national office-bearers of UBA.");

pos("national", "Chairman", 1, {
  holderId: "mian-muhammad-usman",
  responsibilities: [
    "Supreme organisational leadership",
    "Strategic direction of UBA",
    "Constitutional oversight",
    "Approval of national policies and strategic decisions",
    "Appointment and oversight of senior leadership, subject to the constitution",
    "National and international institutional representation",
    "Presiding over the National Executive Council",
    "Oversight of all national, provincial, sectoral and organisational structures",
    "Resolution of major organisational matters",
  ],
});
pos("national", "President", 2, {
  holderId: "asim-raza-ahmed",
  responsibilities: [
    "National executive leadership",
    "Implementation of the Chairman’s directives and organisational policies",
    "Supervision of national operations",
    "Coordination of all office-bearers",
    "National representation",
    "Presiding over executive meetings when delegated",
    "Organisational expansion and institutional development",
  ],
});
pos("national", "Senior Vice President", 3, {
  id: "national--senior-vice-chairman", // original ID kept so the live record is not duplicated
  holderId: "ayesha-farooqui",
  responsibilities: [
    "Principal deputy to the Chairman",
    "Coordination of Vice Chairmen",
    "Supervision of assigned national portfolios",
    "Leadership coordination",
    "Assumes delegated responsibilities as directed by the Chairman",
  ],
});
export const evcPortfolios = ["Organization", "Trade & Commerce", "Industry", "Government Affairs", "Economic Policy", "International Affairs", "Corporate Affairs"];
evcPortfolios.forEach((p, i) => pos("national", `Executive Vice Chairman — ${p}`, 10 + i));

pos("national", "Additional Vice Chairman", 29, { holderId: "malik-muhammad-naseer" });
pos("national", "Vice Chairman", 30, { holderId: "chaudhary-abdul-rauf" });
export const vcPortfolios = [
  "Business & Trade", "Industry & Manufacturing", "SMEs", "Entrepreneurship", "Agriculture & Agro-Industry", "Investment & Finance",
  "Export & Import", "Technology & Digital Economy", "Energy", "Real Estate & Construction", "Textile", "Transport & Logistics",
  "Overseas Business", "Women Entrepreneurs", "Youth Business", "Government Affairs", "Legal Affairs", "Media", "Organization", "Membership",
];
vcPortfolios.forEach((p, i) => pos("national", `Vice Chairman — ${p}`, 31 + i, p === "Government Affairs" ? { holderId: "ayesha-farooqui" } : {}));

unit("office-chairman", "Office of the Chairman", "office", "national");
["Chief of Staff to the Chairman", "Principal Secretary to the Chairman", "Political & Strategic Affairs Advisor", "Legal Advisor to the Chairman", "Special Advisors", "Director — Chairman’s Secretariat", "Coordination Office"].forEach((t, i) => pos("office-chairman", t, i));
unit("office-president", "Office of the President", "office", "national");
["Chief of Staff to the President", "Principal Secretary", "Political Affairs Advisor", "Business & Economic Advisor", "Coordination Office"].forEach((t, i) => pos("office-president", t, i));

// ---------------------------------------------------------------- III. national secretariat
unit("secretariat", "National Secretariat", "secretariat", "national", "The Secretary General is the Chief Administrative Officer of UBA, reporting to the President and operating under the authority of the Chairman and the National Executive Council.");
pos("secretariat", "Secretary General", 1, { responsibilities: ["Chief Administrative Officer of UBA", "Reports to the President", "Operates under the authority of the Chairman and the National Executive Council"] });
pos("secretariat", "Additional Secretary General", 2, { responsibilities: ["National operational coordination", "Supervision of the Secretariat", "Coordination between departments", "Organisational implementation", "Administrative monitoring"] });
export const dsgPortfolios = ["Organization", "Administration", "Trade & Industry", "Political & Government Affairs", "International Affairs", "Membership", "Communications"];
dsgPortfolios.forEach((p, i) => pos("secretariat", `Deputy Secretary General — ${p}`, 10 + i));

// ---------------------------------------------------------------- IV. departments
export const departments: { name: string; roles: string[] }[] = [
  { name: "Organization", roles: ["Secretary Organization", "Director Organizational Development", "Director Chapter Formation", "Director Coordination"] },
  { name: "Membership", roles: ["Secretary Membership", "Director Corporate Membership", "Director Institutional Membership", "Director Membership Verification", "Director Membership Growth"] },
  { name: "Trade & Commerce", roles: ["Secretary Trade & Commerce", "Director Domestic Trade", "Director Retail & Wholesale", "Director Commercial Policy"] },
  { name: "Industry & Manufacturing", roles: ["Secretary Industry", "Director Manufacturing", "Director Industrial Policy", "Director Industrial Development"] },
  { name: "SME Development", roles: ["Secretary SME Development", "Director Small Businesses", "Director Entrepreneurship", "Director Startup Development"] },
  { name: "Finance & Accounts", roles: ["National Treasurer", "Secretary Finance", "Director Accounts", "Director Budget", "Director Financial Administration"] },
  { name: "Government & Public Affairs", roles: ["Secretary Government Affairs", "Director Government Relations", "Director Public Policy", "Director Regulatory Affairs"] },
  { name: "Legal Affairs", roles: ["Secretary Legal Affairs", "Director Corporate & Regulatory Law", "Director Constitutional Affairs", "Director Legal Coordination"] },
  { name: "Media & Communications", roles: ["Secretary Media", "Director Press", "Director Digital Communications", "Director Social Media", "Director Public Relations"] },
  { name: "Research & Economic Policy", roles: ["Secretary Research & Policy", "Director Economic Research", "Director Policy Papers", "Director Business Intelligence"] },
  { name: "International Affairs", roles: ["Secretary International Affairs", "Director International Trade", "Director Foreign Relations", "Director Overseas Business Relations"] },
  { name: "Export & Import", roles: ["Secretary Export & Import", "Director Export Development", "Director Import Policy", "Director International Markets"] },
  { name: "Technology & Digital Transformation", roles: ["Secretary Technology", "Director Digital Infrastructure", "Director IT Systems", "Director Digital Business"] },
  { name: "Events & Conferences", roles: ["Secretary Events", "Director Conferences", "Director National Events", "Director Business Delegations"] },
  { name: "Corporate Affairs", roles: ["Secretary Corporate Affairs", "Director Corporate Membership", "Director Business Partnerships", "Director Institutional Relations"] },
];
departments.forEach((d) => {
  const id = unit(`dept-${slug(d.name)}`, `Department of ${d.name}`, "department", "secretariat");
  d.roles.forEach((r, i) => pos(id, r, i));
});

// ---------------------------------------------------------------- V. sectoral wings
export const wingGroups: { group: string; wings: string[] }[] = [
  { group: "Trade & Commerce Wings", wings: ["Traders", "Retailers", "Wholesale", "Importers", "Exporters", "E-Commerce", "Distribution & Supply Chain"] },
  { group: "Industry Wings", wings: ["Industrialists", "Manufacturing", "Textile", "Engineering", "Small Industries", "Food & FMCG", "Chemicals"] },
  { group: "Enterprise Wings", wings: ["SME", "Startup & Entrepreneurship", "Family Business", "Corporate Business"] },
  { group: "Strategic Industry Wings", wings: ["Agriculture & Agro-Industry", "Energy", "Information Technology", "Digital Economy", "Real Estate & Construction", "Transport & Logistics", "Tourism & Hospitality", "Banking & Financial Services"] },
  { group: "Special Representation Wings", wings: ["Women Entrepreneurs", "Youth Business", "Overseas Pakistani Business", "Professionals"] },
];
export const wingLeadership = ["National President", "Senior Vice Chairman", "Vice Chairmen", "General Secretary", "Joint Secretary", "Secretary Finance", "Executive Committee Members"];
wingGroups.forEach((g) => g.wings.forEach((w) => {
  const id = unit(`wing-${slug(w)}`, `${w} Wing`, "wing", "secretariat");
  wingLeadership.forEach((r, i) => pos(id, r, i));
}));

// ---------------------------------------------------------------- VI. standing committees
export const committees: { name: string; mandate: string[] }[] = [
  { name: "Constitutional & Governance Committee", mandate: ["Constitution", "Governance", "Rules", "Institutional structure"] },
  { name: "Finance & Audit Committee", mandate: ["Financial oversight", "Budgets", "Financial reporting", "Audit"] },
  { name: "Membership & Organization Committee", mandate: ["Membership development", "Chapter formation", "Organisational expansion"] },
  { name: "Business Policy & Advocacy Committee", mandate: ["Business policy", "Economic reforms", "Government engagement"] },
  { name: "Legal Affairs Committee", mandate: ["Legal matters", "Regulatory issues", "Constitutional interpretation"] },
  { name: "Media & Public Relations Committee", mandate: ["Media strategy", "Public communications", "Press statements"] },
  { name: "Election Commission", mandate: ["Elections", "Electoral procedures", "Voting", "Election disputes"] },
  { name: "Disciplinary Committee", mandate: ["Conduct", "Disciplinary proceedings", "Internal disputes"] },
  { name: "International Relations Committee", mandate: ["International partnerships", "Foreign business relations", "International delegations"] },
  { name: "Women & Youth Development Committee", mandate: [] },
  { name: "Digital Transformation Committee", mandate: [] },
  { name: "Economic Research Committee", mandate: [] },
];
committees.forEach((c) => {
  const id = unit(`committee-${slug(c.name)}`, c.name, "committee", "secretariat");
  pos(id, "Convener", 0);
});

// ---------------------------------------------------------------- VII. geography
export const provinces = ["Punjab", "Sindh", "Khyber Pakhtunkhwa", "Balochistan", "Islamabad Capital Territory", "Gilgit-Baltistan", "Azad Jammu & Kashmir"];
export const provincialLeadership = ["Provincial Chairman", "Provincial President", "Senior Vice Chairman", "Vice Chairmen", "General Secretary", "Additional General Secretary", "Provincial Secretary Finance", "Provincial Secretary Organization", "Provincial Secretary Media", "Provincial Executive Council"];
provinces.forEach((p) => {
  const id = unit(`province-${slug(p)}`, p, "province", "secretariat");
  provincialLeadership.forEach((r, i) => pos(id, r, i, p === "Punjab" && r === "Provincial Chairman" ? { holderId: "chaudhary-muhammad-asad" } : {}));
});

export const geoLevels: { level: number; name: string; note?: string; where?: string[]; leadership: string[] }[] = [
  { level: 1, name: "National Headquarters", note: "Pakistan National Headquarters.", leadership: ["Chairman", "President", "Senior Vice President", "Executive Vice Chairmen", "Vice Chairmen", "Secretary General", "National Secretariat", "National Executive Council"] },
  { level: 2, name: "Provincial Organisation", note: "Provincial chapters in all seven provinces and territories.", leadership: provincialLeadership },
  { level: 3, name: "Regional Organisation", note: "Where required, provinces may be divided into administrative regions.", leadership: ["Regional Chairman", "Regional President", "Senior Vice Chairman", "Vice Chairmen", "Regional General Secretary", "Regional Executive Committee"] },
  { level: 4, name: "Divisional Organisation", leadership: ["Divisional Chairman", "Divisional President", "Senior Vice Chairman", "Vice Chairmen", "General Secretary", "Joint Secretary", "Secretary Finance", "Secretary Organization", "Executive Committee"] },
  { level: 5, name: "District Organisation", leadership: ["District Chairman", "District President", "Senior Vice Chairman", "Vice Chairmen", "General Secretary", "Additional General Secretary", "Secretary Finance", "Secretary Organization", "Secretary Media", "District Executive Committee"] },
  { level: 6, name: "City / Tehsil Organisation", leadership: ["City / Tehsil Chairman", "City / Tehsil President", "Senior Vice Chairman", "Vice Chairmen", "General Secretary", "Joint Secretary", "Secretary Finance", "Secretary Organization", "Executive Committee"] },
  { level: 7, name: "Town / Zone Organisation", note: "Where required.", leadership: ["Town Chairman", "Town President", "Vice Chairmen", "General Secretary", "Executive Committee"] },
  { level: 8, name: "Local Business Chapter", where: ["Commercial Markets", "Industrial Estates", "Business Districts", "Trade Clusters", "Wholesale Markets", "Retail Markets", "Sector-specific Business Communities"], leadership: ["Chapter Chairman", "Chapter President", "Vice Chairmen", "General Secretary", "Secretary Finance", "Executive Committee"] },
];
export const chapterSecretariat = ["Additional General Secretary", "Joint Secretary", "Secretary Organization", "Secretary Membership", "Secretary Finance", "Secretary Media", "Administrative Staff"];

/** District chapters established so far. Empty until UBA announces them. */
export const districtChapters: { name: string; province: string }[] = [];

// ---------------------------------------------------------------- II. national executive council
export const necComposition = ["Chairman", "President", "Senior Vice President", "Executive Vice Chairmen", "Vice Chairmen", "Secretary General", "Additional Secretary Generals", "National Secretaries", "National Wing Presidents", "Provincial Presidents", "Selected Executive Members"];
export const necResponsibilities = ["National policy and strategy", "Organisational expansion", "Membership growth", "National campaigns", "Business advocacy", "Economic policy", "Trade and industry initiatives", "Provincial coordination", "Approval of major organisational initiatives", "Review of performance and progress"];

// ---------------------------------------------------------------- IX. membership
export const membershipCategories = [
  ["Founding Members", "Original founders of UBA."],
  ["Corporate Members", "Companies, corporations and major business organisations."],
  ["Institutional Members", "Trade associations, chambers, federations and eligible institutions."],
  ["Business Members", "Business owners, traders, industrialists and entrepreneurs."],
  ["SME Members", "Small and medium-sized enterprises."],
  ["Professional Members", "Professionals and experts."],
  ["Associate Members", "Individuals affiliated with the business community."],
  ["International / Overseas Members", "Pakistani businesspersons and eligible international business stakeholders."],
];

// ---------------------------------------------------------------- queries
export const allUnits = units;
export const allPositions = positions;
export const personById = (id?: string) => people.find((p) => p.id === id);
export const unitById = (id: string) => units.find((u) => u.id === id);
export const positionsIn = (unitId: string) => positions.filter((p) => p.unit === unitId).sort((a, b) => a.rank - b.rank);
export const childUnits = (parent: string, kind?: UnitKind) => units.filter((u) => u.parent === parent && (!kind || u.kind === kind));
export const positionsHeldBy = (personId: string) => positions.filter((p) => p.holderId === personId);
export const provinceId = (name: string) => `province-${slug(name)}`;
export const wingId = (name: string) => `wing-${slug(name)}`;
export const deptId = (name: string) => `dept-${slug(name)}`;
export const committeeId = (name: string) => `committee-${slug(name)}`;
/** Human label for where a position sits, e.g. "Provincial Chairman, Punjab". */
export const positionLabel = (p: Position) => {
  const u = unitById(p.unit);
  return u && u.kind !== "national" ? `${p.title}, ${u.name}` : p.title;
};
export const filled = (list: Position[]) => list.filter((p) => p.holderId);
