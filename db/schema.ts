import { boolean, date, index, integer, jsonb, pgEnum, pgTable, text, timestamp, uuid, type AnyPgColumn } from "drizzle-orm/pg-core";

// ---------------------------------------------------------------- enums
export const unitKind = pgEnum("unit_kind", [
  "national", "office", "council", "secretariat", "department", "wing", "committee",
  "province", "region", "division", "district", "city", "town", "local",
]);
export const positionStatus = pgEnum("position_status", ["appointed", "elected", "acting", "vacant", "suspended", "archived"]);
export const role = pgEnum("role", [
  "super_admin", "chairman_office", "national_admin", "secretariat_admin", "provincial_admin",
  "district_admin", "wing_admin", "committee_admin", "membership_admin", "editor", "viewer",
]);
export const memberStatus = pgEnum("member_status", ["applied", "under_review", "active", "suspended", "lapsed", "rejected"]);

// ---------------------------------------------------------------- organisation
/** Every organisational unit: national, offices, secretariat, departments, wings, committees and all geographic chapters. Parent-child via parentId. */
export const orgUnits = pgTable("org_units", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  kind: unitKind("kind").notNull(),
  parentId: text("parent_id").references((): AnyPgColumn => orgUnits.id, { onDelete: "restrict" }),
  groupName: text("group_name"),
  summary: text("summary"),
  mandate: text("mandate").array().notNull().default([]),
  province: text("province"),
  sort: integer("sort").notNull().default(0),
  published: boolean("published").notNull().default(true),
  archived: boolean("archived").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("org_units_parent_idx").on(t.parentId), index("org_units_kind_idx").on(t.kind)]);

/** A position exists whether or not anyone holds it. */
export const positions = pgTable("positions", {
  id: text("id").primaryKey(),
  unitId: text("unit_id").notNull().references(() => orgUnits.id, { onDelete: "restrict" }),
  title: text("title").notNull(),
  rank: integer("rank").notNull().default(0),
  responsibilities: text("responsibilities").array().notNull().default([]),
  published: boolean("published").notNull().default(true),
  archived: boolean("archived").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("positions_unit_idx").on(t.unitId)]);

/** Office-bearer profiles. */
export const officeBearers = pgTable("office_bearers", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  photoUrl: text("photo_url"),
  province: text("province"),
  district: text("district"),
  city: text("city"),
  organisation: text("organisation"),
  sector: text("sector"),
  biography: text("biography"),
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  social: jsonb("social").$type<Record<string, string>>().notNull().default({}),
  published: boolean("published").notNull().default(true),
  archived: boolean("archived").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/**
 * Appointments are the history. The current holder of a position is the row with endedAt = null.
 * Changing leadership ends the current row and inserts a new one, so nothing is overwritten.
 */
export const appointments = pgTable("appointments", {
  id: uuid("id").primaryKey().defaultRandom(),
  positionId: text("position_id").notNull().references(() => positions.id, { onDelete: "restrict" }),
  personId: text("person_id").references(() => officeBearers.id, { onDelete: "restrict" }),
  status: positionStatus("status").notNull(),
  appointedOn: date("appointed_on"),
  expiresOn: date("expires_on"),
  authority: text("authority"),
  notification: text("notification"),
  note: text("note"),
  endedAt: timestamp("ended_at", { withTimezone: true }),
  endedReason: text("ended_reason"),
  createdBy: uuid("created_by").references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("appointments_position_idx").on(t.positionId), index("appointments_person_idx").on(t.personId)]);

// ---------------------------------------------------------------- membership
export const membershipCategories = pgTable("membership_categories", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  sort: integer("sort").notNull().default(0),
});

export const members = pgTable("members", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  organisation: text("organisation"),
  categoryId: text("category_id").notNull().references(() => membershipCategories.id),
  status: memberStatus("status").notNull().default("applied"),
  email: text("email"),
  phone: text("phone"),
  province: text("province"),
  city: text("city"),
  sector: text("sector"),
  chapterId: text("chapter_id").references(() => orgUnits.id),
  notes: text("notes"),
  joinedOn: date("joined_on"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

// ---------------------------------------------------------------- access
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  role: role("role").notNull(),
  /** For scoped roles (provincial, district, wing, committee admins): the unit they manage, including its sub-units. */
  scopeUnitId: text("scope_unit_id").references(() => orgUnits.id),
  passwordHash: text("password_hash"),
  inviteTokenHash: text("invite_token_hash"),
  inviteExpiresAt: timestamp("invite_expires_at", { withTimezone: true }),
  failedLogins: integer("failed_logins").notNull().default(0),
  lockedUntil: timestamp("locked_until", { withTimezone: true }),
  active: boolean("active").notNull().default(true),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const sessions = pgTable("sessions", {
  /** SHA-256 of the cookie token; the raw token is never stored. */
  id: text("id").primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const media = pgTable("media", {
  id: uuid("id").primaryKey().defaultRandom(),
  url: text("url").notNull(),
  pathname: text("pathname").notNull(),
  contentType: text("content_type"),
  size: integer("size"),
  uploadedBy: uuid("uploaded_by").references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Append-only. The app never updates or deletes rows here. */
export const auditLogs = pgTable("audit_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  actorId: uuid("actor_id").references(() => users.id),
  actorEmail: text("actor_email"),
  action: text("action").notNull(),
  targetType: text("target_type").notNull(),
  targetId: text("target_id"),
  detail: jsonb("detail").$type<Record<string, unknown>>().notNull().default({}),
  at: timestamp("at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("audit_logs_at_idx").on(t.at)]);

// ---------------------------------------------------------------- nominations & chapter interest
export const nominationKind = pgEnum("nomination_kind", ["position", "chapter"]);
export const nominationStatus = pgEnum("nomination_status", ["new", "reviewing", "accepted", "declined"]);

/** Public submissions: nominations for open posts and requests to start a chapter. Reviewed in the admin panel. */
export const nominations = pgTable("nominations", {
  id: uuid("id").primaryKey().defaultRandom(),
  kind: nominationKind("kind").notNull(),
  positionId: text("position_id").references(() => positions.id, { onDelete: "set null" }),
  name: text("name").notNull(),
  phone: text("phone"),
  email: text("email"),
  organisation: text("organisation"),
  province: text("province"),
  city: text("city"),
  chapterArea: text("chapter_area"),
  message: text("message"),
  status: nominationStatus("status").notNull().default("new"),
  reviewNote: text("review_note"),
  reviewedBy: uuid("reviewed_by").references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("nominations_created_idx").on(t.createdAt)]);
