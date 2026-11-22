import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';
import { DB_FILE, DB_URL } from './src/paths';

console.log(`DB — ${DB_FILE}`);

const common = { schema: './src/schema.ts', out: './drizzle' };

/** Local libSQL uses `sqlite`; Turso needs the `turso` dialect to carry its auth token. */
export default defineConfig(
  process.env.TURSO_DATABASE_URL
    ? {
        ...common,
        dialect: 'turso',
        dbCredentials: { url: DB_URL, authToken: process.env.TURSO_AUTH_TOKEN },
      }
    : { ...common, dialect: 'sqlite', dbCredentials: { url: DB_URL } },
);
