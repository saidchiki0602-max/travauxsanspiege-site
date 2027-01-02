# Journal des modifications — travauxsanspiege.fr

## 2 janvier 2027 — grands titres courts sur les pages du 1er janvier (préparé, en attente de l'accord de Saïd)
- 15 pages : le H1 devient le mot-clé seul (méthode, étape 3), la suite passe dans la phrase du dessous. Adresses, titres Google et descriptions inchangés. Les pages plus anciennes, déjà référencées, ne sont pas touchées.
- Verrou (`controle/methode.mjs`) : une page ajoutée est bloquée si son H1 porte un deux-points, une question ou un tiret, dépasse 8 mots ou 60 caractères, ne porte pas toute la recherche visée, ou n'a pas de phrase dessous. La règle « la description ne commence pas par le H1 » devient « ne recopie ni le H1 ni la phrase du dessous », puisque le H1 est maintenant le mot-clé.
- Contrôleur séparé (`controle/CONTROLEUR.md`, point 2) : 9 écarts relevés sur ces pages, 8 corrigés ; « Levée de réserves » (titre Google) et « Levée des réserves » (H1) laissés ainsi, les deux formes sont cherchées.

## 2 janvier 2027 — grand titre de la page « Pour qui » (accord de Saïd)
- `/pour/` : le H1 « Suivi de chantier pour vos travaux : lequel choisir ? » devient « Suivi de chantier par type de travaux ». L'ancien avait été tordu pour faire passer un contrôle ; la méthode demande un H1 court qui porte le mot-clé seul.
- Description et phrase sous le titre accordées. Titre Google inchangé. Adresse inchangée.
- Indexation : 22 des 27 pages du 1er janvier déjà indexées par Google ; demande faite pour les 5 autres (toiture, planning de rénovation, sommaire Pour qui, constructeur ou maître d'œuvre, comparatif des applications). Plan du site renvoyé à Bing.

## 1er janvier 2027 — mise en ligne du chantier référencement (accord de Saïd)
- Les 27 pages nouvelles sont en ligne : 7 fonctionnalités, 4 « pour qui », 7 comparatifs (sommaire compris), 7 guides, le modèle Excel, la page toiture. Le site compte 58 pages.
- Partent en même temps les corrections des pages existantes notées plus bas comme « non publié » : menu dépliant, boutons des guides, phrases sur le planning, honoraires marqués comme repères de métier, liens vers les nouvelles pages.
- Restent hors ligne : trois pages d'avis en réserve, dix pages par corps de métier reportées.
- Prochain point : mesure fin janvier (Search Console, Bing, visites), puis décision sur le calculateur d'échéancier gratuit.

## 1er janvier 2027 — la page toiture change de cible, le chantier s'arrête à 27 pages (décision de Saïd)
- « Devis toiture » est une recherche de site de devis : Google n'y montre que des prix au m² et des sites de mise en relation. La page ne la vise plus.
- Nouveau titre et nouveau H1 : « Travaux de toiture : quoi vérifier avant chaque paiement ». Les contrôles passent avant le tableau du devis. Le bouton principal reste « Commencer mon suivi ».
- La page est reliée à la fonction « Échéancier de paiement » et à deux guides. Elle sert à convaincre le visiteur déjà sur le site.
- Les dix autres pages par corps de métier ne sont pas écrites. À revoir après deux mois : visites de la page toiture et clics vers l'appli.

## 1er janvier 2027 — page « toiture », modèle des pages par corps de métier (non publié)
- Nouvelle page `/travaux/toiture/`, données dans `src/data/terrains.json`, gabarit `src/pages/travaux/[slug].astro`. Recherche visée : « devis toiture ».
- Les points à contrôler viennent de l'appli (`contenu/metiers.json`, métier « Charpente et couverture ») : 8 points essentiels en 3 étapes, photos, documents, 3 pièges. Aucun prix.
- Contrôleur séparé : 15 écarts, 13 corrigés, 1 accepté, 1 remonté à Saïd (quel bouton est le principal).
- Liens d'entrée depuis « Avant de payer un artisan » et « Valider un devis ». Pas encore dans le menu : à faire avec les dix autres pages et la page sommaire.

## 1er janvier 2027 — modèle Excel de suivi de travaux (non publié)
- Nouvelle page `/modele-tableau-suivi-travaux-excel/` et fichier `public/modele-tableau-suivi-travaux.xlsx` : trois onglets (artisans et devis, paiements, réserves), 207 formules, aucune erreur au recalcul. Gratuit, sans inscription.
- La page dit ce que le tableau ne fait pas et renvoie vers l'appli. Ajoutée au menu, au plan du site et à llms.txt.

## 1er janvier 2027 — trois corrections sur des pages en ligne, validées par Saïd (non publié)
- Gabarit des 26 guides : boutons « Commencer mon suivi » et « Vérifier mon devis gratuitement » sous le titre, bloc de fin d'article inchangé, nouveau bloc en bas de page. Deux libellés pour deux actions, et ce qui se passe après le clic est écrit.
- « Étapes de construction » et « Suivre son chantier seul » : l'appli ne fait pas le planning, les deux phrases qui le laissaient croire sont corrigées. Le titre de section « Tenir ce planning… » devient « Garder le fil… ». Aucun H1 touché.
- Honoraires d'un maître d'œuvre : « 8 à 12 % » gardé comme repère de métier, avec la mention « aucun barème officiel » ; la page Tarif disait « 6 à 12 % », alignée ; l'exemple sur 80 000 € corrigé (6 400 à 9 600 €).
- Durées du guide « Étapes de construction » : gardées, présentées comme des repères de terrain qui ne viennent d'aucun texte officiel.

## 1er janvier 2027 — référencement : 7 guides ajoutés (non publié)
- Guides : choisir un artisan, contrat de travaux, planning de rénovation, levée des réserves, déclaration d'ouverture de chantier, rénover une maison ancienne, devis trop élevé.
- Sources officielles ouvertes et lues le jour même : Service-Public (F2533, F34554, F17578, F2082, F1992, F2032, F2958), Code civil article 1792-6, DGCCRF, Institut national de la consommation, ministère chargé de la santé (amiante), Justice.fr (plomb). France Rénov' en maintenance : aucune de ses pages n'est citée.
- Le guide planning ne donne aucune durée de travaux : aucune n'a été trouvée dans une source officielle.
- Titres Google relevés le même jour pour les sept recherches. Contrôleur séparé : 30 écarts, 26 corrigés, 2 acceptés, le reste remonté à Saïd.
- Gabarit des guides : nouveau bloc de fin « Payez chaque étape une fois vérifiée » pour trois guides ; la date s'écrit « 1er ».
- Liens ajoutés dans quatre guides existants (réception, maison sans constructeur, valider un devis, comparer des devis) et dans le menu. Aucun H1 ni aucune adresse existante n'a changé.

## 1er janvier 2027 — trois pages d'avis mises en réserve (décision de Saïd)
- Les avis sur hemea, illiCO travaux et La Maison Des Travaux ne seront pas publiés pour l'instant. Textes gardés dans `src/data/comparatifs-reserve.json`, recherches dans `src/data/seo.json`, clé `_reserve`.
- Raison : la recherche « avis » attend des avis de clients, ce lecteur cherche d'abord des artisans, et nommer une marque oblige à tenir ses prix à jour.
- À revoir dans deux mois selon ce que donne la page GérerMonChantier.
- Les 5 autres comparatifs sont validés pour la mise en ligne. Le chantier compte 37 pages.

## 1er janvier 2027 — référencement : 8 comparatifs ajoutés (non publié)
- Branche `referencement-pages-2027-01`. Rien n'est en ligne : en attente de l'accord de Saïd.
- 8 pages dans `/comparatif/` : courtier en travaux, constructeur ou maître d'œuvre, expert en bâtiment, AMO, applis de travaux pour particuliers, et les avis sur hemea, illiCO travaux et La Maison Des Travaux. Même gabarit que le comparatif déjà validé.
- Prix et modes de rémunération relevés le 1er janvier 2027 sur les sites officiels (hemea, illiCO travaux, La Maison Des Travaux, Global Expertises, Lamy Expertise, Chantiers Facile, DomuTrack, Briquette) et sur Service-Public, Justice.fr et la DGCCRF. Chaque page cite ses sources et dit ce que l'autre fait mieux.
- Page « Camif Habitat : avis » non écrite : leur site ne publie ni prix ni mode de rémunération (règle : pas de page d'avis sans l'un des deux). Noté dans `src/data/seo.json`, clé `_non_ecrites`.
- Titres Google relevés le même jour pour les sept recherches qui ont du volume (`titres_google` dans `src/data/seo.json`).
- Menu : les pages d'avis sur une marque ne sont pas dans le menu déroulant, elles sont sur « Tous les comparatifs ».
- À savoir : le guide « Prix d'un maître d'œuvre » écrit « souvent 8 à 12 % ». La fiche du CAUE 13 qu'il cite ne donne aucun pourcentage. Chiffre à sourcer ou à retirer ; le nouveau comparatif ne le reprend pas.
- France Rénov' était en maintenance le 1er janvier : la page AMO ne cite aucun chiffre sur l'accompagnement des aides.

## 30 décembre 2026 — contrôle qualité commun (82 critères)
- Comptage des visites plus juste : une visite compte après un geste (doigt, souris, clavier) ou 5 secondes de page affichée, pour écarter une bonne partie des robots. Un appareil peut être exclu : adresse du site suivie de `#ne-pas-compter-partout` (tous les sites, l'un après l'autre), annulation par `#me-compter`. Les chiffres d'avant cette date ne sont pas comparables.
- Page confidentialité : lien « ne pas compter mes visites », ouvert à tous les visiteurs.
- Page confidentialité : la mesure des visites est décrite en entier (clics et lecture compris). Rien ne change dans ce qui est mesuré.
- Nouveau dossier `controle/`, identique sur tous les sites du groupe : fichiers, affichage dans un vrai navigateur, site publié. Les réglages du site sont dans `controle/reglages.json`.
- Orange des boutons, des liens et des petits textes un peu plus foncé pour être lisible (logo inchangé) ; vert et textes gris plus foncés ; bouton de téléchargement des modèles qui dépassait sur petit téléphone ; titres remis au bon niveau pour Google.
- Le site indique qu'il est prévu pour un fond clair, pour rester lisible quand le téléphone force le mode sombre.

## 24/12/2026
- 2 nouveaux guides sur le thème où le site est déjà bien placé (construire ou piloter soi-même, sans maître d'œuvre) : « Étapes de construction d'une maison : ordre et planning » et « Autoconstruction : ce qu'on peut faire soi-même, ou pas ». Choisis après mesure des volumes (planificateur Google, 100 à 1 000 recherches/mois chacun). Pourquoi : sur Conformité Travaux, les guides précis sur un sujet peu disputé sont arrivés en 1re page ; ici, les sujets généraux (devis, acompte) restent en 8e-10e page.
- Reliés au guide « Construire sa maison sans constructeur », ajoutés au sitemap, à llms.txt et à seo.json.
- Les durées du planning type sont des ordres de grandeur, à faire relire par Saïd.
- Téléphone : les mots longs se coupent dans les tableaux (un tableau débordait de 3 pixels).
- Décision : plus de nouveaux guides sur le devis ou l'acompte ; sujet « responsabilité entre artisans en lots séparés » abandonné (recherche trop rare).

## 18/12/2026
- Guide « Acompte » recentré sur la recherche « acompte travaux » (100 à 1 000 recherches/mois, la page était 84e-99e) : nouveau titre, exemple chiffré sur un devis de 12 000 €, 1 question FAQ.
- Nouveaux guides : « Comparer des devis de travaux : la méthode en 6 points » et « Prix d'un maître d'œuvre pour un particulier, et alternatives ». Choisis après mesure des volumes de recherche (planificateur Google) : uniquement des recherches de futurs clients. Ajoutés au sitemap, à llms.txt, aux liens « à lire aussi ».
- Abandonné après mesure : page « points à contrôler sur un devis » (recherche trop rare).
- Téléphone : tableaux à 4 colonnes resserrés (débordaient de 2 pixels).
- Guide « Construire sa maison sans constructeur » renforcé (21e sur Google, le plus proche de la 1re page, client de l'offre à 690 €) : section sur le prêt sans constructeur, calendrier des paiements lot par lot, fin de page qui dit ce que l'appli fait et son prix, 2 questions FAQ. Pourquoi : règle « attirer des clients, pas des curieux » appliquée après tri des 89 recherches de la Search Console.

## 15/12/2026
- Design : haut de la page d'accueil resserré (moins de vide au-dessus du titre) pour que les deux boutons soient visibles sans descendre sur un écran d'ordinateur portable. Le deuxième bouton était coupé.
- Appels à l'action : barre fixe en bas d'écran sur téléphone, sur toutes les pages (bouton « Vérifier mon devis gratuitement »). Pourquoi : le bouton du menu est caché sur mobile, aucun appel à l'action n'était visible pendant la lecture des pages longues (jusqu'à 20 écrans). Boutons ajoutés en haut des pages Tarif, Comment ça marche et Guides.
- Réseaux sociaux mis en avant : bandeau « Suivez Travaux Sans Piège » en haut du pied de page, sur toutes les pages, avec boutons Instagram, Facebook et LinkedIn (le lien Instagram était caché dans la ligne des mentions légales). Facebook et LinkedIn ajoutés aux données lues par Google (sameAs).
- Étude concurrence faite (neuf acteurs relevés, PDF) et ajoutée à l'étude de mots-clés. Règle ajoutée à la méthode : la liste des concurrents avant les mots-clés.
- Référencement, correction de fond : la recherche « application de suivi de chantier pour particuliers » passe sur l'accueil (titre, H1, description). Elle était sur « Comment ça marche », qui faisait zéro affichage dessus en un mois.
- « Comment ça marche » : nouveau titre et H1 (« Comment fonctionne Travaux Sans Piège »), pour ne plus gêner l'accueil.
- Étude de mots-clés corrigée : trois concurrents récents relevés sur cette recherche (Advease, GérerMonChantier, mon-chantier.fr).
- Référencement : 4 descriptions ramenées sous 155 caractères (vérifier un devis, comment ça marche, malfaçon, travaux supplémentaires) ; description des mentions légales complétée.
- Contrôle automatique : une description de plus de 155 caractères bloque désormais la mise en ligne.
- Réassurance : bloc « Qui est derrière » sur l'accueil, ligne légale en pied de page (SIREN, RCS, contact, sans la commune), rappel du remboursement sous 14 jours près du dernier bouton.
- Un seul bouton principal partout : « Commencer mon suivi » (menu, haut et bas de page) ; la vérification de devis passe en second.
- Design : fond rayé retiré du haut de page, « Un produit Kaërt » retiré du menu, carte gratuite du tarif resserrée, vide entre guides et questions réduit.
- Exemples marqués « Exemple » (carte du haut de page, message à l'artisan).
- Questions : remboursement, lieu de conservation des documents.
- Vidéo de 35 secondes (exemple d'un paiement vérifié, sans son) ajoutée sous « Ce que fait l'application ».
- Non fait : médiateur de la consommation (pas encore désigné), téléphone, avis clients.

## 11/12/2026
- Les 25 pages utiles renvoyées à Bing Webmaster.

## 10/12/2026
- Accueil allégé (1 989 → 1 283 mots) ; les 3 contrôles, l'encadré de loi et la partie artisan déplacés sur Comment ça marche.
- Mesure sans cookie : profondeur de lecture, sections vues, clics vers les autres pages.
- Guide « Assurance dommages-ouvrage du particulier » publié ; conditions de vente publiées (sans médiateur).
