import { Platform } from 'react-native';
import type { YearRecord } from '@eyd/data';

/** Simulators reach the host on localhost; Android uses the emulator alias. */
const fallback =
  process.env.EXPO_PUBLIC_API_URL ??
  (Platform.OS === 'android' ? 'http://10.0.2.2:3001' : 'http://localhost:3001');
const API = fallback.replace(/\/$/, '');

export async function getYears(signal?: AbortSignal): Promise<YearRecord[]> {
  const res = await fetch(`${API}/years`, { signal });
  if (!res.ok) throw new Error(`API returned ${res.status}`);
  return (await res.json()) as YearRecord[];
}

export async function getYear(year: number, signal?: AbortSignal): Promise<YearRecord> {
  const res = await fetch(`${API}/years/${year}`, { signal });
  if (!res.ok) throw new Error(res.status === 404 ? `No record for ${year}` : `API returned ${res.status}`);
  return (await res.json()) as YearRecord;
}
