import { serve } from '@hono/node-server';
import type { Domain, Find, YearRecord } from '@eyd/data';
import { db, finds, years } from '@eyd/db';
import { asc, eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { cors } from 'hono/cors';

type FindRow = typeof finds.$inferSelect;

const toFind = (row: FindRow): Find => ({ ...row, domain: row.domain as Domain });

const app = new Hono();

app.use('/*', cors());

app.get('/health', (c) => c.json({ ok: true }));

app.get('/years', async (c) => {
  const allYears = await db.select().from(years).orderBy(asc(years.year));
  const allFinds = await db.select().from(finds).orderBy(asc(finds.id));

  const byYear = new Map<number, Find[]>();
  for (const row of allFinds) {
    const list = byYear.get(row.year) ?? [];
    list.push(toFind(row));
    byYear.set(row.year, list);
  }

  const payload: YearRecord[] = allYears.map((y) => ({ ...y, finds: byYear.get(y.year) ?? [] }));
  return c.json(payload);
});

app.get('/years/:year', async (c) => {
  const year = Number(c.req.param('year'));
  if (!Number.isInteger(year)) return c.json({ error: 'Year must be an integer' }, 400);

  const [row] = await db.select().from(years).where(eq(years.year, year)).limit(1);
  if (!row) return c.json({ error: `No record for ${year}` }, 404);

  const rows = await db.select().from(finds).where(eq(finds.year, year)).orderBy(asc(finds.id));
  const payload: YearRecord = { ...row, finds: rows.map(toFind) };
  return c.json(payload);
});

const port = Number(process.env.PORT ?? 3001);
serve({ fetch: app.fetch, port }, (info) => {
  console.log(`PASS — API listening on http://localhost:${info.port}`);
});
