// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Retire de dist/ les images qu'aucune page ne référence (originaux, photos privées non affichées). */
const pruneImages = {
  name: "prune-images",
  hooks: {
    /** @param {{ dir: URL }} o */
    "astro:build:done": ({ dir }) => {
      const root = fileURLToPath(dir);
      const files = fs.readdirSync(root, { recursive: true, encoding: "utf8" }).map((f) => path.join(root, f)).filter((f) => fs.statSync(f).isFile());
      const text = files.filter((f) => /\.(html|css|js|xml)$/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join("\n");
      for (const f of files) if (f.includes(path.sep + "_astro" + path.sep) && /\.(jpe?g|png|webp|avif)$/.test(f) && !text.includes(path.basename(f))) fs.unlinkSync(f);
    },
  },
};

// Domaine figurant dans les présentations GKC (diapositive contact).
// À confirmer par le client avant toute mise en ligne — voir private/HANDOVER.md.
const SITE = process.env.SITE_URL || "https://www.gkcpowersystems.com";

// Sous-chemin facultatif (ex. /gkcpowersystems pour GitHub Pages). Vide en local et sur le domaine final.
const BASE = process.env.BASE_PATH || "/";

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: "always",
  integrations: [sitemap({ filter: (page) => !page.includes("/404") && !page.includes("/credits-photos") }), pruneImages],
  image: { responsiveStyles: false },
  devToolbar: { enabled: false },
});
