import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'var(--bg)',
        foreground: 'var(--fg)',
        muted: '#e9e9e7',
        accent: 'var(--accent)',
      },
      container: {
        center: true,
        padding: '1rem',
      },
      screens: {
        xl: '1280px',
      },
    },
  },
  plugins: [],
};

export default config;
