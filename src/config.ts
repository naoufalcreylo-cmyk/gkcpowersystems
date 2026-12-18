/** Coordonnées vérifiées dans les trois présentations du client. */
export const company = {
  name: "GKC Power Systems", city: "Casablanca", street: "88, rue Ouled Ziane", country: "Maroc",
  phones: [
    { label: "+212 665 19 61 41", href: "tel:+212665196141" },
    { label: "+212 664 50 70 22", href: "tel:+212664507022" },
  ],
  // Adresse unique affichée et destinataire du formulaire.
  email: "contact@gkcsystems.ma",
  /** Interlocuteurs communiqués par le client (signature du courrier de présentation, déc. 2026). */
  people: [
    { role: "Directeur général", name: "M. Said Eddahbi", phone: { label: "+212 664 50 70 22", href: "tel:+212664507022" } },
    { role: "Assistante de direction, contact administratif", name: "Imane Elkabir", phone: { label: "+212 665 19 61 41", href: "tel:+212665196141" } },
  ],
  maps: "https://www.google.com/maps/search/?api=1&query=88%20Rue%20Ouled%20Ziane%2C%20Casablanca",
  /** Numéro WhatsApp : PUBLIC_WHATSAPP="" désactive toute mention de WhatsApp sur le site. */
  whatsapp: (import.meta.env.PUBLIC_WHATSAPP ?? "212665196141") as string,
} as const;

/** Drapeaux de prévisualisation : désactivés par défaut (version anonymisée). `npm run dev:apercu` les active tous. */
const on = (v: unknown) => v === "true";
export const PREVIEW_CASES = on(import.meta.env.PUBLIC_PREVIEW_CASES);
export const PREVIEW_REFERENCES = on(import.meta.env.PUBLIC_PREVIEW_REFERENCES);
export const PREVIEW_ZONE = on(import.meta.env.PUBLIC_PREVIEW_ZONE);
/** Les aperçus ne sont pas indexés ; "true" seulement à la mise en ligne validée. */
export const INDEXABLE = on(import.meta.env.PUBLIC_INDEXABLE);
