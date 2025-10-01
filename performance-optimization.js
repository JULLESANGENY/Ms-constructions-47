// Performance Optimization Script for MS Construction Website
// This script implements advanced performance optimizations

class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    init() {
        this.initLazyLoading();
        this.initCriticalResourceHints();
        this.initServiceWorker();
        this.optimizeScrollPerformance();
    }

    // Lazy Loading Images Implementation
    initLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        
                        // Load the actual image
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                        }
                        
                        // Add loaded class for animations
                        img.classList.add('loaded');
                        
                        // Stop observing this image
                        observer.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px 0px',
                threshold: 0.01
            });

            // Observe all images with data-src attribute
            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    // Preload critical resources
    initCriticalResourceHints() {
        const criticalResources = [
            { href: 'styles.css', as: 'style' },
            { href: 'script.js', as: 'script' },
            { href: 'Logo Ms Constructions.png', as: 'image' }
        ];

        criticalResources.forEach(resource => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = resource.href;
            link.as = resource.as;
            document.head.appendChild(link);
        });
    }

    // Service Worker for caching
    initServiceWorker() {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then(registration => {
                        console.log('SW registered: ', registration);
                    })
                    .catch(registrationError => {
                        console.log('SW registration failed: ', registrationError);
                    });
            });
        }
    }

    // Optimize scroll performance with throttling
    optimizeScrollPerformance() {
        let ticking = false;

        const updateScrollEffects = () => {
            // Batch DOM reads and writes
            requestAnimationFrame(() => {
                const scrollY = window.pageYOffset;
                
                // Update header state
                const header = document.querySelector('.header');
                if (header) {
                    header.classList.toggle('scrolled', scrollY > 100);
                }
                
                ticking = false;
            });
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollEffects);
                ticking = true;
            }
        }, { passive: true });
    }
}

// Image Compression and WebP Support
class ImageOptimizer {
    static supportsWebP() {
        return new Promise((resolve) => {
            const webP = new Image();
            webP.onload = webP.onerror = () => {
                resolve(webP.height === 2);
            };
            webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
        });
    }

    static async optimizeImages() {
        const supportsWebP = await this.supportsWebP();
        
        document.querySelectorAll('img').forEach(img => {
            if (supportsWebP && img.src.includes('.jpg') || img.src.includes('.png')) {
                const webpSrc = img.src.replace(/\.(jpg|png)$/, '.webp');
                
                // Create a new image to test if WebP version exists
                const testImg = new Image();
                testImg.onload = () => {
                    img.src = webpSrc;
                };
                testImg.src = webpSrc;
            }
        });
    }
}

// Form Performance Optimization
class FormOptimizer {
    static init() {
        // Debounce form validation
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            const inputs = form.querySelectorAll('input, textarea, select');
            
            inputs.forEach(input => {
                let timeout;
                
                input.addEventListener('input', () => {
                    clearTimeout(timeout);
                    timeout = setTimeout(() => {
                        this.validateField(input);
                    }, 300);
                });
            });
        });
    }

    static validateField(field) {
        // Add visual feedback for validation
        const isValid = field.checkValidity();
        field.classList.toggle('valid', isValid);
        field.classList.toggle('invalid', !isValid);
    }
}

// Memory Management
class MemoryManager {
    static init() {
        // Clean up event listeners when elements are removed
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.removedNodes.forEach((node) => {
                    if (node.nodeType === 1) { // Element node
                        this.cleanupElement(node);
                    }
                });
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    static cleanupElement(element) {
        // Remove any attached event listeners or data
        if (element.removeEventListener) {
            // This is a simplified cleanup - in practice, you'd track listeners
            element.onclick = null;
            element.onscroll = null;
        }
    }
}

// Initialize all optimizations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new PerformanceOptimizer();
    ImageOptimizer.optimizeImages();
    FormOptimizer.init();
    MemoryManager.init();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        PerformanceOptimizer,
        ImageOptimizer,
        FormOptimizer,
        MemoryManager
    };
}