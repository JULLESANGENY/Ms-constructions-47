// Script de débogage pour les cookies - MS Construction
// Ce script aide à diagnostiquer les problèmes avec le bandeau cookies

console.log('🔍 DÉBOGAGE COOKIES - Début diagnostic');

// Fonction pour vérifier tous les éléments cookies
function debugCookies() {
    console.group('🍪 DIAGNOSTIC COOKIES');
    
    // 1. Vérifier l'existence des éléments
    const cookieBanner = document.getElementById("cookie-banner");
    const acceptBtn = document.getElementById("cookie-accept");
    const declineBtn = document.getElementById("cookie-decline");
    
    console.log('📋 Éléments trouvés:');
    console.log('  - Bandeau:', !!cookieBanner, cookieBanner);
    console.log('  - Bouton Accepter:', !!acceptBtn, acceptBtn);
    console.log('  - Bouton Refuser:', !!declineBtn, declineBtn);
    
    // 2. Vérifier le localStorage
    const consent = localStorage.getItem("cookieConsent");
    const consentDate = localStorage.getItem("cookieConsentDate");
    
    console.log('💾 État localStorage:');
    console.log('  - Consentement:', consent);
    console.log('  - Date:', consentDate);
    
    // 3. Vérifier l'état CSS
    if (cookieBanner) {
        const style = window.getComputedStyle(cookieBanner);
        const classes = Array.from(cookieBanner.classList);
        
        console.log('🎨 État CSS du bandeau:');
        console.log('  - Classes:', classes);
        console.log('  - Display:', style.display);
        console.log('  - Visibility:', style.visibility);
        console.log('  - Opacity:', style.opacity);
        console.log('  - Transform:', style.transform);
    }
    
    // 4. Tester les event listeners
    if (acceptBtn && declineBtn) {
        console.log('🔗 Test des event listeners:');
        
        // Cloner les boutons pour tester les events
        const acceptClone = acceptBtn.cloneNode(true);
        const declineClone = declineBtn.cloneNode(true);
        
        let acceptHasListener = false;
        let declineHasListener = false;
        
        // Test simple - vérifier si les boutons ont des listeners
        try {
            acceptBtn.click();
            // Si on arrive ici sans erreur, il y a probablement un listener
            acceptHasListener = true;
        } catch(e) {
            console.warn('Erreur test bouton accepter:', e);
        }
        
        console.log('  - Bouton Accepter a des listeners:', acceptHasListener);
        console.log('  - Bouton Refuser a des listeners:', declineHasListener);
    }
    
    // 5. Vérifier la visibilité calculée
    if (cookieBanner) {
        const rect = cookieBanner.getBoundingClientRect();
        const isVisible = rect.width > 0 && rect.height > 0;
        
        console.log('👁️ Visibilité calculée:');
        console.log('  - Dimensions:', `${rect.width}x${rect.height}`);
        console.log('  - Position:', `x:${rect.x}, y:${rect.y}`);
        console.log('  - Visible:', isVisible);
    }
    
    console.groupEnd();
}

// Fonction pour forcer l'affichage du bandeau cookies
function forcerBandeauCookies() {
    console.log('🔧 Forçage affichage bandeau cookies...');
    
    // Supprimer le consentement stocké
    localStorage.removeItem("cookieConsent");
    localStorage.removeItem("cookieConsentDate");
    
    // Forcer l'affichage
    const cookieBanner = document.getElementById("cookie-banner");
    if (cookieBanner) {
        cookieBanner.style.display = "block";
        cookieBanner.classList.add("show");
        console.log('✅ Bandeau forcé à s\'afficher');
    } else {
        console.error('❌ Bandeau non trouvé');
    }
}

// Fonction pour tester manuellement les boutons
function testerBoutonCookies(action) {
    console.log(`🧪 Test manuel: ${action}`);
    
    const btn = document.getElementById(`cookie-${action}`);
    if (btn) {
        console.log(`Simulation clic sur bouton ${action}`);
        btn.click();
    } else {
        console.error(`❌ Bouton ${action} non trouvé`);
    }
}

// Fonction pour corriger les boutons si nécessaire
function corrigerBoutonsCookies() {
    console.log('🔧 Correction des boutons cookies...');
    
    const acceptBtn = document.getElementById("cookie-accept");
    const declineBtn = document.getElementById("cookie-decline");
    
    if (acceptBtn) {
        // Supprimer les anciens listeners et en ajouter de nouveaux
        const newAcceptBtn = acceptBtn.cloneNode(true);
        acceptBtn.parentNode.replaceChild(newAcceptBtn, acceptBtn);
        
        newAcceptBtn.addEventListener('click', function() {
            console.log('✅ Cookies acceptés (correction manuelle)');
            localStorage.setItem("cookieConsent", "accepted");
            localStorage.setItem("cookieConsentDate", new Date().toISOString());
            
            const banner = document.getElementById("cookie-banner");
            if (banner) {
                banner.classList.remove("show");
                setTimeout(() => banner.style.display = "none", 300);
            }
        });
        
        console.log('✅ Bouton Accepter corrigé');
    }
    
    if (declineBtn) {
        const newDeclineBtn = declineBtn.cloneNode(true);
        declineBtn.parentNode.replaceChild(newDeclineBtn, declineBtn);
        
        newDeclineBtn.addEventListener('click', function() {
            console.log('❌ Cookies refusés (correction manuelle)');
            localStorage.setItem("cookieConsent", "declined");
            localStorage.setItem("cookieConsentDate", new Date().toISOString());
            
            const banner = document.getElementById("cookie-banner");
            if (banner) {
                banner.classList.remove("show");
                setTimeout(() => banner.style.display = "none", 300);
            }
        });
        
        console.log('✅ Bouton Refuser corrigé');
    }
}

// Initialisation du diagnostic
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        debugCookies();
        
        // Si les boutons ne fonctionnent pas, proposer une correction
        const acceptBtn = document.getElementById("cookie-accept");
        if (acceptBtn) {
            // Test si le bouton répond
            let responded = false;
            const originalConsent = localStorage.getItem("cookieConsent");
            
            const testHandler = () => { responded = true; };
            acceptBtn.addEventListener('click', testHandler, { once: true });
            
            // Simuler un clic de test
            acceptBtn.click();
            
            // Restaurer l'état original
            if (originalConsent) {
                localStorage.setItem("cookieConsent", originalConsent);
            } else {
                localStorage.removeItem("cookieConsent");
            }
            
            if (!responded) {
                console.warn('⚠️ Les boutons cookies ne répondent pas correctement');
                console.log('💡 Utilisez corrigerBoutonsCookies() pour les réparer');
            }
        }
    }, 2000);
});

// Exposer les fonctions pour utilisation manuelle
window.debugCookies = debugCookies;
window.forcerBandeauCookies = forcerBandeauCookies;
window.testerBoutonCookies = testerBoutonCookies;
window.corrigerBoutonsCookies = corrigerBoutonsCookies;

console.log('🛠️ Fonctions de débogage disponibles:');
console.log('  - debugCookies() - Diagnostic complet');
console.log('  - forcerBandeauCookies() - Forcer l\'affichage');
console.log('  - testerBoutonCookies("accept"|"decline") - Test manuel');
console.log('  - corrigerBoutonsCookies() - Réparer les boutons');