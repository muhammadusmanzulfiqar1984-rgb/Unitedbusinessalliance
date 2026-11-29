import { SOCIALS } from "@/lib/contact";

type Network = (typeof SOCIALS)[number]["network"];

/** Logo marks drawn in currentColor (shapes from Simple Icons, CC0) so they take the site's gold. */
function Mark({ network }: { network: Network }) {
  if (network === "facebook") {
    return <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden><path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.3-.04-1.3-.13-2.47-.13-2.45 0-4.12 1.49-4.12 4.23v2.36H7.43v3.2h2.77V22h3.3z" /></svg>;
  }
  if (network === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (network === "x") {
    return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg>;
  }
  return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.71 1.637-1.459 3.37-1.459 3.601 0 4.267 2.37 4.267 4.773v6.188zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452z" /></svg>;
}

/**
 * UBA's social accounts as gold logo marks in a thin gold ring, matching the site.
 * Accounts without an address yet are shown but not linked.
 */
export function SocialLinks({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const ring = tone === "dark"
    ? "border-[#b99a55]/70 text-[#e0c37f]"
    : "border-[#b99a55] text-[#9a7d42]";
  const hover = tone === "dark"
    ? "hover:bg-[#b99a55] hover:text-[#0b2a20] hover:border-[#b99a55]"
    : "hover:bg-[#b99a55] hover:text-white";
  return (
    <ul className="flex flex-wrap gap-2.5" aria-label="UBA on social media">
      {SOCIALS.map((s) => {
        const base = `flex h-10 w-10 items-center justify-center rounded-full border transition ${ring}`;
        return (
          <li key={s.network}>
            {s.href ? (
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`UBA on ${s.label}`} title={s.label} className={`${base} ${hover}`}><Mark network={s.network} /></a>
            ) : (
              <span title={`${s.label}: coming soon`} aria-label={`${s.label} (coming soon)`} className={`${base} cursor-default`}><Mark network={s.network} /></span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
