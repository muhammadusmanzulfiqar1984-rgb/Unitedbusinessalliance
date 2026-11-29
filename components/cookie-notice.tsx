"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "uba-cookie-notice";

/**
 * Informational notice. The public site sets no cookies, so there is nothing to
 * accept or reject; the notice only explains this. Closing it is remembered in
 * local storage (not a cookie).
 */
export function CookieNotice() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { setShow(localStorage.getItem(KEY) !== "seen"); } catch { setShow(true); }
  }, []);
  if (!show) return null;
  const close = () => {
    try { localStorage.setItem(KEY, "seen"); } catch { /* private mode: just hide */ }
    setShow(false);
  };
  return (
    <div role="region" aria-label="Cookie notice" className="fixed inset-x-0 bottom-0 z-[60] border-t border-[#b99a55]/40 bg-[#0b2a20]/97 text-white shadow-[0_-8px_24px_rgba(0,0,0,.18)] backdrop-blur">
      <div className="container flex flex-col items-center gap-3 py-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-[13px] leading-6 text-white/80">
          This website uses <strong className="text-white">no advertising or tracking cookies</strong>. Only an essential security cookie is used, for authorised staff who sign in.{" "}
          <Link href="/cookies" className="whitespace-nowrap text-[#e0c37f] underline underline-offset-4">Cookie Policy</Link>
        </p>
        <button type="button" onClick={close} className="shrink-0 bg-[#b99a55] px-6 py-2.5 text-[11px] font-bold uppercase tracking-[.14em] text-[#17251f] hover:bg-[#d0b575]">OK</button>
      </div>
    </div>
  );
}
