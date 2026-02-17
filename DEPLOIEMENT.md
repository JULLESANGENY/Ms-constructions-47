# 🚀 Publier le site MS Construction

Le site est maintenant en **Astro** : on ne met plus en ligne des fichiers HTML à la main, on **génère** le site puis on envoie le dossier **`dist/`** sur l’hébergement.

---

## 1. Générer le site (à faire à chaque mise à jour)

Dans le projet, en ligne de commande :

```bash
cd /Users/filipe/Desktop/ms2
npm run build
```

Quand c’est terminé, tout le site prêt à publier est dans le dossier **`dist/`**.

---

## 2. Publier sur Hostinger

Avant vous mettiez peut‑être des fichiers HTML directement. Maintenant :

1. **Ouvrir le Gestionnaire de fichiers** Hostinger (File Manager) et aller dans **`public_html`** (ou le dossier racine de votre domaine).
2. **Supprimer** les anciens fichiers du site (sauf si vous gardez un sous-dossier pour l’ancien site).
3. **Envoyer le contenu de `dist/`** (pas le dossier `dist` lui‑même) dans **`public_html`** :
   - Soit en **glisser-déposer** dans le File Manager Hostinger,
   - Soit en **FTP** (FileZilla, etc.) : connexion avec les identifiants Hostinger, puis envoi de tout le contenu de `dist/` vers `public_html`.

Vous devez retrouver à la racine par exemple :
- `index.html`
- `404.html`
- `.htaccess`
- dossiers : `blog/`, `mentions-legales/`, `politique-confidentialite/`, `merci/`, `_astro/`, `Photos chantier/`, etc.

Le **`.htaccess`** est déjà inclus dans `dist/` (copié depuis `public/.htaccess`) : cache, redirections, 404.

---

## 3. Vérifier après mise en ligne

- Ouvrir **https://msconstructions47.com**
- Tester : **https://msconstructions47.com/blog/** , **/mentions-legales/** , **/contact** (formulaire)
- Tester une fausse URL pour voir la **page 404**

---

## 4. Si vous préférez un hébergeur gratuit (Vercel ou Netlify)

### Vercel (recommandé, gratuit)

```bash
npm install -g vercel
vercel login
cd /Users/filipe/Desktop/ms2
vercel --prod
```

Puis dans Vercel vous connectez votre domaine **msconstructions47.com**.

### Netlify

1. Aller sur [netlify.com](https://netlify.com)
2. Glisser-déposer le dossier **`dist/`** dans “Deploy manually”
3. Dans les paramètres du site, ajouter votre domaine personnalisé

---

## 5. Après la mise en ligne

1. **Domaine** : sur Hostinger, le domaine est déjà sur cet hébergement ; sur Vercel/Netlify, il faut l’ajouter dans les paramètres.
2. **Google Search Console** : soumettre l’URL du sitemap  
   `https://msconstructions47.com/sitemap.xml`
3. **Google Business** : le site est déjà lié à votre fiche (lien partagé configuré).

---

En résumé : **`npm run build`** → tout est dans **`dist/`** → vous uploadez le **contenu de `dist/`** dans **`public_html`** sur Hostinger. C’est la seule chose qui a changé par rapport à avant.
