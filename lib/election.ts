/**
 * FPCCI elections for the term 2027-2028: official schedule.
 * Source: "Election Schedule of FPCCI, for the term 2027-2028", in the FPCCI
 * circular "Invitation of Nominations of Members for GB and EC of FPCCI
 * Elections 2027-28" (fpcci.org.pk/election-2027-2028/). All times are
 * Pakistan Standard Time. FPCCI notes that if a working day becomes a holiday,
 * the next working day applies.
 */
export const ELECTION_SOURCE = "https://fpcci.org.pk/election-2027-2028/";
export const ELECTION_TERM = "2027–2028";

export type Milestone = {
  /** When the stage is due (PKT). For whole-day stages, the end of that day. */
  due: string;
  /** Short label for the ticker. */
  short: string;
  /** Full description from the schedule. */
  title: string;
  /** Human date as written in the schedule. */
  when: string;
};

export const MILESTONES: Milestone[] = [
  { due: "2026-11-30T17:30:00+05:00", short: "Nomination papers for President, SVP & VPs close", title: "Last date for receipt of nominations for the election of Office Bearers (President, Senior Vice President, Vice Presidents), duly proposed and seconded by Executive Committee members and signed by the candidates, to the Election Commission", when: "Monday, 30 November 2026, up to 5:30 p.m." },
  { due: "2026-12-01T23:59:59+05:00", short: "Scrutiny of nomination papers", title: "Scrutiny of nomination papers of the candidates by the Election Commission of FPCCI", when: "By Tuesday, 1 December 2026" },
  { due: "2026-12-02T23:59:59+05:00", short: "Provisional list of candidates", title: "Issuance of provisional list of candidates by the Election Commission", when: "By Wednesday, 2 December 2026" },
  { due: "2026-12-03T17:30:00+05:00", short: "Objections to candidates close", title: "Appeals / objections to the nomination of candidates may be filed with the Election Commission", when: "By Thursday, 3 December 2026, up to 5:30 p.m." },
  { due: "2026-12-05T23:59:59+05:00", short: "Election Commission decides objections", title: "Election Commission decides representations on objections (if any)", when: "By Saturday, 5 December 2026" },
  { due: "2026-12-14T23:59:59+05:00", short: "Last date to withdraw nominations", title: "Withdrawal of nominations for President, Senior Vice President and Vice Presidents (if any)", when: "By Monday, 14 December 2026" },
  { due: "2026-12-15T23:59:59+05:00", short: "Final list of candidates", title: "Issuance of final list of candidates for the election of Office Bearers", when: "By Tuesday, 15 December 2026" },
  { due: "2026-12-17T17:30:00+05:00", short: "Polling day at FPCCI Head Office Karachi", title: "Polling for the election of Office Bearers (President, Senior Vice President, Vice Presidents) at FPCCI Head Office Karachi (only)", when: "Thursday, 17 December 2026, 9:30 a.m. to 5:30 p.m." },
  { due: "2026-12-18T23:59:59+05:00", short: "Results announced at the Annual General Body Meeting", title: "Official announcement of results at the Annual General Body Meeting, FPCCI Head Office Karachi", when: "Friday, 18 December 2026, 11:00 a.m." },
];

/** Lead line of the breaking-news bar. */
export const UBA_HEADLINE = "Ayesha Farooqui, UBA’s candidate, elected Vice President (Women) in the FPCCI elections 2027–28";

/** UBA's announced candidates for FPCCI office bearers. */
export const UBA_CANDIDATES = [
  { name: "Ayesha Farooqui", seat: "Vice President (Women)", line: "The hardest seat. The strongest voice.", poster: "/images/elections/ayesha-farooqui-vp-women.jpg", href: "/leadership/ayesha-farooqui" },
] as { name: string; seat: string; line: string; poster: string; href?: string }[];

/** UBA's active role, in its own published positions. */
export const UBA_ELECTION_POINTS = [
  "UBA urges every eligible member of chambers and associations to be present and vote on 17 December",
  "Chambers carry the members’ voice: UBA calls on every trade organisation to take part",
  "UBA’s five priorities for the next FPCCI leadership: exports, energy cost, ease of doing business, SMEs & women entrepreneurs, policy continuity",
  "A clean, transparent FPCCI election every member can trust",
];

/** Day difference between two instants, by Pakistan calendar date. */
export function pkDayDiff(from: Date, to: Date) {
  const d = (x: Date) => new Date(x.toLocaleString("en-US", { timeZone: "Asia/Karachi" })).setHours(0, 0, 0, 0);
  return Math.round((d(to) - d(from)) / 86_400_000);
}

/** Lead items of the red news ticker: the voters' appeal for UBA's candidate for Vice President (Women). */
export const AYESHA_APPEAL = [
  "The business community stands with Ayesha Farooqui for Vice President (Women), FPCCI",
  "Voters’ choice for a strong women’s voice in FPCCI: Ayesha Farooqui",
  "Hear Ayesha Farooqui’s appeal: let the business community decide",
  "UBA Chairman Mian Muhammad Usman: “The business community is strongest when it stands together and speaks with one voice.”",
];

/** The breaking-news ticker shows the result until this time (PKT), then returns to UBA's standing notices. */
export const RESULT_UNTIL = "2027-01-15T23:59:59+05:00";

/** Breaking-news ticker: the result of the FPCCI elections for Vice President (Women). */
export const AYESHA_RESULT = [
  "Ayesha Farooqui elected Vice President (Women), FPCCI: UBA candidate wins by 14 votes",
  "Biggest upset of the FPCCI elections: UBA takes the Vice President (Women) seat in its first election",
  "A landmark day: a woman stood alone, and the ballot elected her",
  "Ayesha Farooqui credits UBA Chairman Mian Muhammad Usman and President Asim Raza for the victory",
  "UBA thanks every voter and the women’s chambers across Pakistan. Congratulations to all winners",
];
