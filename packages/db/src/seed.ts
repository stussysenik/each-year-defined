import { YEARS } from '@eyd/data';
import { db } from './client';
import { finds, years } from './schema';

async function seed() {
  if (!YEARS.length) {
    console.error('FAIL — no year data. Run `pnpm --filter @eyd/data generate` first.');
    process.exit(1);
  }
  await db.delete(finds);
  await db.delete(years);
  for (const y of YEARS) {
    await db.insert(years).values({
      year: y.year,
      seal: y.seal,
      title: y.title,
      note: y.note,
    });
    await db.insert(finds).values(
      y.finds.map((f) => ({
        id: f.id,
        year: y.year,
        domain: f.domain,
        title: f.title,
        when: f.when,
        where: f.where,
        body: f.body,
        why: f.why,
        after: f.after,
        source: f.source,
      })),
    );
  }
  console.log(`PASS — seeded ${YEARS.length} years, ${YEARS.reduce((n, y) => n + y.finds.length, 0)} finds`);
}

seed().catch((error) => {
  console.error('FAIL — seed:', error);
  process.exit(1);
});
