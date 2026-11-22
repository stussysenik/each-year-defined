import { defaultConfig } from '@tamagui/config/v6';
import { createTamagui } from 'tamagui';

/** Tamagui carries the theme contract; bespoke ledger CSS carries the print texture. */
export const tamaguiConfig = createTamagui({
  ...defaultConfig,
  tokens: {
    ...defaultConfig.tokens,
    color: {
      ...defaultConfig.tokens.color,
      paper: '#e9e3d5',
      paperRaised: '#f1ecdf',
      rule: '#cabfa8',
      ruleSoft: '#dcd2bc',
      ink: '#211d17',
      inkSecondary: '#4c4538',
      inkMuted: '#7c7260',
      seal: '#a23b26',
    },
  },
});

export type TamaguiConfig = typeof tamaguiConfig;

declare module 'tamagui' {
  interface TamaguiCustomConfig extends TamaguiConfig {}
}
