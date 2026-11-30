import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

export type DB = NeonHttpDatabase<typeof schema>;

/**
 * Database client for the running website (Vercel or Cloudflare Workers): Neon over HTTP.
 * Reads bypass Next.js's data cache so every render sees live data.
 */
export function makeDb(url: string): DB {
  return drizzle(neon(url, { fetchOptions: { cache: "no-store" } }), { schema });
}
