import 'dotenv/config';
import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import { DB_URL } from './paths';
import * as schema from './schema';

const authToken = process.env.TURSO_AUTH_TOKEN;

export const client = createClient({ url: DB_URL, authToken });
export const db = drizzle({ client, schema });
export { schema };
