/** Local build of the styles previously provided by the Tailwind CDN. */
module.exports = {
  content: ['./*.html'],
  darkMode: 'class',
  theme: { extend: {
    colors: { primary: '#4A9CCF', 'background-light': '#F9FCFE', 'background-dark': '#0F172A', 'brand-dark': '#1F3B52', 'brand-blue-soft': '#D9EAF4', 'clinical-gray': '#3C4858', 'blue-gray-text': '#3E5F77', 'border-soft': '#C0CCD9' },
    fontFamily: { sans: ['Inter', 'sans-serif'], display: ['Outfit', 'sans-serif'] },
    borderRadius: { DEFAULT: '0.75rem', 'sm-clinical': '3px', 'btn-clinical': '12px' },
  } },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography'), require('@tailwindcss/container-queries')],
};
