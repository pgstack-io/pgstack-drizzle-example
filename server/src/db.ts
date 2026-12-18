import { drizzle } from "drizzle-orm/node-postgres";
import { withPgStack } from "@pgstack-io/drizzle";

export const db = withPgStack(drizzle(process.env.POSTGRES_DB_URI!));
