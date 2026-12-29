# Guide Wukong

Guide de poche pour *Black Myth: Wukong*, à installer comme une appli sur Android. Guide de fan, sans lien avec Game Science.

- **Conseil** : où mettre la prochaine étincelle, pourquoi, et les suivantes selon le besoin du moment.
- **Talents** : les arbres du jeu, dans la même disposition. Un rond ouvre la fiche du talent, son mode d'emploi et sa place à l'écran.
- **Combat** : le rythme d'un combat, les mécaniques et les touches.
- **Boss** : les boss du chapitre 1, leurs attaques, la tactique, et une case à cocher.
- **Niveau** (bouton en haut de Conseil) : niveau du personnage, code de sauvegarde, remise à zéro.

La progression reste enregistrée sur le téléphone, même hors connexion.

## Comment ça marche

```
index.html      la page vide de l'appli
style.css       les couleurs et la mise en forme
donnees.js      tout le contenu : talents, modes d'emploi, boss, leçons
appli.js        les pages, les fiches et le calcul du conseil
manifest.json   nom, icônes et couleurs pour l'installation
sw.js           fonctionnement hors ligne
icons/ polices/ icônes et polices (licences libres incluses)
```

Pas de robot, pas de base de données, aucun secret.

## Mise en ligne (une seule fois)

1. Sur github.com, compte **Ritemo** : **New**, nom `guide-wukong`, **Public**.
2. **Add file > Upload files** : glisser tous les fichiers et les dossiers `icons` et `polices`, puis **Commit changes**.
3. **Settings > Pages** : *Source* **Deploy from a branch**, branche **main**, dossier **/ (root)**, **Save**.
4. Après une à deux minutes : https://ritemo.github.io/guide-wukong/

## Installation sur Android

Ouvrir l'adresse dans **Chrome**, menu **⋮**, puis **Installer l'application**.

## Modifier le contenu

Tout est dans `donnees.js` : `T` (talents), `H` (modes d'emploi), `B` (boss), `L` (leçons), `POS` (place de chaque talent dans l'arbre). Après chaque modification, augmenter le numéro de `CACHE` au début de `sw.js`, sinon les téléphones gardent l'ancienne version.
