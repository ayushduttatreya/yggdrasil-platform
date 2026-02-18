/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-void': 'var(--bg-void)',
        'bg-base': 'var(--bg-base)',
        'bg-surface': 'var(--bg-surface)',
        'bg-elevated': 'var(--bg-elevated)',
        'bg-hover': 'var(--bg-hover)',

        'border-subtle': 'var(--border-subtle)',
        'border-default': 'var(--border-default)',
        'border-strong': 'var(--border-strong)',

        'gold-dim': 'var(--gold-dim)',
        'gold-mid': 'var(--gold-mid)',
        'gold-base': 'var(--gold-base)',
        'gold-bright': 'var(--gold-bright)',
        'gold-shine': 'var(--gold-shine)',

        'dept-eng': 'var(--eng)',
        'dept-eco': 'var(--eco)',
        'dept-mgt': 'var(--mgt)',
        'dept-com': 'var(--com)',
        'dept-law': 'var(--law)',
        'dept-comm': 'var(--comm)',
        'dept-sci': 'var(--sci)',

        // Remove old 'primary' if it conflicts, or map it to gold-base for backward compat during migration
        'primary': 'var(--gold-base)',
        'primary-light': 'var(--gold-bright)',
        'background': 'var(--bg-base)',
        'card': 'var(--bg-surface)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        mono: ['var(--font-mono)', 'monospace'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      fontSize: {
        'hero': 'var(--text-hero)',
        '3xl': 'var(--text-3xl)',
        '2xl': 'var(--text-2xl)',
        'xl': 'var(--text-xl)',
        'lg': 'var(--text-lg)',
        'md': 'var(--text-md)',
        'base': 'var(--text-base)',
        'sm': 'var(--text-sm)',
        'xs': 'var(--text-xs)',
      },
      borderRadius: {
        'sm': 'var(--radius-sm)',
        'md': 'var(--radius-md)',
        'lg': 'var(--radius-lg)',
      },
      boxShadow: {
        'sm': 'var(--shadow-sm)',
        'md': 'var(--shadow-md)',
        'lg': 'var(--shadow-lg)',
        'gold': 'var(--shadow-gold)',
      },
      animation: {
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin': 'spin 1s linear infinite',
      },
      keyframes: {
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.5' },
        },
        spin: {
          'to': { transform: 'rotate(360deg)' },
        }
      },
      transitionTimingFunction: {
        'out': 'var(--ease-out)',
        'in-out': 'var(--ease-in-out)',
      },
      transitionDuration: {
        'fast': 'var(--duration-fast)',
        'base': 'var(--duration-base)',
        'slow': 'var(--duration-slow)',
        'reveal': 'var(--duration-reveal)',
      }
    },
  },
  plugins: [],
}
