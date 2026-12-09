import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrg } from "@/lib/org";
import { MediaGrid } from "@/components/media-grid";
import { chairmanMedia, storyMedia } from "@/lib/media";

const CHAIRMAN_ID = "mian-muhammad-usman";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ person: string }> }): Promise<Metadata> {
  const { person } = await params;
  const p = (await getOrg()).personById(person);
  return { title: p ? p.name : "Leadership" };
}

const fmt = (d?: string) => (d ? new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : undefined);

export default async function ProfilePage({ params }: { params: Promise<{ person: string }> }) {
  const { person: id } = await params;
  const org = await getOrg();
  const person = org.personById(id);
  if (!person) notFound();
  const held = org.positionsHeldBy(person.id);
  const primary = held[0];
  const unit = primary ? org.unitById(primary.unit) : undefined;
  const socials = Object.entries(person.social).filter(([, v]) => v);
  const details: [string, string | undefined][] = [
    ["Designation", held.map(org.positionLabel).join(" · ") || undefined],
    ["Organisational unit", unit?.name],
    ["Province", person.province],
    ["District", person.district],
    ["City", person.city],
    ["Business / Organisation", person.organisation],
    ["Sector", person.sector],
    ["Appointment date", fmt(primary?.appointedOn)],
    ["Email", person.contactEmail],
    ["Telephone", person.contactPhone],
  ];

  return (
    <div className="container py-20">
      <Link href="/leadership" className="text-xs font-semibold uppercase tracking-[.12em] text-[#9a7d42]">← Leadership</Link>
      <div className="mt-10 grid gap-12 lg:grid-cols-[2fr_3fr]">
        <div className="relative aspect-[4/5] overflow-hidden border border-[#e5dfd2] bg-[#f0eee6]">
          {person.photo && <Image src={person.photo} alt={person.name} fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-top" />}
        </div>
        <div>
          <div className="eyebrow">{primary ? org.positionLabel(primary) : "Office-bearer"}</div>
          <h1 className="mt-4 font-serif text-5xl leading-tight text-[#123b2d]">{person.name}</h1>
          <p className="mt-2 text-sm uppercase tracking-[.14em] text-[#8a806c]">United Business Alliance</p>

          <dl className="mt-10 divide-y divide-[#e5dfd2] border-y border-[#e5dfd2]">
            {details.filter(([, v]) => v).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[160px_1fr] gap-4 py-3 text-sm"><dt className="text-[#8a806c]">{k}</dt><dd className="text-[#243a30]">{v}</dd></div>
            ))}
          </dl>
          {socials.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-3">{socials.map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener noreferrer" className="border border-[#d8c89e] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[.12em] text-[#8d733d]">{k}</a>)}</div>
          )}

          {(person.biography || person.id !== CHAIRMAN_ID) && (
            <>
              <h2 className="mt-10 font-serif text-2xl text-[#123b2d]">Biography</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#66736c]">{person.biography ?? "Biography to be published."}</p>
            </>
          )}

          {primary && primary.responsibilities.length > 0 && (
            <>
              <h2 className="mt-10 font-serif text-2xl text-[#123b2d]">Responsibilities</h2>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-[#52645a]">
                {primary.responsibilities.map((r) => <li key={r} className="flex gap-3"><span className="text-[#b99a55]">—</span>{r}</li>)}
              </ul>
            </>
          )}
        </div>
      </div>

      {person.id === CHAIRMAN_ID && (
        <>
          <section className="mt-20 border-t-2 border-[#b99a55] pt-12">
            <div className="eyebrow">In his words</div>
            <h2 className="mt-3 font-serif text-3xl text-[#123b2d]">One voice for the business community.</h2>
            <div className="mt-8"><MediaGrid items={chairmanMedia} columns={3} /></div>
          </section>
          <section className="mt-20">
            <div className="eyebrow">The road to the Alliance</div>
            <h2 className="mt-3 font-serif text-3xl text-[#123b2d]">Leaders are made long before they are elected.</h2>
            <p className="mt-3 mb-8 max-w-2xl text-sm leading-7 text-[#66736c]">Years in Pakistan’s business community, from BMP’s first FPCCI campaign in Faisalabad to the Senate.</p>
            <MediaGrid items={storyMedia} columns={4} />
          </section>
        </>
      )}
    </div>
  );
}
