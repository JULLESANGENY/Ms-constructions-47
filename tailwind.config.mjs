/**
 * Tailwind CSS - MS Construction Maçonnerie
 * Palette : Bleu Royal (confiance, headers) | Rouge (CTA) | Blanc + Gris béton (chantier propre)
 */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Primaire : Bleu Royal (logo) - confiance, headers
        'royal-blue': {
          DEFAULT: '#2B5C9E',
          50: '#E8EFF7',
          100: '#D1E0EF',
          200: '#A3C1DF',
          300: '#75A2CF',
          400: '#4783BF',
          500: '#2B5C9E',
          600: '#224A7E',
          700: '#1A375F',
          800: '#11253F',
          900: '#091220',
        },
        // Accent : Rouge (logo) - CTA et points importants
        'construction-red': {
          DEFAULT: '#E74C3C',
          50: '#FDECEA',
          100: '#FAD9D5',
          200: '#F5B3AB',
          300: '#F08D81',
          400: '#EB6757',
          500: '#E74C3C',
          600: '#C0392B',
          700: '#992D22',
          800: '#72221A',
          900: '#4B1611',
        },
        // Fond : Gris béton léger - aspect chantier propre
        'concrete': {
          DEFAULT: '#F4F4F4',
          50: '#FAFAFA',
          100: '#F4F4F4',
          200: '#E8E8E8',
          300: '#D6D6D6',
          400: '#B0B0B0',
          500: '#8C8C8C',
        },
        // Alias pour cohérence avec le reste du projet
        'concrete-gray': {
          DEFAULT: '#F4F4F4',
          50: '#FAFAFA',
          100: '#F4F4F4',
          200: '#E8E8E8',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': ['clamp(2.25rem, 5vw, 3.75rem)', { lineHeight: '1.15', fontWeight: '700' }],
        'hero-mobile': ['2rem', { lineHeight: '1.2', fontWeight: '700' }],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(43, 92, 158, 0.06)',
        'card-hover': '0 12px 40px rgba(43, 92, 158, 0.12)',
        'cta': '0 4px 14px rgba(231, 76, 60, 0.35)',
        'cta-hover': '0 6px 20px rgba(231, 76, 60, 0.4)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
      },
    },
  },
  plugins: [],
};
