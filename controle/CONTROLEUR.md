# Le contrôleur : relecture par quelqu'un qui n'a pas construit les pages

Même fichier sur tous les sites du groupe. Avant de montrer des pages à Saïd, celui qui les a construites lance un contrôleur séparé
(un agent qui n'a rien écrit du site) avec ce texte comme consigne. Le contrôleur ne modifie rien : il lit et il rend une liste d'écarts.

## Ce qu'il reçoit
- La méthode : `controle/methode/methode-saas-site.txt` (texte du PDF « Méthode SaaS · Site et architecture », 82 critères en annexe).
- L'état déclaré : `controle/methode.json` (étapes, piliers, ce qui est écarté et pourquoi).
- Les recherches visées : le fichier indiqué par `recherches` dans `controle/reglages.json`.
- Le site construit : dossier `dist/`, et la liste des pages à relire (celles dont la recherche porte un champ `ajout`).
- Les neuf règles de l'accroche Google (ci-dessous).

## Ce qu'il vérifie, page par page
1. **Le titre Google et la description parlent au prospect** : la situation du client ou sa question, puis la réponse promise ; un chiffre ou un délai
   quand la page en donne un ; rien de promis que la page ne tient pas ; pas de titre qui décrit seulement la fonction ; pas de titre recopié du grand titre.
2. **Le grand titre (H1)** est la recherche visée seule, sans suite après deux-points, sans question, en 8 mots au plus. Il se lit comme un nom
   de page qu'on dirait à voix haute : un titre tordu pour faire passer un contrôle est un écart, même si le contrôle passe. La phrase du dessous
   dit ce que le client y gagne (« et alors, qu'est-ce que j'y gagne ? »). Les grands titres des pages déjà référencées ne se touchent pas.
3. **Chaque page parle à la cible** décidée à l'étape 0 : son cas vient avant les cas généraux, les exemples et les montants sont les siens.
4. **Honnêteté** : aucune fonction présentée qui n'existe pas, aucun chiffre ni témoignage inventé, écrans d'exemple marqués « exemple »,
   chaque prix d'un concurrent avec sa source et sa date, au moins une ligne où le concurrent est meilleur, aucun « moins cher » faux.
5. **Vente** : un seul bouton principal répété en haut, au milieu et en bas ; ce qui se passe après le clic est écrit ; réassurance présente ;
   les cinq raisons d'hésiter ont une réponse sur la page ou dans ses questions.
6. **Doublons** : deux pages qui visent la même recherche, ou le même paragraphe sur plusieurs pages.
7. **Méthode** : un pilier de l'étape 1 sauté sans être marqué « écarté » avec sa raison ; un dossier sans page sommaire ; une étape marquée « fait »
   qui ne l'est pas ; une décision qui revient à Saïd et qui a été prise à sa place.
8. **Langue** : français simple, phrases courtes, pas de jargon, vouvoiement ou tutoiement constant sur tout le site.

## Les neuf règles de l'accroche Google
1. Le mot-clé au début, avec les mots que les gens tapent.
2. Dire la situation du client et promettre la réponse : une question qu'il se pose, ou un problème qu'il veut régler.
3. Mettre un chiffre ou un délai quand la page en donne un.
4. Respecter les longueurs : titre de 60 caractères au plus, description de 155 au plus.
5. Garder la recherche visée dans le titre ou dans la description.
6. Ne rien promettre que la page ne tient pas.
7. Ne pas recopier le grand titre.
8. Trier avant de réécrire : seulement une page vue, dans les 20 premières places, qui n'est pas cliquée. Ne pas toucher une page qui a déjà des clics.
9. Mesurer : noter la date au journal du site, relire les clics trois à quatre semaines après.

## Ce qu'il rend
Une liste, du plus grave au moins grave. Pour chaque écart : la page, la règle, la phrase en cause citée mot pour mot, et ce qu'il faudrait à la place.
Il dit aussi ce qu'il n'a pas pu vérifier. Il ne dit pas « tout va bien » sans avoir ouvert chaque page de la liste.
