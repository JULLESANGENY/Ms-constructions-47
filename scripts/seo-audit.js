/**
 * Script d'audit SEO & Conversion pour MS Construction 47
 * Conforme aux principes Clean Code (G25, G30, F1-F4, DRY)
 */
import fs from 'fs';
import path from 'path';

// --- Constantes Métier & Règles de Validation (Clean Code G25) ---
const DIST_DIR = path.resolve('dist');
const MAX_TITLE_LENGTH = 70;
const MIN_DESCRIPTION_LENGTH = 50;
const MAX_DESCRIPTION_LENGTH = 175;
const OFFICIAL_PHONE_NUMBERS = ['06 19 52 97 92', '0619529792'];

// Pages exemptées de certaines contraintes techniques
const EXEMPT_PAGES_DESCRIPTION = ['404.html'];
const EXEMPT_PAGES_H1 = ['404.html'];
const EXEMPT_PAGES_PHONE = ['404.html', 'merci'];
const EXEMPT_PAGES_SCHEMA = ['404.html', 'merci', 'mentions', 'politique'];

/**
 * Récupère récursivement tous les fichiers HTML du dossier spécifié.
 */
function findHtmlFiles(directoryPath) {
  const entries = fs.readdirSync(directoryPath, { withFileTypes: true });
  const htmlFiles = [];

  for (const entry of entries) {
    const fullPath = path.join(directoryPath, entry.name);
    if (entry.isDirectory()) {
      htmlFiles.push(...findHtmlFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      htmlFiles.push(fullPath);
    }
  }

  return htmlFiles;
}

/**
 * Valide la présence et la longueur de la balise <title>.
 */
function validateTitle(htmlContent) {
  const titleMatch = htmlContent.match(/<title>([^<]*)<\/title>/i);
  if (!titleMatch) {
    return { issue: 'Balise <title> manquante' };
  }

  const title = titleMatch[1].trim();
  if (title.length === 0) {
    return { issue: '<title> est vide' };
  }
  if (title.length > MAX_TITLE_LENGTH) {
    return { warning: `<title> un peu long (${title.length} car.) : "${title}"` };
  }

  return {};
}

/**
 * Valide la présence et la longueur de la balise <meta name="description">.
 */
function validateDescription(htmlContent, filePath) {
  const isExempt = EXEMPT_PAGES_DESCRIPTION.some((page) => filePath.includes(page));
  const descMatch = htmlContent.match(/<meta\s+name="description"\s+content="([^"]*)"/i)
    || htmlContent.match(/<meta\s+content="([^"]*)"\s+name="description"/i);

  if (!descMatch) {
    return isExempt ? {} : { issue: 'Meta description manquante' };
  }

  const desc = descMatch[1].trim();
  if (desc.length < MIN_DESCRIPTION_LENGTH) {
    return { warning: `Meta description courte (${desc.length} car.) : "${desc}"` };
  }
  if (desc.length > MAX_DESCRIPTION_LENGTH) {
    return { warning: `Meta description longue (${desc.length} car.)` };
  }

  return {};
}

/**
 * Valide la présence et l'unicité de la balise <h1>.
 */
function validateHeadingOne(htmlContent, filePath) {
  const isExempt = EXEMPT_PAGES_H1.some((page) => filePath.includes(page));
  const h1Matches = htmlContent.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi);

  if (!h1Matches) {
    return isExempt ? {} : { issue: 'Balise <h1> manquante' };
  }
  if (h1Matches.length > 1) {
    return { warning: `Plusieurs <h1> détectés (${h1Matches.length})` };
  }

  return {};
}

/**
 * Valide la présence du numéro de téléphone de l'artisan.
 */
function validatePhoneNumber(htmlContent, filePath) {
  const isExempt = EXEMPT_PAGES_PHONE.some((page) => filePath.includes(page));
  if (isExempt) return {};

  const hasPhone = OFFICIAL_PHONE_NUMBERS.some((phone) => htmlContent.includes(phone));
  if (!hasPhone) {
    return { warning: 'Numéro 06 19 52 97 92 absent de la page' };
  }

  return {};
}

/**
 * Valide la présence de la balise canonical.
 */
function validateCanonical(htmlContent) {
  if (!htmlContent.includes('rel="canonical"')) {
    return { issue: 'Balise <link rel="canonical"> manquante' };
  }
  return {};
}

/**
 * Valide la présence d'attributs alt sur toutes les images.
 */
function validateImageAltAttributes(htmlContent) {
  const imgMatches = htmlContent.match(/<img[^>]*>/gi) || [];
  const warnings = [];

  for (const img of imgMatches) {
    if (!/alt="[^"]+"/i.test(img)) {
      warnings.push(`Image sans attribut alt descriptif : ${img.slice(0, 60)}...`);
    }
  }

  return warnings;
}

/**
 * Valide les données structurées JSON-LD Schema.org.
 */
function validateJsonLd(htmlContent, filePath) {
  const isExempt = EXEMPT_PAGES_SCHEMA.some((page) => filePath.includes(page));
  const ldJsonMatches = [...htmlContent.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const issues = [];
  const warnings = [];

  if (ldJsonMatches.length === 0) {
    if (!isExempt) {
      warnings.push('Données structurées JSON-LD Schema.org absentes');
    }
    return { issues, warnings };
  }

  ldJsonMatches.forEach((match, index) => {
    try {
      JSON.parse(match[1]);
    } catch (parseError) {
      issues.push(`JSON-LD Schema.org invalide (bloc #${index + 1}) : ${parseError.message}`);
    }
  });

  return { issues, warnings };
}

/**
 * Analyse une page HTML individuelle et collecte les erreurs et avertissements.
 */
function auditPage(filePath) {
  const htmlContent = fs.readFileSync(filePath, 'utf-8');
  const issues = [];
  const warnings = [];

  const addResult = (result) => {
    if (result.issue) issues.push(result.issue);
    if (result.warning) warnings.push(result.warning);
  };

  addResult(validateTitle(htmlContent));
  addResult(validateDescription(htmlContent, filePath));
  addResult(validateHeadingOne(htmlContent, filePath));
  addResult(validatePhoneNumber(htmlContent, filePath));
  addResult(validateCanonical(htmlContent));

  warnings.push(...validateImageAltAttributes(htmlContent));

  const jsonLdResult = validateJsonLd(htmlContent, filePath);
  issues.push(...jsonLdResult.issues);
  warnings.push(...jsonLdResult.warnings);

  return { issues, warnings };
}

// --- Exécution Principale ---
function runAudit() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error("❌ Le dossier 'dist/' n'existe pas. Lancez d'abord 'npm run build'.");
    process.exit(1);
  }

  const htmlFiles = findHtmlFiles(DIST_DIR);
  console.log(`\n🔍 Audit SEO de MS Construction - ${htmlFiles.length} pages analysées :\n`);

  let totalErrors = 0;
  let totalWarnings = 0;

  for (const filePath of htmlFiles) {
    const relPath = path.relative(DIST_DIR, filePath);
    const { issues, warnings } = auditPage(filePath);
    const pageUrl = `/${relPath.replace('index.html', '')}`;

    if (issues.length === 0 && warnings.length === 0) {
      console.log(`  ✅ ${pageUrl} (SEO Parfait)`);
    } else {
      console.log(`  ⚠️  ${pageUrl}`);
      issues.forEach((err) => console.log(`     ❌ Erreur : ${err}`));
      warnings.forEach((warn) => console.log(`     ⚠️  Alerte : ${warn}`));
    }

    totalErrors += issues.length;
    totalWarnings += warnings.length;
  }

  console.log(`\n--------------------------------------------------`);
  if (totalErrors === 0) {
    console.log(`🎉 Audit validé : 0 erreur critique (${totalWarnings} avertissements mineurs).`);
    console.log(`🚀 Le site est 100% prêt à ranker #1 sur Google et convertir !`);
  } else {
    console.error(`💥 Échec de l'audit : ${totalErrors} erreurs à corriger.`);
    process.exit(1);
  }
}

runAudit();
