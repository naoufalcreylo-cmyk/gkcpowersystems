import { defineMiddleware } from "astro:middleware";

/**
 * Typographie française : espace insécable avant « : » et espace fine insécable
 * avant « ; ! ? », dans les nœuds texte uniquement (scripts, styles et attributs intacts).
 */
const NBSP = " ", NNBSP = " ";
function fixText(t: string) {
  return t
    .replace(/(\S) :(?=\s|$)/g, `$1${NBSP}:`)
    .replace(/(\S) ([;!?])(?=\s|$|<)/g, `$1${NNBSP}$2`)
    .replace(/« /g, `«${NNBSP}`)
    .replace(/ »/g, `${NNBSP}»`);
}

/** Préfixe les liens internes écrits « /chemin/ » quand le site est servi sous un sous-chemin. */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
const LINK = /\b(href|action)="\/(?!\/)/g;
function rebase(tag: string) {
  if (!BASE) return tag;
  return tag.replace(LINK, (m: string, attr: string, off: number) =>
    tag.startsWith(BASE + "/", off + attr.length + 2) ? m : `${attr}="${BASE}/`);
}

function typo(html: string) {
  // Découpe en balises / texte, en sautant le contenu des <script> et <style>.
  return html.replace(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)|([^<]+)/g,
    (_m: string, tag: string | undefined, text: string | undefined) => (tag ? rebase(tag) : fixText(text ?? "")));
}

export const onRequest = defineMiddleware(async (_ctx, next) => {
  const res = await next();
  const type = res.headers.get("content-type") ?? "";
  if (!type.includes("text/html")) return res;
  const html = await res.text();
  return new Response(typo(html), { status: res.status, statusText: res.statusText, headers: res.headers });
});
