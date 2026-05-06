import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1D4ED8',
          orange: '#F59E0B',
          ink: '#111827',
          sky: '#EAF3FF',
        },
        agro: {
          primary: '#236B3B',
          secondary: '#3F8F4F',
          light: '#E9F7ED',
        },
        auto: {
          primary: '#1D4ED8',
          secondary: '#38BDF8',
          light: '#EAF3FF',
        },
        zambia: {
          green: '#198754',
          red: '#DC3545',
          black: '#1A1D23',
          orange: '#F59E0B',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 60px rgba(17, 24, 39, 0.10)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
}

export default config
