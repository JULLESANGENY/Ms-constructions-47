/**
 * Tailwind CSS - MS Construction Maçonnerie
 * Direction TasteCode : Matérialité Pierre Calcaire, Acier Brut et Brique Rouge
 * Typography : General Sans (Display & Body)
 */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Matériaux authentiques maçonnerie Marmandaise (Chroma minéral sobre)
        'stone': {
          DEFAULT: '#F5F5F3',
          ground: '#F5F5F3',
          surface: '#EBEBE8',
          dark: '#E0E0DC',
        },
        'steel': {
          DEFAULT: '#111214',
          dark: '#0C0D0E',
          surface: '#181A1D',
          muted: '#404348',
        },
        // Brique rouge artisanale à fort contraste
        'brick': {
          DEFAULT: '#C92218',
          hover: '#A61A12',
          light: '#FDECEA',
        },
        // Compatibilité arrière avec les classes existantes
        'royal-blue': {
          DEFAULT: '#1B365D',
          50: '#F0F4F8',
          100: '#D9E2EC',
          200: '#BCCCDC',
          500: '#1B365D',
          600: '#142947',
          700: '#0F1E34',
          800: '#111827',
          900: '#0B0F19',
        },
        'construction-red': {
          DEFAULT: '#D92B21',
          50: '#FDECEA',
          500: '#D92B21',
          600: '#B8241B',
        },
        'concrete': {
          DEFAULT: '#F4F2ED',
          50: '#FAFAF8',
          100: '#F4F2ED',
          200: '#E8E5DC',
          300: '#D5D0C3',
        },
        'concrete-gray': {
          DEFAULT: '#F4F2ED',
          50: '#FAFAF8',
          100: '#F4F2ED',
          200: '#E8E5DC',
        },
      },
      fontFamily: {
        sans: ['"General Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"General Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"General Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['clamp(2.75rem, 6vw, 6rem)', { lineHeight: '0.92', letterSpacing: '-0.035em', fontWeight: '700' }],
        'headline': ['clamp(1.75rem, 3.5vw, 3rem)', { lineHeight: '1.05', letterSpacing: '-0.025em', fontWeight: '700' }],
        'lead': ['clamp(1.125rem, 1.5vw, 1.35rem)', { lineHeight: '1.5', fontWeight: '400' }],
        'body': ['1.0625rem', { lineHeight: '1.6', fontWeight: '400' }],
        'small': ['0.875rem', { lineHeight: '1.45', fontWeight: '400' }],
      },
      boxShadow: {
        'none': 'none',
      },
    },
  },
  plugins: [],
};
