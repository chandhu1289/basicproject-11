/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        glass: '0 0 0 1px rgba(99,102,241,0.12) inset, 0 0 40px rgba(99,102,241,0.10)',
      },
      backgroundImage: {
        'grid-neon':
          "radial-gradient(circle at 30% 20%, rgba(99,102,241,0.30), transparent 45%), radial-gradient(circle at 70% 70%, rgba(34,211,238,0.18), transparent 50%)",
      },
    },
  },
  plugins: [],
}

