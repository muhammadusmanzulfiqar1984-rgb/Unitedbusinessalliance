import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";
import { makeDb as makeNeonDb, type DB } from "./client";

/**
 * Database client for command-line scripts (seed, content, admin invite).
 * Plain Postgres for a local test database (localhost URLs), Neon otherwise.
 * Kept separate so the website bundle never includes the `pg` driver.
 */
export function makeDb(url: string): DB {
  const host = new URL(url).hostname;
  if (host === "localhost" || host === "127.0.0.1") {
    return drizzlePg(new Pool({ connectionString: url, max: 5 }), { schema }) as unknown as DB;
  }
  return makeNeonDb(url);
}
