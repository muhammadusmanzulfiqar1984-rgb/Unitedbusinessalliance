/**
 * Descriptive content for units and portfolios, drawn from UBA's manifesto and
 * organisational structure. Applied by `npm run db:content` (and by the seed)
 * only where a field is still empty, so edits made in the admin panel are kept.
 */

export const departmentSummaries: Record<string, string> = {
  "Organization": "Builds UBA’s national network: chapter formation, organisational development and coordination across all levels.",
  "Membership": "Welcomes, verifies and serves members in all eight categories, and grows the Alliance’s membership base.",
  "Trade & Commerce": "Represents traders, retailers and wholesalers on domestic trade and commercial policy.",
  "Industry & Manufacturing": "Advocates for industrial growth, manufacturing competitiveness and sound industrial policy.",
  "SME Development": "Supports small businesses, entrepreneurs and start-ups with access to finance, markets, technology and skills.",
  "Finance & Accounts": "Manages UBA’s budgets, accounts and financial administration with transparency and accountability.",
  "Government & Public Affairs": "Leads constructive engagement with government departments, regulators and public institutions.",
  "Legal Affairs": "Advises on corporate, regulatory and constitutional matters affecting the Alliance and its members.",
  "Media & Communications": "Manages UBA’s press, digital and public communications so the business community’s voice is heard.",
  "Research & Economic Policy": "Produces economic research, policy papers and practical recommendations for reform.",
  "International Affairs": "Builds relationships with international business communities, organisations and delegations.",
  "Export & Import": "Works to grow exports, improve import policy and open international markets for Pakistani enterprise.",
  "Technology & Digital Transformation": "Drives digital adoption, IT systems and digital business for UBA and its members.",
  "Events & Conferences": "Organises national events, conferences, dialogues and business delegations.",
  "Corporate Affairs": "Develops corporate membership, business partnerships and institutional relations.",
};

export const wingSummaries: Record<string, string> = {
  "Traders": "The voice of traders in markets and bazaars across Pakistan.",
  "Retailers": "Represents retail businesses on taxation, documentation and fair trading conditions.",
  "Wholesale": "Represents wholesale markets and the traders who keep goods moving.",
  "Importers": "Represents importers on tariffs, customs procedures and clearance.",
  "Exporters": "Champions export competitiveness and access to world markets.",
  "E-Commerce": "Represents online sellers, marketplaces and the businesses building digital trade.",
  "Distribution & Supply Chain": "Represents distributors and the supply chains that connect producers to markets.",
  "Industrialists": "Represents industrial owners on energy, taxation and the investment climate.",
  "Manufacturing": "Advocates for manufacturing productivity, quality and competitiveness.",
  "Textile": "Represents Pakistan’s largest export sector on energy cost, exports and value addition.",
  "Engineering": "Represents engineering goods and light engineering industries.",
  "Small Industries": "Represents small and cottage industries and the livelihoods they support.",
  "Food & FMCG": "Represents food processing and fast-moving consumer goods businesses.",
  "Chemicals": "Represents chemicals and allied industries.",
  "SME": "The voice of small and medium enterprises: the backbone of Pakistan’s economy.",
  "Startup & Entrepreneurship": "Supports founders, start-ups and emerging businesses.",
  "Family Business": "Supports family-owned businesses on growth, governance and succession.",
  "Corporate Business": "Represents large companies and corporate groups.",
  "Agriculture & Agro-Industry": "Connects farming, food processing and rural enterprise to Pakistan’s growth.",
  "Energy": "Represents energy producers and users on affordable, reliable energy for industry.",
  "Information Technology": "Represents IT and IT-enabled services, including software exports.",
  "Digital Economy": "Represents digital payments, platforms and the online economy.",
  "Real Estate & Construction": "Represents construction, housing and allied industries.",
  "Transport & Logistics": "Represents freight, transport and logistics operators.",
  "Tourism & Hospitality": "Represents hotels, travel and tourism businesses.",
  "Banking & Financial Services": "Works on access to finance and credit for business.",
  "Women Entrepreneurs": "Gives women-led businesses representation, leadership and access to finance and markets.",
  "Youth Business": "Brings young entrepreneurs and future business leaders into national economic affairs.",
  "Overseas Pakistani Business": "Connects Pakistani businesspeople abroad with investment and trade at home.",
  "Professionals": "Represents professionals and experts who serve the business community.",
};

export const committeeMandates: Record<string, string[]> = {
  "Women & Youth Development Committee": ["Participation of women in business", "Youth leadership", "Inclusion across chapters"],
  "Digital Transformation Committee": ["Digital adoption", "Online services for members", "Technology policy"],
  "Economic Research Committee": ["Research agenda", "Economic data and analysis", "Policy recommendations"],
};

/** One-line mandate for each national portfolio (stored as the position's first responsibility). */
export const portfolioMandates: Record<string, string> = {
  "Executive Vice Chairman — Organization": "Leads organisational expansion and the national chapter network.",
  "Executive Vice Chairman — Trade & Commerce": "Leads UBA’s work on trade policy and the trading community.",
  "Executive Vice Chairman — Industry": "Leads industrial policy and manufacturing growth.",
  "Executive Vice Chairman — Government Affairs": "Leads engagement with government, regulators and public institutions.",
  "Executive Vice Chairman — Economic Policy": "Leads economic reform proposals and policy dialogue.",
  "Executive Vice Chairman — International Affairs": "Leads international partnerships and foreign business relations.",
  "Executive Vice Chairman — Corporate Affairs": "Leads corporate membership and business partnerships.",
  "Vice Chairman — Business & Trade": "Represents the trading and business community.",
  "Vice Chairman — Industry & Manufacturing": "Represents industry and manufacturing.",
  "Vice Chairman — SMEs": "Represents small and medium enterprises.",
  "Vice Chairman — Entrepreneurship": "Supports entrepreneurs and new ventures.",
  "Vice Chairman — Agriculture & Agro-Industry": "Represents agriculture and agro-industry.",
  "Vice Chairman — Investment & Finance": "Works on investment, finance and access to credit.",
  "Vice Chairman — Export & Import": "Works on exports, imports and market access.",
  "Vice Chairman — Technology & Digital Economy": "Represents technology and the digital economy.",
  "Vice Chairman — Energy": "Works on affordable, reliable energy for business.",
  "Vice Chairman — Real Estate & Construction": "Represents real estate and construction.",
  "Vice Chairman — Textile": "Represents the textile and apparel sector.",
  "Vice Chairman — Transport & Logistics": "Represents transport and logistics.",
  "Vice Chairman — Overseas Business": "Connects overseas Pakistani business with home.",
  "Vice Chairman — Women Entrepreneurs": "Represents women entrepreneurs and business professionals.",
  "Vice Chairman — Youth Business": "Represents young entrepreneurs and future leaders.",
  "Vice Chairman — Government Affairs": "Leads relations with government and public institutions.",
  "Vice Chairman — Legal Affairs": "Oversees legal and regulatory matters.",
  "Vice Chairman — Media": "Oversees media and public communications.",
  "Vice Chairman — Organization": "Supports organisational growth and coordination.",
  "Vice Chairman — Membership": "Supports membership growth and member services.",
  "Secretary General": "Chief Administrative Officer of UBA, leading the National Secretariat.",
};
