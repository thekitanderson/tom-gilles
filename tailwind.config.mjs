/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B1B2B',      // deep navy-black (primary text / dark sections)
        navy: '#0F2F52',     // brand navy
        gold: '#C49A4A',     // warm gold accent (CTA / rules)
        'gold-soft': '#E4C988',
        snow: '#F6F8FA',     // off-white
        slate: '#5B6B7B',    // muted body
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.18em',
      },
    },
  },
  plugins: [],
};
