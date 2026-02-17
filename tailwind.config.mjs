/**
 * Configuration Tailwind CSS - MS Construction Maçonnerie
 * Palette de couleurs extraite du logo pour refléter l'identité de marque
 * Bleu Royal = Confiance et professionnalisme
 * Rouge = Action et urgence (CTA)
 * Blanc/Gris béton = Propreté et chantier soigné
 */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            colors: {
                // Couleurs primaires du logo
                'royal-blue': {
                    DEFAULT: '#1E3A8A',
                    50: '#EFF6FF',
                    100: '#DBEAFE',
                    200: '#BFDBFE',
                    300: '#93C5FD',
                    400: '#60A5FA',
                    500: '#3B82F6',
                    600: '#2563EB',
                    700: '#1E3A8A',
                    800: '#1E40AF',
                    900: '#1E3A8A',
                },
                'construction-red': {
                    DEFAULT: '#DC2626',
                    50: '#FEF2F2',
                    100: '#FEE2E2',
                    200: '#FECACA',
                    300: '#FCA5A5',
                    400: '#F87171',
                    500: '#EF4444',
                    600: '#DC2626',
                    700: '#B91C1C',
                    800: '#991B1B',
                    900: '#7F1D1D',
                },
                'concrete-gray': {
                    DEFAULT: '#F5F5F5',
                    50: '#FAFAFA',
                    100: '#F5F5F5',
                    200: '#E5E5E5',
                    300: '#D4D4D4',
                    400: '#A3A3A3',
                    500: '#737373',
                    600: '#525252',
                    700: '#404040',
                    800: '#262626',
                    900: '#171717',
                },
            },
            fontFamily: {
                // Serif pour les titres imposants (évoque la pierre)
                serif: ['Playfair Display', 'Georgia', 'serif'],
                // Sans-serif moderne pour le corps de texte
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            fontSize: {
                // Typographie imposante pour le hero
                'hero': ['3.5rem', { lineHeight: '1.1', fontWeight: '700' }],
                'hero-mobile': ['2.25rem', { lineHeight: '1.2', fontWeight: '700' }],
            },
            boxShadow: {
                'card': '0 2px 8px rgba(30, 58, 138, 0.08)',
                'card-hover': '0 8px 24px rgba(30, 58, 138, 0.15)',
            },
        },
    },
    plugins: [],
};
