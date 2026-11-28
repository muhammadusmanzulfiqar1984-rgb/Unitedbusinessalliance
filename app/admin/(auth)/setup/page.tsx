import type { Metadata } from "next";
import { SetupForm } from "../auth-forms";
export const metadata: Metadata = { title: "Set your password" };
export default async function SetupPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token = "" } = await searchParams;
  return (<><h1 className="font-serif text-2xl text-[#123b2d]">Set your password</h1><p className="mb-6 mt-2 text-sm text-[#66736c]">You have been invited to administer the UBA website.</p><SetupForm token={token} /></>);
}
