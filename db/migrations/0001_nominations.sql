CREATE TYPE "public"."nomination_kind" AS ENUM('position', 'chapter');--> statement-breakpoint
CREATE TYPE "public"."nomination_status" AS ENUM('new', 'reviewing', 'accepted', 'declined');--> statement-breakpoint
CREATE TABLE "nominations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"kind" "nomination_kind" NOT NULL,
	"position_id" text,
	"name" text NOT NULL,
	"phone" text,
	"email" text,
	"organisation" text,
	"province" text,
	"city" text,
	"chapter_area" text,
	"message" text,
	"status" "nomination_status" DEFAULT 'new' NOT NULL,
	"review_note" text,
	"reviewed_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "nominations" ADD CONSTRAINT "nominations_position_id_positions_id_fk" FOREIGN KEY ("position_id") REFERENCES "public"."positions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "nominations" ADD CONSTRAINT "nominations_reviewed_by_users_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "nominations_created_idx" ON "nominations" USING btree ("created_at");