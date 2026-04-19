import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cabinet Grotesk', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        // Dark theme (default)
        background: 'var(--bg)',
        surface: 'var(--surface)',
        border: 'var(--border)',
        foreground: 'var(--foreground)',
        accent: {
          DEFAULT: 'var(--accent)',
          light: 'var(--accent-light)',
        },
        stat: {
          fitness: '#ef4444',
          study: '#3b82f6',
          social: '#a855f7',
          productivity: '#22c55e',
        },
        xp: {
          DEFAULT: 'var(--xp)',
          glow: 'var(--xp-glow)',
        },
      },
      borderRadius: {
        lg: '0.75rem',
        md: '0.5rem',
        sm: '0.25rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'stat-bar': '0 0 8px var(--stat-color)',
        'xp-glow': '0 0 20px var(--xp-glow)',
        'level-up': '0 0 40px var(--xp)',
        'surface': '0 4px 24px rgba(0,0,0,0.4)',
      },
      keyframes: {
        'xp-float': {
          '0%': { opacity: '1', transform: 'translateY(0) scale(1)' },
          '100%': { opacity: '0', transform: 'translateY(-40px) scale(1.2)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 8px var(--glow-color)' },
          '50%': { boxShadow: '0 0 20px var(--glow-color)' },
        },
        'level-celebration': {
          '0%': { opacity: '0', transform: 'scale(0.5) rotate(-10deg)' },
          '50%': { transform: 'scale(1.1) rotate(5deg)' },
          '100%': { opacity: '1', transform: 'scale(1) rotate(0deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'xp-float': 'xp-float 1s ease-out forwards',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'level-celebration': 'level-celebration 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        shimmer: 'shimmer 2s linear infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
