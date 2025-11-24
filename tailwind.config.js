/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // 👈 مهم جداً
  content: ['./index.html', './src/**/*.{svelte,js,ts}'],
  theme: {
    extend: {},
  },
  plugins: [],
};
