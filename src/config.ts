/**
 * Données vérifiées dans les sources (présentation « Courant fort », dernière diapositive,
 * reprises à l'identique dans « Fluide » p. 29 et « Présentation professionnelle » p. 37).
 */
export const company = {
  name: "GKC Power Systems",
  city: "Casablanca",
  street: "88, rue Ouled Ziane",
  country: "Maroc",
  phones: [
    { label: "+212 665 19 61 41", href: "tel:+212665196141" },
    { label: "+212 664 50 70 22", href: "tel:+212664507022" },
  ],
  email: "mem.direction@gmail.com",
  /** Lien WhatsApp repris de l'ancienne maquette : à confirmer par le client avant publication. */
  whatsapp: { enabled: true, href: "https://wa.me/212665196141", confirmed: false },
} as const;

/**
 * Mode aperçu (par défaut) : affiche les détails de cas identifiables et les photos
 * de site non encore validées. Pour une version publique anonymisée :
 *   PUBLIC_CASE_DETAILS=false npm run build
 */
export const SHOW_CASE_DETAILS = import.meta.env.PUBLIC_CASE_DETAILS !== "false";

/** Les aperçus ne doivent pas être indexés. Passer PUBLIC_INDEXABLE=true seulement pour la mise en ligne validée. */
export const INDEXABLE = import.meta.env.PUBLIC_INDEXABLE === "true";

export const nav = {
  expertises: [
    { href: "/expertises/courant-fort/", label: "Courant fort", desc: "Distribution électrique, tableaux, protections, énergie de secours" },
    { href: "/expertises/courant-faible/", label: "Courant faible", desc: "Accès, intrusion, vidéo, détection incendie, réseaux" },
    { href: "/expertises/fluides/", label: "Fluides", desc: "Eau, pompage, ventilation et climatisation" },
  ],
  main: [
    { href: "/realisations/", label: "Réalisations" },
    { href: "/secteurs/", label: "Secteurs" },
    { href: "/entreprise/", label: "L’entreprise" },
  ],
} as const;
