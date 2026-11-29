export type MediaItem = { src: string; alt: string; caption: string };

const g = (file: string) => `/images/gallery/${file}`;

export const launchMedia: MediaItem[] = [
  { src: g("launch-1-representation-close.jpg"), alt: "Asim Raza Ahmed, President: Representation should feel close", caption: "Representation should feel close. For many traders and industrialists, it still feels far away. Asim Raza Ahmed, President." },
  { src: g("launch-2-not-every-voice.jpg"), alt: "Chaudhary Abdul Rauf, Vice Chairman: Not every voice reaches the table", caption: "Not every voice reaches the table. SMEs, small chambers, exporters, young entrepreneurs, women in business. Chaudhary Abdul Rauf, Vice Chairman." },
  { src: g("launch-3-market-microphone.jpg"), alt: "Malik Muhammad Naseer, Additional Vice Chairman: Between the market and the microphone", caption: "Between the market and the microphone. Those who build the economy, and those who speak for it. Malik Muhammad Naseer, Additional Vice Chairman." },
  { src: g("launch-4-built-quietly.jpg"), alt: "Ayesha Farooqui, Vice Chairman, Government Affairs: Some things are being built quietly", caption: "Some things are being built quietly. The community deserves a voice that is its own. Ayesha Farooqui, Vice Chairman, Government Affairs." },
  { src: g("launch-5-filled-the-gap.jpg"), alt: "Mian Muhammad Usman, Chairman: We filled the gap", caption: "We filled the gap. The business community now has a voice that is its own. Mian Muhammad Usman, Chairman." },
];

export const fpcciMedia: MediaItem[] = [
  { src: g("fpcci-business-community-first.jpg"), alt: "Business community first. Fair, transparent elections.", caption: "Business community first: fair, transparent elections." },
  { src: g("fpcci-what-business-needs-next.jpg"), alt: "What business needs next: five priorities for the next FPCCI leadership", caption: "What business needs next: five priorities for the next FPCCI leadership." },
  { src: g("fpcci-every-vote-counts.jpg"), alt: "Every vote counts. Chambers and associations, take part.", caption: "Every vote counts. Chambers and associations, take part." },
  { src: g("fpcci-election-day.jpg"), alt: "On election day, be present.", caption: "On election day, be present." },
  { src: g("fpcci-chambers-carry-voice.jpg"), alt: "Chambers carry the members’ voice.", caption: "Chambers carry the members’ voice." },
  { src: g("fpcci-agenda-outlasts-election.jpg"), alt: "The agenda outlasts the election.", caption: "The agenda outlasts the election." },
  { src: g("fpcci-after-the-vote.jpg"), alt: "After the vote, one community.", caption: "After the vote, one community." },
];

export const leaderMedia: MediaItem[] = [
  { src: g("leader-mian-usman-one-voice.jpg"), alt: "Mian Muhammad Usman, Chairman: the business community is strongest when it stands together", caption: "Mian Muhammad Usman, Chairman: “The business community is strongest when it stands together and speaks with one voice.”" },
  { src: g("leader-mian-usman-fair-institutions.jpg"), alt: "Mian Muhammad Usman, Chairman: fair institutions are the foundation of confidence and growth", caption: "Mian Muhammad Usman, Chairman: “Fair institutions are not a courtesy. They are the foundation of confidence and growth.”" },
  { src: g("leader-mian-usman-trade.jpg"), alt: "Mian Muhammad Usman, Chairman: trade will belong to those who modernise it", caption: "Mian Muhammad Usman, Chairman: “Trade will belong to those who modernise it, with discipline, technology and a long view.”" },
  { src: g("leader-asim-raza-ahmed-president.jpg"), alt: "Asim Raza Ahmed, President: Pakistan’s business community is strongest when it speaks with one voice", caption: "Asim Raza Ahmed, President: “Pakistan’s business community is strongest when it speaks with one voice.”" },
  { src: g("leader-asim-raza-ahmed-message.jpg"), alt: "Asim Raza Ahmed, President: a united business community is the country’s most reliable partner", caption: "Asim Raza Ahmed, President: “A united business community is the country’s most reliable partner in growth and stability.”" },
  { src: g("leader-ayesha-farooqui-spotlight.jpg"), alt: "Leadership spotlight: Ayesha Farooqui, Vice Chairman, Government Affairs", caption: "Leadership spotlight: Ayesha Farooqui, Vice Chairman, Government Affairs." },
  { src: g("leader-ayesha-farooqui-message.jpg"), alt: "Ayesha Farooqui: confidence to invest comes from institutions that are fair", caption: "Ayesha Farooqui, Vice Chairman, Government Affairs: “Confidence to invest comes from institutions that are fair, policies that are clear, and a government that listens.”" },
  { src: g("leader-chaudhary-abdul-rauf-message.jpg"), alt: "Chaudhary Abdul Rauf, Vice Chairman: trade and exports grow when SMEs have confidence", caption: "Chaudhary Abdul Rauf, Vice Chairman: “Trade and exports grow when SMEs have the confidence, access and support to compete.”" },
];

export const allianceMedia: MediaItem[] = [
  { src: g("alliance-many-chambers-one-mandate.jpg"), alt: "Many chambers. One mandate.", caption: "Many chambers. One mandate: regional chambers, women’s chambers and trade associations under one Alliance." },
  { src: g("alliance-industry-first.jpg"), alt: "Industry first. Markets follow.", caption: "Industry first. Markets follow." },
  { src: g("alliance-business-leads-dialogue.jpg"), alt: "Business must lead the dialogue.", caption: "Business must lead the dialogue." },
  { src: g("alliance-delivery.jpg"), alt: "Leadership is measured by delivery.", caption: "Leadership is measured by delivery." },
];

export const storyMedia: MediaItem[] = [
  { src: g("story-2-making-of-leaders.jpg"), alt: "BMP election day: Mian Anjum Nisar becomes President of BMP", caption: "The making of leaders: the day Mian Anjum Nisar became President of BMP and Senator Haji Ghulam Ali its Secretary General, with the late Sheikh Aslam and a young Mian Muhammad Usman." },
  { src: g("story-3-where-it-began.jpg"), alt: "Faisalabad: the launch of BMP’s first FPCCI campaign", caption: "Where it began: the launch of BMP’s first FPCCI campaign, from Faisalabad." },
  { src: g("story-4-the-senate.jpg"), alt: "Mian Muhammad Usman with Senator Mirza Muhammad Afridi at the Senate of Pakistan", caption: "The Senate: Mian Muhammad Usman with Senator Mirza Muhammad Afridi, Islamabad." },
  { src: g("story-5-elders-table.jpg"), alt: "Circa 2018: with Malik Iftikhar during his last election", caption: "The elder’s table, circa 2018: with Malik Iftikhar, the most senior figure of the business community, during his last election." },
];

export const fivePriorities = [
  ["Exports", "Competitive access to world markets for the country’s products."],
  ["Energy cost", "Affordable, reliable energy so industry can plan and compete."],
  ["Ease of doing business", "Simpler rules, faster processes, fewer barriers."],
  ["SMEs & women entrepreneurs", "Room to start, grow and compete."],
  ["Policy continuity", "Stable policy so business can invest with confidence."],
];
