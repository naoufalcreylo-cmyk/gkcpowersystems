import type { PhotoKey } from "./photos";
import type { SquareKey } from "./extra";

/* ───────── Expertises : source unique du méga-menu, du footer et des pages ───────── */
export interface Sub { id: string; label: string; text: string; gets: string[]; photo?: SquareKey }
export interface Group { id: string; title: string; intro: string; subs: Sub[] }
export interface Expertise { slug: string; n: string; name: string; line: string; mission: string; h1: string; intro: string; groups: Group[] }

export const expertises: Expertise[] = [
  {
    slug: "courant-fort", n: "01", name: "Courant fort",
    line: "Distribuer l’électricité et maintenir l’alimentation des équipements essentiels.",
    mission: "Du poste de transformation à la dernière prise : dimensionner, protéger, raccorder, puis garder l’installation en état.",
    h1: "L’énergie, du poste jusqu’à l’usage",
    intro: "Nous étudions, posons et entretenons la chaîne électrique du bâtiment, avec une question simple à chaque étage : que se passe-t-il si cet élément s’arrête ?",
    groups: [{ id: "chaine", title: "Les maillons de la chaîne", intro: "", subs: [
      { id: "postes-hta", label: "Postes HTA/BT et transformateurs", photo: "poste-transfo-cellules", text: "Le poste reçoit la moyenne tension (HTA) et la ramène à la basse tension (BT) utilisée par le bâtiment. Nous intervenons sur les cellules d’arrivée, de départ, de comptage et de protection, sur le transformateur et sur ses raccordements, avec les vérifications de mise à la terre et d’interverrouillage.", gets: ["Contrôle de l’état d’exploitation du transformateur", "Coordination entre protections HTA, transformateur et TGBT", "Maintenance périodique et sécurisation du local"] },
      { id: "tgbt", label: "Tableaux généraux basse tension (TGBT)", photo: "i-armoire-cablage", text: "Le tableau général basse tension (TGBT) répartit l’énergie sur l’ensemble du site ; les tableaux divisionnaires la distribuent zone par zone. Nous câblons, repérons et organisons les départs pour qu’une intervention future reste lisible, chemins de câbles compris.", gets: ["Schéma unifilaire et repérage des circuits", "Tableaux câblés, cheminements accessibles", "Équilibrage des charges entre phases"] },
      { id: "protection", label: "Protection et sélectivité", photo: "x-tableau-protection", text: "La sélectivité consiste à faire déclencher la protection la plus proche du défaut, et elle seule : un incident sur un circuit ne doit pas éteindre tout le bâtiment. Elle se calcule, se règle, puis se vérifie sur place.", gets: ["Notes de calcul : chute de tension, court-circuit, capacité", "Réglage des disjoncteurs, différentiels et parafoudres", "Contrôle du serrage et inspection thermographique"] },
      { id: "secours", label: "Groupes électrogènes et inverseurs de source", text: "Quand le réseau s’interrompt, un inverseur de source bascule les charges essentielles vers le groupe électrogène, automatiquement ou à la main. Le groupe ne vaut que par ses essais : démarrage, basculement, batteries et alarmes.", gets: ["Liste des charges à secourir", "Raccordement, commande et essais de basculement", "Contrôle des alarmes et des batteries"] },
      { id: "onduleurs", label: "Onduleurs (ASI)", text: "L’alimentation sans interruption (ASI), ou onduleur, couvre l’instant où le groupe n’a pas encore démarré. Elle protège les équipements sensibles : informatique, sécurité, commande.", gets: ["Dimensionnement selon les charges sensibles", "Raccordement et essais", "Suivi de l’état des batteries"] },
      { id: "eclairage", label: "Éclairage normal et de sécurité", photo: "bureaux-1", text: "Un bon éclairage se prépare sur plan : implantation des luminaires, commandes, niveau attendu selon l’usage. L’éclairage de sécurité suit sa propre logique, celle de l’évacuation.", gets: ["Étude d’implantation", "Choix de luminaires économes", "Essais et vérification du fonctionnement"] },
      { id: "diagnostic", label: "Diagnostic électrique", photo: "x-mesure-pince", text: "Disjonctions répétées, échauffements, coffrets exposés à l’humidité : avant de remplacer, il faut comprendre. Nous relevons l’architecture, mesurons, puis hiérarchisons ce qui est urgent et ce qui peut attendre.", gets: ["Relevé de l’existant et mesures", "Constats illustrés, risques associés", "Plan d’action par priorité"] },
    ] }],
  },
  {
    slug: "courant-faible", n: "02", name: "Courant faible",
    line: "Contrôler les accès, détecter les incidents et relier les équipements.",
    mission: "Les systèmes qui ouvrent, observent, alertent et communiquent, conçus comme un seul réseau.",
    h1: "Ce que le bâtiment voit, entend et transmet",
    intro: "Accès, vidéo, alarme, incendie, réseau : trois questions suffisent pour commencer. Les équipements viennent ensuite.",
    groups: [
      { id: "acces", title: "Qui entre ?", intro: "Chaque porte a une règle. Le système la fait appliquer et en garde la trace.", subs: [
        { id: "controle-acces", label: "Contrôle d’accès et interphonie", text: "Badge, code ou empreinte : le mode d’identification dépend du local, du passage et du niveau d’exigence. Nous associons lecteurs, serrures électroniques, portiques ou barrières, et l’interphonie ou la visiophonie pour les visiteurs.", gets: ["Plan des accès et niveaux d’autorisation", "Lecteurs, serrures et interphones raccordés", "Gestion centralisée des droits"] },
      ] },
      { id: "detection", title: "Comment une alerte est-elle détectée ?", intro: "Repérer tôt, prévenir les bonnes personnes. Aucun système ne supprime le risque ; il raccourcit le délai de réaction.", subs: [
        { id: "intrusion", label: "Détection d’intrusion", text: "Contacts d’ouverture, détecteurs, protection périmétrique, sirènes et centrale : l’ensemble se règle selon les horaires d’occupation, pour alerter sans déclencher à tort.", gets: ["Zones et horaires d’armement définis", "Transmission des alertes", "Essai de chaque détecteur"] },
        { id: "videosurveillance", label: "Vidéosurveillance", photo: "poste-supervision-video", text: "Caméras IP intérieures et extérieures, enregistreur et consultation à distance. Le travail utile se fait avant la pose : angle, contre-jour, hauteur, durée de conservation.", gets: ["Plan d’implantation des caméras", "Enregistrement et accès distant configurés", "Prise en main par vos équipes"] },
        { id: "incendie", label: "Détection incendie", photo: "declencheur-manuel", text: "Détecteurs automatiques, déclencheurs manuels, centrale et dispositifs d’alarme, en système conventionnel ou adressable (chaque point est identifié individuellement).", gets: ["Implantation selon les locaux", "Essais point par point avant mise en service", "Maintenance et essais périodiques"] },
      ] },
      { id: "reseaux", title: "Comment les systèmes communiquent-ils ?", intro: "Images, alarmes et données passent par la même colonne vertébrale.", subs: [
        { id: "cablage", label: "Câblage structuré et fibre optique", photo: "baie-de-brassage", text: "Un câblage structuré relie chaque prise à une baie repérée, en cuivre ou en fibre. Bien étiqueté, il se modifie en quelques minutes ; mal étiqueté, il se refait.", gets: ["Baies et switches installés, prises repérées", "Tests et certification du câblage", "Plan de brassage"] },
        { id: "wifi", label: "Wi-Fi", text: "La couverture dépend des murs, des usages et du nombre d’utilisateurs. Les bornes se placent d’après le bâtiment, et non d’après les prises disponibles.", gets: ["Implantation des bornes", "Réseaux séparés selon les usages", "Vérification de la couverture"] },
        { id: "domotique", label: "Automatismes et domotique", text: "Éclairage, volets, portails, climatisation : des scénarios simples, pilotés depuis un point central, que les occupants peuvent comprendre et reprendre en main.", gets: ["Scénarios définis avec vous", "Équipements raccordés et programmés", "Commande manuelle conservée"] },
      ] },
    ],
  },
  {
    slug: "fluides", n: "03", name: "Fluides",
    line: "Distribuer l’eau, climatiser et ventiler les locaux.",
    mission: "L’eau qui arrive, celle qu’il faut évacuer, l’air que l’on renouvelle et la température que l’on tient.",
    h1: "L’eau, la climatisation et l’air sous contrôle",
    intro: "Réseaux, pompes, ventilation et climatisation : des installations discrètes tant qu’elles sont bien réglées.",
    groups: [
      { id: "eau", title: "Eau", intro: "Amener, mettre en pression, évacuer.", subs: [
        { id: "plomberie", label: "Plomberie et production d’eau chaude", text: "Alimentation, évacuation, équipements sanitaires et chauffe-eau électriques, gaz ou solaires. En rénovation, la recherche de fuite passe avant l’ouverture des murs.", gets: ["Réseaux PPR, PEHD, cuivre, PVC ou acier galvanisé", "Raccordement des appareils", "Recherche et réparation de fuites"] },
        { id: "surpression", label: "Surpression et relevage", text: "La surpression garantit un débit correct aux points les plus éloignés ; le relevage remonte les eaux que la pente ne suffit pas à évacuer. Les réseaux incendie (RIA, sprinkler) ont leurs propres groupes.", gets: ["Dimensionnement débit et hauteur", "Local technique raccordé", "Mise en service et contrôle"] },
        { id: "pompage", label: "Pompage et évacuation des eaux", photo: "i-station-pompage", text: "Détection de niveau, coffret de commande, pompes submersibles et conduites de refoulement : une chaîne à vérifier de bout en bout, côté eau comme côté électricité.", gets: ["Seuils de déclenchement réglés", "Commande et protections contrôlées", "Essais de démarrage"] },
        { id: "arrosage", label: "Arrosage automatique", text: "Goutte-à-goutte pour les massifs, aspersion pour les grandes surfaces : réseaux enterrés ou en surface, programmables et pilotables à distance.", gets: ["Découpage en secteurs d’arrosage", "Programmation", "Pompe et réseau raccordés"] },
      ] },
      { id: "air", title: "Air", intro: "Renouveler, traiter, tempérer.", subs: [
        { id: "ventilation", label: "Ventilation (VMC) et traitement d’air", text: "La ventilation mécanique contrôlée (VMC) renouvelle l’air des locaux fermés. Nous partons des besoins du bâtiment, puis réglons les débits une fois le réseau posé.", gets: ["Étude des besoins", "Gaines et équipements installés", "Réglage et entretien"] },
        { id: "climatisation", label: "Climatisation (split, gainable, multi-split, VRV)", photo: "clim-g-levage", text: "Du split individuel au système à débit de réfrigérant variable (VRV) qui alimente plusieurs zones. Nous assurons aussi le dépannage : recherche de fuite, circuit frigorifique, coffret électrique associé.", gets: ["Choix du système selon les zones", "Installation, mise en service", "Entretien, diagnostic et réparation", "Climatiseurs Hitachi posés et entretenus"] },
      ] },
    ],
  },
];
export const allSubs = (e: Expertise) => e.groups.flatMap((g) => g.subs);

/* ───────── Méthode et prestations ───────── */
export const method = [
  { id: "etude", h: "Étude", d: "Visite du site, relevé de l’existant, besoins et contraintes d’exploitation.", out: "Un relevé et une liste de points à trancher" },
  { id: "conception", h: "Conception", d: "Architecture technique, dimensionnement, choix des équipements.", out: "Plans, schémas et notes de calcul" },
  { id: "installation", h: "Installation", d: "Pose, câblage, raccordement, repérage.", out: "Une installation repérée" },
  { id: "mise-en-service", h: "Mise en service", d: "Contrôles, mesures, essais de fonctionnement, corrections éventuelles.", out: "Des essais effectués et une prise en main" },
  { id: "maintenance", h: "Maintenance", d: "Contrôles périodiques, dépannage, améliorations.", out: "Un suivi écrit des interventions" },
];
export const services = [
  { id: "etudes-conseils", h: "Études & conseils", d: "Bilan de puissance, analyse des besoins, comparaison des solutions possibles avant d’engager un budget.", gets: "Des recommandations chiffrables par lot" },
  { id: "prestation-conception", h: "Conception", d: "Dimensionnement des installations, plans d’exécution, schémas unifilaires, choix et coordination des équipements.", gets: "Un dossier technique exploitable sur le chantier" },
  { id: "prestation-installation", h: "Installation", d: "Pose et raccordement des tableaux, chemins de câbles, luminaires, systèmes de sécurité, réseaux et équipements fluides.", gets: "Des circuits et des réseaux repérés" },
  { id: "prestation-mise-en-service", h: "Mise en service", d: "Mesures, réglages, essais de démarrage et de basculement, puis formation des utilisateurs.", gets: "Une installation essayée en votre présence" },
  { id: "maintenance-preventive", h: "Maintenance préventive", d: "Serrage, nettoyage, thermographie, essais des protections et des secours, selon un calendrier convenu.", gets: "Des visites planifiées et leur compte rendu" },
  { id: "maintenance-corrective", h: "Maintenance corrective", d: "Recherche de l’origine d’une panne, réparation ou remplacement du composant, puis contrôle du fonctionnement.", gets: "La cause expliquée, pas seulement la pièce changée" },
  { id: "renovation", h: "Rénovation & mise à niveau", d: "Reprise de tableaux anciens, remplacement d’équipements, rééquilibrage et sécurisation d’un réseau existant.", gets: "Un phasage compatible avec l’occupation du site" },
  { id: "contrats-maintenance", h: "Contrats de maintenance", d: "Un contrat annuel fixe la fréquence des visites, les équipements suivis et la façon de nous appeler en cas de panne.", gets: "Un calendrier de visites, un compte rendu à chaque passage" },
  { id: "suivi-travaux", h: "Suivi des travaux", d: "Coordination entre électricité, sécurité électronique et fluides, contrôle de l’avancement et des points d’arrêt.", gets: "Un interlocuteur unique pour les trois lots" },
];

/* ───────── Réalisations ───────── */
export type Lot = "courant-fort" | "courant-faible" | "fluides";
export interface Case { slug: string; lots: Lot[]; client?: string; kind: string; title: string; short: string; teaser: string; photo?: PhotoKey; tall?: PhotoKey }
export const cases: Case[] = [
  { slug: "projet-tanger", lots: ["courant-fort", "fluides"], client: "Projet de grande envergure, Tanger", kind: "Projet de grande envergure · Tanger", short: "Projet de grande envergure à Tanger", title: "Un grand projet à Tanger : électricité, eau, étanchéité et peinture", teaser: "Poste de transformation, distribution de 70 villas, contrôle HTA, pompage, réseau d’eau, étanchéité et peinture sur un même site.", photo: "tg-apres-2", tall: "tg-apres-1" },
  { slug: "coffrets-tanger", lots: ["courant-fort"], client: "Projet de grande envergure, Tanger", kind: "Tanger · Distribution des villas", short: "Tanger : coffrets de distribution de 70 villas", title: "70 villas, 44 coffrets de distribution contrôlés", teaser: "25 types de défauts relevés, connexions brûlées reprises, câblage remis en ordre et plan d’actions en quatre priorités.", photo: "tg-apres-3", tall: "tg-defaut-1" },
  { slug: "isolement-hta", lots: ["courant-fort"], client: "Projet de grande envergure, Tanger", kind: "Tanger · Moyenne tension, mesures", short: "Tanger : contrôle d’isolement HTA et transformateur 630 kVA", title: "Mesurer l’isolement d’une liaison HTA et d’un transformateur 630 kVA", teaser: "Mégohmmètre sous 5 000 et 10 000 V DC : trois phases conformes, dont une à surveiller, et un transformateur sain, le 7 novembre 2026.", photo: "hta-cellule", tall: "hta-l1" },
  { slug: "huiles-transformateurs", lots: ["courant-fort"], client: "Projet de grande envergure, Tanger", kind: "Tanger · Transformateurs, analyses", short: "Tanger : analyse des huiles de deux transformateurs 630 kVA", title: "Deux transformateurs 630 kVA, deux huiles analysées en laboratoire", teaser: "Prélèvements en bas de cuve le 21 novembre 2026 : rigidité, teneur en eau et acidité conformes, un niveau d’huile à surveiller.", photo: "huile-transfo-1", tall: "huile-prelevement" },
  { slug: "barry-callebaut", lots: ["courant-faible", "courant-fort"], client: "Barry Callebaut", kind: "Industrie · Incendie et vidéosurveillance", short: "Barry Callebaut : détection incendie et vidéosurveillance", title: "Détection incendie adressable et vidéosurveillance dans une usine en activité", teaser: "Centrale, détecteurs, déclencheurs, sirènes, éclairage de sécurité et caméras, posés entre les cuves et les tuyauteries.", photo: "bc-declencheur", tall: "bc-echelle" },
  { slug: "frdisi", lots: ["courant-faible"], client: "FRDISI · SUPTECH Santé", kind: "Enseignement · Précâblage et vidéosurveillance", short: "FRDISI et SUPTECH Santé : précâblage et vidéosurveillance", title: "Trois établissements câblés et placés sous vidéosurveillance", teaser: "Mohammedia, Essaouira et Fquih Ben Salah : baies, câblage certifié, caméras IP et formation des responsables.", photo: "fr-mosaique", tall: "fr-baie" },
  { slug: "poste-mt-bt", lots: ["courant-fort"], client: "Projet de grande envergure, Tanger", kind: "Tanger · Moyenne tension", short: "Tanger : poste de transformation MT/BT", title: "Équiper un poste de transformation, du transformateur aux cellules", teaser: "Mise en place du transformateur, montage des cellules et raccordements dans un local dédié.", photo: "poste-cellules", tall: "poste-raccordement" },
  { slug: "pompage-tanger", lots: ["fluides"], client: "Projet de grande envergure, Tanger", kind: "Tanger · Pompage", short: "Tanger : pompage et évacuation", title: "Remettre au sec un site traversé par les réseaux électriques", teaser: "Détection de niveau, commande, pompes submersibles et refoulement après de fortes pluies.", photo: "pompage-coffret-interieur" },
  { slug: "fuites-eau-tanger", lots: ["fluides"], client: "Projet de grande envergure, Tanger", kind: "Tanger · Réseau d’eau", short: "Tanger : deux fuites d’eau reprises", title: "Deux regards ouverts, deux fuites reprises", teaser: "Jonctions déposées, coudes et brides remontés, contrôle sans fuite apparente, le 16 décembre 2026.", photo: "hf-apres", tall: "hf-bride" },
  { slug: "diagnostic-electrique", lots: ["courant-fort"], client: "Projet de grande envergure, Tanger", kind: "Tanger · Diagnostic", short: "Tanger : diagnostic électrique", title: "Lire un réseau électrique avant d’y toucher", teaser: "Deux postes, un réseau enterré, des constats classés et un plan d’action proposé.", photo: "transformateur-poste", tall: "transformateur-poste" },
  { slug: "climatisation-gainable", lots: ["fluides"], kind: "Climatisation · Gainable", short: "Climatisation gainable en faux plafond", title: "Poser une unité gainable dans un faux plafond habillé de bois", teaser: "Unité préparée au sol, trappe ouverte sans abîmer l’habillage, levage, fixation et raccordement à deux.", photo: "clim-g-levage", tall: "clim-g-fixation" },
  { slug: "agma", lots: ["courant-faible"], client: "AGMA", kind: "Tertiaire · Maintenance incendie", short: "AGMA : détection incendie remise en service", title: "Une boucle de détection défaillante, un bâtiment de nouveau protégé", teaser: "Diagnostic de la boucle, câble remplacé, essais de chaque étage et remise en service.", photo: "ag-sirene" },
  { slug: "plateau-bureaux", lots: ["courant-fort", "courant-faible"], kind: "Tertiaire", short: "Plateau de bureaux", title: "Éclairer et protéger un plateau de bureaux", teaser: "Dalles LED encastrées et détection incendie, dans les bureaux et la salle de réunion.", photo: "bureaux-2", tall: "bureaux-3" },
  { slug: "climatisation", lots: ["fluides"], kind: "Août 2026 · Climatisation", short: "Climatisation : fuite et remise en service", title: "Deux pannes sous un même symptôme", teaser: "Une fuite frigorifique le premier jour, un défaut électrique le second.", photo: "clim-unites-exterieures" },
  { slug: "residentiel", lots: ["courant-fort"], client: "El Fath · DAB", kind: "Résidentiel", short: "Projet El Fath (Marrakech) et projet DAB", title: "Deux projets résidentiels : El Fath à Marrakech et DAB", teaser: "Projet El Fath sur Marrakech et projet DAB à Dar Bouazza." },
];

/* ───────── Références (liste validée avec le client) et matériel ───────── */
/** Références clients. logo : version blanche (fonds sombres) ; c : logo couleur (fonds clairs). */
export interface Ref { name: string; detail: string; logo?: string; c?: string; href?: string }
export const references: Ref[] = [
  { name: "Barry Callebaut", detail: "Détection incendie adressable et vidéosurveillance de l’usine", logo: "barry-callebaut.svg", c: "barry-callebaut.png", href: "/realisations/barry-callebaut/" },
  { name: "Afriquia Gaz", detail: "Vidéosurveillance de 10 centres emplisseurs à travers le Maroc, du siège et de la filiale National Gaz", c: "afriquia-gaz.png" },
  { name: "Western Union", detail: "122 agences équipées : vidéosurveillance et système d’alarme", c: "western-union.png" },
  { name: "Shell · Tadlagaz", detail: "Vidéosurveillance de la filiale Tadlagaz", c: "shell.png" },
  { name: "Ingelec", detail: "Vidéosurveillance de tous les entrepôts et du bâtiment de la direction générale", c: "ingelec.png" },
  { name: "AGMA Assurance", detail: "Maintenance de la détection incendie", logo: "agma.svg", c: "agma.png", href: "/realisations/agma/" },
  { name: "Université Mundiapolis", detail: "Pointeuses biométriques, tourniquets et vidéosurveillance", c: "mundiapolis.png" },
  { name: "FRDISI", detail: "Précâblage et vidéosurveillance, Mohammedia et Fqih Ben Salah", logo: "frdisi.png", c: "frdisi.png", href: "/realisations/frdisi/" },
  { name: "SUPTECH Santé", detail: "Précâblage et vidéosurveillance, Essaouira", logo: "suptech.png", c: "suptech.png", href: "/realisations/frdisi/" },
  { name: "Cash Plus", detail: "Vidéosurveillance des agences et remise à niveau de la détection d’intrusion", c: "cash-plus.png" },
  { name: "Deco Center", detail: "Bouskoura : groupes électrogènes, détection incendie, photovoltaïque, vidéosurveillance, intrusion et électricité clé en main", c: "deco-center.png" },
  { name: "SOMAS", detail: "Vidéosurveillance du site de Mohammedia", c: "somas.png" },
  { name: "Cochepa", detail: "Vidéosurveillance et détection d’intrusion", c: "cochepa.png" },
  { name: "Colorado", detail: "Détection incendie de l’usine de Dar Bouazza", c: "colorado.png" },
  { name: "Projet de grande envergure à Tanger", detail: "Poste de transformation, 70 villas, contrôle HTA, pompage, réseau d’eau, étanchéité et peinture", href: "/realisations/projet-tanger/" },
  { name: "Projet El Fath sur Marrakech", detail: "Résidentiel, Marrakech", href: "/realisations/residentiel/" },
  { name: "Projet DAB", detail: "Résidentiel, Dar Bouazza", href: "/realisations/residentiel/" },
];
/** Prestations déjà réalisées, par sous-service (id) : noms de clients de la liste ci-dessus. */
export const doneFor: Record<string, string[]> = {
  videosurveillance: ["Barry Callebaut", "Afriquia Gaz", "Western Union", "Shell · Tadlagaz", "Ingelec", "Cash Plus", "Université Mundiapolis", "FRDISI", "SOMAS", "Cochepa", "Deco Center"],
  intrusion: ["Western Union", "Cash Plus", "Cochepa", "Deco Center"],
  incendie: ["Barry Callebaut", "AGMA Assurance", "Colorado", "Deco Center"],
  "controle-acces": ["Université Mundiapolis"],
  cablage: ["FRDISI", "SUPTECH Santé"],
  secours: ["Deco Center"],
  diagnostic: ["Projet de grande envergure à Tanger"],
  tgbt: ["Projet de grande envergure à Tanger : 70 villas"],
  "postes-hta": ["Projet de grande envergure à Tanger"],
  pompage: ["Projet de grande envergure à Tanger"],
  domotique: ["Particuliers : automatismes de portes"],
};
export const brands: { name: string; use: string; logo?: string }[] = [
  { name: "Hikvision", use: "Vidéosurveillance", logo: "hikvision.svg" },
  { name: "Elkron", use: "Détection incendie et alarme" },
  { name: "Somfy", use: "Domotique", logo: "somfy.svg" },
  { name: "ZKTeco", use: "Serrures électroniques", logo: "zkteco.png" },
  { name: "IMOU", use: "Caméras", logo: "imou.png" },
  { name: "Nexans", use: "Câbles", logo: "nexans.svg" },
  { name: "Finsecur", use: "Centrales incendie adressables", logo: "finsecur.svg" },
  { name: "Hitachi", use: "Climatiseurs" },
];

/* ───────── Secteurs ───────── */
export const sectors = [
  { id: "residentiel", h: "Résidentiel et ensembles immobiliers", line: "Parties communes, logements, espaces extérieurs", q: ["Qui coupe et rétablit l’alimentation des parties communes ?", "La pression d’eau tient-elle au dernier étage ?", "Comment les visiteurs s’annoncent-ils ?"], refs: ["Projet El Fath sur Marrakech", "Projet DAB", "Projet de grande envergure à Tanger", "Particuliers"], s: "Une résidence en construction : tableaux des logements, interphonie, surpression et arrosage à coordonner avant la livraison.", l: ["courant-fort#tgbt", "courant-faible#controle-acces", "fluides#surpression"] },
  { id: "hotellerie", h: "Hôtellerie", line: "Des sites occupés jour et nuit", q: ["Quelles charges doivent rester alimentées en cas de coupure ?", "Peut-on entretenir la climatisation sans fermer d’étage ?", "Les alarmes arrivent-elles à la bonne personne, la nuit ?"], refs: [], s: "Un hôtel en exploitation : essais de basculement du secours et entretien des unités, planifiés zone par zone.", l: ["courant-fort#secours", "courant-faible#incendie", "fluides#climatisation"] },
  { id: "tertiaire", h: "Bureaux et tertiaire", line: "Confort, réseaux et sécurité des occupants", q: ["Le tableau a-t-il la réserve pour un nouvel aménagement ?", "Le câblage suit-il les cloisons ?", "La détection incendie couvre-t-elle chaque bureau ?"], refs: ["AGMA Assurance", "Deco Center"], s: "Un plateau réaménagé : éclairage, câblage et détection repris en même temps que le faux plafond.", l: ["courant-fort#eclairage", "courant-faible#cablage", "fluides#ventilation"] },
  { id: "industrie", h: "Industrie et locaux techniques", line: "Puissance, continuité, accès en hauteur", q: ["Quelle puissance reste disponible avant une extension ?", "Un défaut sur une machine arrête-t-il toute la ligne ?", "Les réseaux restent-ils accessibles pour la maintenance ?"], refs: ["Barry Callebaut", "Ingelec", "Cochepa", "Colorado"], s: "Un atelier qui s’étend : bilan de puissance, nouveaux départs et cheminements en hauteur.", l: ["courant-fort#protection", "courant-fort#diagnostic", "fluides#pompage"] },
  { id: "energie", h: "Énergie et stockage de gaz", line: "Sites sensibles, surveillés en continu", refs: ["Afriquia Gaz", "Shell · Tadlagaz", "SOMAS"], q: ["Les zones de stockage et de chargement sont-elles toutes couvertes ?", "Les images restent-elles lisibles la nuit et par mauvais temps ?", "Qui consulte les enregistrements, et depuis où ?"], s: "Des centres emplisseurs répartis dans le pays : un même standard de caméras et d’enregistrement d’un site à l’autre.", l: ["courant-faible#videosurveillance", "courant-faible#intrusion", "courant-faible#cablage"] },
  { id: "agences", h: "Réseaux d’agences", line: "Des dizaines de sites, un même standard", refs: ["Western Union", "Cash Plus"], q: ["Chaque agence est-elle équipée de la même façon ?", "L’alarme prévient-elle quelqu’un en dehors des heures d’ouverture ?", "Peut-on intervenir vite sur un site éloigné ?"], s: "Un réseau d’agences de transfert d’argent : caméras et alarme posées selon le même plan dans chaque point de vente.", l: ["courant-faible#videosurveillance", "courant-faible#intrusion", "courant-faible#controle-acces"] },
  { id: "enseignement", h: "Enseignement et recherche", line: "Campus, laboratoires, salles de cours", refs: ["Université Mundiapolis", "FRDISI", "SUPTECH Santé"], q: ["Qui entre dans quels bâtiments, et à quelle heure ?", "Le réseau suit-il l’ouverture de nouvelles salles ?", "Les couloirs, cours et accès sont-ils visibles depuis un poste central ?"], s: "Trois établissements équipés en même temps : baies, prises, caméras et formation des responsables.", l: ["courant-faible#controle-acces", "courant-faible#cablage", "courant-faible#videosurveillance"] },
];

/* ───────── Besoins (accueil → contact) ───────── */
export const needs = [
  { v: "neuf", h: "Un bâtiment neuf à équiper", d: "Bilan de puissance, plans et coordination des trois lots avant l’ouverture du chantier." },
  { v: "diagnostic", h: "Une installation qui pose problème", d: "Disjonctions, échauffements, armoires exposées : mesures sur place et rapport classé par priorité." },
  { v: "eau", h: "De l’eau dans un local technique", d: "Analyse des arrivées d’eau, pompage automatique et mise à distance des équipements électriques." },
  { v: "maintenance", h: "Une maintenance à planifier", d: "Calendrier de contrôles et compte rendu après chaque passage." },
];
