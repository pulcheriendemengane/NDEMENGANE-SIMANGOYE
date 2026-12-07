// Annuaire des services de la commune (fictive) d'Exempleville.
// Charge data/services.json, filtre par catégorie et affiche une fiche par service.

const URL_DONNEES = "data/services.json";
const resulatDiv = document.querySelector(".resultats");
const recherches = document.getElementById("recherche-input");
const suggestions = document.querySelector(".suggestions");

// Tous les services, chargés une seule fois au démarrage.
let tousLesServices = [];

async function chargerServices() {
  const reponse = await fetch(URL_DONNEES);
  if (!reponse.ok) {
    throw new Error("Chargement impossible : " + reponse.status);
  }
  return reponse.json();
}

function normaltexte(texte){
  return texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function filtrerParCategorie(services, categorie) {
  const resultat = [];
  for (let i = 0; i < services.length; i++) {
    if (categorie === "toutes" || services[i].categorie === categorie) {
      resultat.push(services[i]);
    }
  }
  return resultat;
}

function creerLigne(libelle, valeur) {
  const ligne = document.createElement("p");
  ligne.textContent = libelle + " : " + valeur;
  return ligne;
}

function creerFiche(service) {
  const carte = document.createElement("div");
  carte.className = "fiche";

  const titre = document.createElement("h3");
  titre.textContent = service.nom;
  carte.appendChild(titre);

  carte.appendChild(creerLigne("Catégorie", service.categorie));
  carte.appendChild(creerLigne("Adresse", service.adresse));
  carte.appendChild(creerLigne("Courriel", service.courriel));
  carte.appendChild(creerLigne("Accès en fauteuil roulant", service.accessiblePMR ? "oui" : "non"));
  return carte;
}

function afficherServices(services) {
  const zone = document.getElementById("resultats");
  zone.replaceChildren();
  if(services.length === 0){
    zone.textContent = "Aucun service ne correspond à la recherche.";
  }else{}
  for (const service of services) {
    zone.appendChild(creerFiche(service));
  }
}

function mettreAJour() {
  const categorie = document.getElementById("categorie").value;
  afficherServices(filtrerParCategorie(tousLesServices, categorie));
}

async function demarrer() {
  try {
    tousLesServices = await chargerServices();
  } catch (erreur) {
    document.getElementById("resultats").textContent =
      "Les services n'ont pas pu être chargés. Lancez la page avec un serveur local (voir README.md).";
    return;
  }
  document.getElementById("categorie").addEventListener("change", mettreAJour);
  // Le formulaire ne doit jamais recharger la page (touche Entrée dans un champ).
  document.getElementById("filtres").addEventListener("submit", (evenement) => evenement.preventDefault());
  mettreAJour();
}

demarrer();
