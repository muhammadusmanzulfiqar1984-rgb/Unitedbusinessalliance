import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

export type DB = NeonHttpDatabase<typeof schema>;

/** Neon over HTTP in production; plain Postgres for a local test database (localhost URLs). */
export function makeDb(url: string): DB {
  const host = new URL(url).hostname;
  if (host === "localhost" || host === "127.0.0.1") {
    return drizzlePg(new Pool({ connectionString: url, max: 5 }), { schema }) as unknown as DB;
  }
  return drizzleNeon(neon(url), { schema });
}
