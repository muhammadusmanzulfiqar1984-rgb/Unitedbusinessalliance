import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrg } from "@/lib/org";
import { MediaGrid } from "@/components/media-grid";
import { chairmanMedia, storyMedia } from "@/lib/media";
import { CHAIRMAN } from "@/lib/chairman";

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

          {person.id === CHAIRMAN_ID && (
            <>
              <p className="mt-6 text-[11px] font-bold uppercase tracking-[.16em] text-[#8d733d]">{CHAIRMAN.headline} · {CHAIRMAN.cities}</p>
              <p className="mt-4 text-[15px] leading-8 text-[#52645a]">{CHAIRMAN.summary}</p>
              <div className="mt-8 grid grid-cols-2 gap-px border border-[#e5dfd2] bg-[#e5dfd2] sm:grid-cols-4">
                {CHAIRMAN.stats.map(([n, l]) => <div key={l} className="bg-[#123b2d] p-4 text-white"><div className="font-serif text-2xl text-[#d9c184]">{n}</div><div className="mt-1 text-[11px] leading-4 text-white/70">{l}</div></div>)}
              </div>
              <div className="mt-6 flex flex-wrap gap-3 text-[11px] font-semibold uppercase tracking-[.12em]">
                <a href={`mailto:${CHAIRMAN.email}`} className="bg-[#b99a55] px-3 py-2 text-[#17251f]">{CHAIRMAN.email}</a>
                {CHAIRMAN.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="border border-[#d8c89e] px-3 py-2 text-[#8d733d]">{l.label} ↗</a>)}
              </div>
            </>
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
            <div className="eyebrow">Career</div>
            <h2 className="mt-3 font-serif text-3xl text-[#123b2d]">Building trade across borders.</h2>
            <ol className="mt-8 divide-y divide-[#e5dfd2] border-y border-[#e5dfd2]">
              {CHAIRMAN.roles.map((r) => (
                <li key={r.org + r.title} className="grid gap-2 py-6 md:grid-cols-[220px_1fr] md:gap-8">
                  <div className="text-sm text-[#8a806c]">{r.years}<br />{r.place}</div>
                  <div>
                    <h3 className="font-serif text-xl text-[#123b2d]">{r.title} · <span className="text-[#8d733d]">{r.org}</span></h3>
                    {r.points.length > 0 && <ul className="mt-2 space-y-1.5 text-sm leading-6 text-[#52645a]">{r.points.map((pt) => <li key={pt} className="flex gap-3"><span className="text-[#b99a55]">—</span>{pt}</li>)}</ul>}
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section className="mt-16 grid gap-10 lg:grid-cols-2">
            <div className="bg-[#123b2d] p-8 text-white md:p-10">
              <div className="eyebrow">FPCCI & chambers</div>
              <h2 className="mt-3 font-serif text-2xl">Institutional leadership</h2>
              <ul className="mt-6 space-y-3 text-sm leading-6 text-white/85">{CHAIRMAN.institutional.map((t) => <li key={t} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d9c184]" />{t}</li>)}</ul>
            </div>
            <div className="border border-[#e5dfd2] bg-white p-8 md:p-10">
              <div className="eyebrow">Honours</div>
              <h2 className="mt-3 font-serif text-2xl text-[#123b2d]">Recognition</h2>
              <ul className="mt-6 divide-y divide-[#efe9dc] text-sm">{CHAIRMAN.honours.map(([a, b, y]) => <li key={a} className="grid grid-cols-[1fr_auto] gap-3 py-3"><span><span className="text-[#123b2d]">{a}</span><br /><span className="text-[#8a806c]">{b}</span></span><span className="font-semibold text-[#8d733d]">{y}</span></li>)}</ul>
            </div>
          </section>
          <section className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="border border-[#e5dfd2] bg-[#f8f6f0] p-7"><div className="eyebrow">Institutional recognition</div><p className="mt-3 text-sm leading-7 text-[#52645a]">{CHAIRMAN.recognition.join(" · ")}</p><div className="eyebrow mt-6">Media coverage</div><p className="mt-3 text-sm leading-7 text-[#52645a]">{CHAIRMAN.media.join(" · ")}</p></div>
            <div className="border border-[#e5dfd2] bg-[#f8f6f0] p-7"><div className="eyebrow">Selected research</div><ul className="mt-3 space-y-3 text-sm leading-6 text-[#52645a]">{CHAIRMAN.research.map((t) => <li key={t}>{t}</li>)}</ul></div>
            <div className="border border-[#e5dfd2] bg-[#f8f6f0] p-7"><div className="eyebrow">Education</div><ul className="mt-3 space-y-3 text-sm leading-6 text-[#52645a]">{CHAIRMAN.education.map((t) => <li key={t}>{t}</li>)}</ul><div className="eyebrow mt-6">Languages</div><p className="mt-3 text-sm text-[#52645a]">{CHAIRMAN.languages}</p></div>
          </section>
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
