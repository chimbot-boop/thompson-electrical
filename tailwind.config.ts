import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black:    '#0F1010',
          surface:  '#1A1A1C',
          border:   '#2A2A2D',
          copper:   '#C87941',
          'copper-hover': '#D68B50',
          electric: '#0EA5E9',
          steel:    '#8A9098',
          paper:    '#F5F1EB',
          white:    '#FFFFFF',
        },
      },
      fontFamily: {
        display: ['var(--font-barlow-condensed)', 'sans-serif'],
        body:    ['var(--font-dm-sans)', 'sans-serif'],
      },
      spacing: {
        section: '6rem',
        'section-sm': '4rem',
      },
    },
  },
  plugins: [],
}

export default config
