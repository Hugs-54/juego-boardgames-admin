// Contenu initial : reprend les pages qui existaient dans le code.
// Utilisé tant que rien n'est enregistré en base. Dès la première sauvegarde
// depuis l'admin, ces jeux sont copiés en base et deviennent modifiables.

import type {
  BubblesBlock,
  ContactBlock,
  Game,
  GalleryBlock,
  InfoBlock,
  PlaytestersBlock,
  ReviewsBlock,
  StatsBlock,
  TextImageBlock,
  TimelineBlock,
  Tone,
  VideoBlock,
} from "./types";

const SEED_DATE = "2026-01-01T00:00:00.000Z";

const info = (id: string): InfoBlock => ({ id, type: "info" });
const contact = (id: string): ContactBlock => ({
  id,
  type: "contact",
  title: "Nous contacter",
});
const bubbles = (
  id: string,
  tone: Tone,
  main: string,
  b: [string, string, string],
): BubblesBlock => ({ id, type: "bubbles", tone, main, bubbles: b });
const textImage = (
  id: string,
  tone: Tone,
  title: string,
  text: string,
  image?: { src: string; side: "left" | "right"; alt?: string },
): TextImageBlock => ({
  id,
  type: "textImage",
  tone,
  title,
  text,
  image: image?.src ?? "",
  imageAlt: image?.alt ?? "",
  imageSide: image?.side ?? "left",
});
const video = (id: string, tone: Tone, title: string, url: string): VideoBlock => ({
  id,
  type: "video",
  tone,
  title,
  url,
});
const reviews = (
  id: string,
  tone: Tone,
  items: ReviewsBlock["items"],
): ReviewsBlock => ({ id, type: "reviews", tone, title: "Avis", items });
const gallery = (id: string, tone: Tone, images: string[]): GalleryBlock => ({
  id,
  type: "gallery",
  tone,
  title: "Galerie",
  images,
});
const stats = (id: string, tone: Tone, items: StatsBlock["items"]): StatsBlock => ({
  id,
  type: "stats",
  tone,
  title: "Statistiques",
  items,
});
const timeline = (
  id: string,
  tone: Tone,
  steps: TimelineBlock["steps"],
): TimelineBlock => ({ id, type: "timeline", tone, title: "Chronologie", steps });
const playtesters = (
  id: string,
  tone: Tone,
  names: string[],
): PlaytestersBlock => ({ id, type: "playtesters", tone, names: names.join("\n") });

const jurassicIslas: Game = {
  id: "jurassic-islas",
  slug: "jurassic-islas",
  published: true,
  featured: false,
  status: "finished",
  name: "Jurassic Islas",
  titleLine1: "Jurassic",
  titleLine2: "Islas",
  titleSize: "auto",
  logo: "/Jurassic_Islas_Logo.png",
  description:
    "L'extravagant et riche PDG Julian Hugont, vous fait lègue d’un archipel d’îles au large du Costa Rica. Il compte sur vous pour construire, malgré toutes les difficultés, un parc de dinosaures. Dépêchez-vous de construire les plus beaux bâtiments et d’introduire les plus féroces des dinosaures afin d’accueillir le plus de visiteurs. Attention, les autres héritiers ne vous laisseront pas faire…",
  authors: ["Julien", "Hugo"],
  dates: "2020 – 2022",
  players: "2-6",
  age: "7+",
  time: "30'",
  updatedAt: SEED_DATE,
  blocks: [
    info("ji-info"),
    bubbles("ji-bubbles", "white", "Dinosaure", ["Famille", "Gestion", "Stratégie"]),
    textImage(
      "ji-construisez",
      "white",
      "Construisez",
      "Obtenez une île, choisissez bien car certaines pourraient se révéler dangereuses ! Récupérez des bâtiments et des dinosaures parmi une selection de presque 60 cartes uniques. Construisez les bâtiments et les dinosaures selon votre stratégie, car attention aux attaques de vos adversaires. Soyez le plus rapide et obtenez une inauguration digne de ce nom, mais retenez bien, c'est le parc avec le plus de visiteurs qui l'emporte !",
      { src: "/cartesBatDinos.png", side: "left" },
    ),
    textImage(
      "ji-attaquez",
      "green",
      "Attaquez",
      "Ne laissez pas vos adversaires ouvrir le parc avant vous, attaquez pendant qu'il en est encore temps ! Munissez-vous des cartes Domination pour faire la différence. Ces cartes seront dévastatrices sur un parc non préparé. N'oubliez pas de vous protéger avec certains bâtiments et des cartes Domination Défense.",
      { src: "/cartesDominations.png", side: "right" },
    ),
    video(
      "ji-video",
      "white",
      "Présentation vidéo",
      "https://www.youtube.com/embed/GqiO7WTwzFE",
    ),
    reviews("ji-reviews", "green", [
      {
        name: "Théa F.",
        date: "Mai 2026",
        text: "Concept très sympathique, excellent jeu, original et prenant. L'univers Jurassic Park est super bien retranscrit !",
      },
      {
        name: "Gaëlle L.C.",
        date: "Mai 2026",
        text: "Un jeu qui se joue et se rejoue sans modération. Les parties ne sont jamais les mêmes. Il est parfait pour toute la famille. J'adore le concept, je ne suis jamais déçue et je m'amuse toujours !",
      },
      {
        name: "Mathis T.",
        date: "Mai 2026",
        text: "J'ai eu l'opportunité de découvrir et de jouer à Jurassic Islas, et autant vous dire que j'ai directement accroché. Le jeu est à la fois fun, facile à prendre en main tout en étant stratégique. Le panel de cartes permet de tester différentes stratégies d'une partie à l'autre ce qui ne rend pas le jeu redondant. Je le recommande fortement !",
      },
      {
        name: "Lauryn L.",
        date: "Mai 2026",
        text: "Jeu de cartes qui mêle stratégie, compétition et attaque autour de son parc de Dinausore : on ne s'ennuie pas !",
      },
    ]),
    textImage(
      "ji-statut",
      "white",
      "Statut",
      "Après deux ans de développement, plusieurs versions du jeu et des heures de playtest et d'équilibrage, le jeu s'offre enfin un prototype final ; une version stable, équilibrée et surtout amusante. Le jeu a pu être envoyé à divers maisons d'éditions mais n'a pas trouvé preneur. Ce n'est pas grave, Jurassic Islas est notre premier jeu, il nous a appris beaucoup de choses sur le développement d'un jeu et a conforté notre passion pour la création de jeux de société !",
    ),
    stats("ji-stats", "green", [
      { value: "60", label: "cartes uniques" },
      { value: "+100", label: "parties jouées" },
      { value: "230", label: "cartes" },
    ]),
    timeline("ji-timeline", "white", [
      { label: "Premières idées", date: "Juillet 2020" },
      { label: "Premier prototype", date: "Novembre 2020" },
      { label: "Prototype final", date: "Juillet 2021" },
      { label: "Soumission aux ME", date: "Octobre 2022" },
    ]),
    contact("ji-contact"),
  ],
};

const ultimeVictime: Game = {
  id: "ultime-victime",
  slug: "ultime-victime",
  published: true,
  featured: false,
  status: "finished",
  name: "Ultime Victime",
  titleLine1: "Ultime",
  titleLine2: "Victime",
  titleSize: "auto",
  logo: "/logo_ultime_victime.png",
  description:
    "Bienvenue à Bad-Horror City, dans la ville la plus dangereuse du monde, où s’affrontent les plus grands tueurs du cinéma d’horreur dans une course à l’ultime victime. En effet il ne reste plus qu’une seule et Ultime victime à Bad-Horror City ! Mais le chemin pour l’atteindre ne sera pas facile ! Chaque grand tueur devra avancer prudemment vers l’ultime Victime et devra être encore plus horrible avec ses adversaires pour y arriver !",
  authors: ["Julien"],
  dates: "2023 – 2026",
  players: "4-8",
  age: "12+",
  time: "60'",
  updatedAt: SEED_DATE,
  blocks: [
    info("uv-info"),
    bubbles("uv-bubbles", "white", "Ambiance", [
      "Films d'horreur",
      "Gages",
      "Mauvaise chance",
    ]),
    textImage(
      "uv-principe",
      "green",
      "Principe",
      "Ultime Victime est un jeu où chaque joueur choisit méticuleusement la carte qui le fera avancer sur un plateau semé d’embuche et qui lui permettra de faire souffrir ses adversaires en même temps. Chaque carte infligera une contrainte à un joueur adverse basé sur les pires tortures de films d’horreur ! Par exemple, la carte « Chucky » vous obligera à la vulgarité lorsque vous parlerez, ou la carte « Annabelle » vous imposera un sourire diabolique ! Attention si vous ne respectez pas la contrainte, vous reculerez et vous vous éloignerez de l’Ultime Victime !",
      { src: "/cartes_perso_ultime_victime.png", side: "left" },
    ),
    video(
      "uv-video",
      "white",
      "Présentation vidéo",
      "https://www.youtube.com/embed/qXRkFcLCAmM",
    ),
    textImage(
      "uv-ref",
      "white",
      "T'as pas la ref ?",
      "Ultime Victime s'adresse autant aux amateurs du genre qu'aux plus peureux ! Pas besoin d'avoir vu les films pour y jouer. D'ailleurs, vous avez besoin de comprendre le lien entre une carte et son film ? Vous ne connaissez pas le film cité ? Pas de panique !\nUltime Victime propose également des cartes supplémentaires pour ceux qui aiment et connaissent l'univers du cinéma d'horreur.",
    ),
    textImage(
      "uv-ref-carte",
      "white",
      "",
      "Scannez le QR-code de la carte « T'as pas la ref ? » pour découvrir les bandes annonces ou extraits faisant référence aux effets que vous ferez subir aux autres joueurs.\nT'as pas la ref est disponible [ici](https://qrco.de/ultimevictime)",
      { src: "/carte_ultimevictime_tapaslaref.png", side: "right" },
    ),
    textImage(
      "uv-infos",
      "green",
      "Informations",
      "Contenu : 71 cartes de jeu, 3 cartes Ultime Victime, 1 carte “T'as pas la ref ?”, une règle du jeu, 1 plateau de jeu, 8 pions, et 1 cimetière.\nAccessoires effrayants et musique inquiétante sont recommandés.",
    ),
    reviews("uv-reviews", "white", [
      {
        name: "Théa F.",
        date: "Mai 2026",
        text: "Superbe jeu d'ambiance entre amis ou en famille ! Immersif et innovant. De belles références horrifiques.",
      },
      {
        name: "Gaëlle L.C.",
        date: "Mai 2026",
        text: "Si vous voulez passer une bonne soirée, avec un soupçon de frisson, c'est le jeu d'ambiance qu'il vous faut. Il y a de quoi voir vos amis comme jamais vous n'auriez pu les imaginer. Je recommande à 100%",
      },
      {
        name: "Romane N.",
        date: "Mai 2026",
        text: "Super concept, Ultime Victime est hyper prenant et met direct une bonne ambiance dès les premières minutes. Les parties sont fun, fluides et donnent vraiment envie de rejouer encore et encore.",
      },
      {
        name: "Julie B.",
        date: "Mai 2026",
        text: "Véritable jeu d'ambiance où l'on progresse avec des contraintes qui font peur mais aussi rire. On s'amuse tout en révisant ses classiques !",
      },
      {
        name: "Lauryn L.",
        date: "Mai 2026",
        text: "Un jeu d'ambiance qui réunit aussi bien les amateurs de frissons que les plus peureux autour de la table ! J'ai beaucoup apprécié que le jeu reste tout à fait compréhensible même si on a vu aucun film d'horreur.",
      },
    ]),
    gallery("uv-gallery", "green", [
      "/boite_de_jeu_UV.png",
      "/regles_du_jeu_UV.png",
      "/anatomie_dune_carte_UV.png",
      "/plateau_de_jeu_UV.png",
    ]),
    textImage(
      "uv-statut",
      "white",
      "Statut",
      "Ultime Victime est finalisé ! Depuis décembre 2022, et quelques différentes versions avec de nombreux tests, retouches et ajustements, Ultime Victime est prêt à être proposé à l'édition. Illustrateurs ou éditeurs, n'hésitez pas à nous contacter si ce projet vous intéresse ou s'il vous effraie profondément !",
    ),
    stats("uv-stats", "green", [
      { value: "46", label: "Façons de souffrir" },
      { value: "1", label: "Extension déjà disponible" },
      { value: "8", label: "armes différentes" },
    ]),
    timeline("uv-timeline", "white", [
      { label: "Idée du projet", date: "Décembre 2022" },
      { label: "1er prototype", date: "Mars 2023" },
      { label: "4ème prototype validé", date: "Décembre 2025" },
      { label: "Jeu finalisé et disponible à l'édition", date: "Avril 2026" },
    ]),
    contact("uv-contact"),
  ],
};

const palf: Game = {
  id: "palf",
  slug: "passionnement-a-la-folie",
  published: true,
  featured: true,
  status: "finished",
  name: "Passionnément, à la folie",
  titleLine1: "Passionnément",
  titleLine2: "à la folie",
  titleSize: "auto",
  logo: "/logo_palf.png",
  description:
    "Rose, la fleuriste du village, acceptera un rendez-vous amoureux au jardinier qui réalisera le plus beau bouquet de fleurs. Mais la tâche ne sera pas évidente, tous les jardiniers devront partager le même jardin, alors attention au coup fourré.",
  authors: ["Hugo"],
  dates: "2025 – 2026",
  players: "2-5",
  age: "10+",
  time: "15'",
  updatedAt: SEED_DATE,
  blocks: [
    info("palf-info"),
    bubbles("palf-bubbles", "white", "Recouvrement partiel", [
      "Anticipation",
      "Fleurs",
      "Observation",
    ]),
    textImage(
      "palf-recouvrement",
      "white",
      "Recouvrement partiel",
      "La force du jeu réside dans sa mécanique de recouvrement partiel de tuile. Pour reconstituer une fleur, recouvrez judicieusement les tuiles pour assembler les morceaux de fleurs entre eux. Cette mécanique offre une grande possibilité de placement et de recouvrement, beaucoup de réflexion, des stratégies de pose variés, de la satisfaction et de la rejouabilité.",
      { src: "/PALF_superposition_exemple.png", side: "left" },
    ),
    textImage(
      "palf-cueillir",
      "green",
      "Cueillir",
      "Cueillez les plus belles fleurs pour amasser le plus de points possible. Utilisez les insectes, ils seront vos meilleurs amis ! Mais évitez les mauvaises herbes, ou sinon c'est la défaite...",
      { src: "/insectes_palf.png", side: "right" },
    ),
    video(
      "palf-video",
      "white",
      "Présentation vidéo",
      "https://www.youtube.com/embed/ElS09r4Y2_4",
    ),
    reviews("palf-reviews", "green", [
      {
        name: "Lauryn L.",
        date: "Avril 2026",
        text: "Un jeu de stratégie au thème coloré et fleuri, qui plait autant au petit qu'au grand. Il se joue aussi bien à 2 joueurs qu'à plusieurs !",
      },
      {
        name: "Gaëlle L.C.",
        date: "Mai 2026",
        text: "Un jeu que j'adore avec un thème qui colle parfaitement à son titre. Des parties passionnément à la folie ? Cela dépendra surtout de vos adversaires !",
      },
      {
        name: "Froc",
        date: "Mai 2026",
        text: "Jeu plus stratégique qu'il n'y paraît, parfait à jouer entre amis, surtout si on aime bien s'embêter un peu. Chaque partie est différente, vous aurez tout de suite envie d'en recommencer une autre !",
      },
      {
        name: "Jordan E.",
        date: "Mai 2026",
        text: "Jeu plus stratégique que le design laisse croire, un jeu qui n'est pas passif parce que tu peux venir gêner les autres. En somme, tout ce qu'on demande à un jeu entre amis ! Interaction et rejouabilité",
      },
      {
        name: "Aurélien T.",
        date: "Mai 2026",
        text: 'Le jeu a un petit côté domino qui est intéressant, les "missions" personnelles donnent une perspective agréable au jeu, tout en devant cueillir ses fleurs face à ses concurrents jardiniers (amateurs !)',
      },
      {
        name: "Louis J.",
        date: "Juin 2026",
        text: "Jeu original qui est simple à prendre en main. Le gros plus du jeu c'est ses modificateurs de partie, on peut les manipuler de façon à ce qu'une partie ne ressemble pas à une autre ! De plus les missions de début de partie sont parfaitement équilibrés, n'importe qui peut gagner s'il trouve la bonne stratégie ! Je recommande fortement.",
      },
    ]),
    gallery("palf-gallery", "white", [
      "/PALF_photo1.jpg",
      "/PALF_photo2.jpg",
      "/PALF-Bouquet-complet.png",
      "/PALF_mise-en-place.png",
      "/PALF-Fleur-Joker.png",
      "/insectes_palf.png",
    ]),
    textImage(
      "palf-statut",
      "green",
      "Statut",
      "Le jeu est prêt à être soumis aux maisons d'éditions.",
    ),
    stats("palf-stats", "white", [
      { value: "100", label: "variations de parties" },
      { value: "20", label: "missions uniques" },
      { value: "66", label: "cartes" },
    ]),
    timeline("palf-timeline", "green", [
      { label: "Premières idées", date: "Juin 2025" },
      { label: "Premiers tests", date: "Juillet 2025" },
      { label: "Version stable", date: "Décembre 2025" },
      { label: "Version améliorée", date: "Avril 2026" },
      { label: "Version terminée", date: "Juin 2026" },
      { label: "Soumissions ME", date: "Août 2026" },
    ]),
    playtesters("palf-playtesters", "white", [
      "Lauryn",
      "Julien",
      "Gaëlle",
      "Brigitte",
      "Jordan",
      "Axelle",
      "Aurélien",
      "Louis",
      "Laure",
      "Christophe",
      "Emmanuelle",
      "Jean-Luc",
      "Marine",
      "Eva",
      "Manon",
      "Sixtine",
      "Lucie",
      "Alicia",
      "Sabine",
      "Ernestine",
      "Gérard",
    ]),
    contact("palf-contact"),
  ],
};

const poissonPourri: Game = {
  id: "poisson-pourri",
  slug: "poisson-pourri",
  published: true,
  featured: false,
  status: "prototype",
  name: "Poisson pourri",
  titleLine1: "Poisson",
  titleLine2: "pourri",
  titleSize: "auto",
  logo: "/logo_poisson-pourri.png",
  description:
    "Pour votre ragoût de ce soir vous cherchez à obtenir les plus beaux poissons frais. Mais le vendeur est sournois, il ne vous dit pas à l'avance si le poisson est frais ou pourri. C'est une fois acheté que vous verrez la bonne ou mauvaise surprise. A vous de prendre le risque !",
  authors: ["Hugo"],
  dates: "2026 – 20XX",
  players: "3-6",
  age: "12+",
  time: "20'",
  updatedAt: SEED_DATE,
  blocks: [
    info("pp-info"),
    bubbles("pp-bubbles", "white", "Enchère", [
      "Bluff",
      "Prise de risque",
      "Retournement de situation",
    ]),
    textImage(
      "pp-enchere",
      "green",
      "Enchère risquée",
      "Enchérissez pour récupérer le poisson mis en vente... mais attention ! Un seul joueur connaît sa vraie nature, frais ou pourri. Ce joueur vous mènera-t-il vers un piège ou vers une course d'enchères effrénée ?",
      { src: "/Concept_PP.png", side: "left" },
    ),
    textImage(
      "pp-piece",
      "white",
      "Pièce double face",
      "Toutes les pièces possèdent une valeur différente sur leurs deux faces. Elles seront retournées plusieurs fois par partie, sans que vous l'ayez décidé... Une petite pièce peut rapidement devenir une grosse pièce, alors réfléchissez bien à ce que vous jouez !",
      { src: "/PP-piece_exemple.png", side: "right" },
    ),
    textImage(
      "pp-special",
      "green",
      "Poisson spécial",
      "Certains poissons sont spéciaux, ils accordent un effet unique puissant qui peut renverser le cours de la partie ! Attention, ils ne rapportent pas de points…",
      { src: "/Poisson_special_exemple.png", side: "left" },
    ),
    timeline("pp-timeline", "white", [
      { label: "Premières idées", date: "Juin 2026" },
      { label: "Tests et équilibrage", date: "Juillet 2026" },
    ]),
    contact("pp-contact"),
  ],
};

const cowboys: Game = {
  id: "golden-nuggets",
  slug: "cowboys-golden-nuggets",
  published: true,
  featured: false,
  status: "prototype",
  name: "Cowboys et les Golden Nuggets",
  titleLine1: "Cowboys et les",
  titleLine2: "Golden Nuggets",
  titleSize: "auto",
  logo: "/cowboys_logo.png",
  description:
    "Bienvenu au far West lors de la conquête de l'or. Là où chaque cowboy a espoir de faire fortune en trouvant les plus grosses pépites d'or. Trouver ces fameuses golden nuggets ne suffira pas, il faudra également les acheminer en toute sécurité jusqu'à votre",
  authors: ["Julien"],
  dates: "2026 – 20XX",
  players: "2-6",
  age: "7+",
  time: "45'",
  updatedAt: SEED_DATE,
  blocks: [
    info("cgn-info"),
    textImage(
      "cgn-westen",
      "white",
      "Découvrez le Far West",
      "Révélez une nouvelle tuile et placez-la afin de vous favoriser votre conquête de l'Ouest. Déplacez vous avec votre diligence à la recherche de mines d'or et de matériel pour votre conquête.",
      { src: "/CGN_saloon.png", side: "left" },
    ),
    textImage(
      "cgn-nuggets",
      "green",
      "Sécurisez vos golden nuggets",
      "Transportez vos trouvailles en train jusqu'à votre planque grâce aux chemins de fer que vous aurez construit. Veillez à ne pas vous faire voler mais ne vous empêchez pas de partir à l'assaut des convois des autres cowboys.",
      { src: "/CGN_rails.png", side: "right" },
    ),
    textImage(
      "cgn-statut",
      "white",
      "Statut",
      "Cowboys et les Golden Nuggets est en première phase d'élaboration et réalisera ses premiers tests d'équilibrage.",
    ),
    contact("cgn-contact"),
  ],
};

// Jeux qui étaient masqués dans le code (pages commentées) : repris en brouillon.
const totem: Game = {
  id: "totem",
  slug: "totem",
  published: false,
  featured: false,
  status: "prototype",
  name: "Totem",
  titleLine1: "Totem",
  titleLine2: "",
  titleSize: "auto",
  logo: "/totem_logo.png",
  description:
    "Les clans de l'Ouest se sont rassemblés pour élire le clan qui dirigera la région. Le totem déterminera qui aura réussit à dépasser les autres.",
  authors: ["Hugo"],
  dates: "2026 – 20XX",
  players: "2-6",
  age: "7+",
  time: "15'",
  updatedAt: SEED_DATE,
  blocks: [
    info("totem-info"),
    textImage(
      "totem-principe",
      "green",
      "Totem",
      "Dans ce jeu physique, ajoutez ou déplacez les briques du totem pour les placer à votre avantage. Attention, tout peut basculer en votre défaveur très vite...",
    ),
    textImage(
      "totem-statut",
      "white",
      "Statut",
      "En phase de prototypage, tests et équilibrages.",
    ),
    contact("totem-contact"),
  ],
};

const monsterSnacks: Game = {
  id: "monster-snacks",
  slug: "monster-snacks",
  published: false,
  featured: false,
  status: "prototype",
  name: "Monster Snacks",
  titleLine1: "Monster",
  titleLine2: "Snacks",
  titleSize: "auto",
  logo: "/Logo_MonsterSnacks.png",
  description:
    "Incarner un monstre à l'appétit immense, pour vous rassassier récoltez les snacks les plus savoureux du distributeur. Attention, vous devrez faire preuve d'observation et de stratégie pour les récupérer.",
  authors: ["Hugo"],
  dates: "2026 – 20XX",
  players: "2-4",
  age: "10+",
  time: "30'",
  updatedAt: SEED_DATE,
  blocks: [
    info("ms-info"),
    textImage(
      "ms-statut",
      "white",
      "Statut",
      "Les premiers tests et l'élaboration des visuels sont en cours.",
    ),
    contact("ms-contact"),
  ],
};

export const seedGames: Game[] = [
  jurassicIslas,
  ultimeVictime,
  palf,
  poissonPourri,
  cowboys,
  totem,
  monsterSnacks,
];
