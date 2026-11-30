import Image from "next/image";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f5f2e9] px-4 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex items-center gap-3">
          <Image src="/images/uba-logo-2026.png" alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
          <div className="leading-tight"><div className="font-serif text-[15px] tracking-[.08em] text-[#123b2d]">UNITED BUSINESS ALLIANCE</div><div className="text-[10px] tracking-[.26em] text-[#9a7d42]">ADMINISTRATION</div></div>
        </div>
        <div className="border border-[#e5dfd2] bg-white p-8">{children}</div>
      </div>
    </div>
  );
}
