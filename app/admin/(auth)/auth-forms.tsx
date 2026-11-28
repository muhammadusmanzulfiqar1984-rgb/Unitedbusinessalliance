"use client";
import { useActionState } from "react";
import { acceptInvite, login } from "../actions/auth";
import { Button, Field, Flash, Input } from "@/components/admin/ui";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="space-y-5">
      <Flash error={state?.error} />
      <Field label="Email"><Input name="email" type="email" autoComplete="username" required /></Field>
      <Field label="Password"><Input name="password" type="password" autoComplete="current-password" required /></Field>
      <Button type="submit" disabled={pending} className="w-full">{pending ? "Signing in…" : "Sign in"}</Button>
    </form>
  );
}

export function SetupForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(acceptInvite, undefined);
  return (
    <form action={action} className="space-y-5">
      <Flash error={state?.error} />
      <input type="hidden" name="token" value={token} />
      <Field label="New password" hint="At least 12 characters. A short sentence is easiest to remember."><Input name="password" type="password" autoComplete="new-password" required minLength={12} /></Field>
      <Field label="Confirm password"><Input name="confirm" type="password" autoComplete="new-password" required minLength={12} /></Field>
      <Button type="submit" disabled={pending} className="w-full">{pending ? "Saving…" : "Set password and sign in"}</Button>
    </form>
  );
}
