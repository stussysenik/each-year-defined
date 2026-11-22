import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** One DB file for the whole repo, regardless of which package's cwd runs a script. */
const srcDir = dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = resolve(srcDir, '../../..');
export const DB_FILE = resolve(REPO_ROOT, 'eyd.db');
export const DB_URL = process.env.TURSO_DATABASE_URL ?? `file:${DB_FILE}`;
