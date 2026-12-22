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
  "bc-hall": {
    alt: "Grand hall de production : charpente bleue, réseaux de tuyauteries inox et chemins de câbles sous un plafond éclairé.",
    caption: "Hall de production, avant la pose de la détection.",
    pos: "50% 60%",
    source: "Dossier Barry Callebaut",
  },
  "bc-echelle": {
    alt: "Technicien en tenue d’hygiène sur une échelle, au niveau d’un chemin de câbles suspendu.",
    caption: "Pose en hauteur, au niveau des chemins de câbles.",
    pos: "50% 40%",
    source: "Dossier Barry Callebaut",
  },
  "bc-armoires": {
    alt: "Réseaux de câbles et tuyauteries en hauteur au-dessus d’une rangée d’armoires électriques.",
    caption: "Cheminements au-dessus des armoires de process.",
    pos: "50% 45%",
    source: "Dossier Barry Callebaut",
  },
  "bc-chocolat": {
    alt: "Mur d’un atelier de chocolaterie avec une porte rapide rouge et des réseaux qui longent la façade intérieure.",
    caption: "Cheminement des câbles le long des parois de l’atelier.",
    pos: "45% 50%",
    source: "Dossier Barry Callebaut",
  },
  "bc-detecteur": {
    alt: "Détecteur automatique fixé au centre d’un plafond en panneaux nervurés.",
    caption: "Détecteur automatique sous plafond.",
    pos: "50% 50%",
    source: "Dossier Barry Callebaut",
  },
  "bc-declencheur": {
    alt: "Déclencheur manuel d’alarme incendie rouge, posé sur un montant de porte, encore sous film.",
    caption: "Déclencheur manuel posé, avant retrait du film.",
    pos: "42% 50%",
    source: "Dossier Barry Callebaut",
  },
  "bc-bouton": {
    alt: "Déclencheur manuel et bouton vert posés côte à côte près d’une porte rapide rouge.",
    caption: "Déclencheur manuel et commande de porte.",
    pos: "45% 45%",
    source: "Dossier Barry Callebaut",
  },
  "bc-pose": {
    alt: "Deux techniciens en tenue d’hygiène fixent un déclencheur manuel sur une paroi blanche.",
    caption: "Fixation d’un déclencheur manuel.",
    pos: "40% 50%",
    source: "Dossier Barry Callebaut",
  },
  "bc-cuves": {
    alt: "Technicien sur une échelle entre des tuyauteries inox et une grande cuve, sous le plafond.",
    caption: "Intervention en hauteur entre les cuves.",
    pos: "40% 40%",
    source: "Dossier Barry Callebaut",
  },
  "bc-chemin": {
    alt: "Détecteur et câble bleu fixés sur un chemin de câbles en fil, sous un plafond nervuré.",
    caption: "Raccordement d’un détecteur sur chemin de câbles.",
    pos: "45% 45%",
    source: "Dossier Barry Callebaut",
  },
  "fr-baie": {
    alt: "Baie de brassage ouverte : enregistreur vidéo, switches et cordons bleus et blancs bien rangés.",
    caption: "Baie de brassage et enregistreur vidéo.",
    pos: "50% 45%",
    source: "Dossier FRDISI",
  },
  "fr-baie-ecran": {
    alt: "Baie murale de brassage au-dessus d’un écran de supervision vidéo.",
    caption: "Baie et poste de supervision.",
    pos: "50% 40%",
    source: "Dossier FRDISI",
  },
  "fr-mosaique": {
    alt: "Écran de supervision affichant une mosaïque de caméras de salles et de cours.",
    caption: "Supervision après mise en service.",
    pos: "50% 50%",
    source: "Dossier FRDISI",
  },
  "fr-nuit": {
    alt: "Écran de supervision montrant les caméras de nuit et de jour d’un établissement.",
    caption: "Supervision, vues de jour et de nuit.",
    pos: "50% 50%",
    source: "Dossier FRDISI",
  },
  "fr-camera-palmier": {
    alt: "Caméra extérieure fixée sous la corniche d’un bâtiment blanc, à côté d’un palmier.",
    caption: "Caméra extérieure à l’angle d’un bâtiment.",
    pos: "50% 30%",
    source: "Dossier FRDISI",
  },
  "fr-ecran": {
    alt: "Écran de supervision posé sur un plan de travail, avec outils de câblage.",
    caption: "Réglage des vues sur le poste de supervision.",
    pos: "50% 45%",
    source: "Dossier FRDISI",
  },
  "ag-sirene": {
    alt: "Diffuseur d’alarme rouge allumé au-dessus d’une porte, pendant un essai.",
    caption: "Essai d’une sirène d’évacuation.",
    pos: "50% 30%",
    source: "Rapport AGMA",
  },
  "ag-detecteur": {
    alt: "Détecteur de fumée au plafond, voyant rouge allumé après essai.",
    caption: "Détecteur déclenché pendant l’essai.",
    pos: "50% 40%",
    source: "Rapport AGMA",
  },
  "hf-avant": {
    alt: "Regard ouvert : un technicien debout entre des conduites bleues et grises, avant la reprise.",
    caption: "Premier regard, avant intervention.",
    pos: "50% 55%",
    source: "Rapport fuites d’eau, projet de Tanger (16 déc. 2026)",
  },
  "hf-apres": {
    alt: "Coude gris et bride boulonnée remontés dans un regard en béton, à côté d’une échelle.",
    caption: "Deuxième regard après remontage.",
    pos: "40% 50%",
    source: "Rapport fuites d’eau, projet de Tanger (16 déc. 2026)",
  },
  "hf-joint": {
    alt: "Jonction de conduite corrodée dans la terre et les feuilles, avant reprise.",
    caption: "Jonction à reprendre.",
    pos: "50% 50%",
    source: "Rapport fuites d’eau, projet de Tanger (16 déc. 2026)",
  },
  "hf-bride": {
    alt: "Coude et bride neufs boulonnés dans le premier regard, sans écoulement visible.",
    caption: "Premier regard après reprise.",
    pos: "50% 45%",
    source: "Rapport fuites d’eau, projet de Tanger (16 déc. 2026)",
  },
  "hf-coude": {
    alt: "Conduite blanche et coude gris à bride dans le deuxième regard, après remontage.",
    caption: "Deuxième regard, contrôle après travaux.",
    pos: "50% 45%",
    source: "Rapport fuites d’eau, projet de Tanger (16 déc. 2026)",
  },
  "tg-avant-1": {
    alt: "Deux coffrets de distribution ouverts au pied d’un mur taché : câbles en désordre, cloisons isolantes déplacées, socle fissuré.",
    caption: "Avant : cloisons isolantes déplacées, socle de béton fissuré.",
    pos: "50% 55%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-avant-2": {
    alt: "Coffret de distribution envahi par la végétation sèche, câbles et socles porte-fusibles noyés dans les herbes.",
    caption: "Avant : coffret envahi par la végétation, entrées de câbles non obturées.",
    pos: "50% 50%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-avant-3": {
    alt: "Intérieur d’un coffret : câbles enchevêtrés, fils dénudés et connexions noircies autour des socles.",
    caption: "Avant : câblage enchevêtré et connexions dégradées.",
    pos: "50% 55%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-avant-4": {
    alt: "Coffret de comptage et coffret de distribution ouverts côte à côte, câbles poussiéreux et porte-fusibles ouverts.",
    caption: "Avant : coffret de comptage et coffret de distribution, poussière et câbles libres.",
    pos: "50% 55%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-apres-1": {
    alt: "Armoire de distribution ouverte : deux coffrets repérés au feutre « 1-16 » et « 17-28 », câbles rangés.",
    caption: "Après : coffrets repérés par groupe de villas (1-16, 17-28).",
    pos: "50% 45%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-apres-2": {
    alt: "Coffret de comptage et coffret de distribution remis en ordre : câbles bleus, bruns et noirs rangés sur les plaques de raccordement.",
    caption: "Après : câbles rangés, raccordements resserrés.",
    pos: "50% 55%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-apres-3": {
    alt: "Coffret de distribution après intervention, câbles regroupés et raccordés proprement aux plaques.",
    caption: "Après : raccordements repris sur les plaques.",
    pos: "50% 55%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-apres-4": {
    alt: "Coffret de comptage et coffret de distribution après intervention, sous un mur ocre.",
    caption: "Après : coffret remis en ordre, à côté du comptage.",
    pos: "50% 55%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-apres-5": {
    alt: "Coffret de comptage et coffret de distribution après intervention, câbles rangés et serrés.",
    caption: "Après : distribution d’une villa remise en ordre.",
    pos: "50% 55%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-defaut-1": {
    alt: "Câble à l’isolant carbonisé sortant d’une borne de raccordement, à côté d’un câble cuivre.",
    caption: "Défaut : isolant carbonisé par l’échauffement d’une connexion.",
    pos: "50% 45%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-defaut-2": {
    alt: "Une main présente un câble brûlé extrait d’un coffret de distribution.",
    caption: "Défaut : câble brûlé, déposé lors du contrôle.",
    pos: "50% 55%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-defaut-3": {
    alt: "Raccordement noirci par un arc électrique sur une plaque de connexion, près d’une cloison isolante.",
    caption: "Défaut : traces d’arc électrique sur un raccordement.",
    pos: "50% 50%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-defaut-4": {
    alt: "Socle de raccordement en plastique fondu et brûlé, avec un collier de serrage.",
    caption: "Défaut : socle fondu par l’échauffement.",
    pos: "50% 50%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "hta-extremite": {
    alt: "Extrémité d’un câble moyenne tension dans le compartiment d’une cellule, avec son isolateur et sa fixation.",
    caption: "Extrémité du câble HTA dans sa cellule.",
    pos: "50% 40%",
    source: "Rapport de contrôle d’isolement HTA (7 nov. 2026)",
  },
  "hta-cellule": {
    alt: "Cellule moyenne tension Merlin Gerin SM6 ouverte sur son compartiment câbles.",
    caption: "Cellule Merlin Gerin SM6, compartiment câbles ouvert.",
    pos: "50% 40%",
    source: "Rapport de contrôle d’isolement HTA (7 nov. 2026)",
  },
  "hta-l1": {
    alt: "Écran d’un mégohmmètre 10 kV affichant 28,0 GΩ sous 5 000 V.",
    caption: "Phase L1 / terre : 28,0 GΩ sous 5 000 V DC.",
    pos: "50% 30%",
    source: "Rapport de contrôle d’isolement HTA (7 nov. 2026)",
  },
  "hta-l2": {
    alt: "Écran d’un mégohmmètre 10 kV affichant 4,32 GΩ sous 5 000 V.",
    caption: "Phase L2 / terre : 4,32 GΩ sous 5 000 V DC, à surveiller.",
    pos: "50% 30%",
    source: "Rapport de contrôle d’isolement HTA (7 nov. 2026)",
  },
  "hta-transfo-primaire": {
    alt: "Mégohmmètre raccordé affichant 112 GΩ sous 5 000 V, mesure du primaire du transformateur.",
    caption: "Transformateur 630 kVA, primaire : 112 GΩ sous 5 000 V DC.",
    pos: "50% 30%",
    source: "Rapport de contrôle d’isolement HTA (7 nov. 2026)",
  },
  "hta-transfo-secondaire": {
    alt: "Mégohmmètre affichant 155 GΩ sous 1 000 V, mesure du secondaire du transformateur.",
    caption: "Transformateur 630 kVA, secondaire : 155 GΩ sous 1 000 V DC.",
    pos: "50% 30%",
    source: "Rapport de contrôle d’isolement HTA (7 nov. 2026)",
  },
  "clim-g-unite": {
    alt: "Unité intérieure gainable déballée sur son carton, avec outillage, avant la pose en faux plafond.",
    caption: "Unité gainable préparée avant la pose.",
    pos: "50% 50%",
    source: "Photos de chantier, climatisation gainable",
  },
  "clim-g-faux-plafond": {
    alt: "Un technicien sur escabeau travaille dans l’ouverture d’un faux plafond habillé de bois.",
    caption: "Préparation de la trappe en faux plafond.",
    pos: "50% 35%",
    source: "Photos de chantier, climatisation gainable",
  },
  "clim-g-levage": {
    alt: "Deux techniciens soulèvent l’unité gainable pour la placer dans le faux plafond.",
    caption: "Mise en place de l’unité gainable à deux.",
    pos: "50% 30%",
    source: "Photos de chantier, climatisation gainable",
  },
  "clim-g-fixation": {
    alt: "Deux techniciens maintiennent et fixent l’unité gainable dans le faux plafond, câbles et gaines en attente.",
    caption: "Fixation de l’unité et passage des liaisons.",
    pos: "50% 30%",
    source: "Photos de chantier, climatisation gainable",
  },
  "clim-g-raccordement": {
    alt: "Vue en contre-plongée : raccordement de l’unité gainable dans le faux plafond.",
    caption: "Raccordement de l’unité dans le faux plafond.",
    pos: "50% 45%",
    source: "Photos de chantier, climatisation gainable",
  },
  "tg-avant-5": {
    alt: "Coffret de distribution envahi par des herbes sèches, câblage enchevêtré, végétation au pied.",
    caption: "Avant : coffret envahi par la végétation.",
    pos: "50% 50%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-avant-6": {
    alt: "Coffret ouvert, conducteurs en désordre devant les plaques de raccordement.",
    caption: "Avant : conducteurs en désordre.",
    pos: "50% 50%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-avant-7": {
    alt: "Coffret de comptage et coffret de distribution encrassés, ouverts avant intervention.",
    caption: "Avant : comptage et distribution encrassés.",
    pos: "50% 55%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-avant-8": {
    alt: "Coffret de distribution encrassé, une pointe de touche rouge en mesure à droite.",
    caption: "Avant : mesures sur un coffret encrassé.",
    pos: "50% 50%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-avant-9": {
    alt: "Câbles en vrac sous les plaques de raccordement d’un coffret ouvert.",
    caption: "Avant : câbles en vrac sous les plaques.",
    pos: "50% 55%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-avant-10": {
    alt: "Coffret à fusibles maçonné : conducteurs non rangés, fond ouvert.",
    caption: "Avant : coffret à fusibles, conducteurs non rangés.",
    pos: "50% 50%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-avant-11": {
    alt: "Coffret maçonné, porte ouverte, au milieu des espaces verts sous un ciel bleu.",
    caption: "Avant : coffret exposé, au milieu des espaces verts.",
    pos: "50% 65%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-avant-12": {
    alt: "Coffret de distribution encrassé, entrées de câbles laissées ouvertes en partie basse.",
    caption: "Avant : entrées de câbles non obturées.",
    pos: "50% 55%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-apres-6": {
    alt: "Coffret de distribution après intervention, conducteurs regroupés sur les plaques.",
    caption: "Après : conducteurs regroupés sur les plaques.",
    pos: "50% 55%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-apres-7": {
    alt: "Coffret dans une armoire, câbles rangés et raccordés, après intervention.",
    caption: "Après : coffret d’armoire remis en ordre.",
    pos: "50% 40%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-apres-8": {
    alt: "Comptage et coffret de distribution d’une villa, câbles rangés après intervention.",
    caption: "Après : comptage et distribution rangés.",
    pos: "50% 55%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-apres-9": {
    alt: "Coffret de distribution après intervention : raccordements repris, câbles rangés.",
    caption: "Après : raccordements repris.",
    pos: "50% 55%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-apres-10": {
    alt: "Coffret de comptage et coffret de distribution remis en ordre sous un mur ocre.",
    caption: "Après : coffret et comptage remis en ordre.",
    pos: "50% 60%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-apres-11": {
    alt: "Coffret de distribution après intervention, câbles bleus, noirs et bruns rangés.",
    caption: "Après : câbles rangés et raccordés.",
    pos: "50% 55%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-apres-12": {
    alt: "Coffret remis en ordre, un multimètre et ses cordons posés sur le dessus.",
    caption: "Après : contrôle des raccordements au multimètre.",
    pos: "50% 50%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-apres-13": {
    alt: "Coffret à fusibles maçonné après intervention, câbles regroupés.",
    caption: "Après : coffret à fusibles remis en ordre.",
    pos: "50% 45%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-defaut-5": {
    alt: "Borne de raccordement avec un point rouge incandescent entre l’écrou et l’isolant fondu.",
    caption: "Défaut : point chaud sur une borne de raccordement.",
    pos: "50% 45%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-defaut-6": {
    alt: "Plaque de raccordement : bornes oxydées, conducteur noirci à la sortie de la borne.",
    caption: "Défaut : bornes oxydées, conducteur noirci.",
    pos: "50% 50%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-defaut-7": {
    alt: "Câble à l’isolant noirci et boursouflé sous une borne de raccordement.",
    caption: "Défaut : isolant carbonisé.",
    pos: "50% 45%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-defaut-8": {
    alt: "Étriers de raccordement desserrés et conducteur cuivre abîmé.",
    caption: "Défaut : étriers desserrés, conducteur abîmé.",
    pos: "50% 45%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-defaut-9": {
    alt: "Borne et support noircis, brins de cuivre coupés à côté du raccordement.",
    caption: "Défaut : brins coupés et support noirci.",
    pos: "50% 50%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-defaut-10": {
    alt: "Gros plan sur une borne : tiges filetées rouillées, isolant dégradé.",
    caption: "Défaut : corrosion des tiges de raccordement.",
    pos: "50% 50%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-defaut-11": {
    alt: "Cloison isolante noircie par un arc électrique derrière des conducteurs cuivre.",
    caption: "Défaut : cloison isolante noircie par un arc.",
    pos: "50% 50%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "tg-defaut-12": {
    alt: "Coffret ouvert : socle de raccordement brûlé à droite des plaques.",
    caption: "Défaut : socle de raccordement brûlé.",
    pos: "50% 45%",
    source: "Rapport de contrôle des coffrets de distribution, projet de Tanger",
  },
  "huile-transfo-1": {
    alt: "Transformateur triphasé à huile de 630 kVA, à ailettes, dans le poste de transformation interne.",
    caption: "Transformateur 1 : 630 kVA, Energy Transfo, 2018.",
    pos: "50% 50%",
    source: "Rapport d’analyse des huiles des transformateurs, projet de Tanger (21 nov. 2026)",
  },
  "huile-transfo-2": {
    alt: "Second transformateur à huile de 630 kVA, à ailettes, avec son détecteur de sécurité sur le couvercle.",
    caption: "Transformateur 2 : 630 kVA, Merlin Gerin, 2003.",
    pos: "50% 50%",
    source: "Rapport d’analyse des huiles des transformateurs, projet de Tanger (21 nov. 2026)",
  },
  "huile-plaque-1": {
    alt: "Plaque signalétique Energy Transfo : 630 kVA, 24 kV, couplage Dyn11, 620 kg d’huile.",
    caption: "Plaque du transformateur 1.",
    pos: "50% 50%",
    source: "Rapport d’analyse des huiles des transformateurs, projet de Tanger (21 nov. 2026)",
  },
  "huile-plaque-2": {
    alt: "Plaque signalétique Merlin Gerin Maroc Transfo du second transformateur.",
    caption: "Plaque du transformateur 2.",
    pos: "50% 35%",
    source: "Rapport d’analyse des huiles des transformateurs, projet de Tanger (21 nov. 2026)",
  },
  "huile-prelevement": {
    alt: "Un technicien ganté prélève l’huile au robinet de vidange du transformateur, flacon à côté.",
    caption: "Prélèvement de l’huile en bas de cuve.",
    pos: "50% 45%",
    source: "Rapport d’analyse des huiles des transformateurs, projet de Tanger (21 nov. 2026)",
  },
  "huile-ris": {
    alt: "Détecteur intégré de sécurité R.I.S. : le flotteur rouge est en bas de l’indicateur de niveau.",
    caption: "Transformateur 2 : niveau d’huile bas sur le détecteur R.I.S.",
    pos: "50% 55%",
    source: "Rapport d’analyse des huiles des transformateurs, projet de Tanger (21 nov. 2026)",
  },
  "hta-l2-10kv": {
    alt: "Écran du mégohmmètre affichant 8,84 GΩ sous 10 000 V.",
    caption: "Phase L2 / terre, essai complémentaire : 8,84 GΩ sous 10 000 V DC.",
    pos: "50% 30%",
    source: "Rapport de contrôle d’isolement HTA (7 nov. 2026)",
  },
  "hta-l3": {
    alt: "Écran du mégohmmètre affichant 23,5 GΩ sous 5 000 V.",
    caption: "Phase L3 / terre : 23,5 GΩ sous 5 000 V DC.",
    pos: "50% 30%",
    source: "Rapport de contrôle d’isolement HTA (7 nov. 2026)",
  },
  "hta-l1l2": {
    alt: "Écran du mégohmmètre affichant 2,30 GΩ après une minute.",
    caption: "Entre phases L1 / L2 : 2,30 GΩ.",
    pos: "50% 30%",
    source: "Rapport de contrôle d’isolement HTA (7 nov. 2026)",
  },
  "hta-l1l3": {
    alt: "Écran du mégohmmètre affichant 2,09 GΩ après une minute.",
    caption: "Entre phases L1 / L3 : 2,09 GΩ.",
    pos: "50% 30%",
    source: "Rapport de contrôle d’isolement HTA (7 nov. 2026)",
  },
  "hta-l2l3": {
    alt: "Écran du mégohmmètre affichant 1,08 GΩ après une minute.",
    caption: "Entre phases L2 / L3 : 1,08 GΩ, à vérifier.",
    pos: "50% 30%",
    source: "Rapport de contrôle d’isolement HTA (7 nov. 2026)",
  },
  "hta-primaire-l2": {
    alt: "Mégohmmètre raccordé affichant 113 GΩ sous 5 000 V.",
    caption: "Transformateur, primaire T / L2 : 113 GΩ.",
    pos: "50% 30%",
    source: "Rapport de contrôle d’isolement HTA (7 nov. 2026)",
  },
  "hta-secondaire-l3": {
    alt: "Écran du mégohmmètre affichant 157 GΩ sous 1 000 V.",
    caption: "Transformateur, secondaire T / L3 : 157 GΩ.",
    pos: "50% 30%",
    source: "Rapport de contrôle d’isolement HTA (7 nov. 2026)",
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
