// ===== 1. LISTE DE MES PROJETS (tableau d'objets) =====
const projets = [
  {
    titre: "Application de quiz interactif",
    description: "Développement d'une application permettant à l'utilisateur de répondre à plusieurs questions et d'obtenir son score final. Ce projet m'a permis de pratiquer les classes, les objets et les structures conditionnelles.",
    technologies: "Java",
    categorie: "Java"
  },
  {
    titre: "Application mobile de gestion des étudiants",
    description: "Création d'une application mobile permettant d'ajouter, de supprimer et de consulter les informations des étudiants. Ce projet m'a permis de développer mes compétences en programmation mobile et en gestion des interfaces utilisateur.",
    technologies: "Kotlin, XML, Android Studio",
    categorie: "Mobile"
  },
  {
    titre: "Création d'un portfolio professionnel",
    description: "Conception d'un site Web personnel présentant mon parcours, mes compétences et mes projets. Le site comprend une navigation, un système de filtrage des projets et un formulaire de contact.",
    technologies: "HTML, CSS, JavaScript",
    categorie: "Web"
  }
];

// ===== 2. TROUVER LA BOÎTE DANS LE HTML =====

const listeProjets = document.getElementById("liste-projets");

// ===== 3. FONCTION QUI AFFICHE UNE LISTE DE PROJETS =====

function afficherProjets(liste) {
  // On vide la boîte avant de la remplir
  listeProjets.innerHTML = "";

  // Pour chaque projet de la liste, on ajoute une carte
  for (const projet of liste) {
    listeProjets.innerHTML += `
      <div class="carte carte-projet">
        <h3>${projet.titre}</h3>
        <p>${projet.description}</p>
        <p>Technologies : ${projet.technologies}</p>
      </div>
    `;
  }
}

// ===== 4. AFFICHER TOUS LES PROJETS AU CHARGEMENT =====

afficherProjets(projets);

// ===== 5. FILTRER LES PROJETS =====

const boutonsFiltres = document.querySelectorAll(".bouton-filtre");

for (const bouton of boutonsFiltres) {
  bouton.addEventListener("click", function () {
    const categorie = bouton.dataset.categorie;

    if (categorie === "Tous") {
      afficherProjets(projets);
    } else {
      const projetsFiltres = projets.filter(function (projet) {
        return projet.categorie === categorie;
      });

      afficherProjets(projetsFiltres);
    }
  });
}

// ===== 6. VALIDATION DU FORMULAIRE DE CONTACT =====

const formulaire = document.getElementById("formulaire-contact");
const confirmation = document.getElementById("confirmation");

formulaire.addEventListener("submit", function (evenement) {

  // 1. Empêcher le rechargement de la page
  evenement.preventDefault();

  // 2. Lire ce que l'utilisateur a écrit
  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // 3. Vérifier les champs
  if (nom === "" || email === "" || message === "") {
    confirmation.textContent = "❌ Veuillez remplir tous les champs.";
    confirmation.className = "retour-erreur";

  } else if (!document.getElementById("email").validity.valid) {
    confirmation.textContent = "❌ Veuillez entrer une adresse courriel valide.";
    confirmation.className = "retour-erreur";

  } else {
    confirmation.textContent = "✅ Merci " + nom + " ! Votre formulaire a été validé.";
    confirmation.className = "retour-succes";
    formulaire.reset();
  }
});