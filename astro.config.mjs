// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Domaine figurant dans les présentations GKC (diapositive contact).
// À confirmer par le client avant toute mise en ligne — voir _private/HANDOVER.md.
const SITE = process.env.SITE_URL || "https://www.gkcpowersystems.com";

// Sous-chemin facultatif (ex. /gkcpowersystems pour GitHub Pages). Vide en local et sur le domaine final.
const BASE = process.env.BASE_PATH || "/";

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: "always",
  integrations: [sitemap({ filter: (page) => !page.includes("/404") })],
  image: { responsiveStyles: false },
  devToolbar: { enabled: false },
});
