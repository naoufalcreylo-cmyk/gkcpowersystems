/** Illustrations sous licence libre : légende neutre, jamais présentées comme des chantiers GKC. Recadrages : tools/crops.mjs. */
import type { ImageMetadata } from "astro";
import list from "./illus-credits.json";
const files = import.meta.glob<{ default: ImageMetadata }>("../assets/illus/*.jpg", { eager: true });
const meta = {
  "salle-tgbt": ["Salle de tableaux électriques : deux rangées d’armoires orange se font face sous des chemins de câbles.", "Salle de tableaux basse tension"],
  "armoires-orange": ["Rangée d’armoires électriques orange sous un chemin de câbles.", "Armoires de distribution"],
  "armoire-cablage": ["Armoire électrique grise d’où partent des dizaines de câbles rangés côte à côte.", "Départs de câbles au-dessus d’une armoire"],
  "chemin-cables-2": ["Chemins de câbles en fil métallique et câbles orange le long d’un mur en béton.", "Chemins de câbles"],
  "chemins-cables": ["Chemins de câbles superposés courant sous un plafond industriel.", "Chemins de câbles"],
  "brassage": ["Équipements réseau en baie, reliés par des cordons verts, bleus et noirs.", "Cordons réseau en baie"],
  "camera-mur": ["Caméra de surveillance fixée sur un mur sombre, sous un ciel bleu.", "Caméra extérieure"],
  "camera-jaune": ["Caméra de surveillance fixée sur un mur ocre.", "Caméra extérieure"],
  "manometres-2": ["Trois cadrans montés sur des conduites isolées, avec vannes rouges.", "Cadrans sur conduites isolées"],
  "collecteur": ["Conduites isolées, cadrans et vannes motorisées dans un local technique clair.", "Collecteur dans un local technique"],
  "local-ventilation": ["Local de ventilation : centrale de traitement d’air et larges gaines isolées.", "Local de traitement d’air"],
  "station-pompage": ["Intérieur d’une station de pompage : grosses conduites, passerelles et garde-corps jaunes.", "Station de pompage"],
  "tuyauteries": ["Réseau de tuyauteries claires et de vannes sous un plafond technique.", "Tuyauteries en plafond technique"],
  "conduits-pose": ["Technicien sur une échelle, posant des conduits métalliques sous un plafond.", "Pose de conduits"],
  "chantier-grues": ["Immeuble en construction entouré de grues.", "Immeuble en chantier à Casablanca"],
  "nuit-1": ["Immeuble éclairé de l’intérieur, à la tombée de la nuit.", "Immeuble à Casablanca"],
  "nuit-2": ["Deux immeubles contemporains aux fenêtres éclairées, au crépuscule.", "Immeubles à Casablanca"],
  "nuit-4": ["Immeuble d’habitation éclairé, de nuit.", "Immeuble à Casablanca"],
  "skyline": ["Immeubles de Casablanca au-dessus des arbres, au coucher du soleil.", "Casablanca"],
  "cfc": ["Tours du quartier Casablanca Finance City bordées de palmiers.", "Casablanca Finance City"],
  "lobby": ["Hall d’hôtel en marbre, éclairage encastré en courbe.", "Hall d’hôtel"],
  "atrium": ["Hall vitré sombre ouvrant sur deux façades de bureaux.", "Immeuble de bureaux"],
  "grue-ville": ["Grue et immeubles de Casablanca sous un ciel chargé.", "Casablanca"],
} as const;
export type IllusKey = keyof typeof meta;
export const illus = (k: IllusKey) => { const g = (s: string) => files[`../assets/illus/${k}-${s}.jpg`]?.default ?? files["../assets/illus/salle-tgbt-d.jpg"].default; return { d: g("d"), m: g("m"), alt: meta[k][0], caption: meta[k][1] }; };
export const credits = list.filter((c) => c.key in meta);
