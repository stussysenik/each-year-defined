/** The six domains a find can belong to. Stable wire values. */
export const DOMAINS = ['EVENT', 'IDEA', 'SOUND', 'SCREEN', 'MACHINE', 'LIFE'] as const;

export type Domain = (typeof DOMAINS)[number];

/** A single verifiable artifact from a year. THEN = why, AFTER = after. */
export interface Find {
  /** Stable id: F-<year>-<two digits>. */
  id: string;
  domain: Domain;
  title: string;
  /** Human date, e.g. "17 December 1903". */
  when: string;
  /** Place or institution, e.g. "Kitty Hawk, North Carolina". */
  where: string;
  /** What happened, in one or two sentences. */
  body: string;
  /** THEN — what it meant at the time. */
  why: string;
  /** AFTER — what it set in motion. */
  after: string;
  /** Primary source URL. Required; a find without one is not shipped. */
  source: string;
}

export interface Source {
  title: string;
  url: string;
}

/** One dig site: a year and the finds recovered from it. */
export interface YearRecord {
  /** 2000–2026. */
  year: number;
  /** Short verdict in uppercase, e.g. "LIFT OFF". */
  seal: string;
  /** Editorial headline for the year. */
  title: string;
  /** The year essay tying the finds together. */
  note: string;
  finds: Find[];
  /** Optional additional reading. */
  sources?: Source[];
}

export function isDomain(value: string): value is Domain {
  return (DOMAINS as readonly string[]).includes(value);
}

/** Runtime guard for untrusted research batches before they enter the DB. */
export function isFind(value: unknown): value is Find {
  if (typeof value !== 'object' || value === null) return false;
  const f = value as Record<string, unknown>;
  return (
    typeof f.id === 'string' &&
    typeof f.domain === 'string' &&
    isDomain(f.domain) &&
    typeof f.title === 'string' &&
    typeof f.when === 'string' &&
    typeof f.where === 'string' &&
    typeof f.body === 'string' &&
    typeof f.why === 'string' &&
    typeof f.after === 'string' &&
    typeof f.source === 'string' &&
    f.source.startsWith('http')
  );
}

export function isYearRecord(value: unknown): value is YearRecord {
  if (typeof value !== 'object' || value === null) return false;
  const y = value as Record<string, unknown>;
  return (
    typeof y.year === 'number' &&
    y.year >= 2000 &&
    y.year <= 2026 &&
    typeof y.seal === 'string' &&
    typeof y.title === 'string' &&
    typeof y.note === 'string' &&
    Array.isArray(y.finds) &&
    y.finds.length > 0 &&
    y.finds.every(isFind)
  );
}
