# Gincoder — site commercial

Site de vente de **Gincoder Multi-Service** : création de sites web pour les commerces
de Limonade et du Cap-Haïtien.

**En ligne :** https://gincoder.online

## Ce que fait ce dépôt

Le site public de l'activité. Il présente l'offre, les tarifs, neuf modèles de sites
cliquables et un formulaire de contact direct vers WhatsApp.

Trois langues, trois adresses :

| Langue | Adresse |
|---|---|
| Français | `/` |
| English | `/en` |
| Kreyòl ayisyen | `/ht` |

Trois pages conçues pour être trouvées sur Google :

- `/cap-haitien` — création de site web au Cap-Haïtien
- `/menu-qr-restaurant` — menu numérique et QR code pour restaurants
- `/prix-site-vitrine-haiti` — grille de prix détaillée

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS, composants shadcn/ui
- Déploiement Vercel, domaine chez Netlify DNS
- Analytique maison : https://analytics.gincoder.online

## Lancer en local

```bash
npm install
npm run dev
```

Le site tourne sur http://localhost:3000.

```bash
npm run build   # vérifie que tout compile avant de pousser
```

## Structure

```
src/app/                 pages (accueil, 3 pages métier, /en, /ht)
src/components/          en-têtes, pied de page, sélecteur de langue
src/app/sitemap.ts       sitemap généré automatiquement
public/                  logo, polices, fichier de vérification Google
```

## Notes

- Aucun secret dans le dépôt : les variables sensibles sont dans Vercel.
- Le site est statique sauf le compteur de visites, qui interroge une API séparée.
- Les modifications poussées sur `main` sont déployées automatiquement.

## Auteur

Gincoder Multi-Service — Limonade, Haïti.
WhatsApp : 44 53 95 00
