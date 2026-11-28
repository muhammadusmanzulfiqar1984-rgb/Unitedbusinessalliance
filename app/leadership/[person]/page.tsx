import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { people, personById, positionLabel, positionsHeldBy, unitById } from "@/lib/org";
import { leaderMedia } from "@/lib/media";
import { MediaGrid } from "@/components/media-grid";

export function generateStaticParams() {
  return people.map((p) => ({ person: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ person: string }> }): Promise<Metadata> {
  const { person } = await params;
  const p = personById(person);
  return { title: p ? p.name : "Leadership" };
}

export default async function ProfilePage({ params }: { params: Promise<{ person: string }> }) {
  const { person: id } = await params;
  const person = personById(id);
  if (!person) notFound();
  const held = positionsHeldBy(person.id);
  const primary = held[0];
  const unit = primary ? unitById(primary.unit) : undefined;
  const messages = leaderMedia.filter((m) => m.caption.startsWith(person.name));
  const details: [string, string | undefined][] = [
    ["Designation", held.map(positionLabel).join(" · ")],
    ["Organisational unit", unit?.name],
    ["Province", person.province],
    ["District", person.district],
    ["City", person.city],
    ["Business / Organisation", person.organisation],
    ["Sector", person.sector],
    ["Appointment date", person.appointmentDate],
  ];

  return (
    <div className="container py-20">
      <Link href="/leadership" className="text-xs font-semibold uppercase tracking-[.12em] text-[#9a7d42]">← Leadership</Link>
      <div className="mt-10 grid gap-12 lg:grid-cols-[2fr_3fr]">
        <div className="relative aspect-[4/5] overflow-hidden border border-[#e5dfd2] bg-[#f0eee6]">
          {person.photo && <Image src={person.photo} alt={person.name} fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-top" />}
        </div>
        <div>
          <div className="eyebrow">{primary ? positionLabel(primary) : "Office-bearer"}</div>
          <h1 className="mt-4 font-serif text-5xl leading-tight text-[#123b2d]">{person.name}</h1>
          <p className="mt-2 text-sm uppercase tracking-[.14em] text-[#8a806c]">United Business Alliance</p>

          <dl className="mt-10 divide-y divide-[#e5dfd2] border-y border-[#e5dfd2]">
            {details.filter(([, v]) => v).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[160px_1fr] gap-4 py-3 text-sm"><dt className="text-[#8a806c]">{k}</dt><dd className="text-[#243a30]">{v}</dd></div>
            ))}
          </dl>

          <h2 className="mt-10 font-serif text-2xl text-[#123b2d]">Biography</h2>
          <p className="mt-3 text-sm leading-7 text-[#66736c]">{person.biography ?? "Biography to be published."}</p>

          {primary?.responsibilities && (
            <>
              <h2 className="mt-10 font-serif text-2xl text-[#123b2d]">Responsibilities</h2>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-[#52645a]">
                {primary.responsibilities.map((r) => <li key={r} className="flex gap-3"><span className="text-[#b99a55]">—</span>{r}</li>)}
              </ul>
            </>
          )}
        </div>
      </div>

      {messages.length > 0 && (
        <section className="mt-20">
          <div className="eyebrow">In their words</div>
          <div className="mt-8"><MediaGrid items={messages} columns={4} /></div>
        </section>
      )}
    </div>
  );
}
