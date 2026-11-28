import Image from "next/image";
import type { Metadata } from "next";
import { SectionIntro } from "@/components/section-intro";
import { MediaGrid } from "@/components/media-grid";
import { leaderMedia } from "@/lib/media";

export const metadata: Metadata = { title: "Leadership" };

const leaders = [
  { role: "Chairman", name: "Mian Muhammad Usman", image: "/images/leadership/Mian-Muhammad-usman.jpg", note: "Founding office-bearer" },
  { role: "President", name: "Asim Raza Ahmed", image: "/images/leadership/Raza Ahmed.jpg", note: "Founding office-bearer" },
  { role: "Vice Chairman", name: "Chaudhary Abdul Rauf", image: "/images/leadership/Chaudhary Abdul Rauf.jpg", note: "Founding office-bearer" },
  { role: "Vice Chairman, Government Affairs", name: "Ayesha Farooqui", image: "/images/leadership/Ayesha-Farooqui.jpg", note: "Founding office-bearer" },
  { role: "Chairman Punjab", name: "Chaudhary Muhammad Asad", image: "/images/leadership/Chaudhary Asad.jpg", note: "Provincial office-bearer" },
  { role: "Secretary General", name: "Ahmed Jawad", image: "/images/leadership/Ahmed-jawad.jpg", note: "Founding office-bearer" },
  { role: "Senior Vice Chairman", name: "Khwaja Habib Ur Rehman", note: "Founding office-bearer" },
];

export default function LeadershipPage() {
  return (
    <div className="container py-20">
      <SectionIntro
        eyebrow="Governance"
        title="Leadership and accountability."
        text="The founding and provincial leadership of United Business Alliance."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {leaders.map((leader) => (
          <article key={leader.role} className="overflow-hidden border border-[#e5dfd2] bg-white">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#f0eee6]">
              {leader.image ? (
                <Image
                  src={leader.image}
                  alt={leader.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center text-center text-[#8c927f]">
                  <div className="font-serif text-5xl text-[#b49a5a]">{leader.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div>
                  <span className="mt-3 text-[10px] uppercase tracking-[0.22em]">Portrait to be added</span>
                </div>
              )}
            </div>
            <div className="p-6">
              <div className="eyebrow">{leader.role}</div>
              <h2 className="mt-2 font-serif text-xl text-[#123b2d]">{leader.name}</h2>
              <p className="mt-2 text-xs uppercase tracking-[0.12em] text-[#8a806c]">{leader.note}</p>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-20">
        <div className="eyebrow">In their words</div>
        <h2 className="mt-3 mb-8 font-serif text-3xl text-[#123b2d]">Messages from the leadership.</h2>
        <MediaGrid items={leaderMedia} columns={4} />
      </section>

      <p className="mt-8 max-w-4xl text-xs leading-6 text-[#7a817b]">
        Pakistan Business Forum (PBF) is a separate organisation.
      </p>
    </div>
  );
}
