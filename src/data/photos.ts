import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/photos/*.jpg", { eager: true });
/** Photos de site non validées : hors dépôt Git (.gitignore), présentes seulement sur le poste local. */
const privateFiles = import.meta.glob<{ default: ImageMetadata }>("../assets/photos-private/*.jpg", { eager: true });

export interface PhotoMeta {
  /** Texte alternatif : ce que l'image montre, en français. */
  alt: string;
  /** Légende factuelle affichée sous l'image. */
  caption: string;
  /** Cadrage bureau / mobile (object-position). */
  pos?: string;
  posM?: string;
  /** Source : présentation et page du PDF (numérotation à partir de 1). */
  source: string;
  /** Photo de site identifiable : masquée si PUBLIC_CASE_DETAILS=false. */
  sensitive?: boolean;
}

const SRC_PRO = "Présentation professionnelle";
const SRC_CF = "Présentation Courant fort";
const SRC_FL = "Présentation Fluide";

export const photoMeta = {
  "galerie-technique-process": {
    alt: "Grand hall industriel : charpente bleue, réseaux de tuyauteries inox et chemins de câbles courant en hauteur sous un plafond éclairé par des réglettes.",
    caption: "Site industriel. Chemins de câbles, réseaux de process et éclairage partagent la hauteur du hall.",
    pos: "50% 62%", posM: "38% 60%",
    source: `${SRC_PRO}, p. 23`,
  },
  "pose-chemin-de-cables": {
    alt: "Un technicien sur un escabeau, au niveau d’un chemin de câbles en fil suspendu au plafond, au-dessus de deux cuves de process.",
    caption: "Pose et repérage des câbles sur un chemin de câbles suspendu.",
    pos: "50% 45%", posM: "50% 40%",
    source: `${SRC_PRO}, p. 25`,
  },
  "services-en-hauteur-tableaux": {
    alt: "Vue en contre-plongée de réseaux de tuyauteries et de chemins de câbles en hauteur, au-dessus d’une rangée d’armoires électriques.",
    caption: "Réseaux en hauteur au-dessus d’une rangée d’armoires électriques, sur un site industriel.",
    pos: "50% 50%",
    source: `${SRC_PRO}, p. 23`,
  },
  "chemin-de-cables-detecteur": {
    alt: "Chemin de câbles en fil métallique fixé sous un plafond en panneaux, avec un câble qui descend vers un détecteur.",
    caption: "Chemin de câbles et raccordement d’un détecteur sous plafond.",
    pos: "50% 40%",
    source: `${SRC_PRO}, p. 25`,
  },
  "reseaux-process-inox": {
    alt: "Réseaux de tuyauteries inox en hauteur sur un site industriel ; deux personnes en tenue d’hygiène travaillent sur des échelles.",
    caption: "Intervention en hauteur au milieu des réseaux de tuyauteries d’un site industriel.",
    pos: "50% 40%",
    source: `${SRC_PRO}, p. 27`,
  },
  "detecteur-plafond": {
    alt: "Détecteur automatique d’incendie fixé au centre d’un plafond en panneaux métalliques nervurés.",
    caption: "Détecteur automatique fixé sous un plafond en panneaux.",
    pos: "50% 50%",
    source: `${SRC_PRO}, p. 26`,
  },
  "bureau-detection-plafond": {
    alt: "Salle de réunion avec table et fauteuils ; au plafond, un détecteur rouge et des dalles lumineuses.",
    caption: "Bureaux : détection et éclairage intégrés au plafond.",
    pos: "50% 30%",
    source: `${SRC_PRO}, p. 22`,
  },
  "baie-de-brassage": {
    alt: "Baie informatique murale ouverte : panneaux de brassage, cordons bleus et blancs, enregistreur vidéo en partie haute.",
    caption: "Baie de communication : brassage des liaisons et enregistreur vidéo.",
    pos: "50% 35%",
    source: `${SRC_PRO}, p. 29`,
  },
  "camera-facade": {
    alt: "Angle d’un bâtiment blanc aux fenêtres bleues, avec une caméra fixée sous l’avant-toit ; des pins et une rue en arrière-plan.",
    caption: "Caméra extérieure fixée à l’angle d’un bâtiment, orientée vers les abords.",
    pos: "50% 40%", posM: "50% 30%",
    source: `${SRC_PRO}, p. 33`,
  },
  "camera-angle-batiment": {
    alt: "Mur blanc vu en contre-plongée ; une caméra est fixée sous la corniche, contre le ciel.",
    caption: "Caméra extérieure posée sous la corniche.",
    pos: "60% 40%",
    source: `${SRC_PRO}, p. 33`,
  },
  "poste-supervision-video": {
    alt: "Écran de supervision affichant une mosaïque d’images de caméras intérieures.",
    caption: "Poste de visualisation : mosaïque des caméras après mise en service.",
    pos: "50% 45%",
    source: `${SRC_PRO}, p. 34`,
  },
  "declencheur-manuel": {
    alt: "Déclencheur manuel d’alarme incendie rouge fixé sur une paroi en panneaux, encore protégé par son film.",
    caption: "Déclencheur manuel d’alarme incendie, posé et encore sous film de protection.",
    pos: "35% 50%",
    source: `${SRC_PRO}, p. 28`,
  },
  "transformateur-poste": {
    alt: "Transformateur à bain d’huile dans un local technique, avec ses câbles de raccordement et un chemin de câbles vertical.",
    caption: "Transformateur HTA/BT dans son poste, photographié lors d’un diagnostic.",
    pos: "50% 55%", posM: "45% 55%",
    source: `${SRC_CF}, p. 21`,
  },
  "cellules-hta": {
    alt: "Rangée de cellules moyenne tension avec leurs synoptiques et leurs commandes de manœuvre.",
    caption: "Cellules moyenne tension (HTA) : arrivée, départ, comptage et protection.",
    pos: "50% 45%",
    source: `${SRC_CF}, p. 22`,
  },
  "cellules-hta-disjoncteur": {
    alt: "Cellules moyenne tension avec, au premier plan, une armoire équipée d’un disjoncteur.",
    caption: "Cellules HTA et appareillage de protection.",
    pos: "50% 50%",
    source: `${SRC_CF}, p. 23`,
  },
  "disjoncteurs-depart-bt": {
    alt: "Deux disjoncteurs de puissance basse tension montés dans un tableau, avec leurs câbles de départ repérés par couleur.",
    caption: "Disjoncteurs de départ basse tension dans un tableau général.",
    pos: "50% 45%",
    source: `${SRC_CF}, p. 23`,
  },
  "coffrets-facade": {
    alt: "Deux coffrets électriques fixés en pied de façade, au bord d’une pelouse.",
    caption: "Coffrets de distribution en façade, exposés aux intempéries.",
    pos: "60% 50%",
    source: `${SRC_CF}, p. 24`, sensitive: true,
  },
  "cheminement-exterieur": {
    alt: "Allée engazonnée entre une haie et un bâtiment ; une rigole longe la façade.",
    caption: "Cheminement extérieur du réseau, le long d’un bâtiment.",
    pos: "50% 60%",
    source: `${SRC_CF}, p. 24`, sensitive: true,
  },
  "chambre-de-tirage": {
    alt: "Couvercles d’une chambre de tirage au sol, dans une pelouse, au pied d’une haie.",
    caption: "Chambre de tirage du réseau basse tension enterré.",
    pos: "50% 70%",
    source: `${SRC_CF}, p. 24`, sensitive: true,
  },
  "tableau-bt-intermediaire": {
    alt: "Armoire extérieure ouverte : bornes de raccordement en partie haute, arrivée des câbles en partie basse.",
    caption: "Tableau basse tension intermédiaire, ouvert pour contrôle.",
    pos: "50% 40%",
    source: `${SRC_CF}, p. 25`,
  },
  "mesure-pince": {
    alt: "Un technicien mesure le courant d’un départ avec une pince ampèremétrique, devant les disjoncteurs d’un tableau.",
    caption: "Mesure du courant sur un départ basse tension à la pince ampèremétrique.",
    pos: "50% 55%",
    source: `${SRC_CF}, p. 25`,
  },
  "pompage-coffrets": {
    alt: "Deux coffrets de commande de pompes fixés au mur, voyants allumés en partie haute.",
    caption: "Les coffrets de commande pilotent et protègent les pompes ; leurs voyants signalent l’état de chaque pompe.",
    pos: "50% 55%",
    source: `${SRC_FL}, p. 17`,
  },
  "pompage-coffret-interieur": {
    alt: "Intérieur d’un coffret de commande : disjoncteurs, contacteurs et borniers câblés.",
    caption: "Intérieur d’un coffret de commande : protections, contacteurs et borniers de raccordement.",
    pos: "50% 50%",
    source: `${SRC_FL}, p. 17`,
  },
  "pompage-flotteur": {
    alt: "Regard rempli d’eau sombre ; un flotteur et son câble pendent le long des conduites.",
    caption: "Les flotteurs commandent le démarrage des pompes selon le niveau d’eau.",
    pos: "50% 55%",
    source: `${SRC_FL}, p. 17`,
  },
  "pompage-flotteur-corde": {
    alt: "Bord d’un regard : un flotteur est suspendu par une corde au-dessus de l’eau.",
    caption: "Flotteur suspendu dans le regard, à la hauteur de déclenchement voulue.",
    pos: "50% 50%",
    source: `${SRC_FL}, p. 17`,
  },
  "pompage-vanne": {
    alt: "Gros plan sur une vanne à poignée orange, dans un regard partiellement rempli d’eau et de débris végétaux.",
    caption: "Vanne d’isolement sur la ligne de refoulement, dans un regard encore en eau.",
    pos: "55% 50%", posM: "60% 50%",
    source: `${SRC_FL}, p. 18`,
  },
  "pompage-colonnes": {
    alt: "Vanne à poignée orange sur une conduite posée dans une tranchée, à côté d’une conduite verticale.",
    caption: "Vanne sur la conduite de refoulement, dans une tranchée.",
    pos: "40% 50%",
    source: `${SRC_FL}, p. 20`,
  },
  "pompage-refoulement-pehd": {
    alt: "Deux conduites bleues posées dans l’herbe, le long d’une bordure.",
    caption: "Conduites de refoulement posées le long d’une bordure.",
    pos: "50% 60%",
    source: `${SRC_FL}, p. 18`,
  },
  "pompage-pompe-refoulement": {
    alt: "Pompe submersible noire posée sur le gravier, raccordée à un coude et à un raccord bleu de conduite.",
    caption: "Pompe submersible raccordée à sa conduite de refoulement avant mise en place.",
    pos: "45% 50%",
    source: `${SRC_FL}, p. 19`,
  },
  "pompage-pompe-raccord": {
    alt: "Pompe submersible sur une palette, raccordée à un coude bleu, avec un câble électrique enroulé à côté.",
    caption: "Pompe submersible préparée avec son raccord de refoulement et son câble.",
    pos: "50% 50%",
    source: `${SRC_FL}, p. 19`,
  },
  "pompage-deux-pompes": {
    alt: "Deux pompes submersibles noires dans une fosse, chacune raccordée à une colonne de refoulement.",
    caption: "Deux pompes submersibles en place, chacune sur sa colonne de refoulement.",
    pos: "45% 50%", posM: "40% 50%",
    source: `${SRC_FL}, p. 20`,
  },
  "clim-unites-exterieures": {
    alt: "Deux unités extérieures de climatisation posées sur une terrasse carrelée.",
    caption: "Unités extérieures inspectées au début de l’intervention.",
    pos: "50% 55%",
    source: `${SRC_FL}, p. 24`,
  },
  "clim-isolant-degrade": {
    alt: "Liaisons frigorifiques dont l’isolant est arraché, le long d’un muret.",
    caption: "Liaisons frigorifiques à l’isolant dégradé, examinées pendant la recherche de fuite.",
    pos: "50% 40%",
    source: `${SRC_FL}, p. 24`,
  },
  "clim-unite-ouverte": {
    alt: "Unité extérieure déposée et ouverte sur la terrasse, carrosserie retirée.",
    caption: "Unité extérieure ouverte pour accéder au circuit frigorifique.",
    pos: "45% 50%",
    source: `${SRC_FL}, p. 23`,
  },
  "clim-tubes-cuivre": {
    alt: "Tubes de cuivre du circuit frigorifique d’une unité, au niveau des raccords.",
    caption: "Tubes de cuivre du circuit frigorifique, à l’endroit de la réparation.",
    pos: "60% 45%",
    source: `${SRC_FL}, p. 26`,
  },
  "clim-manifold-brasage": {
    alt: "Manomètres de contrôle raccordés à une unité extérieure, avec une bouteille de gaz de brasage jaune.",
    caption: "Manomètres raccordés et matériel de brasage près de l’unité.",
    pos: "45% 55%",
    source: `${SRC_FL}, p. 25`,
  },
  "clim-manometre": {
    alt: "Gros plan sur le cadran d’un manomètre frigorifique.",
    caption: "Lecture de pression au manomètre pendant les contrôles.",
    pos: "50% 50%",
    source: `${SRC_FL}, p. 25`,
  },
  "clim-intervention-unite": {
    alt: "Un technicien travaille sur les composants d’une unité extérieure ouverte, une caisse à outils à côté.",
    caption: "Intervention sur les composants de l’unité extérieure.",
    pos: "40% 50%",
    source: `${SRC_FL}, p. 26`,
  },
  "clim-coffret": {
    alt: "Coffret électrique ouvert avec une rangée de disjoncteurs modulaires et leurs câbles.",
    caption: "Coffret électrique associé à la climatisation, contrôlé le second jour.",
    pos: "50% 45%",
    source: `${SRC_FL}, p. 26`,
  },
  "clim-multimetre": {
    alt: "Multimètre tenu devant une rangée de disjoncteurs modulaires, affichant une mesure de tension.",
    caption: "Mesure de tension au multimètre lors des essais finaux.",
    pos: "40% 50%",
    source: `${SRC_FL}, p. 27`,
  },
  "poste-cellules": {
    alt: "Rangée de cellules moyenne tension en cours de montage dans un local blanc ; capots ouverts, escabeau et marchepied orange au premier plan.",
    caption: "Cellules moyenne tension en cours de montage.",
    source: "Maquette client",
  },
  "poste-disjoncteur": {
    alt: "Disjoncteur de cellule moyenne tension posé au sol devant la cellule ouverte.",
    caption: "Disjoncteur de cellule, avant mise en place.",
    source: "Maquette client",
  },
  "poste-local": {
    alt: "Local technique blanc éclairé par des réglettes, rangée de cellules électriques à gauche.",
    caption: "Le local technique et son éclairage.",
    source: "Maquette client",
  },
  "poste-raccordement": {
    pos: "30% 60%",
    alt: "Technicien ganté travaillant sur le dessus d’un transformateur à ailettes.",
    caption: "Raccordement du transformateur.",
    source: "Maquette client",
  },
  "poste-transfo-cellules": {
    alt: "Transformateur à ailettes relié par trois câbles en arc ; rangée de cellules moyenne tension à l’arrière-plan.",
    caption: "Transformateur raccordé, cellules à l’arrière-plan.",
    source: "Maquette client",
  },
  "poste-transfo": {
    alt: "Transformateur gris à ailettes et ses trois câbles en arc, dans un local technique blanc.",
    caption: "Transformateur MT/BT dans son local.",
    source: "Maquette client",
  },
  "poste-vue": {
    alt: "Vue du local technique : transformateur à gauche, cellules au fond, éclairage au plafond.",
    caption: "Vue d’ensemble du poste.",
    source: "Maquette client",
  },
  "bureaux-1": {
    pos: "50% 78%",
    alt: "Faux plafond de bureau avec dalles LED encastrées et détecteur rouge.",
    caption: "Dalles LED et détecteur en faux plafond.",
    source: "Maquette client",
  },
  "bureaux-2": {
    pos: "50% 0%",
    alt: "Salle de réunion : dalles LED et détecteur rouge au plafond, grande fenêtre avec store.",
    caption: "Salle de réunion : éclairage et détection.",
    source: "Maquette client",
  },
  "bureaux-3": {
    pos: "50% 10%",
    alt: "Bureau individuel meublé, détecteur rouge au centre du plafond.",
    caption: "Détecteur au plafond d’un bureau.",
    source: "Maquette client",
  },
} satisfies Record<string, PhotoMeta>;

export type PhotoKey = keyof typeof photoMeta;

export function photo(key: PhotoKey) {
  const meta = photoMeta[key] as PhotoMeta;
  const mod = files[`../assets/photos/${key}.jpg`] ?? privateFiles[`../assets/photos-private/${key}.jpg`];
  if (!mod && !meta.sensitive) throw new Error(`Photo introuvable : ${key}`);
  // Une photo sensible absente (dépôt public) est simplement masquée.
  return { src: mod?.default as ImageMetadata | undefined, ...meta, key };
}
