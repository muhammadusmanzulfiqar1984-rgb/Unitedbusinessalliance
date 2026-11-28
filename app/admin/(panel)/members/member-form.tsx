import { Button, Field, Input, Select, Textarea } from "@/components/admin/ui";
import type { schema } from "@/db";

type Member = Partial<typeof schema.members.$inferSelect>;
const STATUS: [string, string][] = [["applied", "Applied"], ["under_review", "Under review"], ["active", "Active"], ["suspended", "Suspended"], ["lapsed", "Lapsed"], ["rejected", "Rejected"]];

export function MemberForm({ action, member = {}, categories, chapters, submit, disabled }: {
  action: (f: FormData) => Promise<void>; member?: Member; categories: [string, string][]; chapters: [string, string][]; submit: string; disabled?: boolean;
}) {
  return (
    <form action={action} className="grid gap-4 md:grid-cols-2">
      {member.id && <input type="hidden" name="id" value={member.id} />}
      <Field label="Name"><Input name="name" defaultValue={member.name ?? ""} required disabled={disabled} /></Field>
      <Field label="Business / Organisation"><Input name="organisation" defaultValue={member.organisation ?? ""} disabled={disabled} /></Field>
      <Field label="Category"><Select name="categoryId" defaultValue={member.categoryId ?? categories[0]?.[0]} options={categories} disabled={disabled} /></Field>
      <Field label="Status"><Select name="status" defaultValue={member.status ?? "applied"} options={STATUS} disabled={disabled} /></Field>
      <Field label="Email"><Input name="email" type="email" defaultValue={member.email ?? ""} disabled={disabled} /></Field>
      <Field label="Phone"><Input name="phone" defaultValue={member.phone ?? ""} disabled={disabled} /></Field>
      <Field label="Province"><Input name="province" defaultValue={member.province ?? ""} disabled={disabled} /></Field>
      <Field label="City"><Input name="city" defaultValue={member.city ?? ""} disabled={disabled} /></Field>
      <Field label="Sector"><Input name="sector" defaultValue={member.sector ?? ""} disabled={disabled} /></Field>
      <Field label="Chapter"><Select name="chapterId" defaultValue={member.chapterId ?? ""} options={[["", "— None —"], ...chapters]} disabled={disabled} /></Field>
      <Field label="Joined on"><Input name="joinedOn" type="date" defaultValue={member.joinedOn ?? ""} disabled={disabled} /></Field>
      <div className="md:col-span-2"><Field label="Notes (internal)"><Textarea name="notes" rows={3} defaultValue={member.notes ?? ""} disabled={disabled} /></Field></div>
      {!disabled && <div className="md:col-span-2"><Button type="submit">{submit}</Button></div>}
    </form>
  );
}
