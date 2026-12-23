import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  safelist: ['btn-primary', 'btn-light', 'btn-ghost'],
  theme: {
    extend: {
      colors: {
        lilac: '#1C1D18',
        plum: '#C6FF3D',
        ink: '#F2EFE7',
        paper: '#10100E',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Literata Variable"', 'Georgia', 'Cambria', 'serif'],
      },
    },
  },
  plugins: [],
};
export default config;
