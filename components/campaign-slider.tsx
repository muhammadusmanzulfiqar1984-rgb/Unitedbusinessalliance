import Image from "next/image";
import Link from "next/link";
import { fpcciMedia } from "@/lib/media";

const CSS =
  "@keyframes uba-slide{from{transform:translateX(0)}to{transform:translateX(-50%)}}" +
  ".campaign-track{animation:uba-slide 60s linear infinite}" +
  ".campaign-slider:hover .campaign-track{animation-play-state:paused}" +
  "@media(prefers-reduced-motion:reduce){.campaign-track{animation:none}.campaign-slider{overflow-x:auto}}";

/** Homepage strip of the FPCCI election campaign pictures, moving continuously; each links to the Elections page. */
export function CampaignSlider() {
  const items = [...fpcciMedia, ...fpcciMedia];
  return (
    <section className="bg-[#0b2a20] py-14 text-white" aria-label="FPCCI elections campaign">
      <div className="container flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="eyebrow">FPCCI elections</div>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl">Ayesha Farooqui: a stronger voice for women in business.</h2>
        </div>
        <Link href="/elections" className="text-xs font-bold uppercase tracking-[.1em] text-[#d9c184] hover:underline">View the campaign →</Link>
      </div>
      <div className="campaign-slider mt-10 overflow-hidden">
        <div className="campaign-track flex w-max gap-5 px-5">
          {items.map((item, i) => (
            <Link key={i} href="/elections" aria-hidden={i >= fpcciMedia.length} tabIndex={i >= fpcciMedia.length ? -1 : undefined} className="relative block aspect-[4/5] w-[220px] shrink-0 overflow-hidden border border-[#b99a55]/40 bg-[#123b2d] md:w-[280px]">
              <Image src={item.src} alt={i >= fpcciMedia.length ? "" : item.alt} fill sizes="280px" className="object-cover" />
            </Link>
          ))}
        </div>
      </div>
      <style>{CSS}</style>
    </section>
  );
}
