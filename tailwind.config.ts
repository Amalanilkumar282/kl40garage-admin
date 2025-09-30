import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          black: '#000000',
          yellow: '#FFD700',
          red: '#DC2626',
          orange: '#F97316',
          white: '#FFFFFF',
        },
        dark: {
          50: '#f5f5f5',
          100: '#e5e5e5',
          200: '#cccccc',
          300: '#b3b3b3',
          400: '#999999',
          500: '#666666',
          600: '#4d4d4d',
          700: '#333333',
          800: '#1a1a1a',
          900: '#0d0d0d',
        }
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
        'gradient-accent': 'linear-gradient(135deg, #FFD700 0%, #F97316 100%)',
      },
    },
  },
  plugins: [],
}
export default config
