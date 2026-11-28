"use client";
import { useActionState, useState } from "react";
import { inviteUser, reissueInvite, type InviteState } from "../../actions/users";
import { Button, Field, Flash, Input, Select } from "@/components/admin/ui";

function LinkBox({ state }: { state: InviteState }) {
  const [copied, setCopied] = useState(false);
  if (!state?.link) return <Flash error={state?.error} />;
  return (
    <div className="mt-4 border-l-2 border-[#b99a55] bg-[#f2efe6] p-4 text-sm text-[#2c4237]">
      <p className="font-semibold">Invitation link for {state.email}</p>
      <p className="mt-1 text-xs">Send this privately (for example by WhatsApp). It works once and expires in 7 days. It will not be shown again.</p>
      <div className="mt-3 flex gap-2">
        <input readOnly value={state.link} className="min-w-0 flex-1 border border-[#d9d2c2] bg-white px-2 py-1.5 font-mono text-xs" onFocus={(e) => e.currentTarget.select()} />
        <button type="button" onClick={() => navigator.clipboard.writeText(state.link!).then(() => setCopied(true))} className="border border-[#d8c89e] bg-white px-3 text-[11px] font-bold uppercase tracking-[.12em] text-[#8d733d]">{copied ? "Copied" : "Copy"}</button>
      </div>
    </div>
  );
}

export function InviteForm({ roles, units }: { roles: [string, string][]; units: [string, string][] }) {
  const [state, action, pending] = useActionState(inviteUser, undefined);
  return (
    <form action={action} className="space-y-4">
      <Field label="Full name"><Input name="name" required /></Field>
      <Field label="Email"><Input name="email" type="email" required /></Field>
      <Field label="Role"><Select name="role" defaultValue="editor" options={roles} /></Field>
      <Field label="Scope (scoped roles only)" hint="Provincial, district, wing and committee administrators manage only this unit and what sits under it."><Select name="scopeUnitId" options={[["", "— Not scoped —"], ...units]} /></Field>
      <Button type="submit" disabled={pending}>{pending ? "Creating…" : "Create invitation"}</Button>
      <LinkBox state={state} />
    </form>
  );
}

export function ReissueForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState(reissueInvite, undefined);
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <button disabled={pending} className="text-[11px] font-bold uppercase tracking-[.12em] text-[#8d733d]">{pending ? "…" : "New invite link"}</button>
      <LinkBox state={state} />
    </form>
  );
}
