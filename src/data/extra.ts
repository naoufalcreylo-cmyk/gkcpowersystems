import { photoMeta, type PhotoKey } from "./photos";
/**
 * Images de remplacement, nettes, pour illustrer une prestation (jamais présentées comme un chantier GKC).
 * x-* : domaine public (Wikimedia Commons) ; i-* : illustrations déjà créditées (licences dans /credits-photos/).
 */
export const extraMeta = {
  "x-tableau-protection": { alt: "Tableau de distribution : rangée de disjoncteurs et départs repérés.", caption: "Tableau de distribution et ses protections." },
  "x-mesure-pince": { alt: "Un technicien relève une mesure ; un multimètre est accroché au tableau.", caption: "Mesure sur site avant toute intervention." },
  "x-climatisation": { alt: "Unité intérieure de climatisation murale.", caption: "Unité intérieure de climatisation." },
  "i-armoire-cablage": { alt: "Câbles repérés et rangés sur les chemins de câbles d’une armoire électrique.", caption: "Câblage repéré dans une armoire." },
  "i-station-pompage": { alt: "Salle de pompage : pompes, conduites et passerelles d’accès.", caption: "Salle de pompage." },
  "i-brassage": { alt: "Baie de brassage : cordons réseau bleus et verts raccordés aux équipements.", caption: "Baie de brassage." },
  "i-collecteur": { alt: "Collecteur de tuyauteries calorifugées avec manomètres et vannes de régulation.", caption: "Collecteur et vannes de régulation." },
  "i-tuyauteries": { alt: "Tuyauteries et vannes dans un local technique.", caption: "Tuyauteries et vannes." },
} as const;
export type ExtraKey = keyof typeof extraMeta;
export type SquareKey = PhotoKey | ExtraKey;
export const isExtra = (k: string): k is ExtraKey => k in extraMeta;
export const sqMeta = (k: SquareKey) => (isExtra(k) ? extraMeta[k] : photoMeta[k as PhotoKey]);
