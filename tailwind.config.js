/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        folha: {
          DEFAULT: '#1E3A2B',
          claro: '#2F5443',
          escuro: '#132720',
        },
        papaia: {
          DEFAULT: '#E8721C',
          escuro: '#C85D12',
          claro: '#F0812C',
        },
        aveia: {
          DEFAULT: '#F2ECD9',
          escuro: '#E7DFC5',
        },
        casca: '#241E15',
        ouro: '#D6A23C',
        musgo: '#C9D2B8',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        sans: ['var(--font-schibsted)', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'monospace'],
      },
      borderRadius: {
        selo: '2rem 0.5rem 2rem 0.5rem',
      },
    },
  },
  plugins: [],
};
