import Image from "next/image";
import Link from "next/link";
import { requireUser } from "@/lib/auth/session";
import { hasPermission, ROLE_LABELS, type Permission } from "@/lib/auth/rbac";
import { logout } from "../actions/auth";

const NAV: [string, string, Permission][] = [
  ["/admin", "Dashboard", "leadership.read"],
  ["/admin/positions", "Positions & appointments", "leadership.read"],
  ["/admin/people", "Office-bearers", "people.read"],
  ["/admin/units", "Units & chapters", "leadership.read"],
  ["/admin/nominations", "Nominations", "leadership.read"],
  ["/admin/history", "Appointment history", "leadership.read"],
  ["/admin/members", "Members", "members.read"],
  ["/admin/users", "Users & access", "users.manage"],
  ["/admin/audit", "Audit log", "audit.read"],
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const nav = NAV.filter(([, , p]) => hasPermission(user.role, p));
  return (
    <div className="min-h-screen bg-[#f7f5ef] lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="border-b border-[#e5dfd2] bg-[#0b2a20] text-white lg:min-h-screen lg:border-b-0">
        <div className="flex items-center gap-3 px-5 py-5">
          <Image src="/images/uba-logo-2026.png" alt="" width={36} height={36} className="h-9 w-9 rounded-full" />
          <div className="leading-tight"><div className="font-serif text-[13px] tracking-[.08em]">UBA ADMIN</div><Link href="/" className="text-[10px] tracking-[.14em] text-[#d9c184]">VIEW SITE ↗</Link></div>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible" aria-label="Admin">
          {nav.map(([href, label]) => <Link key={href} href={href} className="whitespace-nowrap px-3 py-2 text-[13px] text-white/80 hover:bg-white/10 hover:text-white">{label}</Link>)}
        </nav>
        <div className="hidden border-t border-white/10 px-5 py-4 text-xs lg:block">
          <div className="font-semibold">{user.name}</div>
          <div className="mt-0.5 text-white/60">{ROLE_LABELS[user.role]}</div>
          <form action={logout} className="mt-3"><button className="text-[11px] font-bold uppercase tracking-[.12em] text-[#d9c184] hover:underline">Sign out</button></form>
        </div>
      </aside>
      <main className="min-w-0 px-5 py-8 md:px-10">
        <div className="mb-6 flex items-center justify-end gap-4 text-xs text-[#66736c] lg:hidden">{user.name} · <form action={logout}><button className="font-bold uppercase tracking-[.1em] text-[#8d733d]">Sign out</button></form></div>
        {children}
      </main>
    </div>
  );
}
