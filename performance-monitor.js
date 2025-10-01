// Script de Mesure de Performance - MS Construction
// Mesure et rapport automatique des métriques de performance

class PerformanceMonitor {
    constructor() {
        this.metrics = {};
        this.startTime = performance.now();
        this.init();
    }

    init() {
        this.measurePageLoad();
        this.measureCoreWebVitals();
        this.measureCustomMetrics();
        this.setupPerformanceObserver();
        this.scheduleReport();
    }

    // Mesurer le temps de chargement de la page
    measurePageLoad() {
        window.addEventListener('load', () => {
            const loadTime = performance.now() - this.startTime;
            this.metrics.pageLoadTime = Math.round(loadTime);
            
            // Mesurer les métriques Navigation Timing
            const navigation = performance.getEntriesByType('navigation')[0];
            if (navigation) {
                this.metrics.domContentLoaded = Math.round(navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart);
                this.metrics.domComplete = Math.round(navigation.domComplete - navigation.navigationStart);
                this.metrics.ttfb = Math.round(navigation.responseStart - navigation.requestStart);
            }
        });
    }

    // Mesurer les Core Web Vitals
    measureCoreWebVitals() {
        // Largest Contentful Paint (LCP)
        this.observeMetric('largest-contentful-paint', (entries) => {
            const lastEntry = entries[entries.length - 1];
            this.metrics.lcp = Math.round(lastEntry.startTime);
        });

        // First Input Delay (FID)
        this.observeMetric('first-input', (entries) => {
            const firstEntry = entries[0];
            this.metrics.fid = Math.round(firstEntry.processingStart - firstEntry.startTime);
        });

        // Cumulative Layout Shift (CLS)
        this.observeMetric('layout-shift', (entries) => {
            let clsValue = 0;
            for (const entry of entries) {
                if (!entry.hadRecentInput) {
                    clsValue += entry.value;
                }
            }
            this.metrics.cls = Math.round(clsValue * 1000) / 1000;
        });
    }

    // Mesurer des métriques personnalisées
    measureCustomMetrics() {
        // Temps de chargement des images
        let imagesLoaded = 0;
        let totalImages = 0;
        const imageLoadStart = performance.now();

        document.querySelectorAll('img').forEach(img => {
            totalImages++;
            
            if (img.complete) {
                imagesLoaded++;
            } else {
                img.addEventListener('load', () => {
                    imagesLoaded++;
                    if (imagesLoaded === totalImages) {
                        this.metrics.allImagesLoaded = Math.round(performance.now() - imageLoadStart);
                    }
                });
            }
        });

        if (totalImages === 0 || imagesLoaded === totalImages) {
            this.metrics.allImagesLoaded = 0;
        }

        // Mesurer le temps de réponse des formulaires
        this.measureFormResponsiveness();
        
        // Mesurer l'utilisation de la mémoire
        if ('memory' in performance) {
            this.metrics.memoryUsage = {
                used: Math.round(performance.memory.usedJSHeapSize / 1024 / 1024),
                total: Math.round(performance.memory.totalJSHeapSize / 1024 / 1024),
                limit: Math.round(performance.memory.jsHeapSizeLimit / 1024 / 1024)
            };
        }
    }

    // Observer pour les métriques Web Vitals
    observeMetric(type, callback) {
        if (typeof PerformanceObserver !== 'undefined') {
            try {
                const observer = new PerformanceObserver((list) => {
                    callback(list.getEntries());
                });
                observer.observe({ type, buffered: true });
            } catch (e) {
                console.warn(`Cannot observe ${type}:`, e);
            }
        }
    }

    // Configurer l'observateur de performance général
    setupPerformanceObserver() {
        if (typeof PerformanceObserver !== 'undefined') {
            // Observer les ressources
            try {
                const resourceObserver = new PerformanceObserver((list) => {
                    const resources = list.getEntries();
                    this.analyzeResources(resources);
                });
                resourceObserver.observe({ type: 'resource', buffered: true });
            } catch (e) {
                console.warn('Cannot observe resources:', e);
            }

            // Observer les mesures personnalisées
            try {
                const measureObserver = new PerformanceObserver((list) => {
                    const measures = list.getEntries();
                    measures.forEach(measure => {
                        this.metrics[measure.name] = Math.round(measure.duration);
                    });
                });
                measureObserver.observe({ type: 'measure', buffered: true });
            } catch (e) {
                console.warn('Cannot observe measures:', e);
            }
        }
    }

    // Analyser les ressources chargées
    analyzeResources(resources) {
        const resourceSummary = {
            css: { count: 0, totalSize: 0, avgTime: 0 },
            js: { count: 0, totalSize: 0, avgTime: 0 },
            images: { count: 0, totalSize: 0, avgTime: 0 },
            fonts: { count: 0, totalSize: 0, avgTime: 0 }
        };

        resources.forEach(resource => {
            const duration = resource.responseEnd - resource.startTime;
            const size = resource.transferSize || 0;

            if (resource.name.includes('.css')) {
                resourceSummary.css.count++;
                resourceSummary.css.totalSize += size;
                resourceSummary.css.avgTime += duration;
            } else if (resource.name.includes('.js')) {
                resourceSummary.js.count++;
                resourceSummary.js.totalSize += size;
                resourceSummary.js.avgTime += duration;
            } else if (resource.name.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i)) {
                resourceSummary.images.count++;
                resourceSummary.images.totalSize += size;
                resourceSummary.images.avgTime += duration;
            } else if (resource.name.match(/\.(woff|woff2|ttf|otf)$/i)) {
                resourceSummary.fonts.count++;
                resourceSummary.fonts.totalSize += size;
                resourceSummary.fonts.avgTime += duration;
            }
        });

        // Calculer les moyennes
        Object.keys(resourceSummary).forEach(type => {
            const summary = resourceSummary[type];
            if (summary.count > 0) {
                summary.avgTime = Math.round(summary.avgTime / summary.count);
                summary.totalSize = Math.round(summary.totalSize / 1024); // KB
            }
        });

        this.metrics.resources = resourceSummary;
    }

    // Mesurer la réactivité des formulaires
    measureFormResponsiveness() {
        document.querySelectorAll('form').forEach((form, index) => {
            const formId = form.id || `form-${index}`;
            
            form.addEventListener('submit', (e) => {
                const submitStart = performance.now();
                
                // Marquer le début de la soumission
                performance.mark(`${formId}-submit-start`);
                
                // Mesurer après le traitement
                setTimeout(() => {
                    performance.mark(`${formId}-submit-end`);
                    performance.measure(
                        `${formId}-submit-time`,
                        `${formId}-submit-start`,
                        `${formId}-submit-end`
                    );
                }, 0);
            });
        });
    }

    // Générer un rapport de performance
    generateReport() {
        const report = {
            timestamp: new Date().toISOString(),
            url: window.location.href,
            userAgent: navigator.userAgent,
            connectionType: this.getConnectionType(),
            metrics: this.metrics,
            score: this.calculatePerformanceScore(),
            recommendations: this.getRecommendations()
        };

        return report;
    }

    // Obtenir le type de connexion
    getConnectionType() {
        if ('connection' in navigator) {
            return {
                effectiveType: navigator.connection.effectiveType,
                downlink: navigator.connection.downlink,
                rtt: navigator.connection.rtt
            };
        }
        return null;
    }

    // Calculer un score de performance global
    calculatePerformanceScore() {
        let score = 100;
        const { lcp, fid, cls, pageLoadTime, ttfb } = this.metrics;

        // Pénalités basées sur les Core Web Vitals
        if (lcp > 2500) score -= 20;
        else if (lcp > 4000) score -= 40;

        if (fid > 100) score -= 15;
        else if (fid > 300) score -= 30;

        if (cls > 0.1) score -= 15;
        else if (cls > 0.25) score -= 30;

        // Pénalités basées sur d'autres métriques
        if (pageLoadTime > 3000) score -= 10;
        if (ttfb > 800) score -= 10;

        return Math.max(0, Math.round(score));
    }

    // Générer des recommandations
    getRecommendations() {
        const recommendations = [];
        const { lcp, fid, cls, pageLoadTime, ttfb, resources } = this.metrics;

        if (lcp > 2500) {
            recommendations.push({
                type: 'LCP',
                message: 'Optimiser le temps de rendu du plus grand élément',
                actions: ['Optimiser les images', 'Réduire la taille des ressources critiques', 'Utiliser un CDN']
            });
        }

        if (fid > 100) {
            recommendations.push({
                type: 'FID',
                message: 'Améliorer la réactivité aux interactions',
                actions: ['Réduire le JavaScript non critique', 'Utiliser des Web Workers', 'Optimiser les event listeners']
            });
        }

        if (cls > 0.1) {
            recommendations.push({
                type: 'CLS',
                message: 'Réduire les décalages de mise en page',
                actions: ['Définir les dimensions des images', 'Réserver de l\'espace pour le contenu dynamique', 'Éviter les insertions de contenu']
            });
        }

        if (ttfb > 800) {
            recommendations.push({
                type: 'TTFB',
                message: 'Améliorer le temps de réponse du serveur',
                actions: ['Optimiser la base de données', 'Utiliser un CDN', 'Améliorer le cache serveur']
            });
        }

        if (resources && resources.images.totalSize > 1000) {
            recommendations.push({
                type: 'Images',
                message: 'Optimiser les images',
                actions: ['Compresser les images', 'Utiliser WebP', 'Implémenter le lazy loading']
            });
        }

        return recommendations;
    }

    // Programmer l'envoi du rapport
    scheduleReport() {
        // Envoyer le rapport après 5 secondes
        setTimeout(() => {
            const report = this.generateReport();
            this.sendReport(report);
        }, 5000);
    }

    // Envoyer le rapport (simulation)
    sendReport(report) {
        console.group('📊 Rapport de Performance - MS Construction');
        console.log('🎯 Score Global:', `${report.score}/100`);
        console.log('⏱️ Temps de chargement:', `${report.metrics.pageLoadTime}ms`);
        console.log('🖼️ LCP:', `${report.metrics.lcp || 'N/A'}ms`);
        console.log('⚡ FID:', `${report.metrics.fid || 'N/A'}ms`);
        console.log('📐 CLS:', report.metrics.cls || 'N/A');
        console.log('🌐 TTFB:', `${report.metrics.ttfb || 'N/A'}ms`);
        
        if (report.recommendations.length > 0) {
            console.group('💡 Recommandations:');
            report.recommendations.forEach(rec => {
                console.log(`${rec.type}: ${rec.message}`);
                console.log('Actions:', rec.actions.join(', '));
            });
            console.groupEnd();
        }
        
        console.log('📋 Rapport complet:', report);
        console.groupEnd();

        // En production, envoyer à un service d'analyse
        if (typeof gtag !== 'undefined') {
            gtag('event', 'performance_metrics', {
                custom_parameter_1: report.score,
                custom_parameter_2: report.metrics.pageLoadTime,
                custom_parameter_3: report.metrics.lcp
            });
        }
    }

    // API publique pour déclencher des mesures manuelles
    static measure(name, fn) {
        const start = performance.now();
        performance.mark(`${name}-start`);
        
        const result = fn();
        
        performance.mark(`${name}-end`);
        performance.measure(name, `${name}-start`, `${name}-end`);
        
        const duration = performance.now() - start;
        console.log(`⏱️ ${name}: ${Math.round(duration)}ms`);
        
        return result;
    }
}

// Initialiser le monitoring automatiquement
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new PerformanceMonitor();
    });
} else {
    new PerformanceMonitor();
}

// Exporter pour utilisation externe
window.PerformanceMonitor = PerformanceMonitor;