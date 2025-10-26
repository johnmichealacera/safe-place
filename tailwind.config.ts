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
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        warm: {
          50: '#fef9f5',
          100: '#fef3eb',
          200: '#fde6d7',
          300: '#fbd4b9',
          400: '#f8b890',
          500: '#f59e6b',
          600: '#f18447',
          700: '#e86f2f',
          800: '#d95f23',
          900: '#b94e1f',
          950: '#6d280d',
        },
        sage: {
          50: '#f4f7f2',
          100: '#e6ede2',
          200: '#cedcc7',
          300: '#b0c5a5',
          400: '#94b085',
          500: '#789d67',
          600: '#5c7e4d',
          700: '#4a6440',
          800: '#3e5136',
          900: '#38452f',
          950: '#1c2418',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)'],
      },
    },
  },
  plugins: [],
}
export default config
