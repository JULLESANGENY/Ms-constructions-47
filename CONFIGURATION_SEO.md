# Instructions de configuration Google Analytics & Search Console

## 🔧 Configuration Google Analytics

### 1. Créer un compte Google Analytics
1. Aller sur https://analytics.google.com
2. Créer un compte pour "MS Construction Maçonnerie"
3. Ajouter une propriété pour votre site web
4. Copier votre ID de mesure (format: G-XXXXXXXXXX)

### 2. Remplacer dans le code
Dans `index.html`, remplacer `GA_MEASUREMENT_ID` par votre vraie ID :
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-VOTRE-ID"></script>
```

### 3. Configuration RGPD
✅ Le code respecte déjà le RGPD - Google Analytics ne se charge que si les cookies sont acceptés

## 🔍 Configuration Google Search Console

### 1. Ajouter votre site
1. Aller sur https://search.google.com/search-console
2. Ajouter votre propriété : `https://ms-construction-maconnerie.fr`
3. Choisir la méthode de vérification "Balise HTML"

### 2. Ajouter le code de vérification
Dans `index.html`, remplacer `VOTRE_CODE_VERIFICATION_GOOGLE` par le code fourni

### 3. Soumettre le sitemap
Une fois vérifié, aller dans "Sitemaps" et ajouter :
`https://ms-construction-maconnerie.fr/sitemap.xml`

## 📊 Fichiers créés

✅ `sitemap.xml` - Plan du site pour les moteurs de recherche
✅ `robots.txt` - Instructions pour les robots d'indexation
✅ Balises alt optimisées pour le SEO local
✅ Google Analytics avec respect RGPD

## 🎯 Mots-clés optimisés dans les balises alt

- "maçonnerie construction Marmande"
- "maçon Lot-et-Garonne 47"
- "construction neuve 47200"
- "rénovation maçonnerie Marmande"
- "terrasse dallage MS Construction"

## ⚡ Actions à faire après déploiement

1. **Configurer Google Analytics** avec votre vraie ID
2. **Vérifier Google Search Console** avec le code fourni
3. **Soumettre le sitemap** à Google
4. **Tester les balises alt** - vérifier l'indexation des images

---
Fichier créé le 1er octobre 2025