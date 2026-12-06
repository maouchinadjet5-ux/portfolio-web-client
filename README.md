# Portfolio de Nadjet Maouchi

Portfolio web personnel réalisé dans le cadre du cours **Introduction à la programmation web client** (Collège La Cité).

- **Site en ligne (GitHub Pages) :** https://NOM-UTILISATEUR.github.io/NOM-DU-DEPOT/
- **Dépôt GitHub :** https://github.com/NOM-UTILISATEUR/NOM-DU-DEPOT

## Technologies

- HTML (balisage sémantique)
- CSS (feuille externe, design réactif)
- JavaScript (DOM, événements, tableau d'objets), sans framework

## Ouvrir le projet en local

1. Cloner le dépôt :
   ```
   git clone https://github.com/NOM-UTILISATEUR/NOM-DU-DEPOT.git
   ```
2. Ouvrir le dossier dans Visual Studio Code.
3. Ouvrir `index.html` dans un navigateur, ou cliquer sur **Go Live** (extension Live Server).

## Structure du dépôt

```
portfolio/
├── index.html        Page principale
├── css/
│   └── styles.css    Feuille de style
├── js/
│   └── main.js       Projets, filtre, formulaire
├── assets/           CV (PDF)
├── JOURNAL-IA.md     Journal d'usage de l'IA
└── README.md
```

## Sections du site

1. En-tête et navigation (liens par ancres)
2. Accueil : nom, accroche, bouton vers les projets, téléchargement du CV
3. À propos
4. Compétences (8 cartes)
5. Projets (générés en JavaScript)
6. Contact (formulaire avec validation)
7. Pied de page

## Fonctionnalités JavaScript

- [x] Projets générés à partir d'un **tableau d'objets** et affichés dans le DOM
- [x] **Filtre des projets** par catégorie (Tous, Java, Mobile, Web)
- [ ] Validation du formulaire de contact (`preventDefault`, message de succès ou d'erreur)
- [ ] Menu compact sur petit écran

## Bonus réalisés

- [x] Filtre des projets
- [ ] Menu mobile animé
- [ ] Mode clair / sombre

## Auteure

Nadjet Maouchi
