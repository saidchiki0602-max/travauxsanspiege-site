// Le menu du site, écrit une seule fois : barre du haut (ordinateur), menu dépliant (téléphone) et pages sommaire.
// Le menu ne liste pas les pages d'avis sur une marque : elles sont sur la page « Tous les comparatifs ».
// Une page ajoutée ici apparaît partout. Ne jamais y mettre une adresse qui n'existe pas : le contrôle bloque les liens cassés.
import fonctions from './fonctionnalites.json' with { type: 'json' };
import profils from './profils.json' with { type: 'json' };
import comparatifs from './comparatifs.json' with { type: 'json' };
const G = '/guides/';
export const menuFonctions = [['Toutes les fonctionnalités', '/fonctionnalites/'], ...fonctions.map((f) => [f.nom, `/fonctionnalites/${f.slug}/`]), ['Comment ça marche', '/comment-ca-marche/'], ['Questions', '/questions/']];
export const menuProfils = [['Pour quels travaux ?', '/pour/'], ...profils.map((p) => [p.nom, `/pour/${p.slug}/`])];
export const menuGuides = [
  ['Préparer', [['Construire sans constructeur', G + 'construire-maison-lots-separes/'], ['Étapes de construction', G + 'etapes-construction-maison/'], ['Autoconstruction', G + 'autoconstruction-maison/'], ["Être son propre maître d'œuvre", G + 'etre-son-propre-maitre-d-oeuvre/'], ["Prix d'un maître d'œuvre", G + 'prix-maitre-d-oeuvre-particulier/'], ['Assurance dommages-ouvrage', G + 'assurance-dommages-ouvrage-particulier/']]],
  ['Devis et artisans', [['Valider un devis', G + 'valider-un-devis-travaux/'], ['Comparer des devis', G + 'comparer-devis-travaux/'], ["Durée de validité d'un devis", G + 'duree-validite-devis/'], ['Acompte travaux', G + 'acompte-artisan/'], ['Vérifier la décennale', G + 'verifier-decennale-artisan/'], ['Fausse attestation décennale', G + 'fausse-attestation-decennale/']]],
  ['Chantier et paiement', [['Suivre son chantier seul', G + 'suivre-son-chantier-seul/'], ['Avant de payer un artisan', G + 'avant-de-payer-un-artisan/'], ['Travaux supplémentaires', G + 'travaux-supplementaires-sans-devis/'], ['Retenue de garantie de 5 %', G + 'retenue-de-garantie-travaux/'], ['Réception des travaux', G + 'reception-travaux/'], ['Malfaçon : que faire', G + 'malfacon-travaux-que-faire/'], ['Abandon de chantier', G + 'abandon-de-chantier-que-faire/']]],
  ['Comparer et modèles', [['Tous les comparatifs', '/comparatif/'], ...comparatifs.filter((c) => !c.slug.endsWith('-avis')).map((c) => [c.nom, `/comparatif/${c.slug}/`]), ['Modèle de PV de réception', '/modele-pv-reception-travaux/'], ['Modèle de mise en demeure', '/modele-mise-en-demeure-artisan/'], ['Tous les guides', G]]],
];
