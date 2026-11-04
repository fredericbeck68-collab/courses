# Courses — mise en ligne

Appli de courses partagée (Fred + Justine) : liste en temps réel, scan des codes-barres, fiche Open Food Facts avec alerte lait.

Sans configuration, l'appli tourne en **mode démo** (données sur le téléphone uniquement). Trois étapes pour la partager.

## 1. Firebase (base partagée) — ~10 min

1. Va sur https://console.firebase.google.com → **Créer un projet** (nom : `courses`). Google Analytics : inutile.
2. **Build › Authentication › Commencer** → onglet *Sign-in method* → active **Adresse e-mail/Mot de passe**.
3. Onglet *Users* → **Ajouter un utilisateur** : crée ton compte (frederic.beck68@gmail.com) et celui de Justine (chailletjustine@gmail.com), avec un mot de passe chacun.
4. **Build › Firestore Database › Créer une base** → emplacement **europe-west** (ou `eur3`) → mode production.
5. Onglet *Règles* de Firestore → remplace tout par le contenu de `firestore.rules` → **Publier**.
6. **Paramètres du projet** (roue dentée) → *Vos applications* → icône **</>** (Web) → nom `courses` → copie le bloc `firebaseConfig`.
7. Dans `index.html`, en haut du script, remplace les valeurs `A_REMPLIR` de `CONFIG.firebase` par celles copiées.

> La clé `apiKey` Firebase n'est pas un secret : elle peut être publique. La sécurité vient des règles Firestore (seuls vos deux emails ont accès).

## 2. GitHub Pages (hébergement gratuit)

1. Sur https://github.com → **New repository** → nom `courses`, **Public** (obligatoire pour Pages en compte gratuit).
2. **Add file › Upload files** → glisse tous les fichiers du dossier (index.html, sw.js, manifest.webmanifest, les 3 icônes, firestore.rules, README.md) → *Commit*.
3. **Settings › Pages** → *Source* : `Deploy from a branch` → branche `main`, dossier `/ (root)` → *Save*.
4. Après 1–2 min, l'adresse s'affiche : `https://TON-PSEUDO.github.io/courses/`.
5. Retour dans Firebase : **Authentication › Settings › Domaines autorisés** → ajoute `TON-PSEUDO.github.io`.

## 3. Sur les iPhone

1. Ouvre l'adresse dans **Safari** → bouton Partager → **Sur l'écran d'accueil**.
2. Lance l'appli depuis l'icône, connecte-toi. Justine fait pareil sur le sien.
3. Au premier scan, autorise l'appareil photo.

## Utilisation

- **Ajouter** : tape « 6 œufs », « riz », « lait de coco x2 »… Le rayon est deviné automatiquement (modifiable via ⋯).
- **Cocher** : touche l'article. Les cochés passent dans « Dans le caddie ».
- **Scanner** : si le produit est sur la liste, il est coché tout seul ; sinon la fiche s'affiche (lactose, Nutri-Score, ingrédients) et tu peux l'ajouter.
- **Prix** : via ⋯, saisis le prix payé ; il est retenu pour ce code-barres et le total s'affiche en bas.
- **Annuler** : une suppression peut être annulée pendant 5 secondes.

## Mettre à jour l'appli

Remplace `index.html` sur GitHub, et augmente la version dans `sw.js` (`courses-v1` → `courses-v2`). L'iPhone récupère la nouvelle version à la prochaine ouverture avec du réseau.

## Limites connues

- Open Food Facts est collaboratif : une fiche peut manquer ou être incomplète. En cas de doute sur le lait, l'étiquette fait foi.
- Le code-barres classique ne contient pas la date de péremption.
