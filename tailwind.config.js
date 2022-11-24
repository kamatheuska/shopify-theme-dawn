/** @type {import('tailwindcss').Config} */
module.exports = {
  enabled: false,
  content: [
    './layout/*.liquid',
    './templates/*.liquid',
    './sections/*.liquid',
    './snippets/*.liquid',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
