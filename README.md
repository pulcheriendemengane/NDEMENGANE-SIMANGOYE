# Exercice d'essai · Sujet 1 · Annuaire des services d'une commune

Code de départ de l'exercice d'essai de Saint-Laurent IT Solutions (candidature de stage).
Les consignes complètes (exigences, cahier de recette, questions, critères) sont dans le PDF du sujet.

Tout est fictif : l'acheteur, les noms, les adresses et les courriels (en `.example`) sont inventés.
N'ajoutez aucune donnée réelle, ni les vôtres ni celles de quelqu'un d'autre, et aucune clé ni aucun secret.

## Les fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | la page : en-tête, titre, filtre « Catégorie », zone des fiches |
| `style.css` | la mise en page |
| `app.js` | chargement du JSON, filtre par catégorie, affichage des fiches |
| `data/services.json` | les 24 services fictifs de la commune |
| `NOTES.md` | le modèle à remplir |
| `proposition-collegue.patch` | la proposition d'un collègue (fictif), à relire (étape 3 ci-dessous) |
| `.gitattributes` | garde les fins de ligne au format Unix (LF), pour que le patch s'applique sur tout système |

## 1. Lancer la page

La page lit `data/services.json` avec `fetch`. Ouverte directement depuis le disque (adresse en `file://`),
elle peut ne pas charger les données. Lancez un petit serveur local dans ce dossier :

```
python3 -m http.server 8000
```

puis ouvrez http://localhost:8000 dans Firefox ou Chrome. Avec PHP : `php -S localhost:8000`.
Pour arrêter le serveur : Ctrl+C dans le terminal. Aucune autre étape, aucune installation.

## 2. Créer votre dépôt

Il vous faut un compte GitHub et git sur votre ordinateur.

1. Sur GitHub, créez un dépôt **privé** à votre nom, vide (sans README, sans licence).
2. Dans le dossier dézippé :

   ```
   git init -b main
   git add .
   git commit -m "Code de départ"
   git remote add origin <adresse de votre dépôt>
   git push -u origin main
   ```

3. Invitez le président comme collaborateur : sur la page du dépôt, Settings, puis Collaborators,
   puis Add people, compte GitHub `Gotennku`.

## 3. Ouvrir la demande de fusion du collègue (à relire, pas à fusionner)

Le fichier `proposition-collegue.patch` contient les modifications d'un collègue. Mettez-les sur une branche :

```
git switch main
git switch -c proposition-collegue
git apply --check proposition-collegue.patch
git apply proposition-collegue.patch
git add -A
git commit -m "Afficher le détail d'un service au clic"
git push -u origin proposition-collegue
```

Sur GitHub, ouvrez une demande de fusion (pull request) de `proposition-collegue` vers `main`.
Titre : « Afficher le détail d'un service au clic ». Description : le texte écrit en haut du patch, entre la ligne `Subject:` et la ligne `---`.

Relisez-la en commentaires, ligne par ligne si possible. **Ne la fusionnez pas.**

Si `git apply --check` affiche une erreur, essayez `git apply --ignore-whitespace proposition-collegue.patch`.
Si l'erreur reste, notez-la dans `NOTES.md` et prévenez par mail : c'est un blocage à signaler.

## 4. Votre travail

Partez de `main`, jamais de la branche du collègue, et ne travaillez jamais directement sur `main` :

```
git switch main
git switch -c ma-proposition
```

(le nom de la branche est libre). Faites de petits commits au nom clair, poussez la branche
(`git push -u origin ma-proposition`), puis ouvrez votre demande de fusion vers `main`, avec un titre
et une description écrits par vous : ce qui change, comment le tester. Ne la fusionnez pas vous-même.
