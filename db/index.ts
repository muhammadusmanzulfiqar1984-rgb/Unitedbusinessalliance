import "server-only";
import { makeDb } from "./client";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set");

export const db = makeDb(url);
export { schema };
