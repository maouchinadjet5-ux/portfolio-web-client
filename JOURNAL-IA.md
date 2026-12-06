# Journal d'usage de l'IA

- **Étudiante :** Nadjet Maouchi
- **Cours :** Introduction à la programmation web client
- **Outils utilisés :** Claude (Anthropic)
- **Usage d'une IA :** oui

---

## Entrée 1 — 2026-12-04

- **Outil :** Claude
- **Besoin / prompt résumé :** Comprendre les consignes du projet final (portfolio) et commencer étape par étape.
- **Ce qui a été proposé :**
  - Une explication simple de l'énoncé, des 7 sections obligatoires et de la grille d'évaluation.
  - La structure des dossiers (`css/`, `js/`, `assets/`) et la base du fichier `index.html`.
  - Un bouton « Télécharger mon CV » (demande du prof en classe).
- **Ce que j'ai gardé / modifié / rejeté :**
  - Gardé : la structure des dossiers, que j'ai créée moi-même dans VS Code.
  - Gardé : la base HTML (`<!DOCTYPE>`, `<head>`, `<meta>`, `<title>`, `<h1>`), testée avec Live Server.
  - Gardé : le menu de navigation (`<header>`, `<nav>`, liens par ancres).
- **Ce que j'ai appris / vérifié :**
  - Pourquoi séparer HTML, CSS et JS dans des dossiers différents.
  - Pourquoi `index.html` doit être à la racine (page d'accueil sur GitHub Pages).
  - À quoi servent `lang="fr"`, `charset="UTF-8"` (accents) et `viewport` (téléphone).
  - J'ai testé la page dans le navigateur avec Go Live.

---

## Entrée 2 — 2026-12-05

- **Outil :** Claude
- **Besoin / prompt résumé :** Créer les sections, les compétences, les projets en JavaScript et le filtre. Comprendre et corriger mes erreurs.
- **Ce qui a été proposé :**
  - Les sections avec un `id` pour que les liens du menu fonctionnent.
  - Les compétences sous forme de cartes.
  - Un tableau d'objets pour les projets, une fonction `afficherProjets(liste)` et le filtre par catégorie.
- **Ce que j'ai gardé / modifié / rejeté :**
  - J'ai écrit moi-même tous les textes (accueil, à propos, introductions des sections).
  - J'ai choisi moi-même mes compétences (8 cartes avec un `<h3>` et une description), au lieu de la simple liste proposée.
  - J'ai écrit les descriptions de mes 3 projets.
  - J'ai écrit la boucle avec `for...of` au lieu de `forEach`, et ajouté « Technologies : ».
  - Claude m'a conseillé d'ajouter un paramètre `liste` à ma fonction pour pouvoir filtrer : j'ai gardé ce conseil.
  - J'ai écrit le code du filtre en renommant la variable `boutonsFiltres`.
  - J'ai ajouté `type="button"` aux boutons du filtre.
  - Question en attente pour le prof : le CV doit-il se télécharger (`download`) ou s'ouvrir dans un nouvel onglet ?
- **Erreurs corrigées :**
  - Balises `<body>` et `<main>` en double : j'avais collé du code sans effacer l'ancien.
  - Erreur 404 sur `main.js` : j'avais écrit `src="main.js"` au lieu de `src="js/main.js"` (chemin relatif).
  - Erreur `Cannot set properties of null` : la boîte `<div id="liste-projets">` manquait dans mon HTML.
- **Ce que j'ai appris / vérifié :**
  - La différence entre `id` (unique) et `class` (réutilisable).
  - Les chemins relatifs et pourquoi ils sont nécessaires pour GitHub Pages.
  - Lire une erreur dans la console (F12) pour trouver un bug.
  - `getElementById`, `querySelectorAll`, `addEventListener`, `innerHTML`, `filter`, `dataset`.
  - J'ai testé chaque bouton du filtre dans le navigateur.

---

## Bilan (à compléter à la fin du projet)

- **Répartition approximative :** idée __ %, code __ %, texte __ %, débogage __ %
- **Ce qui aurait pris plus de temps sans IA :**
- **Ce que je sais expliquer sans l'outil :**
