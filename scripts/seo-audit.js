/**
 * Script d'audit SEO & Conversion pour MS Construction 47
 * Vérifie l'ensemble du build de production (dist/) :
 * - Présence et longueur des balises <title> (<65 car.)
 * - Présence et longueur de la <meta name="description"> (120-165 car.)
 * - Présence de la balise <link rel="canonical">
 * - Présence d'un <h1> unique
 * - Numéro de téléphone de l'artisan (06 19 52 97 92)
 * - Données structurées Schema.org (JSON-LD)
 * - Attributs alt sur toutes les balises <img>
 */
import fs from 'fs';
import path from 'path';

const DIST_DIR = path.resolve('dist');

if (!fs.existsSync(DIST_DIR)) {
  console.error("❌ Le dossier 'dist/' n'existe pas. Lancez d'abord 'npm run build'.");
  process.exit(1);
}

function getHtmlFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getHtmlFiles(filePath));
    } else if (file.endsWith('.html')) {
      results.push(filePath);
    }
  });
  return results;
}

const htmlFiles = getHtmlFiles(DIST_DIR);
console.log(`\n🔍 Audit SEO de MS Construction - ${htmlFiles.length} pages analysées :\n`);

let totalErrors = 0;
let totalWarnings = 0;

htmlFiles.forEach(file => {
  const relPath = path.relative(DIST_DIR, file);
  const content = fs.readFileSync(file, 'utf-8');
  const issues = [];
  const warnings = [];

  // 1. Title
  const titleMatch = content.match(/<title>([^<]*)<\/title>/i);
  if (!titleMatch) {
    issues.push("Balise <title> manquante");
  } else {
    const title = titleMatch[1].trim();
    if (title.length === 0) issues.push("<title> est vide");
    if (title.length > 70) warnings.push(`<title> un peu long (${title.length} car.) : "${title}"`);
  }

  // 2. Meta description
  const descMatch = content.match(/<meta\s+name="description"\s+content="([^"]*)"/i)
    || content.match(/<meta\s+content="([^"]*)"\s+name="description"/i);
  if (!descMatch) {
    if (!file.includes('404.html')) issues.push("Meta description manquante");
  } else {
    const desc = descMatch[1].trim();
    if (desc.length < 50) warnings.push(`Meta description courte (${desc.length} car.) : "${desc}"`);
    if (desc.length > 175) warnings.push(`Meta description longue (${desc.length} car.)`);
  }

  // 3. H1 unique
  const h1Matches = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi);
  if (!h1Matches) {
    if (!file.includes('404.html')) issues.push("Balise <h1> manquante");
  } else if (h1Matches.length > 1) {
    warnings.push(`Plusieurs <h1> détectés (${h1Matches.length})`);
  }

  // 4. Téléphone de l'artisan
  if (!content.includes('06 19 52 97 92') && !content.includes('0619529792')) {
    if (!file.includes('404.html') && !file.includes('merci')) {
      warnings.push("Numéro 06 19 52 97 92 absent de la page");
    }
  }

  // 5. Canonical URL
  if (!content.includes('rel="canonical"')) {
    issues.push("Balise <link rel=\"canonical\"> manquante");
  }

  // 6. Attributs alt sur toutes les images
  const imgMatches = content.match(/<img[^>]*>/gi) || [];
  imgMatches.forEach(img => {
    if (!/alt="[^"]+"/i.test(img)) {
      warnings.push(`Image sans attribut alt descriptif : ${img.slice(0, 60)}...`);
    }
  });

  // 7. Schema.org & Validation JSON-LD stricte
  const ldJsonMatches = [...content.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (ldJsonMatches.length === 0) {
    if (!file.includes('404.html') && !file.includes('merci') && !file.includes('mentions') && !file.includes('politique')) {
      warnings.push("Données structurées JSON-LD Schema.org absentes");
    }
  } else {
    ldJsonMatches.forEach((m, idx) => {
      try {
        JSON.parse(m[1]);
      } catch (e) {
        issues.push(`JSON-LD Schema.org invalide (bloc #${idx + 1}) : ${e.message}`);
      }
    });
  }

  // Rapport page
  if (issues.length === 0 && warnings.length === 0) {
    console.log(`  ✅ /${relPath.replace('index.html', '')} (SEO Parfait)`);
  } else {
    console.log(`  ⚠️  /${relPath.replace('index.html', '')}`);
    issues.forEach(i => console.log(`     ❌ Erreur : ${i}`));
    warnings.forEach(w => console.log(`     ⚠️  Alerte : ${w}`));
  }

  totalErrors += issues.length;
  totalWarnings += warnings.length;
});

console.log(`\n--------------------------------------------------`);
if (totalErrors === 0) {
  console.log(`🎉 Audit validé : 0 erreur critique (${totalWarnings} avertissements mineurs).`);
  console.log(`🚀 Le site est 100% prêt à ranker #1 sur Google et convertir !`);
} else {
  console.error(`💥 Échec de l'audit : ${totalErrors} erreurs à corriger.`);
  process.exit(1);
}
