# GKC Power Systems — site corporate

Site statique en français (Astro + TypeScript) : courant fort, courant faible et fluides du bâtiment.

```bash
npm install
npm run dev      # http://127.0.0.1:4380/
npm run build    # vérification des types + build statique dans dist/
```

## Variables d'environnement

| Variable | Défaut | Effet |
|---|---|---|
| `PUBLIC_CASE_DETAILS` | `true` | `false` : version anonymisée des études de cas |
| `PUBLIC_INDEXABLE` | `false` | `true` : retire le `noindex` (mise en ligne validée uniquement) |
| `SITE_URL` | `https://www.gkcpowersystems.com` | domaine canonique et sitemap |
| `BASE_PATH` | `/` | sous-chemin de publication (ex. `/gkcpowersystems` sur GitHub Pages) |
| `PUBLIC_FORM_ENDPOINT` | vide | point d'envoi du formulaire ; vide : le formulaire prépare un e-mail |

## Déploiement

`.github/workflows/deploy.yml` publie une version anonymisée et non indexée sur GitHub Pages à chaque push sur `main`
(prérequis : Settings → Pages → Source « GitHub Actions »).

Certains détails de cas et photos de site, en attente de validation par le client, ne font pas partie du dépôt.
