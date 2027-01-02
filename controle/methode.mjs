// Verrou « méthode » : la Méthode SaaS · Site et architecture devient un contrôle qui bloque la mise en ligne.
// Usage : node controle/methode.mjs dist      Même fichier sur tous les sites ; l'état du site est dans controle/methode.json.
// Code 1 si une étape ou un pilier n'a pas d'état, si un dossier n'a pas de sommaire, si une page ajoutée ne suit pas les règles de l'étape 1, 5 et 7.
import fs from 'node:fs';
import path from 'node:path';
const dir = process.argv[2] || 'dist';
const errs = [], warns = [];
const lire = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const conf = lire('controle/reglages.json');
if (!fs.existsSync('controle/methode.json')) { console.error(' ✗ controle/methode.json absent : la méthode n’a pas été déroulée sur ce site.'); process.exit(1); }
const M = lire('controle/methode.json');
const seo = conf.recherches ? lire(conf.recherches) : {};
const dec = (s) => s.replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&nbsp;|\u00a0|\u202f/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const txt = (h) => dec(h.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

// 1. Les douze étapes (0 à 11) ont toutes un état. Une décision qui revient au client porte la date de son accord.
const ETAPES = { 0: 'Définir la cible', 1: 'Cadrer : arborescence et mots-clés', 2: 'Mood board', 3: 'Page d’accueil', 4: 'Gabarit validé sur une page', 5: 'Décliner par le contenu', 6: 'Chaque type de page', 7: 'Concurrence et sources', 8: 'Composants', 9: 'Parcours d’inscription', 10: 'Passes transversales', 11: 'Mesurer' };
const DECISIONS = [0, 1, 4, 7];
for (const [n, nom] of Object.entries(ETAPES)) {
  const e = (M.etapes || {})[n];
  if (!e || !['fait', 'écarté', 'en cours'].includes(e.etat)) { errs.push(`étape ${n} (${nom}) : aucun état (fait, écarté ou en cours)`); continue; }
  if (e.etat === 'écarté' && (e.raison || '').length < 20) errs.push(`étape ${n} (${nom}) : écartée sans raison écrite`);
  if (e.etat === 'en cours') warns.push(`étape ${n} (${nom}) : en cours — ${e.reste || 'reste à préciser'}`);
  if (e.etat === 'fait' && DECISIONS.includes(+n) && !/^\d{4}-\d{2}-\d{2}$/.test(e.accord_client || '')) errs.push(`étape ${n} (${nom}) : marquée « fait » sans la date de l’accord du client`);
}
// 2. Les huit piliers de l'étape 1 : aucun ne disparaît sans être marqué « écarté » avec sa raison.
const PILIERS = ['accueil', 'fonctionnalites', 'terrain', 'pour-qui', 'comparatif', 'tarifs', 'ressources', 'conversion'];
for (const p of PILIERS) {
  const e = (M.piliers || {})[p];
  if (!e || !['fait', 'écarté', 'prévu', 'en cours'].includes(e.etat)) { errs.push(`pilier « ${p} » : aucun état (fait, en cours, prévu ou écarté)`); continue; }
  if (e.etat === 'en cours') warns.push(`pilier « ${p} » : en cours — ${e.raison || ''}`);
  if (e.etat === 'écarté' && (e.raison || '').length < 20) errs.push(`pilier « ${p} » : écarté sans raison écrite`);
  if (e.etat === 'prévu') warns.push(`pilier « ${p} » : prévu, pas encore construit — ${e.raison || ''}`);
  if (e.etat === 'fait' && e.dossier && !fs.existsSync(path.join(dir, e.dossier, 'index.html'))) errs.push(`pilier « ${p} » : marqué « fait » mais ${e.dossier}/ n’existe pas dans le site`);
}
// 3. Chaque dossier qui contient des pages a sa page sommaire.
for (const d of fs.readdirSync(dir, { withFileTypes: true }).filter((x) => x.isDirectory())) {
  const filles = fs.readdirSync(path.join(dir, d.name), { withFileTypes: true }).filter((x) => x.isDirectory() && fs.existsSync(path.join(dir, d.name, x.name, 'index.html')));
  if (filles.length >= 2 && !fs.existsSync(path.join(dir, d.name, 'index.html'))) errs.push(`dossier /${d.name}/ : ${filles.length} pages et pas de page sommaire`);
}
// 4. Pages ajoutées depuis que la méthode s'applique (champ « ajout » dans le fichier des recherches).
for (const [p, s] of Object.entries(seo)) {
  if (p.startsWith('_') || !s.ajout) continue;
  const f = path.join(dir, p, 'index.html');
  if (!fs.existsSync(f)) { errs.push(`${p} : déclarée dans les recherches, absente du site`); continue; }
  const h = fs.readFileSync(f, 'utf8');
  const titre = dec((h.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || ''), desc = dec((h.match(/name="description" content="([^"]*)"/) || [])[1] || ''), h1 = txt((h.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '');
  if (!['futur client', 'futur client et autres', 'déjà sur le site'].includes(s.qui_tape)) errs.push(`${p} : « qui_tape » manquant (futur client, futur client et autres, déjà sur le site). Étape 1 : noter qui tape la recherche.`);
  if (s.qui_tape === 'futur client et autres' && (s.autres_publics || '').length < 10) errs.push(`${p} : la recherche est aussi tapée par d’autres publics : les nommer dans « autres_publics »`);
  if (!s.volume) errs.push(`${p} : « volume » manquant (fourchette mesurée, ou « aucun »)`);
  if (s.volume && s.volume !== 'aucun') {
    if (!Array.isArray(s.titres_google) || s.titres_google.length < 5 || !/^\d{4}-\d{2}-\d{2}$/.test(s.releve_google || '')) errs.push(`${p} : la recherche a du volume (${s.volume}) : noter les premiers titres de Google (« titres_google », 5 au moins) et la date (« releve_google ») avant d’écrire le sien. Étape 5.`);
    if (!s.google_montre) errs.push(`${p} : « google_montre » manquant (éditeurs, guides, comparateurs, modèles, autre sens). Étape 7.`);
  }
  // Grand titre : le mot-clé seul, la suite dans la phrase du dessous (méthode, étape 3 : « Pages intérieures : le H1 est le mot-clé seul »).
  if (p !== 'index') {
    const mots = h1.split(/\s+/).filter(Boolean).length;
    if (/[:?!;]| [-–—] /.test(h1)) errs.push(`${p} : le grand titre « ${h1} » porte une suite après le mot-clé (deux-points, question, tiret). Le mot-clé seul ; la suite va dans la phrase du dessous. Étape 3.`);
    if (mots > 8 || h1.length > 50) errs.push(`${p} : grand titre trop long (${mots} mots, ${h1.length} caractères ; 8 mots et 50 caractères au plus). Le mot-clé seul. Étape 3.`);
    const vides = new Set(['de', 'des', 'du', 'd', 'la', 'le', 'les', 'l', 'un', 'une', 'a', 'au', 'aux', 'en', 'pour', 'sur', 'et', 'ou']);
    const racine = (m) => m.replace(/(s|x)$/, '');
    const dansH1 = new Set(norm(h1).split(/[^a-z0-9]+/).filter(Boolean).map(racine));
    const manque = norm(s.requete || '').split(/[^a-z0-9]+/).filter((m) => m && !vides.has(m) && !dansH1.has(racine(m)));
    if (manque.length) errs.push(`${p} : le grand titre ne porte pas toute la recherche visée « ${s.requete} » (manque : ${manque.join(', ')}). Si la recherche ne fait pas un titre naturel, changer la recherche, pas tordre le titre.`);
    const dessous = txt((h.match(/<\/h1>\s*<p\b[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '');
    if (dessous.length < 60) errs.push(`${p} : pas de phrase sous le grand titre (60 caractères au moins) pour dire ce que le client obtient. Étape 3.`);
  }
  if (norm(titre) === norm(h1)) errs.push(`${p} : le titre Google recopie le grand titre. L’accroche, règle 7.`);
  // La description peut commencer par le mot-clé (accroche, règle 1), mais ne recopie ni le grand titre ni la phrase du dessous.
  { const sous = norm(txt((h.match(/<\/h1>\s*<p\b[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '')); if (norm(desc) === norm(h1) || (sous.length > 40 && norm(desc).startsWith(sous.slice(0, 60)))) errs.push(`${p} : la description recopie le grand titre ou la phrase du dessous au lieu de dire la situation du client. L’accroche, règle 2.`); }
  if ((s.titres_google || []).some((t) => norm(t) === norm(titre))) errs.push(`${p} : le titre Google est identique à un titre déjà en première page`);
}
// 5. Comparatifs : une source, une date, une ligne où l'autre est meilleur ; des prix relevés depuis moins de trois mois.
if (M.comparatifs && fs.existsSync(M.comparatifs)) for (const c of lire(M.comparatifs)) {
  const age = (Date.now() - new Date(c.releve + 'T12:00:00').getTime()) / 864e5;
  if (!(c.sources || []).length) errs.push(`comparatif ${c.slug} : aucune source`);
  if (!c.releve || Number.isNaN(age)) errs.push(`comparatif ${c.slug} : pas de date de relevé`);
  else if (age > 92) errs.push(`comparatif ${c.slug} : prix relevés il y a ${Math.round(age)} jours (92 au plus). Les revérifier à la source.`);
  else if (age > 31) warns.push(`comparatif ${c.slug} : prix relevés il y a ${Math.round(age)} jours, à revérifier avant la prochaine mise en ligne`);
  if (!((c.mieux || {}).items || []).length) errs.push(`comparatif ${c.slug} : aucune ligne « ce que l’autre fait mieux »`);
  if (!c.pourqui) errs.push(`comparatif ${c.slug} : il manque « pour qui l’autre reste le bon choix »`);
}
// 6. Le contrôleur séparé est passé sur la dernière série de pages ajoutées.
const derniers = Object.values(seo).map((s) => s && s.ajout).filter(Boolean).sort().pop();
if (derniers && !((M.controleur || {}).passe_le >= derniers)) errs.push(`contrôleur : pas de relecture séparée depuis les pages ajoutées le ${derniers} (voir controle/CONTROLEUR.md, puis noter la date dans methode.json)`);
if ((M.controleur || {}).ecarts_ouverts > 0) errs.push(`contrôleur : ${M.controleur.ecarts_ouverts} écart(s) relevé(s) et pas encore traité(s)`);

console.log(`Contrôle de la méthode — ${Object.keys(ETAPES).length} étapes, ${PILIERS.length} piliers, ${Object.values(seo).filter((s) => s && s.ajout).length} pages ajoutées`);
if (warns.length) { console.log('\nÀ savoir :'); warns.forEach((w) => console.log(' • ' + w)); }
if (errs.length) { console.log('\nBLOQUANT :'); errs.forEach((e) => console.log(' ✗ ' + e)); process.exit(1); }
console.log('\nRien de bloquant.');
