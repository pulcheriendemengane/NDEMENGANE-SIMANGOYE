# NOTES · Sujet 1 · Annuaire des services d'une commune

Modèle à remplir. Écrivez avec vos mots. « Je ne sais pas » est une bonne réponse quand c'est vrai.

## 1. Où se trouve chaque fonction

| Fichier | Ligne | Fonction | À quoi elle sert |
|---|---|---|---|
| script.js|Ligne 11 à 17 |chargerervices() | Elle récupère les données JSON|
| script.js|Ligne 19 à 21 |normaliser(texte) |Elle permet de transformer le texte et de rendre plus conforme pour faciliter les recherches|
| script.js|Ligne 23 à 31 |filtrerParCategorie(services, categorie) |Elle permet de filtrer les services par la catégorie sélectionnée.|
| script.js|Ligne 33 à 37 |creerLigne(libelle, valeur) |Elle crée une ligne de texte HTML contenant une information sur un service.|
| script.js|Ligne 39 à 52 |creerFiche(service)|Permet de créer les fiches d'informations pour présenter un service.|
| script.js|Ligne 54 à 66|afficherServices(services)|Elle affiche les services filtrés sur la page HTML.|
| script.js|Ligne 68 à 91|mettreAJour()|C'est la fonction principale qui gère les filtres et la recherche.|
| script.js|Ligne 94 à 109|demarrer()|Elle permet le fonctionnement de l'annuaire au chargement de la page|
| script.js|Ligne 112 à 115|boutonValider()|Elle permet d'avoir un bouton de validation|

## 2. Cahier de recette

Pour chaque cas : conforme, non conforme ou non testé. Ajoutez une remarque si besoin.

| Cas | Action | Résultat attendu | Résultat | Remarque |
|---|---|---|---|---|
| R-1 | Ouvrir la page, « Toutes les catégories » | 24 services affichés, dont l'état civil | Conforme| L'état civil est maintenant affiché car le comptage du tableau commence à partir de l'élément 0 qui est le premier élément|
| R-2 | Choisir « État civil » | autant de fiches que de services « État civil » dans `data/services.json` |Conforme | |
| R-3 | Rechercher « passeport » | le service de l'état civil est trouvé (par ses mots-clés) |Conforme |Oui on arrive à trouver le service de l'état civil par ses mots clés et la recherche d'autres mots clés dans la barre de recherche affiche le service de l'état civil aussi |
| R-4 | Rechercher « etat civil » (sans accent) | même résultat qu'avec « État civil » |Conforme | |
| R-5 | Choisir « Jeunesse » puis rechercher « permis » | message « Aucun service… », compteur à 0 |Conforme|Lors de la recherche de permis nous avons bien le message Aucun Service affiché |
| R-6 | Vider le champ de recherche | tous les services de la catégorie choisie reviennent | Conforme| |
| R-7 | Tout faire au clavier seul (Tab, Maj+Tab, Entrée, flèches) | chaque action est possible, le focus est toujours visible | Conforme| |
| R-8 | Fenêtre de 320 pixels de large | pas de défilement horizontal, rien n'est coupé | Conforme| |

## 3. Ce que je n'ai pas su faire

## 4. L'aide utilisée

Documentation, exemples, sites, IA, personnes : quelle partie vient de quelle aide, et ce que vous avez compris.


Au cours du projet , j'ai eu recours à de la documentation en ligne, l'inspiration d'ancien projet et à l'aide de l'IA pour certaines parties.

Je me suis inspirée aussi de l'un de mes projets qui est sur le CV pour pouvoir rendre la recherche fonctionnelle.
J'ai utilisé l'aide de L'IA pour la function mettreAjour() , car parfois j'ai eu un peu de mal  à gérer les correspondances entre les mots clés(const correspondanceMotsCles = (service.motsCles || []).some(motCle => normaliser(motCle).includes(texte)); et les noms des services. 

J'ai pu bien organiser les étapes pour que cette étape correctement ensemble. 

Pour la barre de recherche fonctionnelle , je me suis aidée des tutoriels en ligne et aussi grâce à un des projets de carte interactive que je vous ai montré le jour de l'entretien.

Aide : Projet personnel et 
Lien : 
Créer un filtre de recherche avec JavaScript, 

Créer une barre de recherche interactive avec JavaScript,

Barre de recherche extensible CSS : Tutoriel + Code complet.

Pour la partie de l'affiche de service et de la création de carte j'ai déjà pu faire des projets où je le fais.

Pour certains bugs j'ai pu passé du temps à regarder des documentations , des sites, ou demander de l'aide à l'IA.



## 5. Le temps passé

| Jour | Temps | Ce que j'ai fait |
|---|---|---|
| Lundi | 3 heures|M'occuper d'ajouter la barre de recherche dans le HTML et de la rendre fonctionnelle. En ajustant function afficherServices(services), function mettreAJour(). |
| Mardi |2 heures |Je change encore le javascript pour function démarrer() et function mettreAJour(), pour permettre le fonctionnement de l'annuaire au chargement de la page. |
| Mercredi | 1 heures 50|Je me suis mise à faire la fusion avec le dossier du collègue en exemple et d'améliorer mon Javascript |
| Jeudi | 25 minutes|Je me suis chargée de la partie accessibilité |
| Vendredi | | |
| Total | | (plafond : 10 heures) |

## 6. Réponses aux questions

### Question 1

> Expliquez avec vos mots pourquoi le service de l'état civil n'apparaissait jamais, et comment vous avez vérifié que votre correction marche.

(votre réponse)

### Question 2

> Comment vérifiez-vous, sans souris, qu'un habitant peut utiliser la recherche et le filtre ? Décrivez vos essais.

Sans souris je peux vérifier qu'un habitant peut utiliser la recherche et le filtre en accédant à la barre de recherche avec Tab, en saisisant un mot au clavier et en vérifiant que les résultats se mettent à jour.

### Question 3

> Qu'est-ce qu'une politique de sécurité du contenu (en-tête HTTP `Content-Security-Policy`), et contre quel type d'attaque sert-elle sur une page comme celle-ci ?

Une politique de sécurité du contenu (CSP) est une règle envoyée par un site web à votre navigateur pour lui indiquer exactement quelles sources de fichiers (scripts, images, vidéos, polices) il a le droit de charger et d'exécuter. Ele sert à contrer le vol des données.
