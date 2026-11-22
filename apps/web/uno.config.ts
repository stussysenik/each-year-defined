import { defineConfig, presetWind3 } from 'unocss';

export default defineConfig({
  presets: [presetWind3()],
  theme: {
    colors: {
      paper: '#e9e3d5',
      'paper-raised': '#f1ecdf',
      rule: '#cabfa8',
      'rule-soft': '#dcd2bc',
      ink: '#211d17',
      'ink-2': '#4c4538',
      'ink-3': '#7c7260',
      seal: '#a23b26',
    },
  },
});
