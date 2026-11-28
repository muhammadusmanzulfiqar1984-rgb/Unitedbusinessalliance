import Link from "next/link";
import type { ReactNode } from "react";

export const inputCls = "mt-1.5 w-full border border-[#d9d2c2] bg-white px-3 py-2.5 text-sm text-[#1d2d25] outline-none focus:border-[#b99a55] focus:ring-1 focus:ring-[#b99a55]";

export function PageHead({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#e5dfd2] pb-6">
      <div>
        <h1 className="font-serif text-3xl text-[#123b2d]">{title}</h1>
        {sub && <p className="mt-2 max-w-2xl text-sm text-[#66736c]">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({ title, children, className = "" }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`border border-[#e5dfd2] bg-white p-6 ${className}`}>
      {title && <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[.16em] text-[#9a7d42]">{title}</h2>}
      {children}
    </section>
  );
}

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block text-xs font-semibold text-[#3a4d43]">
      {label}
      {children}
      {hint && <span className="mt-1 block text-[11px] font-normal text-[#8a8f88]">{hint}</span>}
    </label>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={inputCls} />;
}
export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={4} {...props} className={inputCls} />;
}
export function Select({ options, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { options: [string, string][] }) {
  return (
    <select {...props} className={inputCls}>
      {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </select>
  );
}

export function Button({ children, variant = "primary", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "danger" }) {
  const cls = {
    primary: "bg-[#123b2d] text-white hover:bg-[#0b2a20]",
    secondary: "border border-[#d8c89e] bg-white text-[#8d733d] hover:bg-[#f6f3ea]",
    danger: "border border-[#e3b9b0] bg-white text-[#a33a26] hover:bg-[#fbefec]",
  }[variant];
  return <button {...props} className={`inline-flex items-center justify-center px-4 py-2.5 text-[11px] font-bold uppercase tracking-[.12em] transition ${cls} ${props.className ?? ""}`}>{children}</button>;
}

export function LinkButton({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="inline-flex items-center justify-center bg-[#123b2d] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[.12em] text-white hover:bg-[#0b2a20]">{children}</Link>;
}

export function Flash({ msg, error }: { msg?: string; error?: string }) {
  if (!msg && !error) return null;
  return <div role="status" className={`mb-6 border-l-2 px-4 py-3 text-sm ${error ? "border-[#a33a26] bg-[#fbefec] text-[#7d2b1c]" : "border-[#b99a55] bg-[#f2efe6] text-[#2c4237]"}`}>{error ?? msg}</div>;
}

export function StatusPill({ status }: { status: string }) {
  const cls = status === "vacant" ? "bg-[#f6f3ea] text-[#9a7d42]" : status === "suspended" || status === "archived" ? "bg-[#fbefec] text-[#a33a26]" : "bg-[#e6efe9] text-[#1f5a3f]";
  return <span className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-[.12em] ${cls}`}>{status}</span>;
}

export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto border border-[#e5dfd2] bg-white">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-[#e5dfd2] bg-[#f8f6f0] text-[10px] uppercase tracking-[.14em] text-[#8a806c]">
          <tr>{head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-[#efe9dc]">{children}</tbody>
      </table>
    </div>
  );
}
