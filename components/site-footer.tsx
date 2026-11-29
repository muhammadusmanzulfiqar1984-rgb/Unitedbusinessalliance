import Image from "next/image";
import Link from "next/link";
import { CONTACT } from "@/lib/contact";

const FACEBOOK = "https://www.facebook.com/people/United-Business-Alliance/61596398227119/";

/** Two link columns of equal length keep the footer balanced. */
const organisation: [string, string][] = [
  ["/organization/structure", "Organisational Structure"],
  ["/leadership", "Leadership"],
  ["/leadership/national-executive-council", "National Executive Council"],
  ["/departments", "Departments"],
  ["/wings", "Sectoral Wings"],
  ["/chapters", "Chapters"],
];
const explore: [string, string][] = [
  ["/about", "About UBA"],
  ["/manifesto", "Manifesto"],
  ["/policy", "Policy & Trade"],
  ["/fpcci", "FPCCI Elections"],
  ["/gallery", "Gallery"],
  ["/news", "Newsroom"],
];
const legal: [string, string][] = [["/privacy", "Privacy Policy"], ["/cookies", "Cookie Policy"], ["/terms", "Terms of Use"]];

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="eyebrow">{title}</div>
      <div className="mt-3 mb-5 h-px w-10 bg-[#b99a55]/60" />
      {children}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#0b2a20] text-white">
      <div className="container grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        <Column title="United Business Alliance">
          <div className="flex items-center gap-3">
            <Image src="/images/uba-logo.jpg" alt="" width={52} height={52} className="h-13 w-13 rounded-full" />
            <div className="font-serif text-lg leading-tight tracking-[.06em] text-[#e0c37f]">One Vision.<br />One Voice.</div>
          </div>
          <p className="mt-5 text-sm leading-7 text-white/65">A national platform for business dialogue, trade development and responsible economic policy engagement.</p>
          <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 border border-white/20 px-3 py-2 text-[11px] font-semibold uppercase tracking-[.14em] text-white/80 hover:border-[#e0c37f] hover:text-[#e0c37f]">Facebook ↗</a>
        </Column>

        <Column title="Organisation">
          <ul className="space-y-3 text-sm text-white/75">{organisation.map(([href, l]) => <li key={href}><Link href={href} className="hover:text-[#e0c37f]">{l}</Link></li>)}</ul>
        </Column>

        <Column title="Explore">
          <ul className="space-y-3 text-sm text-white/75">{explore.map(([href, l]) => <li key={href}><Link href={href} className="hover:text-[#e0c37f]">{l}</Link></li>)}</ul>
        </Column>

        <Column title="Contact">
          <ul className="space-y-3 text-sm leading-6 text-white/75">
            <li><span className="block text-[10px] uppercase tracking-[.16em] text-white/45">{CONTACT.officeLabel}</span>{CONTACT.address}</li>
            <li><span className="text-white/45">Tel </span><a href={CONTACT.phoneHref} className="hover:text-[#e0c37f]">{CONTACT.phone}</a></li>
            <li><a href={`mailto:${CONTACT.email}`} className="hover:text-[#e0c37f]">{CONTACT.email}</a></li>
            <li><a href={CONTACT.webHref} target="_blank" rel="noopener noreferrer" className="hover:text-[#e0c37f]">{CONTACT.web}</a></li>
          </ul>
          <Link href="/membership" className="mt-5 inline-block bg-[#b99a55] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[.12em] text-[#17251f] hover:bg-[#d0b575]">Become a member</Link>
        </Column>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center gap-3 py-6 text-center">
          <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[.14em] text-white/60">
            {legal.map(([href, l]) => <Link key={href} href={href} className="hover:text-[#e0c37f]">{l}</Link>)}
          </nav>
          <div className="text-[10px] tracking-[.14em] text-white/40">© {new Date().getFullYear()} UNITED BUSINESS ALLIANCE. ALL RIGHTS RESERVED.</div>
          <div className="text-[10px] tracking-[.14em] text-white/40">UNITY IN BUSINESS · INDEPENDENCE IN REPRESENTATION · RESPONSIBILITY IN LEADERSHIP</div>
        </div>
      </div>
    </footer>
  );
}
