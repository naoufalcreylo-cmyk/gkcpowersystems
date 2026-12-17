# GKC Power Systems — site corporate

Site statique en français (Astro + TypeScript) : courant fort, courant faible et fluides du bâtiment.

```bash
npm install
npm run dev      # http://127.0.0.1:4380/
npm run dev:apercu # aperçu interne avec les éléments en attente de validation
npm run build    # vérification des types + build statique dans dist/
```

## Variables d'environnement

| Variable | Défaut | Effet |
|---|---|---|
| `PUBLIC_PREVIEW_CASES` | `false` | `true` : détails de cas non validés |
| `PUBLIC_PREVIEW_REFERENCES` | `false` | `true` : liste des références clients |
| `PUBLIC_PREVIEW_ZONE` | `false` | `true` : zone d’intervention complète |
| `PUBLIC_WHATSAPP` | numéro de la maquette | vide : retire toute mention de WhatsApp |
| `PUBLIC_INDEXABLE` | `false` | `true` : retire le `noindex` (mise en ligne validée uniquement) |
| `SITE_URL` | `https://www.gkcpowersystems.com` | domaine canonique et sitemap |
| `BASE_PATH` | `/` | sous-chemin de publication (ex. `/gkcpowersystems` sur GitHub Pages) |

## Déploiement

`.github/workflows/deploy.yml` publie une version anonymisée et non indexée sur GitHub Pages à chaque push sur `main`
(prérequis : Settings → Pages → Source « GitHub Actions »).

Certains détails de cas et photos de site, en attente de validation par le client, ne font pas partie du dépôt.

## Images

Illustrations sous licence libre : crédits sur `/credits-photos/`. Recadrages : `tools/crops.mjs`.
