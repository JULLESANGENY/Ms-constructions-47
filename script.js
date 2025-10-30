// DOM Elements Cache
const DOM = {
    header: document.getElementById('header'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileMenuOverlay: document.getElementById('mobile-menu-overlay'),
    contactForm: document.getElementById('contactForm'),
    rdvForm: document.getElementById('rdvForm'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    galleryItems: document.querySelectorAll('.gallery-item'),
    testimonialCarousel: document.querySelector('.testimonials-carousel'),
    carouselDots: document.querySelectorAll('.dot'),
    stats: document.querySelectorAll('.stat-number'),
    tabButtons: document.querySelectorAll('.tab-btn'),
    tabContents: document.querySelectorAll('.tab-content'),
    body: document.body
};

// Utility functions
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Optimized Header scroll effect with debouncing
const handleScroll = debounce(() => {
    const scrolled = window.scrollY > 100;
    DOM.header.classList.toggle('scrolled', scrolled);
}, 10);

window.addEventListener('scroll', handleScroll, { passive: true });

// Optimized Mobile menu toggle
const toggleMobileMenu = (force = null) => {
    const isActive = force !== null ? force : !DOM.mobileMenuOverlay.classList.contains('active');
    DOM.mobileMenuOverlay.classList.toggle('active', isActive);
    DOM.body.style.overflow = isActive ? 'hidden' : '';
};

DOM.mobileMenuBtn?.addEventListener('click', () => toggleMobileMenu());

DOM.mobileMenuOverlay?.addEventListener('click', (e) => {
    if (e.target === DOM.mobileMenuOverlay) {
        toggleMobileMenu(false);
    }
});

// Close mobile menu when clicking on links
document.querySelectorAll('.mobile-menu-link').forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(false));
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);
        
        if (target) {
            // Si c'est le formulaire de devis, activer l'onglet correspondant
            if (targetId === 'devis-tab') {
                // Activer l'onglet devis
                DOM.tabButtons.forEach(btn => btn.classList.remove('active'));
                DOM.tabContents.forEach(content => content.classList.remove('active'));
                
                const devisBtn = document.querySelector('[data-tab="devis"]');
                const devisContent = document.getElementById('devis-tab');
                
                if (devisBtn) devisBtn.classList.add('active');
                if (devisContent) devisContent.classList.add('active');
                
                // Scroller vers le formulaire
                devisContent.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            } else {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Optimized Gallery filter functionality
const initGalleryFilter = () => {
    if (!DOM.filterButtons.length || !DOM.galleryItems.length) return;
    
    DOM.filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            DOM.filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            DOM.galleryItems.forEach(item => {
                const shouldShow = filter === 'all' || item.getAttribute('data-category') === filter;
                
                if (shouldShow) {
                    item.style.display = 'block';
                    // Use requestAnimationFrame for smooth animation
                    requestAnimationFrame(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    });
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
};

initGalleryFilter();

// Optimized Testimonials carousel
class TestimonialCarousel {
    constructor() {
        this.currentTestimonial = 0;
        this.testimonials = document.querySelectorAll('.testimonial');
        this.carouselDots = document.querySelectorAll('.dot');
        this.autoRotateInterval = null;
        this.init();
    }
    
    init() {
        if (!this.testimonials.length || !this.carouselDots.length) return;
        
        this.bindEvents();
        this.startAutoRotate();
    }
    
    showTestimonial(index) {
        this.testimonials.forEach((testimonial, i) => {
            testimonial.classList.toggle('active', i === index);
        });
        
        this.carouselDots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }
    
    bindEvents() {
        this.carouselDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.currentTestimonial = index;
                this.showTestimonial(this.currentTestimonial);
                this.resetAutoRotate();
            });
        });
    }
    
    startAutoRotate() {
        this.autoRotateInterval = setInterval(() => {
            this.currentTestimonial = (this.currentTestimonial + 1) % this.testimonials.length;
            this.showTestimonial(this.currentTestimonial);
        }, 5000);
    }
    
    resetAutoRotate() {
        clearInterval(this.autoRotateInterval);
        this.startAutoRotate();
    }
}

// Initialize testimonials carousel
new TestimonialCarousel();

// Optimized Stats counter animation
const animateStats = () => {
    if (!DOM.stats.length) return;
    
    DOM.stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const increment = target / 50;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Optimized formatting
            const formatted = target === 100 ? 
                Math.floor(current) + '%' : 
                target === 2021 ? 
                    Math.floor(current) : 
                    Math.floor(current) + '+';
            
            stat.textContent = formatted;
        }, 40);
    });
};

// Optimized Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Trigger stats animation only once
            if (entry.target.querySelector('.stat-number') && !entry.target.dataset.animated) {
                entry.target.dataset.animated = 'true';
                requestAnimationFrame(animateStats);
            }
            
            // Unobserve after animation to improve performance
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add fade-in class to elements and observe them
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .pillar, .gallery-item, .testimonial, .cert-item');
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
    
    // Observe sections for stats animation
    const whyUsSection = document.querySelector('.why-us');
    if (whyUsSection) {
        observer.observe(whyUsSection);
    }
});

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Set current year in footer if needed
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        yearElement.textContent = yearElement.textContent.replace('2025', currentYear);
    }
    
    // Set minimum date for RDV (tomorrow)
    const dateInput = document.getElementById('rdv-date');
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateInput.min = tomorrow.toISOString().split('T')[0];
    }
    
    // Add loading animation to page
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    console.log('🏗️ MS Construction Maçonnerie - Site web chargé avec succès !');
});

// Tab system for Contact/RDV
DOM.tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // Remove active class from all buttons and contents
        DOM.tabButtons.forEach(btn => btn.classList.remove('active'));
        DOM.tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        const targetContent = document.getElementById(targetTab + '-tab');
        if (targetContent) {
            targetContent.classList.add('active');
        }
    });
});

// Form handling for both forms
function handleFormSubmission(form) {
    if (!form) return;
    
    // Form field validation
    function validateField(field) {
        const value = field.value.trim();
        const fieldType = field.type;
        const fieldName = field.name;
        let isValid = true;
        let errorMessage = '';
        
        // Remove previous error
        field.parentElement.classList.remove('error');
        const existingError = field.parentElement.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'Ce champ est obligatoire';
        }
        
        // Email validation
        if (fieldType === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Veuillez entrer une adresse email valide';
            }
        }
        
        // Phone validation
        if (fieldType === 'tel' && value) {
            const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Veuillez entrer un numéro de téléphone valide';
            }
        }
        
        // Date validation (for RDV)
        if (fieldType === 'date' && value) {
            const selectedDate = new Date(value);
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            if (selectedDate < tomorrow) {
                isValid = false;
                errorMessage = 'Veuillez choisir une date à partir de demain';
            }
            
            // Check if it's a weekend
            const dayOfWeek = selectedDate.getDay();
            if (dayOfWeek === 0) { // Sunday
                isValid = false;
                errorMessage = 'Nous ne travaillons pas le dimanche';
            }
        }
        
        // Show error if not valid
        if (!isValid) {
            field.parentElement.classList.add('error');
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.textContent = errorMessage;
            field.parentElement.appendChild(errorDiv);
        }
        
        return isValid;
    }
    
    // Real-time validation
    const formFields = form.querySelectorAll('input, select, textarea');
    formFields.forEach(field => {
        field.addEventListener('blur', () => validateField(field));
        field.addEventListener('input', () => {
            if (field.parentElement.classList.contains('error')) {
                validateField(field);
            }
        });
    });
    
    // Form submission with Formspree
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Validate all fields
        let isFormValid = true;
        formFields.forEach(field => {
            if (field.name !== '_gotcha') { // Skip Formspree honeypot field
                if (!validateField(field)) {
                    isFormValid = false;
                }
            }
        });
        
        // Check honeypot
        const honeypot = form.querySelector('input[name="_gotcha"]');
        if (honeypot && honeypot.value) {
            // Spam detected
            return;
        }
        
        if (!isFormValid) {
            // Scroll to first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }
        
        // Show loading state
        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        submitBtn.disabled = true;
        
        try {
            // Submit form to Formspree
            const formData = new FormData(form);
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // Show success message
                const isRdv = form.id === 'rdvForm';
                const message = isRdv ? 
                    'Votre demande de rendez-vous a été envoyée ! Nous vous confirmerons rapidement la disponibilité.' :
                    'Votre demande a été envoyée avec succès ! Nous vous recontacterons dans les plus brefs délais.';
                showSuccessMessage(message);
                form.reset();
                
                // Reset date minimum for next use
                const dateInput = form.querySelector('#rdv-date');
                if (dateInput) {
                    const tomorrow = new Date();
                    tomorrow.setDate(tomorrow.getDate() + 1);
                    dateInput.min = tomorrow.toISOString().split('T')[0];
                }
            } else {
                throw new Error('Erreur du serveur');
            }
            
        } catch (error) {
            console.error('Erreur lors de l\'envoi:', error);
            showErrorMessage('Une erreur est survenue. Veuillez réessayer ou nous contacter directement au 06 19 52 97 92.');
        } finally {
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Initialize both forms
handleFormSubmission(contactForm);
handleFormSubmission(rdvForm);

// Success/Error message functions
function showSuccessMessage(message) {
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message show';
    successDiv.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    
    contactForm.insertBefore(successDiv, contactForm.firstChild);
    
    // Scroll to message
    successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        successDiv.classList.remove('show');
        setTimeout(() => successDiv.remove(), 300);
    }, 5000);
}

function showErrorMessage(message) {
    const existingMessage = document.querySelector('.error-message-global');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message-global';
    errorDiv.style.cssText = `
        background: #f8d7da;
        color: #721c24;
        padding: 15px;
        border-radius: 8px;
        border: 1px solid #f5c6cb;
        margin-bottom: 20px;
    `;
    errorDiv.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${message}`;
    
    contactForm.insertBefore(errorDiv, contactForm.firstChild);
    
    // Scroll to message
    errorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Lazy loading for images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            img.classList.add('lazy');
            imageObserver.observe(img);
        });
    }
});

// Gallery lightbox functionality
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.querySelector('h4').textContent;
        const description = item.querySelector('p').textContent;
        
        // Create lightbox
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        const lightboxContent = document.createElement('div');
        lightboxContent.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            text-align: center;
            color: white;
        `;
        
        const lightboxImg = document.createElement('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxImg.style.cssText = `
            max-width: 100%;
            max-height: 80vh;
            object-fit: contain;
            border-radius: 8px;
        `;
        
        const lightboxTitle = document.createElement('h3');
        lightboxTitle.textContent = title;
        lightboxTitle.style.cssText = `
            margin: 20px 0 10px;
            color: white;
        `;
        
        const lightboxDescription = document.createElement('p');
        lightboxDescription.textContent = description;
        lightboxDescription.style.cssText = `
            margin: 0;
            opacity: 0.8;
        `;
        
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '<i class="fas fa-times"></i>';
        closeBtn.style.cssText = `
            position: absolute;
            top: 20px;
            right: 20px;
            background: rgba(255, 255, 255, 0.2);
            border: none;
            color: white;
            font-size: 24px;
            padding: 10px;
            border-radius: 50%;
            cursor: pointer;
            transition: background 0.3s ease;
        `;
        
        closeBtn.addEventListener('mouseenter', () => {
            closeBtn.style.background = 'rgba(255, 255, 255, 0.3)';
        });
        
        closeBtn.addEventListener('mouseleave', () => {
            closeBtn.style.background = 'rgba(255, 255, 255, 0.2)';
        });
        
        lightboxContent.appendChild(lightboxImg);
        lightboxContent.appendChild(lightboxTitle);
        lightboxContent.appendChild(lightboxDescription);
        lightbox.appendChild(lightboxContent);
        lightbox.appendChild(closeBtn);
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        // Fade in
        setTimeout(() => {
            lightbox.style.opacity = '1';
        }, 10);
        
        // Close functionality
        const closeLightbox = () => {
            lightbox.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(lightbox);
                document.body.style.overflow = '';
            }, 300);
        };
        
        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        // Close with Escape key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                closeLightbox();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    });
});

// WhatsApp button with message
document.querySelector('.whatsapp-btn').addEventListener('click', (e) => {
    e.preventDefault();
    const message = encodeURIComponent('Bonjour, je souhaite obtenir un devis pour mes travaux de maçonnerie.');
    const phoneNumber = '33619529792'; // MS Construction number
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
});

// Scroll to top functionality
let scrollToTopBtn;

function createScrollToTopButton() {
    scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 20px;
        width: 50px;
        height: 50px;
        background: var(--primary-blue);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 20px;
        box-shadow: var(--shadow);
        transition: var(--transition);
        opacity: 0;
        visibility: hidden;
        z-index: 998;
    `;
    
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.body.appendChild(scrollToTopBtn);
}

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (!scrollToTopBtn) {
        createScrollToTopButton();
    }
    
    if (window.scrollY > 500) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
    }
});

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Set current year in footer if needed
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        yearElement.textContent = yearElement.textContent.replace('2025', currentYear);
    }
    
    // Set minimum date for RDV (tomorrow)
    const dateInput = document.getElementById('rdv-date');
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateInput.min = tomorrow.toISOString().split('T')[0];
    }
    
    // Add loading animation to page
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    console.log('🏗️ MS Construction Maçonnerie - Site web chargé avec succès !');
});

// Fonction FAQ Toggle
function toggleFAQ(button) {
    const faqItem = button.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Fermer toutes les autres FAQ
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Ouvrir celle cliquée si elle n'était pas active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Gestion du bandeau cookies - Optimisée
class CookieManager {
    constructor() {
        this.cookieBanner = null;
        this.acceptBtn = null;
        this.declineBtn = null;
        this.init();
    }

    init() {
        // Attendre que le DOM soit chargé
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupElements());
        } else {
            this.setupElements();
        }
    }

    setupElements() {
        this.cookieBanner = document.getElementById("cookie-banner");
        this.acceptBtn = document.getElementById("cookie-accept");
        this.declineBtn = document.getElementById("cookie-decline");

        if (!this.cookieBanner || !this.acceptBtn || !this.declineBtn) {
            console.warn('⚠️ Éléments cookies non trouvés:', {
                banner: !!this.cookieBanner,
                accept: !!this.acceptBtn,
                decline: !!this.declineBtn
            });
            return;
        }

        // Ajouter les event listeners
        this.acceptBtn.addEventListener("click", () => this.acceptCookies());
        this.declineBtn.addEventListener("click", () => this.declineCookies());

        // Vérifier le consentement
        this.checkCookieConsent();

        console.log('🍪 Gestionnaire de cookies initialisé');
    }

    checkCookieConsent() {
        const consent = localStorage.getItem("cookieConsent");
        if (!consent) {
            // Afficher le bandeau après 1 seconde
            setTimeout(() => {
                if (this.cookieBanner) {
                    this.cookieBanner.classList.add("show");
                    console.log('🍪 Bandeau cookies affiché');
                }
            }, 1000);
        } else {
            console.log('🍪 Consentement existant:', consent);
        }
    }

    acceptCookies() {
        localStorage.setItem("cookieConsent", "accepted");
        localStorage.setItem("cookieConsentDate", new Date().toISOString());
        this.hideBanner();
        
        // Activer Google Analytics si disponible
        if (typeof gtag === 'function') {
            gtag('config', 'G-WZP0V6ZF1W', {
                page_title: 'MS Construction Maçonnerie',
                page_location: window.location.href,
                anonymize_ip: true,
                cookie_flags: 'SameSite=None;Secure'
            });
            
            // Envoyer un événement de consentement
            gtag('event', 'cookie_consent_granted', {
                event_category: 'Privacy',
                event_label: 'User accepted cookies'
            });
            
            console.log("✅ Google Analytics activé avec consentement");
        }
        
        console.log("✅ Cookies acceptés - Trackers activés");
    }

    declineCookies() {
        localStorage.setItem("cookieConsent", "declined");
        localStorage.setItem("cookieConsentDate", new Date().toISOString());
        this.hideBanner();
        
        // Désactiver tous les trackers non essentiels
        console.log("❌ Cookies refusés - Seuls les cookies essentiels sont utilisés");
    }

    hideBanner() {
        if (this.cookieBanner) {
            this.cookieBanner.classList.remove("show");
            setTimeout(() => {
                this.cookieBanner.style.display = "none";
            }, 300);
        }
    }
}

// Initialiser le gestionnaire de cookies
new CookieManager();
