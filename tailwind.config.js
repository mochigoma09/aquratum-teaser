/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '"Noto Sans JP"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        'base-white': '#F3F2EE',
        'surface-top': '#F4F5F7',
        slate: {
          brand: '#3B4652',
        },
        'pale-blue': '#9FB3C2',
        deep: '#0F1722',
        member: {
          shizuku: '#2B3E50',
          nagi: '#E8E6DF',
          fumi: '#7D6E87',
          sena: '#4A6B5D',
          rei: '#A67B5B',
        },
      },
      borderRadius: {
        none: '0px',
        xs: '2px',
      },
    },
  },
  plugins: [],
}
