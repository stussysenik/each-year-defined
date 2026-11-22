import type { YearRecord } from '@eyd/data';
import { Ledger } from '@/components/ledger';

export const dynamic = 'force-dynamic';

async function getYears(): Promise<YearRecord[]> {
  const api = process.env.API_URL ?? 'http://localhost:3001';
  const res = await fetch(`${api}/years`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`API returned ${res.status}`);
  return res.json() as Promise<YearRecord[]>;
}

export default async function Page() {
  try {
    const years = await getYears();
    return <Ledger years={years} />;
  } catch (error) {
    const reason = error instanceof Error ? error.message : 'unknown error';
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
        <p className="eyebrow mono">EXCAVATION UNAVAILABLE</p>
        <h1 className="thesis">The index could not be recovered</h1>
        <p className="field-note">The API did not respond: {reason}. Start the API on port 3001, then reload.</p>
      </main>
    );
  }
}
