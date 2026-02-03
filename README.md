# Pblog - Mini blog pour TP Playwright

Site de test pour le TP Playwright (tests E2E).

**URL du site :** https://sdnouyep.github.io/Pblog/

## Fonctionnalités

- Inscription (Pseudo, Mot De Passe, Email)
- Connexion / Déconnexion
- Liste d'articles
- Ajout de commentaires (utilisateur connecté)

## Utilisation avec Playwright

```bash
npx playwright codegen https://sdnouyep.github.io/Pblog/
```

Les données sont stockées dans le `localStorage` du navigateur (pas de serveur backend).
