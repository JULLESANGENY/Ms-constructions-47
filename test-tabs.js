// Test de fonctionnalité des onglets Contact/RDV
// Ce script vérifie que les boutons d'onglets fonctionnent correctement

document.addEventListener('DOMContentLoaded', function() {
    console.log('🧪 Test des onglets - Début des vérifications');
    
    // Vérifier que les éléments existent
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    console.log(`📋 Boutons d'onglets trouvés: ${tabButtons.length}`);
    console.log(`📄 Contenus d'onglets trouvés: ${tabContents.length}`);
    
    // Vérifier chaque bouton
    tabButtons.forEach((button, index) => {
        const dataTab = button.getAttribute('data-tab');
        const targetContent = document.getElementById(dataTab + '-tab');
        
        console.log(`🔍 Bouton ${index + 1}:`);
        console.log(`  - Text: "${button.textContent.trim()}"`);
        console.log(`  - data-tab: "${dataTab}"`);
        console.log(`  - Target trouvé: ${targetContent ? '✅' : '❌'}`);
        
        if (targetContent) {
            console.log(`  - Target ID: "${targetContent.id}"`);
        }
    });
    
    // Test automatique de clic sur chaque onglet
    console.log('🔄 Test automatique des clics...');
    
    setTimeout(() => {
        tabButtons.forEach((button, index) => {
            setTimeout(() => {
                console.log(`👆 Simulation clic sur: "${button.textContent.trim()}"`);
                button.click();
                
                // Vérifier l'état après le clic
                setTimeout(() => {
                    const isActive = button.classList.contains('active');
                    const dataTab = button.getAttribute('data-tab');
                    const targetContent = document.getElementById(dataTab + '-tab');
                    const contentActive = targetContent?.classList.contains('active');
                    
                    console.log(`  - Bouton actif: ${isActive ? '✅' : '❌'}`);
                    console.log(`  - Contenu actif: ${contentActive ? '✅' : '❌'}`);
                }, 100);
                
            }, index * 2000); // 2 secondes entre chaque test
        });
    }, 1000);
    
    // Test des liens "Devis gratuit"
    const devisLinks = document.querySelectorAll('a[href="#devis-tab"]');
    console.log(`🔗 Liens "Devis gratuit" trouvés: ${devisLinks.length}`);
    
    devisLinks.forEach((link, index) => {
        console.log(`  - Lien ${index + 1}: "${link.textContent.trim()}"`);
    });
    
    console.log('✅ Tests initialisés - Vérifiez la console pour les résultats');
});

// Fonction pour tester manuellement un onglet
window.testTab = function(tabName) {
    const button = document.querySelector(`[data-tab="${tabName}"]`);
    if (button) {
        console.log(`🧪 Test manuel de l'onglet: ${tabName}`);
        button.click();
        
        setTimeout(() => {
            const isActive = button.classList.contains('active');
            const targetContent = document.getElementById(tabName + '-tab');
            const contentActive = targetContent?.classList.contains('active');
            
            console.log(`Résultat test ${tabName}:`);
            console.log(`  - Bouton actif: ${isActive ? '✅' : '❌'}`);
            console.log(`  - Contenu actif: ${contentActive ? '✅' : '❌'}`);
        }, 200);
    } else {
        console.error(`❌ Bouton non trouvé pour l'onglet: ${tabName}`);
    }
};

// Fonction pour tester les liens devis
window.testDevisLink = function() {
    console.log('🧪 Test du lien Devis gratuit');
    const devisLink = document.querySelector('a[href="#devis-tab"]');
    if (devisLink) {
        devisLink.click();
        console.log('✅ Lien Devis gratuit cliqué');
    } else {
        console.error('❌ Lien Devis gratuit non trouvé');
    }
};

console.log('🛠️ Fonctions de test disponibles:');
console.log('  - testTab("devis") - Teste l\'onglet devis');
console.log('  - testTab("rdv") - Teste l\'onglet RDV');
console.log('  - testDevisLink() - Teste le lien Devis gratuit');