#!/bin/bash

# Script d'optimisation pour MS Construction Website
# Ce script optimise les fichiers CSS, JS et images pour de meilleures performances

echo "🚀 Démarrage de l'optimisation du site MS Construction..."

# Couleurs pour les messages
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Créer le dossier dist s'il n'existe pas
mkdir -p dist
mkdir -p dist/css
mkdir -p dist/js
mkdir -p dist/images

echo -e "${BLUE}📁 Dossiers de distribution créés${NC}"

# Fonction pour minifier CSS
minify_css() {
    echo -e "${YELLOW}🎨 Minification des fichiers CSS...${NC}"
    
    # Minifier le CSS principal (simulation - en production, utilisez un outil comme cssnano)
    if [ -f "styles.css" ]; then
        # Supprimer les commentaires et espaces inutiles
        sed 's/\/\*.*\*\///g' styles.css | \
        sed 's/^[[:space:]]*//' | \
        sed '/^$/d' | \
        tr -d '\n' | \
        sed 's/[[:space:]]*{[[:space:]]*/\{/g' | \
        sed 's/[[:space:]]*}[[:space:]]*/\}/g' | \
        sed 's/[[:space:]]*;[[:space:]]*/;/g' | \
        sed 's/[[:space:]]*:[[:space:]]*/:/g' > dist/css/styles.min.css
        
        echo -e "${GREEN}✅ styles.css minifié avec succès${NC}"
    fi
    
    if [ -f "optimized-styles.css" ]; then
        # Même processus pour le CSS optimisé
        sed 's/\/\*.*\*\///g' optimized-styles.css | \
        sed 's/^[[:space:]]*//' | \
        sed '/^$/d' | \
        tr -d '\n' | \
        sed 's/[[:space:]]*{[[:space:]]*/\{/g' | \
        sed 's/[[:space:]]*}[[:space:]]*/\}/g' | \
        sed 's/[[:space:]]*;[[:space:]]*/;/g' | \
        sed 's/[[:space:]]*:[[:space:]]*/:/g' > dist/css/optimized-styles.min.css
        
        echo -e "${GREEN}✅ optimized-styles.css minifié avec succès${NC}"
    fi
}

# Fonction pour minifier JavaScript
minify_js() {
    echo -e "${YELLOW}⚡ Minification des fichiers JavaScript...${NC}"
    
    # Minifier script.js
    if [ -f "script.js" ]; then
        # Supprimer les commentaires et espaces
        sed 's/\/\/.*$//' script.js | \
        sed 's/\/\*.*\*\///g' | \
        sed 's/^[[:space:]]*//' | \
        sed '/^$/d' | \
        tr -d '\n' | \
        sed 's/[[:space:]]*{[[:space:]]*/\{/g' | \
        sed 's/[[:space:]]*}[[:space:]]*/\}/g' | \
        sed 's/[[:space:]]*;[[:space:]]*/;/g' > dist/js/script.min.js
        
        echo -e "${GREEN}✅ script.js minifié avec succès${NC}"
    fi
    
    # Minifier performance-optimization.js
    if [ -f "performance-optimization.js" ]; then
        sed 's/\/\/.*$//' performance-optimization.js | \
        sed 's/\/\*.*\*\///g' | \
        sed 's/^[[:space:]]*//' | \
        sed '/^$/d' | \
        tr -d '\n' | \
        sed 's/[[:space:]]*{[[:space:]]*/\{/g' | \
        sed 's/[[:space:]]*}[[:space:]]*/\}/g' | \
        sed 's/[[:space:]]*;[[:space:]]*/;/g' > dist/js/performance-optimization.min.js
        
        echo -e "${GREEN}✅ performance-optimization.js minifié avec succès${NC}"
    fi
}

# Fonction pour optimiser les images (simulation)
optimize_images() {
    echo -e "${YELLOW}🖼️ Optimisation des images...${NC}"
    
    # Copier les images (en production, utilisez des outils comme imagemin)
    if [ -f "Logo Ms Constructions.png" ]; then
        cp "Logo Ms Constructions.png" dist/images/
        echo -e "${GREEN}✅ Logo copié${NC}"
    fi
    
    if [ -f "A Propos .png" ]; then
        cp "A Propos .png" dist/images/
        echo -e "${GREEN}✅ Image A Propos copiée${NC}"
    fi
    
    # Copier le dossier Photos chantier s'il existe
    if [ -d "Photos chantier" ]; then
        cp -r "Photos chantier" dist/images/
        echo -e "${GREEN}✅ Dossier Photos chantier copié${NC}"
    fi
}

# Fonction pour créer des versions optimisées HTML
optimize_html() {
    echo -e "${YELLOW}📄 Optimisation des fichiers HTML...${NC}"
    
    # Liste des fichiers HTML à optimiser
    html_files=("index.html" "construction-neuve-marmande.html" "renovation-maconnerie-47.html" "terrasses-dallages-marmande.html" "mentions-legales.html" "politique-confidentialite.html")
    
    for file in "${html_files[@]}"; do
        if [ -f "$file" ]; then
            # Supprimer les commentaires HTML et espaces inutiles
            sed 's/<!--.*-->//g' "$file" | \
            sed 's/^[[:space:]]*//' | \
            sed '/^$/d' > "dist/$file"
            
            # Remplacer les liens vers les fichiers minifiés
            sed -i '' 's/styles\.css/css\/styles.min.css/g' "dist/$file"
            sed -i '' 's/script\.js/js\/script.min.js/g' "dist/$file"
            sed -i '' 's/performance-optimization\.js/js\/performance-optimization.min.js/g' "dist/$file"
            
            echo -e "${GREEN}✅ $file optimisé${NC}"
        fi
    done
}

# Fonction pour générer un rapport d'optimisation
generate_report() {
    echo -e "${BLUE}📊 Génération du rapport d'optimisation...${NC}"
    
    report_file="dist/optimization-report.txt"
    
    cat > "$report_file" << EOF
# Rapport d'Optimisation - MS Construction Website
# Généré le $(date)

## Fichiers optimisés :

### CSS :
- styles.css → css/styles.min.css
- optimized-styles.css → css/optimized-styles.min.css

### JavaScript :
- script.js → js/script.min.js
- performance-optimization.js → js/performance-optimization.min.js

### HTML :
- Tous les fichiers HTML ont été optimisés
- Commentaires supprimés
- Espaces inutiles supprimés
- Liens mis à jour vers les versions minifiées

### Images :
- Images copiées dans dist/images/
- Structure préservée

## Optimisations recommandées pour la production :

1. Utiliser des outils professionnels :
   - cssnano pour CSS
   - terser pour JavaScript
   - imagemin pour les images

2. Configurer la compression gzip sur le serveur

3. Mettre en place un CDN

4. Optimiser les images en WebP

5. Activer le cache navigateur

## Tailles des fichiers :

EOF

    # Ajouter les tailles de fichiers au rapport
    echo "### Avant optimisation :" >> "$report_file"
    [ -f "styles.css" ] && echo "styles.css: $(wc -c < styles.css) bytes" >> "$report_file"
    [ -f "script.js" ] && echo "script.js: $(wc -c < script.js) bytes" >> "$report_file"
    
    echo "" >> "$report_file"
    echo "### Après optimisation :" >> "$report_file"
    [ -f "dist/css/styles.min.css" ] && echo "styles.min.css: $(wc -c < dist/css/styles.min.css) bytes" >> "$report_file"
    [ -f "dist/js/script.min.js" ] && echo "script.min.js: $(wc -c < dist/js/script.min.js) bytes" >> "$report_file"
    
    echo -e "${GREEN}✅ Rapport généré dans dist/optimization-report.txt${NC}"
}

# Fonction pour copier les fichiers système
copy_system_files() {
    echo -e "${YELLOW}📋 Copie des fichiers système...${NC}"
    
    # Copier les fichiers importants
    [ -f "robots.txt" ] && cp robots.txt dist/
    [ -f "sitemap.xml" ] && cp sitemap.xml dist/
    [ -f "sw.js" ] && cp sw.js dist/
    [ -f ".htaccess" ] && cp .htaccess dist/
    
    echo -e "${GREEN}✅ Fichiers système copiés${NC}"
}

# Fonction pour créer un .htaccess optimisé
create_htaccess() {
    echo -e "${YELLOW}⚙️ Création du fichier .htaccess optimisé...${NC}"
    
    cat > "dist/.htaccess" << 'EOF'
# MS Construction - Configuration Apache optimisée

# Compression Gzip
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
    AddOutputFilterByType DEFLATE image/svg+xml
</IfModule>

# Cache navigateur
<IfModule mod_expires.c>
    ExpiresActive On
    
    # Images
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
    ExpiresByType image/webp "access plus 1 year"
    
    # CSS et JavaScript
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
    ExpiresByType application/x-javascript "access plus 1 month"
    
    # Fonts
    ExpiresByType font/woff "access plus 1 year"
    ExpiresByType font/woff2 "access plus 1 year"
    
    # HTML
    ExpiresByType text/html "access plus 1 day"
</IfModule>

# Headers de sécurité
<IfModule mod_headers.c>
    Header always set X-Frame-Options SAMEORIGIN
    Header always set X-Content-Type-Options nosniff
    Header always set X-XSS-Protection "1; mode=block"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
    Header always set Permissions-Policy "geolocation=(), microphone=(), camera=()"
</IfModule>

# Redirection HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Redirection www
RewriteCond %{HTTP_HOST} ^www\.(.*)$ [NC]
RewriteRule ^(.*)$ https://%1/$1 [R=301,L]
EOF

    echo -e "${GREEN}✅ Fichier .htaccess créé${NC}"
}

# Exécution des optimisations
main() {
    echo -e "${BLUE}🏗️ MS Construction - Optimisation du site web${NC}"
    echo -e "${BLUE}================================================${NC}"
    
    minify_css
    minify_js
    optimize_images
    optimize_html
    copy_system_files
    create_htaccess
    generate_report
    
    echo -e "${GREEN}🎉 Optimisation terminée avec succès !${NC}"
    echo -e "${BLUE}📁 Fichiers optimisés disponibles dans le dossier 'dist'${NC}"
    echo -e "${BLUE}📊 Consultez le rapport dans 'dist/optimization-report.txt'${NC}"
}

# Lancer l'optimisation
main