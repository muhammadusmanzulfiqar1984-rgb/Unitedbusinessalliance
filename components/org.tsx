import Image from "next/image";
import Link from "next/link";
import { personById, type Position } from "@/lib/org";

/** Executive profile card. Empty positions show POSITION VACANT. */
export function PositionCard({ position, size = "md" }: { position: Position; size?: "lg" | "md" }) {
  const person = personById(position.holderId);
  const body = (
    <>
      <div className={`relative overflow-hidden bg-[#f0eee6] ${size === "lg" ? "aspect-[4/5]" : "aspect-[4/5]"}`}>
        {person?.photo ? (
          <Image src={person.photo} alt={person.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover object-top transition duration-500 group-hover:scale-[1.02]" />
        ) : person ? (
          <div className="flex h-full items-center justify-center font-serif text-5xl text-[#b49a5a]">{person.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center border-b border-dashed border-[#d8c89e] bg-[#f6f3ea] text-center">
            <div className="h-14 w-14 rounded-full border border-dashed border-[#c9b27a]" />
            <span className="mt-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9a7d42]">Position vacant</span>
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="eyebrow">{position.title}</div>
        <h3 className={`mt-2 font-serif text-[#123b2d] ${size === "lg" ? "text-2xl" : "text-xl"}`}>{person ? person.name : "POSITION VACANT"}</h3>
        {person && <p className="mt-2 text-[11px] uppercase tracking-[0.12em] text-[#8a806c]">View profile →</p>}
      </div>
    </>
  );
  return person ? (
    <Link href={`/leadership/${person.id}`} className="group block overflow-hidden border border-[#e5dfd2] bg-white">{body}</Link>
  ) : (
    <article className="overflow-hidden border border-[#e5dfd2] bg-white">{body}</article>
  );
}

/** Compact list of positions for large units (departments, wings, offices). */
export function PositionList({ positions }: { positions: Position[] }) {
  return (
    <ul className="divide-y divide-[#ece6d8]">
      {positions.map((p) => {
        const person = personById(p.holderId);
        return (
          <li key={p.id} className="flex items-baseline justify-between gap-4 py-2.5 text-sm">
            <span className="text-[#33463c]">{p.title}</span>
            {person ? (
              <Link href={`/leadership/${person.id}`} className="shrink-0 font-semibold text-[#123b2d] hover:text-[#9a7d42]">{person.name}</Link>
            ) : (
              <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a8916a]">Position vacant</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function RoleList({ roles }: { roles: string[] }) {
  return (
    <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-sm text-[#52645a] sm:grid-cols-2">
      {roles.map((r) => <li key={r} className="flex gap-2"><span className="text-[#b99a55]">·</span>{r}</li>)}
    </ul>
  );
}

export function SubNav({ links, current }: { links: [string, string][]; current: string }) {
  return (
    <nav className="mt-10 flex flex-wrap gap-2" aria-label="Section navigation">
      {links.map(([href, label]) => (
        <Link key={href} href={href} aria-current={href === current ? "page" : undefined} className={`border px-4 py-2 text-[11px] font-semibold uppercase tracking-[.14em] ${href === current ? "border-[#123b2d] bg-[#123b2d] text-white" : "border-[#d8c89e] text-[#8d733d] hover:bg-[#f2efe6]"}`}>{label}</Link>
      ))}
    </nav>
  );
}

export const leadershipNav: [string, string][] = [
  ["/leadership", "Office-bearers"],
  ["/leadership/national-executive-council", "National Executive Council"],
  ["/leadership/secretariat", "National Secretariat"],
];

export const organisationNav: [string, string][] = [
  ["/organization/structure", "Structure"],
  ["/departments", "Departments"],
  ["/wings", "Sectoral wings"],
  ["/committees", "Committees"],
  ["/chapters/provinces", "Provincial chapters"],
  ["/chapters/districts", "District chapters"],
];
