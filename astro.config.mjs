import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

/**
 * Configuration Astro pour MS Construction Maçonnerie
 * Optimisé pour le SEO local et la performance
 */
export default defineConfig({
    integrations: [tailwind()],
    site: 'https://ms-construction-maconnerie.fr',
    compressHTML: true,
    build: {
        inlineStylesheets: 'auto',
    },
});
