"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AYESHA_APPEAL, AYESHA_RESULT, ELECTION_TERM, MILESTONES, RESULT_UNTIL, UBA_ELECTION_POINTS, UBA_HEADLINE, pkDayDiff } from "@/lib/election";

const notices = ["A national platform for business dialogue", "Trade competitiveness and market access", "Responsible institutional engagement", "Membership now open"];

const CSS =
  "@keyframes uba-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}" +
  ".roller-track{animation:uba-marquee 34s linear infinite}.roller-track.slow{animation-duration:70s}" +
  ".roller:hover .roller-track{animation-play-state:paused}" +
  "@media(prefers-reduced-motion:reduce){.roller-track{animation:none;flex-wrap:wrap;width:auto;white-space:normal}}";

/**
 * The running banner under the header. During the FPCCI election period it
 * becomes a red breaking-news ticker that always leads with the next stage of
 * the official schedule (switching automatically by Pakistan time); afterwards
 * it returns to UBA's standing notices.
 */
export function MotionRoller({ initialNow }: { initialNow: number }) {
  const [now, setNow] = useState(initialNow);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);

  const pollingEnd = new Date(MILESTONES.find((m) => m.short.startsWith("Polling"))!.due).getTime();
  if (now > pollingEnd && now < new Date(RESULT_UNTIL).getTime()) {
    const result = AYESHA_RESULT.map((t) => ({ text: t, strong: true }));
    return (
      <Link href="/elections#result" className="roller relative flex items-stretch overflow-hidden border-b border-[#8f0d16] bg-[#c8102e] text-white" aria-label={`Breaking: ${AYESHA_RESULT[0]}. View the result.`}>
        <span className="relative z-10 flex shrink-0 items-center gap-2 bg-white px-3 py-2.5 text-[10px] font-extrabold uppercase tracking-[.18em] text-[#c8102e] shadow-[6px_0_12px_rgba(0,0,0,.18)] sm:px-4">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#c8102e]" aria-hidden />
          Breaking<span className="hidden sm:inline">· FPCCI Elections {ELECTION_TERM}</span>
        </span>
        <span className="min-w-0 flex-1 overflow-hidden">
          <span className="roller-track slow flex w-max items-center gap-8 py-2.5 pl-6" aria-hidden>
            {[...result, ...result].map((it, i) => (
              <span key={i} className="flex items-center gap-8 whitespace-nowrap text-[11px] tracking-[.06em]">
                <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
                <span className="font-extrabold uppercase">{it.text}</span>
              </span>
            ))}
          </span>
        </span>
        <style>{CSS}</style>
      </Link>
    );
  }

  const upcoming = MILESTONES.filter((m) => new Date(m.due).getTime() > now);

  if (!upcoming.length) {
    return (
      <div className="roller overflow-hidden border-b border-[#d9cfb7] bg-[#eee9dc]" aria-label="UBA announcements">
        <div className="roller-track flex w-max items-center gap-10 py-3">
          {[...notices, ...notices].map((item, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap text-[10px] font-semibold tracking-[.17em] text-[#315344]"><span className="h-1.5 w-1.5 rounded-full bg-[#b99a55]" />{item}</span>
          ))}
        </div>
        <style>{CSS}</style>
      </div>
    );
  }

  const [next, ...rest] = upcoming;
  const days = pkDayDiff(new Date(now), new Date(next.due));
  const rel = days <= 0 ? "TODAY" : days === 1 ? "TOMORROW" : null;
  const headline = `${next.short}${rel ? ` — ${rel}` : ""}: ${next.when}`;
  const polling = MILESTONES.find((m) => m.short.startsWith("Polling"));
  const following = rest.slice(0, 2);
  if (polling && polling !== next && !following.includes(polling)) following.push(polling);
  const items: { text: string; strong?: boolean }[] = [
    ...AYESHA_APPEAL.map((t) => ({ text: t, strong: true })),
    { text: UBA_HEADLINE, strong: true },
    { text: headline, strong: true },
    ...following.map((m) => ({ text: `${m.short}: ${m.when}` })),
    ...UBA_ELECTION_POINTS.map((t) => ({ text: t })),
  ];

  return (
    <Link href="/elections#schedule" className="roller relative flex items-stretch overflow-hidden border-b border-[#8f0d16] bg-[#c8102e] text-white" aria-label={`Breaking: ${UBA_HEADLINE}. ${headline} View the schedule.`}>
      <span className="relative z-10 flex shrink-0 items-center gap-2 bg-white px-3 py-2.5 text-[10px] font-extrabold uppercase tracking-[.18em] text-[#c8102e] shadow-[6px_0_12px_rgba(0,0,0,.18)] sm:px-4">
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#c8102e]" aria-hidden />
        Breaking<span className="hidden sm:inline">· FPCCI Elections {ELECTION_TERM}</span>
      </span>
      <span className="min-w-0 flex-1 overflow-hidden">
        <span className="roller-track slow flex w-max items-center gap-8 py-2.5 pl-6" aria-hidden>
          {[...items, ...items].map((it, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap text-[11px] tracking-[.06em]">
              <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
              <span className={it.strong ? "font-extrabold uppercase" : "font-medium"}>{it.text}</span>
            </span>
          ))}
        </span>
      </span>
      <style>{CSS}</style>
    </Link>
  );
}
