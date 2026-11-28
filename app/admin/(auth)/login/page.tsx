import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { LoginForm } from "../auth-forms";
export const metadata: Metadata = { title: "Sign in" };
export default async function LoginPage() {
  if (await getCurrentUser()) redirect("/admin");
  return (<><h1 className="mb-6 font-serif text-2xl text-[#123b2d]">Sign in</h1><LoginForm /></>);
}
