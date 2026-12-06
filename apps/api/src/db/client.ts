// postgres connection to gp-db1.infra.parallelsky.net

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "@goodpuppy/shared/src/db/schema";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL not set");

const client = postgres(connectionString, {connection:{search_path:"test2"}});
export const db = drizzle(client, { schema });