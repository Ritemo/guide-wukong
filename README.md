# Guide Wukong

Conseiller d'étincelles pour *Black Myth: Wukong*, à installer comme une appli sur Android. Guide de fan, sans lien avec Game Science.

- **Conseil** : où mettre la prochaine étincelle, pourquoi, et comment se servir du talent.
- **Plan** : les huit étincelles suivantes, selon le besoin du moment et le niveau.
- **Mes talents** : tout ce qui est appris, à ajuster avec + et −.
- **Sauvegarde** : un code à copier pour changer de téléphone.

La progression reste enregistrée sur le téléphone, même hors connexion.

## Comment ça marche

```
index.html      la page de l'appli (contenu et données)
manifest.json   nom, icônes et couleurs pour l'installation
sw.js           fonctionnement hors ligne
icons/          icônes de l'appli
```

Pas de robot, pas de base de données, aucun secret.

## Mise en ligne (une seule fois)

1. Sur github.com, compte **Ritemo** : **New**, nom `guide-wukong`, **Public**.
2. **Add file > Upload files** : glisser tous les fichiers et le dossier `icons`, puis **Commit changes**.
3. **Settings > Pages** : *Source* **Deploy from a branch**, branche **main**, dossier **/ (root)**, **Save**.
4. Après une à deux minutes : https://ritemo.github.io/guide-wukong/

## Installation sur Android

Ouvrir l'adresse dans **Chrome**, menu **⋮**, puis **Installer l'application**.

## Modifier un talent

Dans `index.html`, chaque talent est une ligne du tableau `T` (nom, coût, effet) et son mode d'emploi est dans `H`. Après chaque modification, augmenter le numéro de `CACHE` au début de `sw.js`, sinon les téléphones hors ligne gardent l'ancienne version.
