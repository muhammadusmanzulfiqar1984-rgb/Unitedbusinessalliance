import type { schema } from "@/db";

export type Role = (typeof schema.role.enumValues)[number];

export type Permission =
  | "leadership.read" | "leadership.manage"        // positions, appointments, vacancies
  | "people.read" | "people.edit" | "people.publish" // profiles, photos, biographies
  | "units.manage"                                  // chapters, departments, wings, committees, hierarchy
  | "members.read" | "members.manage"
  | "users.manage"
  | "audit.read"
  | "directory.export";

const ALL: Permission[] = ["leadership.read", "leadership.manage", "people.read", "people.edit", "people.publish", "units.manage", "members.read", "members.manage", "users.manage", "audit.read", "directory.export"];
const LEADERSHIP_ADMIN: Permission[] = ["leadership.read", "leadership.manage", "people.read", "people.edit", "people.publish", "units.manage", "directory.export"];

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  super_admin: ALL,
  chairman_office: [...LEADERSHIP_ADMIN, "members.read", "audit.read"],
  national_admin: [...LEADERSHIP_ADMIN, "members.read", "members.manage", "audit.read"],
  secretariat_admin: [...LEADERSHIP_ADMIN, "members.read"],
  provincial_admin: LEADERSHIP_ADMIN,
  district_admin: LEADERSHIP_ADMIN,
  wing_admin: LEADERSHIP_ADMIN,
  committee_admin: LEADERSHIP_ADMIN,
  membership_admin: ["members.read", "members.manage", "leadership.read", "people.read"],
  editor: ["leadership.read", "people.read", "people.edit"],
  viewer: ["leadership.read", "people.read", "members.read"],
};

/** Roles limited to one unit and everything under it. */
export const SCOPED_ROLES: Role[] = ["provincial_admin", "district_admin", "wing_admin", "committee_admin"];

export const ROLE_LABELS: Record<Role, string> = {
  super_admin: "Super Administrator",
  chairman_office: "Chairman’s Office",
  national_admin: "National Administrator",
  secretariat_admin: "Secretariat Administrator",
  provincial_admin: "Provincial Administrator",
  district_admin: "District Administrator",
  wing_admin: "Wing Administrator",
  committee_admin: "Committee Administrator",
  membership_admin: "Membership Administrator",
  editor: "Editor",
  viewer: "Viewer",
};

export const hasPermission = (role: Role, p: Permission) => ROLE_PERMISSIONS[role].includes(p);
