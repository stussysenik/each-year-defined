/** The ledger palette, shared by every screen. Warm paper, warm ink, one seal. */
export const ink = {
  paper: '#e9e3d5',
  paperRaised: '#f1ecdf',
  rule: '#cabfa8',
  ruleSoft: '#dcd2bc',
  ink: '#211d17',
  inkSecondary: '#4c4538',
  inkMuted: '#7c7260',
  seal: '#a23b26',
} as const;

export const DOMAIN_COLORS: Record<string, string> = {
  EVENT: '#8c3b28',
  IDEA: '#3f6152',
  SOUND: '#4a5878',
  SCREEN: '#7a5b3a',
  MACHINE: '#55503f',
  LIFE: '#6b4552',
};
