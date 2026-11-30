"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

type L = [string, string];
const before: L[] = [["/about", "About"], ["/manifesto", "Manifesto"], ["/leadership", "Leadership"]];
const organisation: L[] = [
  ["/organization/structure", "Organisational Structure"],
  ["/leadership/national-executive-council", "National Executive Council"],
  ["/leadership/secretariat", "National Secretariat"],
  ["/departments", "Departments"],
  ["/wings", "Sectoral Wings"],
  ["/committees", "Standing Committees"],
  ["/chapters/provinces", "Provincial Chapters"],
  ["/chapters/districts", "District Chapters"],
];
const after: L[] = [["/policy", "Policy & Trade"], ["/elections", "Elections"]];
const involved: L[] = [["/why-join", "Why join UBA"], ["/membership", "Membership"], ["/nominate", "Nominate for a post"], ["/start-a-chapter", "Start a chapter"], ["/faq", "FAQ"]];
const media: L[] = [["/gallery", "Gallery"], ["/news", "Newsroom"], ["/contact", "Contact"]];

function Dropdown({ label, items, wide }: { label: string; items: L[]; wide?: boolean }) {
  return (
    <div className="group relative">
      <button type="button" className="nav-link">{label} +</button>
      <div className={`invisible absolute right-0 top-full z-20 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${wide ? "w-64" : "w-44"}`}>
        <div className="border border-[#e5dfd2] bg-[#fbfaf7] p-3 shadow-lg">
          {items.map(([href, l]) => <Link key={href} href={href} className="block px-3 py-2 text-xs text-[#34443c] hover:text-[#9a7d42]">{l}</Link>)}
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="sticky top-0 z-50 border-b border-[#e8e3d7] bg-[#fbfaf7]/95 backdrop-blur">
      <div className="container flex h-[82px] items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="UBA home">
          <Image src="/images/uba-logo-2026.png" alt="" width={48} height={48} priority className="h-12 w-12 rounded-full" />
          <div className="leading-tight">
            <div className="font-serif text-[17px] tracking-[.08em] text-[#123b2d]">UNITED BUSINESS</div>
            <div className="text-[11px] tracking-[.29em] text-[#9a7d42]">ALLIANCE</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
          {before.map(([href, l]) => <Link key={href} href={href} className="nav-link">{l}</Link>)}
          <Dropdown label="Our Structure" items={organisation} wide />
          {after.map(([href, l]) => <Link key={href} href={href} className="nav-link">{l}</Link>)}
          <Dropdown label="Get involved" items={involved} wide />
          <Dropdown label="Media" items={media} />
          <Link href="/membership" className="solid-button">Membership</Link>
        </nav>
        <button className="inline-flex h-10 w-10 items-center justify-center text-[#123b2d] xl:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      {open && (
        <nav className="max-h-[75vh] overflow-y-auto border-t border-[#e8e3d7] bg-[#fbfaf7] px-6 py-5 xl:hidden">
          <div className="container flex flex-col gap-4">
            {before.map(([href, l]) => <Link key={href} href={href} onClick={close} className="nav-link">{l}</Link>)}
            <div className="eyebrow pt-2">Our Structure</div>
            {organisation.map(([href, l]) => <Link key={href} href={href} onClick={close} className="nav-link pl-3">{l}</Link>)}
            <div className="eyebrow pt-2">Get involved</div>
            {involved.map(([href, l]) => <Link key={href} href={href} onClick={close} className="nav-link pl-3">{l}</Link>)}
            <div className="eyebrow pt-2">More</div>
            {[...after, ...media].map(([href, l]) => <Link key={href} href={href} onClick={close} className="nav-link">{l}</Link>)}
          </div>
        </nav>
      )}
    </header>
  );
}
