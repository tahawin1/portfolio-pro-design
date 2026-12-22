export const BRAND = {
  name: "MedStudio",
  owner: "Mohamed Nassik & Najah Taha",
  designer: "Mohamed Nassik",
  developer: "Najah Taha",
  developerSite: "https://www.najahweb.ma",
  city: "Casablanca",
  country: "Maroc",
  tagline: "Infographiste & développeur web",
  phoneDesign: "+212 675 33 73 18",
  phoneDev: "+212 663 39 40 14",
  whatsapp: "212663394014",
  email: "contact@hdesign.ma",
};

export const NAV_LINKS = [
  { label: "Accueil", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "À propos", to: "/a-propos" },
  { label: "Contact", to: "/contact" },
] as const;

export const STATS = [
  { value: "10", label: "ans d'expérience" },
  { value: "2", label: "experts, un seul projet" },
  { value: "100+", label: "projets livrés" },
  { value: "48h", label: "premiers visuels" },
];

export type ServiceCategory = "Identité visuelle" | "Impression" | "Site web";

export type Service = {
  slug: string;
  category: ServiceCategory;
  title: string;
  short: string;
  image: string;
  description: string;
  features: string[];
  deliverables: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "identite-visuelle",
    category: "Identité visuelle",
    title: "Identité visuelle",
    short: "Logo, charte graphique et image de marque stratégique, de la conception au suivi.",
    image: "https://hdesign.ma/style/images/art/Identit%C3%A9-de-Marque.jpg",
    description:
      "Une marque forte se reconnaît en un coup d'œil. Je conçois des identités visuelles cohérentes — logo, palette, typographie, ton — qui traduisent votre positionnement et restent lisibles sur tous vos supports, du print au digital.",
    features: [
      "Recherche de positionnement et benchmark concurrentiel",
      "Création de logo et déclinaisons (couleur, monochrome, favicon)",
      "Charte graphique complète (couleurs, typographies, usages)",
      "Déclinaison sur les supports de communication existants",
      "Accompagnement dans la durée pour garder une image cohérente",
    ],
    deliverables: ["Logo & déclinaisons", "Charte graphique (PDF)", "Fichiers sources", "Guide d'usage"],
  },
  {
    slug: "design-web",
    category: "Site web",
    title: "Design web & développement",
    short: "Sites vitrines, e-commerce et applications sur mesure : rapides, responsives, référencés.",
    image: "https://hdesign.ma/style/images/art/Design%20Web.jpg",
    description:
      "Un site qui charge vite, s'affiche parfaitement sur mobile et donne envie de rester. Je m'occupe de la conception graphique et du développement, pour un site qui vous ressemble et qui convertit vos visiteurs en clients.",
    features: [
      "Site vitrine, e-commerce ou plateforme sur mesure",
      "Design responsive pensé mobile-first",
      "Développement front-end moderne et performant",
      "Bonnes pratiques SEO dès la conception",
      "Formation à la prise en main et maintenance possible",
    ],
    deliverables: ["Maquettes", "Site en ligne", "Accès administrateur", "Documentation"],
  },
  {
    slug: "print-packaging",
    category: "Impression",
    title: "Print & packaging",
    short: "Affiches, brochures, catalogues, étiquettes et packaging prêts pour l'impression.",
    image: "https://hdesign.ma/style/images/art/Print%20Design.jpg",
    description:
      "Du flyer événementiel au packaging de série, chaque support imprimé est préparé avec un fichier propre, aux bonnes normes d'impression, prêt à partir chez votre imprimeur — ou nous nous occupons du suivi de fabrication pour vous.",
    features: [
      "Affiches, flyers, brochures et catalogues",
      "Packaging et étiquettes pour produits alimentaires et cosmétiques",
      "Cartes de visite et supports corporate",
      "Panneaux publicitaires et habillage événementiel",
      "Suivi de fabrication avec vos imprimeurs",
    ],
    deliverables: ["Fichiers prêts à imprimer", "Bon à tirer", "Suivi de fabrication"],
  },
];

export type StoryImage = { src: string; alt: string; w: number; h: number; title?: string; caption?: string };

export type ProjectStory = {
  client: string;
  sector: string;
  place: string;
  services: string[];
  tagline: string;
  /** Headline of the "Le projet" section. "\n" makes a line break. */
  heading: string;
  intro: string[];
  facts: { value: string; label: string }[];
  chapters: {
    eyebrow: string;
    title: string;
    text: string;
    layout: "duo" | "wide" | "trio";
    images: StoryImage[];
  }[];
};

export type Project = {
  slug: string;
  /** Optional full case study. When present the project page shows the long-form "dossier". */
  story?: ProjectStory;
  name: string;
  category: ServiceCategory;
  text: string;
  description: string;
  highlights: string[];
  cover: string;
  gallery: string[];
  /** Live address of a website project. */
  url?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "volt",
    name: "VOLT.",
    category: "Impression",
    text: "Distributeur de nutrition sportive pour salles de fitness : visuels de campagne et brochure commerciale.",
    description:
      "VOLT. est une machine de nutrition de précision pour les salles de sport : des boissons dosées au milligramme, accessibles par abonnement. Un univers visuel électrique (noir, rouge, violet) et un dossier commercial pensés pour convaincre les clubs.",
    highlights: ["Visuels de campagne", "Brochure commerciale", "Mise en page print", "Mockups de présentation"],
    cover: "/projects/volt/machine-neon.jpg",
    gallery: [
      "/projects/volt/campagne-athlete.jpg",
      "/projects/volt/machine-violet.jpg",
      "/projects/volt/brochure-couverture.jpg",
      "/projects/volt/brochure-depliant.jpg",
    ],
    story: {
      client: "VOLT.",
      sector: "Fitness & nutrition sportive",
      place: "Lausanne, Suisse",
      services: ["Visuels de campagne", "Brochure commerciale", "Mise en page print", "Mockups de présentation"],
      tagline: "Boostez votre énergie. Révélez votre plein potentiel.",
      heading: "Redéfinir\nl'hydratation en salle.",
      intro: [
        "Dans les salles de sport, tout a évolué : les machines, les applications, les suivis. Sauf l'hydratation, restée figée dans le passé : trop de sucre, des déchets plastiques, aucune précision.",
        "VOLT. répond avec un distributeur de nutrition de haute précision, fraîche et dosée au milligramme. Pour les membres, une nutrition qui maximise chaque séance. Pour le club, un centre de profit automatisé.",
        "Mon travail : donner à cette promesse un univers visuel puissant et un dossier commercial clair, capable de convaincre un gérant de salle en quelques pages.",
      ],
      facts: [
        { value: "4", label: "formules : Strong, Drain, Energy, Ionic" },
        { value: "64", label: "membres pour atteindre l'équilibre" },
        { value: "9,90 CHF", label: "abonnement membre par mois" },
      ],
      chapters: [
        {
          eyebrow: "01 · L'univers",
          title: "Une marque électrique, pensée pour la salle.",
          text: "Noir profond, rouge vif, reflets violets et fruits givrés : l'identité VOLT. se reconnaît au premier regard. La machine devient le héros, sur fond de fumée et de lumière néon, dans un décor de salle de sport.",
          layout: "duo",
          images: [
            { src: "/projects/volt/machine-violet.jpg", alt: "Distributeur VOLT. sur fond violet, entouré de glaçons et de myrtilles", w: 895, h: 1200, title: "La machine", caption: "Fruits rouges, glaçons et fumée violette autour du distributeur." },
            { src: "/projects/volt/campagne-athlete.jpg", alt: "Athlète à l'effort avec un kettlebell devant l'affiche VOLT.", w: 895, h: 1200, title: "La campagne", caption: "« Boostez votre énergie. Révélez votre plein potentiel. »" },
          ],
        },
        {
          eyebrow: "02 · En situation",
          title: "La machine, dans son décor.",
          text: "Un visuel large pour présenter le distributeur en pleine lumière : écran tactile, façade aux couleurs de la marque et enseigne VOLT. en néon.",
          layout: "wide",
          images: [
            { src: "/projects/volt/machine-neon.jpg", alt: "Distributeur VOLT. devant des logos V lumineux et des fruits en suspension", w: 1280, h: 714, title: "Mise en scène néon" },
          ],
        },
        {
          eyebrow: "03 · La brochure",
          title: "Un dossier pour convaincre les clubs.",
          text: "Couverture sobre, rubans rouges en mouvement et promesse claire : « Redéfinissez l'expérience d'hydratation de vos membres ». À l'intérieur, la machine, les produits et le modèle économique.",
          layout: "wide",
          images: [
            { src: "/projects/volt/brochure-couverture.jpg", alt: "Couverture de la brochure VOLT. en mockup", w: 1280, h: 960, title: "Couverture", caption: "Performance, technologie et santé au cœur de votre club." },
            { src: "/projects/volt/brochure-depliant.jpg", alt: "Dépliant VOLT. ouvert avec les pages intérieures", w: 1280, h: 852, title: "Le dépliant ouvert", caption: "Présentation de la machine, des produits, des prix et de la rentabilité." },
          ],
        },
        {
          eyebrow: "04 · Les pages",
          title: "Histoire, produits, offre.",
          text: "Trois pages clés, avec la même signature graphique : bandes diagonales rouges, fond sombre, titres francs. Touchez une page pour la lire en grand.",
          layout: "trio",
          images: [
            { src: "/projects/volt/brochure-histoire.jpg", alt: "Page Notre histoire : l'ambition VOLT.", w: 1280, h: 932, title: "Notre histoire", caption: "De Lausanne à la performance : le constat et la mission de VOLT." },
            { src: "/projects/volt/brochure-produits.jpg", alt: "Page Nos produits VOLT.", w: 1280, h: 916, title: "Nos produits", caption: "Volt Strong, Drain, Energy et Ionic, avec leurs dosages." },
            { src: "/projects/volt/brochure-offre.jpg", alt: "Page Notre offre VOLT.", w: 1280, h: 916, title: "Notre offre", caption: "Le point d'équilibre à 64 membres et la performance financière." },
          ],
        },
      ],
    },
  },
  {
    slug: "eclats-de-reves",
    name: "Éclats de Rêves",
    category: "Impression",
    text: "Chocolatier à Casablanca : catalogues 2023 et 2024, couvertures et pages produits.",
    description:
      "Éclats de Rêves est un chocolatier de Casablanca dont les plateaux, coupes et coffrets se choisissent sur catalogue. Deux éditions (2023 et 2024) mises en page pour donner envie d'offrir : couvertures soignées, collections mises en scène et pages produits claires.",
    highlights: ["Catalogues 2023 & 2024", "Couvertures", "Pages produits", "Mockups de présentation"],
    cover: "/projects/eclats/couverture-2024-verte.jpg",
    gallery: [
      "/projects/eclats/couverture-2024-noire-chocolats.jpg",
      "/projects/eclats/couverture-2023-chocolat.jpg",
      "/projects/eclats/collection-emeraude.jpg",
      "/projects/eclats/collection-rubis.jpg",
    ],
    story: {
      client: "Éclats de Rêves",
      sector: "Chocolaterie & coffrets cadeaux",
      place: "Casablanca, Maroc",
      services: ["Catalogues 2023 & 2024", "Couvertures", "Mise en page produits", "Mockups de présentation"],
      tagline: "Des catalogues de chocolatier, à feuilleter comme un écrin.",
      heading: "Un catalogue\ndigne des chocolats.",
      intro: [
        "Éclats de Rêves est un chocolatier de Casablanca. Ses plateaux, coupes et coffrets de chocolats se choisissent sur catalogue : chaque modèle est numéroté, avec son poids et son prix en dirhams.",
        "L'enjeu : faire d'un catalogue de produits un bel objet. Les plateaux, verts, dorés ou nacrés, devaient respirer, rester faciles à comparer et donner envie d'offrir.",
        "Mon travail : la mise en page des catalogues 2023 et 2024, des couvertures aux pages produits, et leur présentation en mockups.",
      ],
      facts: [
        { value: "2", label: "éditions du catalogue : 2023 et 2024" },
        { value: "20+", label: "modèles numérotés de plateaux et coupes" },
        { value: "250 g – 3 kg", label: "de la petite coupe au grand plateau" },
      ],
      chapters: [
        {
          eyebrow: "01 · L'identité",
          title: "Un blason de chocolatier, vert sauge et or.",
          text: "Le monogramme « E » entouré de feuillages signe chaque couverture. Sur la version 2024 en vert sauge, le plateau étagé prend toute la place : vases, bois clair et lumière douce installent un décor d'intérieur.",
          layout: "wide",
          images: [
            { src: "/projects/eclats/couverture-2024-verte.jpg", alt: "Couverture du catalogue 2024 Éclats de Rêves, fond vert sauge et plateau de chocolats", w: 1280, h: 852, title: "Catalogue 2024", caption: "Couverture vert sauge : le plateau étagé en vedette." },
          ],
        },
        {
          eyebrow: "02 · Édition 2024",
          title: "Deux couvertures sombres, chocolat et cacao.",
          text: "Fond noir, motifs géométriques dorés et pralines en cercle d'un côté ; tamis de cacao et carrés de chocolat de l'autre. Le logo passe en blanc, le texte reste discret.",
          layout: "wide",
          images: [
            { src: "/projects/eclats/couverture-2024-noire-chocolats.jpg", alt: "Couverture noire du catalogue 2024 avec des pralines et des motifs dorés", w: 1280, h: 852, title: "Pralines", caption: "Pralines en cercle sur un motif géométrique doré." },
            { src: "/projects/eclats/couverture-2024-cacao.jpg", alt: "Couverture noire du catalogue 2024 avec du cacao tamisé sur des carrés de chocolat", w: 1280, h: 852, title: "Cacao", caption: "Le cacao tamisé sur une pile de chocolat." },
          ],
        },
        {
          eyebrow: "03 · Édition 2023",
          title: "Chocolat chaud, puis vert profond et or.",
          text: "L'édition 2023 joue la gourmandise : bandeau chocolat et photo de carrés fondants. L'intérieur de couverture, lui, passe au vert profond rehaussé de poudre d'or, avec les coordonnées de la maison au dos.",
          layout: "wide",
          images: [
            { src: "/projects/eclats/couverture-2023-chocolat.jpg", alt: "Couverture du catalogue 2023 aux tons chocolat", w: 1280, h: 746, title: "Couverture 2023", caption: "Bandeau chocolat et carrés fondants." },
            { src: "/projects/eclats/couverture-2023-vert-or.jpg", alt: "Catalogue 2023 ouvert : couverture et quatrième de couverture vert profond et or", w: 1280, h: 746, title: "Couverture & dos", caption: "Vert profond, feuillages dorés, coordonnées et conditions au dos." },
          ],
        },
        {
          eyebrow: "04 · Les collections",
          title: "Émeraude et Rubis, mises en scène.",
          text: "Chaque collection s'ouvre sur une double page de présentation : photo de studio cadrée dans un filet doré, titre en capitales dorées.",
          layout: "wide",
          images: [
            { src: "/projects/eclats/collection-emeraude.jpg", alt: "Double page Collection Émeraude du catalogue", w: 1280, h: 852, title: "Collection Émeraude", caption: "Coupes et plateaux aux reflets verts et dorés." },
            { src: "/projects/eclats/collection-rubis.jpg", alt: "Double page Collection Rubis et plats ronds du catalogue", w: 1280, h: 852, title: "Collection Rubis", caption: "Plateaux, coffrets et un plat rond orné d'un oiseau d'argent." },
          ],
        },
        {
          eyebrow: "05 · Les pages produits",
          title: "Des plateaux à comparer d'un coup d'œil.",
          text: "Fond de papier froissé, double filet doré, branches dorées dans le coin : chaque page présente un à trois modèles avec leur numéro, leur poids et leur prix. Touchez une double page pour la lire en grand.",
          layout: "trio",
          images: [
            { src: "/projects/eclats/pages-coupes.jpg", alt: "Double page de plateaux et de coupes avec poids et prix", w: 1280, h: 852, title: "Plateaux & coupes", caption: "Numéro, poids et prix sous chaque modèle." },
            { src: "/projects/eclats/pages-coupes-vertes.jpg", alt: "Double page de grands plats et de coupes vertes", w: 1280, h: 852, title: "Plats & coupes vertes", caption: "Le grand plat ovale en pleine page, les coupes en face." },
            { src: "/projects/eclats/pages-plateaux-ronds.jpg", alt: "Double page de plateaux ronds de différentes tailles", w: 1280, h: 852, title: "Plateaux ronds", caption: "Du petit au grand format, sur la même grille." },
          ],
        },
      ],
    },
  },
  {
    slug: "luno-food-industry",
    name: "Luno Food Industry",
    category: "Impression",
    text: "Packagings alimentaires pour quatre marques : pâte à tartiner, pâtes, maïs doux et filets de maquereaux.",
    description:
      "Luno Food Industry met sur le marché des produits alimentaires du quotidien. Ce dossier réunit les packagings de quatre marques : Nelka, Bolzano, Del Marco et Rinco. Étiquettes, sachets et boîtes déclinés en plusieurs directions, bilingues français-arabe, avec les fichiers prêts pour l'impression.",
    highlights: ["Packaging", "Étiquettes bilingues", "Mockups", "Fichiers prêts à imprimer"],
    cover: "/projects/luno/bolzano-rouge-script.jpg",
    gallery: [
      "/projects/luno/nelka-pot-brun.jpg",
      "/projects/luno/bolzano-vert.jpg",
      "/projects/luno/delmarco-lido.jpg",
      "/projects/luno/rinco-boite.jpg",
    ],
    story: {
      client: "Luno Food Industry",
      sector: "Agroalimentaire",
      place: "Casablanca, Maroc",
      services: ["Packaging", "Étiquettes bilingues", "Mockups de présentation", "Fichiers prêts à imprimer"],
      tagline: "Quatre marques, des emballages qui se reconnaissent en rayon.",
      heading: "Quatre marques,\nun même rayon.",
      intro: [
        "Luno Food Industry, à Casablanca, met sur le marché des produits alimentaires du quotidien. Ce dossier réunit les packagings de quatre marques : Nelka (pâte à tartiner), Bolzano (pâtes), Del Marco (maïs doux) et Rinco (filets de maquereaux).",
        "Un emballage alimentaire doit séduire en rayon, mais aussi tout dire : ingrédients, valeurs nutritionnelles, conservation, code-barres et autorisation sanitaire, en français et en arabe, sans étouffer le design.",
        "Mon travail : concevoir les étiquettes, sachets et boîtes, proposer plusieurs directions par marque, puis préparer les fichiers pour l'imprimeur.",
      ],
      facts: [
        { value: "4", label: "marques : Nelka, Bolzano, Del Marco, Rinco" },
        { value: "5", label: "directions graphiques pour le sachet Bolzano" },
        { value: "3", label: "formats de pot Nelka : 350, 500 et 700 g" },
      ],
      chapters: [
        {
          eyebrow: "01 · Nelka",
          title: "Une pâte à tartiner noisette & cacao.",
          text: "Un logotype rond et gourmand, jaune et rouge sur fond blanc, puis un habillage bicolore brun et blanc pour le pot de 700 g. Les pots sont présentés en mockup, avec l'étiquette à plat juste en dessous.",
          layout: "wide",
          images: [
            { src: "/projects/luno/nelka-pot-blanc.jpg", alt: "Pot de pâte à tartiner Nelka 500 g avec étiquette blanche et étiquette à plat", w: 1280, h: 1228, title: "Nelka 500 g", caption: "Étiquette blanche, logotype jaune et rouge." },
            { src: "/projects/luno/nelka-pot-brun.jpg", alt: "Pot Nelka 700 g avec étiquette brune et blanche et étiquette à plat", w: 1280, h: 1031, title: "Nelka 700 g", caption: "Habillage brun et blanc, étiquette déroulée en dessous." },
          ],
        },
        {
          eyebrow: "02 · Bolzano Pasta",
          title: "Cinq sachets pour une même marque.",
          text: "Rouge vif avec cartouche ovale, écusson vert aux couleurs de l'Italie, fond vert aux formes de pâtes, ou bleu éclatant : chaque direction garde la fenêtre transparente sur les pâtes et la mention 100 % semoule de blé dur, en 400 g. Touchez un sachet pour l'agrandir.",
          layout: "trio",
          images: [
            { src: "/projects/luno/bolzano-rouge-script.jpg", alt: "Sachets de pâtes Bolzano rouges avec logo ovale en écriture manuscrite", w: 1280, h: 960, title: "Rouge, logo ovale", caption: "Cartouche ovale, fenêtre sur les fusilli." },
            { src: "/projects/luno/bolzano-rouge-ecusson.jpg", alt: "Sachets de pâtes Bolzano rouges avec écusson vert", w: 1280, h: 960, title: "Rouge, écusson", caption: "Écusson vert et rubans aux couleurs italiennes." },
            { src: "/projects/luno/bolzano-rouge-ovale.jpg", alt: "Sachets de pâtes Bolzano rouges, cartouche ovale en capitales", w: 1280, h: 960, title: "Rouge, capitales", caption: "Logotype en capitales, bandeau Qualité supérieure." },
            { src: "/projects/luno/bolzano-vert.jpg", alt: "Sachets de pâtes Bolzano verts avec formes de pâtes", w: 1280, h: 960, title: "Vert", caption: "Fond vert profond semé de formes de pâtes." },
            { src: "/projects/luno/bolzano-bleu.jpg", alt: "Sachets de pâtes Bolzano bleus avec formes de pâtes", w: 1280, h: 960, title: "Bleu", caption: "Fond bleu et médaillon central, étiquette Qualité supérieure." },
          ],
        },
        {
          eyebrow: "03 · Del Marco",
          title: "Du maïs doux, du soleil sur la boîte.",
          text: "Deux directions pour les boîtes de maïs doux en grains : un ciel d'été avec épis et grains en suspension, ou un décor de cuisine avec cuillère en bois et nappe à carreaux, sous un cartouche vert Lido Del Marco.",
          layout: "wide",
          images: [
            { src: "/projects/luno/delmarco-ciel.jpg", alt: "Boîtes de maïs doux Del Marco, étiquette à plat et mockups, fond ciel et épis", w: 1280, h: 896, title: "Ciel & épis", caption: "Épis de maïs, boîte en abyme et grains en suspension." },
            { src: "/projects/luno/delmarco-lido.jpg", alt: "Boîtes de maïs doux Lido Del Marco, étiquette à plat et mockups, fond nappe à carreaux", w: 1280, h: 896, title: "Lido Del Marco", caption: "Cartouche vert, cuillère en bois et nappe à carreaux." },
          ],
        },
        {
          eyebrow: "04 · Rinco",
          title: "Des filets de maquereaux, de la mer à la boîte.",
          text: "Pour la boîte en carton de 125 g, la mer et le vert profond racontent l'origine du produit : mention riche en oméga 3, ouverture facile, textes bilingues français-arabe, et le plan de découpe complet.",
          layout: "wide",
          images: [
            { src: "/projects/luno/rinco-boite.jpg", alt: "Plan de découpe de la boîte Rinco, filets de maquereaux à l'huile végétale", w: 1280, h: 1215, title: "Boîte Rinco", caption: "Filets de maquereaux, huile végétale, 125 g." },
          ],
        },
        {
          eyebrow: "05 · Les fichiers",
          title: "Prêts pour l'imprimeur.",
          text: "Chaque emballage existe aussi en plan technique, avec cotes, repères de coupe et zones de texte réglementaires. Ces fichiers partent tels quels chez l'imprimeur.",
          layout: "wide",
          images: [
            { src: "/projects/luno/bolzano-plan.jpg", alt: "Plan technique du sachet Bolzano, 33,5 par 26 cm", w: 1280, h: 991, title: "Sachet Bolzano", caption: "Plan à plat, 33,5 × 26 cm." },
            { src: "/projects/luno/nelka-plan.jpg", alt: "Plans techniques des étiquettes Nelka 700 g et 350 g", w: 1280, h: 627, title: "Étiquettes Nelka", caption: "Étiquettes 700 g et 350 g, avec cotes." },
          ],
        },
      ],
    },
  },
  {
    slug: "balea",
    name: "Balea",
    category: "Impression",
    text: "Étiquettes de soin en français : gel douche, déodorants, solaire Sundance, huile capillaire et gamme Men.",
    description:
      "Adaptation en français d'étiquettes de produits de soin des gammes Balea et Sundance : gel douche, déodorants, crème solaire, huile capillaire et gel douche Balea Men. Mise en page de chaque étiquette à plat, mentions légales, ingrédients et pictogrammes de recyclage.",
    highlights: ["Étiquettes", "Mentions légales", "Mise en page", "Prêt pour l'impression"],
    cover: "/projects/balea/men-charbon-actif.jpg",
    gallery: [
      "/projects/balea/sundance-etiquette.jpg",
      "/projects/balea/golden-moon-etiquette.jpg",
      "/projects/balea/huile-capillaire-etiquette.jpg",
    ],
    story: {
      client: "Balea · Sundance",
      sector: "Soin & cosmétique",
      place: "Casablanca, Maroc",
      services: ["Mise en page d'étiquettes", "Adaptation en français", "Mentions légales", "Fichiers prêts à imprimer"],
      tagline: "Des étiquettes de soin lisibles, complètes et prêtes à imprimer.",
      heading: "Tout dire,\nsans étouffer le design.",
      intro: [
        "Un produit de soin porte beaucoup d'informations : mode d'emploi, ingrédients, avertissements, pictogrammes de recyclage, code-barres, adresses de distribution. Ce dossier réunit six étiquettes des gammes Balea, Balea Men et Sundance, adaptées en français.",
        "Chaque étiquette est dessinée à plat, aux dimensions du flacon : face avant avec l'univers de la gamme, dos très dense mais ordonné, repères de coupe et de pliage.",
        "Mon travail : la mise en page et l'adaptation des textes en français, puis la préparation des fichiers pour l'impression.",
      ],
      facts: [
        { value: "6", label: "étiquettes adaptées en français" },
        { value: "3", label: "gammes : Balea, Balea Men, Sundance" },
        { value: "100 – 300 ml", label: "formats de flacons, tubes et aérosols" },
      ],
      chapters: [
        {
          eyebrow: "01 · Gel douche",
          title: "Very Cherry, un cornet de fruits.",
          text: "Édition limitée parfumée à la cerise et au fruit du dragon : une boule de glace, des orchidées et des cerises sur fond rose. Le dos accueille le texte de présentation, la tolérance cutanée, les ingrédients et les logos de recyclage.",
          layout: "wide",
          images: [
            { src: "/projects/balea/very-cherry-etiquette.jpg", alt: "Étiquette à plat du gel douche Balea Very Cherry, 300 ml", w: 1280, h: 1157, title: "Balea Very Cherry", caption: "Étiquette à plat : dos à gauche, face avant à droite, 300 ml." },
          ],
        },
        {
          eyebrow: "02 · Déodorants",
          title: "Vanille & coco, Golden Moon.",
          text: "Deux déodorants sans aluminium, deux ambiances : un ocre chaud avec noix de coco et fleur de vanille, un violet profond avec pivoines dorées. Même structure pour le dos : bandeau Sûr et soigné, mode d'emploi, avertissements aérosol et pictogrammes.",
          layout: "duo",
          images: [
            { src: "/projects/balea/vanille-coco-etiquette.jpg", alt: "Étiquette à plat du déodorant Balea Vanille et coco, 200 ml", w: 1280, h: 1154, title: "Vanille & coco", caption: "Déodorant 0 % aluminium, 200 ml." },
            { src: "/projects/balea/golden-moon-etiquette.jpg", alt: "Étiquette à plat du déodorant parfum Balea Golden Moon, 150 ml", w: 1195, h: 1280, title: "Golden Moon", caption: "Déodorant parfum 0 % aluminium, 150 ml." },
          ],
        },
        {
          eyebrow: "03 · Sundance",
          title: "Crème solaire 50+, très haute protection.",
          text: "Un orange solaire, un soleil jaune et des feuilles tropicales aquarellées. L'étiquette trapézoïdale d'un tube de 100 ml porte les arguments produit, le mode d'emploi détaillé et les pictogrammes : résistante à l'eau, non grasse, 24 h de soin hydratant.",
          layout: "wide",
          images: [
            { src: "/projects/balea/sundance-etiquette.jpg", alt: "Étiquette à plat de la crème solaire Sundance 50+, 100 ml", w: 1280, h: 803, title: "Sundance 50+", caption: "Étiquette de tube, 100 ml." },
          ],
        },
        {
          eyebrow: "04 · Balea Professional",
          title: "Réparation intensive à l'huile.",
          text: "Une huile capillaire de 100 ml pour cheveux abîmés : or et noir, gouttes d'huile en gros plan, arguments en bandeaux sur la face, mode d'emploi, tolérance cutanée et ingrédients au dos.",
          layout: "wide",
          images: [
            { src: "/projects/balea/huile-capillaire-etiquette.jpg", alt: "Étiquette à plat de l'huile capillaire Balea Professional réparation intensive, 100 ml", w: 1280, h: 1001, title: "Huile capillaire", caption: "Face avant à gauche, dos à droite, 100 ml." },
          ],
        },
        {
          eyebrow: "05 · Balea Men",
          title: "Gel douche au charbon actif, 3 en 1.",
          text: "Un noir profond, des éclats de charbon et un logotype argenté à filet orange pour la gamme masculine. Étiquette à plat présentée à côté du flacon de 300 ml.",
          layout: "wide",
          images: [
            { src: "/projects/balea/men-charbon-actif.jpg", alt: "Étiquette à plat et flacon du gel douche Balea Men au charbon actif, 300 ml", w: 1396, h: 770, title: "Balea Men", caption: "Gel douche au charbon actif, 300 ml." },
          ],
        },
      ],
    },
  },
  {
    slug: "aqua-fun-club",
    name: "Aqua Fun Club",
    category: "Impression",
    text: "Plaquette d'hôtel et flyers de séjour à Marrakech pour Davisol Travel.",
    description:
      "Documents de communication touristique pour l'hôtel Aqua Fun Club Marrakech et l'agence Davisol Travel : une plaquette de présentation de l'hôtel et deux flyers d'offre de séjour, en version jour et en version nuit.",
    highlights: ["Plaquette", "Flyers", "Tourisme", "Prêt pour l'impression"],
    cover: "/projects/aqua/piscine-nuit.jpg",
    gallery: [
      "/projects/aqua/plaquette-hotel.jpg",
      "/projects/aqua/offre-pessah-journee.jpg",
      "/projects/aqua/offre-pessah-nuit.jpg",
    ],
    story: {
      client: "Davisol Travel · Aqua Fun Club",
      sector: "Tourisme & hôtellerie",
      place: "Marrakech, Maroc",
      services: ["Plaquette d'hôtel", "Flyers promotionnels", "Mise en page", "Fichiers prêts à imprimer"],
      tagline: "Donner envie de partir, en une page.",
      heading: "Une page\npour donner envie.",
      intro: [
        "Aqua Fun Club Marrakech est un hôtel-club bâti sur 5 hectares, avec 17 piscines, le plus grand parc aquatique de la ville, un spa, un club enfants et une vue sur l'Atlas. Davisol Travel en propose des séjours depuis l'étranger.",
        "Un document touristique doit faire rêver d'un coup d'œil : de belles photos, un prix d'appel bien visible, des dates claires, et les contacts de réservation pour chaque pays.",
        "Mon travail : la mise en page de la plaquette de l'hôtel et des flyers d'offre, jour et nuit, prêts pour l'impression et le partage en ligne.",
      ],
      facts: [
        { value: "3", label: "documents : une plaquette et deux flyers" },
        { value: "17", label: "piscines à mettre en avant" },
        { value: "5 ha", label: "de parc aquatique" },
      ],
      chapters: [
        {
          eyebrow: "01 · La plaquette",
          title: "Présenter l'hôtel.",
          text: "Un fond bleu en diagonale, des photos découpées en losanges (piscine de nuit, chambre, toboggans), le logo au centre et un texte de présentation. En bas : spa, activités, kid's club et les contacts par pays.",
          layout: "wide",
          images: [
            { src: "/projects/aqua/plaquette-hotel.jpg", alt: "Plaquette de l'hôtel Aqua Fun Club Marrakech avec photos en losanges", w: 903, h: 1280, title: "Plaquette Aqua Fun Club", caption: "Photos en losanges, logo central, infos et réservations." },
          ],
        },
        {
          eyebrow: "02 · Les offres",
          title: "Un séjour, deux ambiances.",
          text: "Deux flyers pour un même séjour : l'un en plein jour, avec les bâtiments ocre et la piscine ; l'autre de nuit, avec la façade illuminée, en or sur fond sombre. Chacun porte le prix d'appel, les dates, six photos et les contacts de réservation.",
          layout: "duo",
          images: [
            { src: "/projects/aqua/offre-pessah-journee.jpg", alt: "Flyer Davisol Travel, offre de séjour à Marrakech, version de jour", w: 907, h: 1280, title: "Flyer, version jour", caption: "Piscine et bâtiments ocre, bandeau doré." },
            { src: "/projects/aqua/offre-pessah-nuit.jpg", alt: "Flyer Davisol Travel, offre de séjour à Marrakech, version de nuit", w: 907, h: 1280, title: "Flyer, version nuit", caption: "Façade illuminée, or sur fond sombre." },
          ],
        },
      ],
    },
  },
  {
    slug: "galderma",
    name: "Galderma",
    category: "Impression",
    text: "Roll-ups, présentation médicale et visuels produits pour un laboratoire de dermatologie.",
    description:
      "Supports de communication pour le laboratoire de dermatologie Galderma : roll-ups de la campagne 2026 Ensemble vers l'excellence, diapositive de présentation Epiduo et Tetralysal, et visuels de produits (Locéryl, dermocorticoïdes).",
    highlights: ["Roll-ups", "Présentations", "Visuels produits", "Santé"],
    cover: "/projects/galderma/rollup-sommet.jpg",
    gallery: [
      "/projects/galderma/rollups-duo.jpg",
      "/projects/galderma/diapo-epiduo-tetralysal.jpg",
      "/projects/galderma/loceryl.jpg",
    ],
    story: {
      client: "Galderma",
      sector: "Santé & dermatologie",
      place: "Casablanca, Maroc",
      services: ["Roll-ups", "Présentations", "Visuels produits", "Fichiers prêts à imprimer"],
      tagline: "Une communication claire pour un univers médical.",
      heading: "Clarté,\nrigueur, confiance.",
      intro: [
        "Dans la santé, une mise en page doit être lisible et rassurante : les mentions, dosages et conseils d'utilisation passent avant l'effet. Ce dossier réunit des supports réalisés pour Galderma, laboratoire de dermatologie.",
        "Au programme : deux propositions de roll-ups pour la campagne interne 2026 Ensemble vers l'excellence, une diapositive de présentation pour deux traitements de l'acné, et des visuels de gammes.",
        "Mon travail : la conception graphique de ces supports, en respectant les packagings et les codes couleur de chaque produit.",
      ],
      facts: [
        { value: "3", label: "valeurs : cohésion, collaboration, excellence" },
        { value: "2026", label: "campagne Ensemble vers l'excellence" },
        { value: "6", label: "visuels dans ce dossier" },
      ],
      chapters: [
        {
          eyebrow: "01 · Roll-ups 2026",
          title: "Ensemble vers l'excellence.",
          text: "Trois valeurs, cohésion, collaboration, excellence, portées par un parcours graphique : bleu clair et pictogrammes sur un premier roll-up, cordée au coucher du soleil sur un second, avec mise en situation en salle.",
          layout: "duo",
          images: [
            { src: "/projects/galderma/rollups-duo.jpg", alt: "Deux roll-ups Galderma 2026 Ensemble vers l'excellence en mockup", w: 1040, h: 768, title: "Deux roll-ups", caption: "Version bleu clair et version photo médicale." },
            { src: "/projects/galderma/rollup-sommet.jpg", alt: "Roll-up Galderma 2026 avec cordée de randonneurs au coucher du soleil", w: 1280, h: 852, title: "Roll-up cordée", caption: "Une cordée au sommet, 2026 en bandeau bleu." },
          ],
        },
        {
          eyebrow: "02 · Présentation",
          title: "Deux traitements, un message.",
          text: "Une diapositive pour présenter l'association Epiduo gel et Tetralysal dans l'acné modérée à sévère : posologie, durée de traitement et mode d'application, avec les boîtes produits de chaque côté.",
          layout: "wide",
          images: [
            { src: "/projects/galderma/diapo-epiduo-tetralysal.jpg", alt: "Diapositive Epiduo gel et Tetralysal, l'association qui fait la différence", w: 1280, h: 959, title: "Epiduo & Tetralysal", caption: "Diapositive de présentation, posologie et application." },
          ],
        },
        {
          eyebrow: "03 · Visuels produits",
          title: "Les gammes en images.",
          text: "Locéryl en packshot, les dermocorticoïdes Efficort et Hydracort en éventail sous le titre La précision en dermocorticoïde, et un visuel avant-après sur la peau acnéique.",
          layout: "trio",
          images: [
            { src: "/projects/galderma/loceryl.jpg", alt: "Boîte et flacon de vernis à ongles médicamenteux Locéryl", w: 1280, h: 555, title: "Locéryl", caption: "Packshot, boîte et flacon." },
            { src: "/projects/galderma/dermocorticoides.jpg", alt: "Boîtes Efficort Lipophile, Efficort Hydrophile et Hydracort", w: 1183, h: 877, title: "Dermocorticoïdes", caption: "La précision en dermocorticoïde." },
            { src: "/projects/galderma/visuel-acne.jpg", alt: "Portrait en double exposition, peau acnéique et peau nette", w: 539, h: 463, title: "Peau acnéique", caption: "Visuel de campagne, double exposition." },
          ],
        },
      ],
    },
  },
  {
    slug: "ifni",
    name: "IFNI",
    category: "Identité visuelle",
    text: "Identité et étiquettes d'une marque de cosmétiques naturels : huiles d'argan et de figue de Barbarie, sérum à la vitamine C.",
    description:
      "IFNI Natural Cosmetics est une marque de soins naturels marocains. Création du logotype et des étiquettes de ses flacons compte-gouttes : huile d'argan, huile de figue de Barbarie et sérum à base d'argan avec vitamine C.",
    highlights: ["Logotype", "Étiquettes", "Packaging cosmétique", "Mockups"],
    cover: "/projects/ifni/serum-vitamine-c.jpg",
    gallery: [
      "/projects/ifni/argan-50ml.jpg",
      "/projects/ifni/figue-barbarie.jpg",
      "/projects/ifni/argan-mains.jpg",
    ],
    story: {
      client: "IFNI Natural Cosmetics",
      sector: "Cosmétique naturelle",
      place: "Maroc",
      services: ["Logotype", "Étiquettes", "Packaging cosmétique", "Mockups"],
      tagline: "Des soins naturels, une identité sobre et reconnaissable.",
      heading: "Naturel,\nsobre, précis.",
      intro: [
        "IFNI Natural Cosmetics propose des soins issus de produits marocains : huile d'argan, huile de figue de Barbarie, sérum à la vitamine C. Dans un univers où tout se ressemble, la marque devait être reconnue au premier regard.",
        "Le logotype repose sur quatre lettres en capitales, finement tracées, avec la mention Natural Cosmetics en dessous. Il s'adapte à chaque flacon : sobre et noir sur fond blanc, vert pour l'argan, accompagné d'illustrations de plantes ou de fruits selon le produit.",
        "Mon travail : le logotype, les étiquettes de chaque flacon et les mises en situation.",
      ],
      facts: [
        { value: "4", label: "étiquettes dessinées" },
        { value: "3", label: "produits : argan, figue de Barbarie, sérum" },
        { value: "30 – 50 ml", label: "flacons compte-gouttes" },
      ],
      chapters: [
        {
          eyebrow: "01 · Le sérum",
          title: "À base d'argan, avec la vitamine C.",
          text: "Une étiquette orange et crème avec des tranches d'orange et un flacon ambré pour le sérum, un coffret assorti en arrière-plan, puis une version plus graphique en gris, avec le monogramme géant de la marque en filigrane.",
          layout: "duo",
          images: [
            { src: "/projects/ifni/serum-vitamine-c.jpg", alt: "Flacon de sérum IFNI à la vitamine C avec étiquette orange et coffret", w: 1280, h: 1035, title: "Sérum vitamine C", caption: "Flacon ambré et coffret assorti, 30 ml." },
            { src: "/projects/ifni/serum-argan-gris.jpg", alt: "Flacon de sérum à base d'argan IFNI, étiquette grise minimaliste", w: 479, h: 1280, title: "Sérum, version graphique", caption: "Monogramme géant en filigrane, 30 ml." },
          ],
        },
        {
          eyebrow: "02 · L'huile d'argan",
          title: "Biologique, pour peaux sèches.",
          text: "L'étiquette blanche accueille une aquarelle de noix d'argan et de feuilles, sur le flacon de 50 ml posé sur une pierre. Une seconde version, en arche dorée et étoiles, joue la carte du luxe discret.",
          layout: "duo",
          images: [
            { src: "/projects/ifni/argan-50ml.jpg", alt: "Flacon d'huile d'argan IFNI 50 ml sur une pierre, avec noix d'argan", w: 1017, h: 1195, title: "Argan, version aquarelle", caption: "Huile d'argan biologique régénérante, 50 ml." },
            { src: "/projects/ifni/argan-mains.jpg", alt: "Mains tenant un flacon d'huile d'argan IFNI avec étiquette arche dorée", w: 1140, h: 1280, title: "Argan, version dorée", caption: "Arche dorée et étoiles, 50 ml." },
          ],
        },
        {
          eyebrow: "03 · La figue de Barbarie",
          title: "Un flacon transparent, des motifs gravés.",
          text: "Pour l'huile de figue de Barbarie, un flacon en verre transparent et un motif dessiné à la main de feuilles et de raquettes, avec le bandeau noir du logotype.",
          layout: "wide",
          images: [
            { src: "/projects/ifni/figue-barbarie.jpg", alt: "Flacon d'huile de figue de Barbarie IFNI posé à plat avec motif de plantes", w: 1208, h: 1137, title: "Figue de Barbarie", caption: "Motif végétal sur flacon transparent, 30 ml." },
          ],
        },
      ],
    },
  },
  {
    slug: "amayya",
    name: "Amayya",
    category: "Impression",
    text: "Boulanger, pâtissier, chocolatier et glacier à Casablanca. Identité, packaging et campagnes print.",
    description:
      "Amayya réunit boulangerie, pâtisserie, chocolaterie et glacier sous une même adresse à Casablanca. L'enjeu : une identité gourmande et élégante, déclinée sur un packaging varié et des supports publicitaires cohérents.",
    highlights: ["Création du logo", "Packaging plateaux & coffrets", "Brochure 3 volets", "Panneau publicitaire"],
    cover: "https://hdesign.ma/style/images/art/slider%20amaya.jpg",
    gallery: [
      "https://hdesign.ma/style/images/art/logo-amaya.jpg",
      "https://hdesign.ma/style/images/art/packaging-plateaux.jpg",
      "https://hdesign.ma/style/images/art/brochure-3-volets.jpg",
      "https://hdesign.ma/style/images/art/panneau-publicitaire-amayya.jpg",
    ],
  },
  {
    slug: "femme-du-maroc",
    name: "Femme du Maroc",
    category: "Identité visuelle",
    text: "Magazine féminin et organisateur de l'événement Caftan : affiches, habillage et supports digitaux.",
    description:
      "Magazine féminin de référence et organisateur de l'événement Caftan, Femme du Maroc avait besoin d'une communication visuelle forte pour son événement phare, cohérente entre affichage, digital et présence sur les réseaux.",
    highlights: ["Affiche événementielle Caftan", "Habillage réseaux sociaux", "Kiosque & panneau publicitaire"],
    cover: "https://hdesign.ma/style/images/art/flyer--facebook.jpg",
    gallery: [
      "https://hdesign.ma/style/images/art/affiche-entierer-caftan-2013.jpg",
      "https://hdesign.ma/style/images/art/blog-caftan2016-791x960.jpg",
      "https://hdesign.ma/style/images/art/FDM.png",
      "https://hdesign.ma/style/images/art/panneau-publicitaire-kiosque.jpg",
    ],
  },
  {
    slug: "speak-up",
    name: "Speak Up",
    category: "Impression",
    text: "Centre d'apprentissage de l'anglais : logo, affiches événementielles et panneaux publicitaires.",
    description:
      "Centre d'apprentissage de l'anglais pour enfants et adultes. Le besoin : une identité dynamique et rassurante, capable de parler aussi bien aux parents qu'aux plus jeunes élèves, déclinée sur des campagnes d'affichage.",
    highlights: ["Création du logo", "Affiche A3 événementielle", "Campagne \"Anglais for Kids\""],
    cover: "https://hdesign.ma/style/images/art/slider%20speak%20up.png",
    gallery: [
      "https://hdesign.ma/style/images/art/logo-speakup1.jpg",
      "https://hdesign.ma/style/images/art/affiche-A3-evenement.jpg",
      "https://hdesign.ma/style/images/art/affiche-speakup-anglais-for-kids.jpg",
      "https://hdesign.ma/style/images/art/panneau-publicitaire-anglais-kids.jpg",
    ],
  },
  {
    slug: "luno-business",
    name: "Luno Business",
    category: "Identité visuelle",
    text: "Import-export de produits alimentaires à Casablanca : identité, carte de visite, catalogue et magazine.",
    description:
      "Société d'import-export de produits alimentaires basée à Casablanca. Objectif : une image professionnelle et internationale, du logo jusqu'aux supports commerciaux utilisés face aux partenaires et distributeurs.",
    highlights: ["Identité de marque", "Carte de visite", "Catalogue produits", "Magazine corporate"],
    cover: "https://hdesign.ma/style/images/art/page-couverteur.jpg",
    gallery: [
      "https://hdesign.ma/style/images/art/logo-luno%20(2).jpg",
      "https://hdesign.ma/style/images/art/carte-visite.jpg",
      "https://hdesign.ma/style/images/art/catalogue.jpg",
      "https://hdesign.ma/style/images/art/creation-magazine.jpg",
    ],
  },
  {
    slug: "pressing-zerktouni",
    name: "Pressing Zerktouni",
    category: "Site web",
    url: "https://www.pressingzerktouni.com",
    text: "Site vitrine d'un pressing à Casablanca : services, tarifs, promotions et commande en ligne.",
    description:
      "Site web d'un pressing du boulevard Mohamed Zerktouni à Casablanca : nettoyage à sec, blanchisserie et livraison à domicile, avec présentation des services, des promotions et d'un parcours de commande simple.",
    highlights: ["Site vitrine", "Commande en ligne", "Version mobile", "Référencement local"],
    cover: "/projects/web/pressing-zerktouni/d1.jpg",
    gallery: [
      "/projects/web/pressing-zerktouni/maquette.jpg",
      "/projects/web/pressing-zerktouni/d2.jpg",
      "/projects/web/pressing-zerktouni/m1.jpg",
    ],
    story: {
      client: "Pressing Zerktouni",
      sector: "Services de proximité",
      place: "Casablanca, Maroc",
      services: ["Design UI/UX", "Développement web", "Version mobile", "Mise en ligne"],
      tagline: "Un pressing premium, commandé en deux clics.",
      heading: "Un pressing\nqui se commande\nen deux clics.",
      intro: [
        "Le Pressing Zerktouni propose le nettoyage à sec, la blanchisserie, les rideaux, les sacs et les tapis, avec un service express en 6 heures et la livraison à domicile.",
        "Le site devait rassurer et simplifier : montrer le savoir-faire, afficher les promotions et les prix, et laisser le client commander ou appeler tout de suite, depuis son téléphone.",
        "Notre travail : la conception de l'interface, le développement du site et sa mise en ligne.",
      ],
      facts: [
        { value: "6h", label: "service express" },
        { value: "2010", label: "au service du quartier depuis" },
        { value: "3", label: "étapes pour confier ses vêtements" },
      ],
      chapters: [
        {
          eyebrow: "01 · Le site",
          title: "Une vitrine claire, des services visibles.",
          text: "Une accroche forte, un bouton Commander toujours visible, puis les chiffres clés : depuis 2010, express en 6 heures, ramassage et livraison gratuits. Le site fonctionne en français et en arabe.",
          layout: "wide",
          images: [
            { src: "/projects/web/pressing-zerktouni/maquette.jpg", alt: "Maquette du site Pressing Zerktouni sur ordinateur et sur mobile", w: 1600, h: 1000, title: "Ordinateur et mobile", caption: "Le site s'adapte à tous les écrans." },
          ],
        },
        {
          eyebrow: "02 · Les pages",
          title: "Promotions, services et parcours.",
          text: "Les promotions affichées sous forme de bannières, la liste des services pour chaque type de textile, puis trois étapes simples : choisir ses articles, on vient les chercher, on les livre.",
          layout: "duo",
          images: [
            { src: "/projects/web/pressing-zerktouni/d2.jpg", alt: "Section promotions et services du site Pressing Zerktouni", w: 1440, h: 900, title: "Promotions et services", caption: "Bannières de promotions, services par type de textile." },
            { src: "/projects/web/pressing-zerktouni/d3.jpg", alt: "Section trois étapes simples du site Pressing Zerktouni", w: 1440, h: 900, title: "Trois étapes simples", caption: "Le parcours de commande expliqué en trois étapes." },
          ],
        },
      ],
    },
  },
  {
    slug: "hotel-ryad",
    name: "Hôtel Ryad",
    category: "Site web",
    url: "https://www.hotelryad.ma",
    text: "Site d'un hôtel 3 étoiles à Nador : chambres, galerie, restaurant, visite vidéo et réservation, en français et en arabe.",
    description:
      "Site web de l'Hôtel Ryad, hôtel trois étoiles à Nador : présentation de l'hôtel, trois types de chambres, galerie photo, visite en vidéo, restaurant et services, localisation et réservation. Disponible en français et en arabe.",
    highlights: ["Site d'hôtel", "Bilingue FR · AR", "Réservation", "Galerie & vidéo"],
    cover: "/projects/web/hotel-ryad/d1.jpg",
    gallery: [
      "/projects/web/hotel-ryad/maquette.jpg",
      "/projects/web/hotel-ryad/d2.jpg",
      "/projects/web/hotel-ryad/m1.jpg",
    ],
    story: {
      client: "Hôtel Ryad",
      sector: "Hôtellerie",
      place: "Nador, Maroc",
      services: ["Design UI/UX", "Développement web", "Version mobile", "Mise en ligne"],
      tagline: "L'art de recevoir, à la marocaine.",
      heading: "L'art de recevoir,\nà la marocaine.",
      intro: [
        "L'Hôtel Ryad, à Nador, accueille ses clients dans un cadre chaleureux, avec un restaurant panoramique. Son site devait donner envie de réserver : de belles photos, des chambres bien présentées, une ambiance.",
        "Une identité chaude, ivoire et or, des titres en serif élégant, et un bouton Réserver toujours accessible. Le site se lit aussi en arabe, avec un bouton de bascule dans l'en-tête.",
        "Notre travail : la conception de l'interface, le développement du site et sa mise en ligne.",
      ],
      facts: [
        { value: "3★", label: "hôtel classé, à Nador" },
        { value: "3", label: "types de chambres : simple, double, suite" },
        { value: "2", label: "langues : français et arabe" },
      ],
      chapters: [
        {
          eyebrow: "01 · Le site",
          title: "Un accueil qui donne envie.",
          text: "Une grande photo de l'hôtel, un message d'accueil, deux boutons : Nos chambres et Nous contacter. La navigation en pilule garde le bouton Réserver sous la main, et le site existe en version arabe.",
          layout: "wide",
          images: [
            { src: "/projects/web/hotel-ryad/maquette.jpg", alt: "Maquette du site Hôtel Ryad sur ordinateur et sur mobile", w: 1600, h: 1000, title: "Ordinateur et mobile", caption: "Le site s'adapte à tous les écrans." },
          ],
        },
        {
          eyebrow: "02 · Les pages",
          title: "Chambres, galerie, restaurant.",
          text: "Trois cartes de chambres avec leurs équipements et un bouton Réserver, une galerie photo, une visite en vidéo, puis les espaces de restauration et la page pour trouver l'hôtel.",
          layout: "duo",
          images: [
            { src: "/projects/web/hotel-ryad/d2.jpg", alt: "Section chambres du site Hôtel Ryad", w: 1440, h: 900, title: "Les chambres", caption: "Chambre simple, double et suite, avec équipements." },
            { src: "/projects/web/hotel-ryad/d3.jpg", alt: "Section galerie du site Hôtel Ryad", w: 1440, h: 900, title: "La galerie", caption: "Photos des chambres et des espaces." },
          ],
        },
      ],
    },
  },
  {
    slug: "zuoss-shop",
    name: "Zuoss Shop",
    category: "Site web",
    url: "https://www.zuoss.shop",
    text: "Boutique en ligne de jeux numériques et comptes gaming pour le Maroc : Steam, PlayStation, Xbox.",
    description:
      "Boutique en ligne de jeux numériques : comptes de jeux, clés d'activation et cartes cadeaux pour Steam, PlayStation et Xbox, avec prix en dirhams, livraison instantanée, espace client et recherche.",
    highlights: ["Boutique en ligne", "Catalogue produits", "Mode sombre", "Version mobile"],
    cover: "/projects/web/zuoss-shop/d1.jpg",
    gallery: [
      "/projects/web/zuoss-shop/maquette.jpg",
      "/projects/web/zuoss-shop/d2.jpg",
      "/projects/web/zuoss-shop/m1.jpg",
    ],
    story: {
      client: "Zuoss Shop",
      sector: "E-commerce gaming",
      place: "Maroc",
      services: ["Design UI/UX", "Développement web", "Version mobile", "Mise en ligne"],
      tagline: "Du jeu en un clic, livré tout de suite.",
      heading: "Une boutique\nfaite pour\nles joueurs.",
      intro: [
        "Zuoss Shop vend des comptes de jeux, des clés d'activation et des cartes cadeaux pour Steam, PlayStation et Xbox, avec des prix en dirhams et une livraison instantanée.",
        "L'interface adopte les codes du jeu vidéo : mode sombre, néons cyan et violet, grandes jaquettes, bandeau d'offres. Des sections Tendances et Meilleures ventes mettent en avant les produits qui se vendent.",
        "Notre travail : la conception de l'interface, le développement de la boutique et sa mise en ligne.",
      ],
      facts: [
        { value: "3", label: "plateformes : Steam, PlayStation, Xbox" },
        { value: "24/7", label: "support client" },
        { value: "4", label: "rubriques : accueil, catalogue, comptes, cartes cadeaux" },
      ],
      chapters: [
        {
          eyebrow: "01 · Le site",
          title: "Un univers gaming, un catalogue clair.",
          text: "Un bandeau d'offre à la une avec bouton d'achat et prix barré, puis trois arguments rassurants : livraison instantanée, paiement sécurisé, support 24/7. Barre de recherche et espace connexion dans l'en-tête.",
          layout: "wide",
          images: [
            { src: "/projects/web/zuoss-shop/maquette.jpg", alt: "Maquette du site Zuoss Shop sur ordinateur et sur mobile", w: 1600, h: 1000, title: "Ordinateur et mobile", caption: "Le site s'adapte à tous les écrans." },
          ],
        },
        {
          eyebrow: "02 · Les pages",
          title: "Tendances et meilleures ventes.",
          text: "Des fiches produits avec jaquette, plateforme, note, réduction et prix, rangées en grilles Tendances et Meilleures ventes, puis une invitation à rejoindre la boutique.",
          layout: "duo",
          images: [
            { src: "/projects/web/zuoss-shop/d2.jpg", alt: "Section tendances du site Zuoss Shop", w: 1440, h: 900, title: "Tendances", caption: "Jaquettes, plateformes, notes et prix en dirhams." },
            { src: "/projects/web/zuoss-shop/d3.jpg", alt: "Section meilleures ventes du site Zuoss Shop", w: 1440, h: 900, title: "Meilleures ventes", caption: "Les produits les plus achetés, bien visibles." },
          ],
        },
      ],
    },
  },
  {
    slug: "neuralpulse",
    name: "NeuralPulse",
    category: "Site web",
    url: "https://www.qae100.com",
    text: "Blog premium sur l'IA et la robotique, bilingue anglais-français, en mode sombre.",
    description:
      "Blog éditorial sur l'intelligence artificielle, la robotique, le machine learning, la vision par ordinateur et l'industrie 4.0. Design sombre et premium, bilingue anglais et français, avec articles à la une, domaines et newsletter hebdomadaire.",
    highlights: ["Blog éditorial", "Bilingue EN · FR", "Mode sombre", "Newsletter"],
    cover: "/projects/web/neuralpulse/d1.jpg",
    gallery: [
      "/projects/web/neuralpulse/maquette.jpg",
      "/projects/web/neuralpulse/d2.jpg",
      "/projects/web/neuralpulse/m1.jpg",
    ],
    story: {
      client: "NeuralPulse",
      sector: "Média & technologie",
      place: "International",
      services: ["Design UI/UX", "Développement web", "Version mobile", "Mise en ligne"],
      tagline: "Le signal, pas le bruit.",
      heading: "Le pouls\nde l'IA\net de la robotique.",
      intro: [
        "NeuralPulse est un blog qui suit l'intelligence artificielle, la robotique, le machine learning, la vision par ordinateur, le traitement du langage et l'industrie 4.0, en anglais et en français.",
        "Le design joue la carte du high-tech : fond noir, dégradés cyan et violet, titre animé, grandes images d'articles. La page d'accueil guide le lecteur : article à la une, domaines, newsletter.",
        "Notre travail : la conception de l'interface, le développement du blog et sa mise en ligne.",
      ],
      facts: [
        { value: "2", label: "langues : anglais et français" },
        { value: "6", label: "domaines : robotique, IA, ML, vision, NLP, industrie 4.0" },
        { value: "1", label: "newsletter hebdomadaire" },
      ],
      chapters: [
        {
          eyebrow: "01 · Le site",
          title: "Un blog qui a de la présence.",
          text: "Un titre animé qui annonce le ton, deux boutons (lire le dernier article, explorer les thèmes), un visuel de robot et un menu simple avec bascule de langue.",
          layout: "wide",
          images: [
            { src: "/projects/web/neuralpulse/maquette.jpg", alt: "Maquette du site NeuralPulse sur ordinateur et sur mobile", w: 1600, h: 1000, title: "Ordinateur et mobile", caption: "Le site s'adapte à tous les écrans." },
          ],
        },
        {
          eyebrow: "02 · Les pages",
          title: "Articles à la une et domaines.",
          text: "Des cartes d'articles avec catégorie, date, temps de lecture et auteur, puis les six domaines couverts, chacun avec son pictogramme, avant l'inscription à la lettre hebdomadaire.",
          layout: "duo",
          images: [
            { src: "/projects/web/neuralpulse/d2.jpg", alt: "Section articles à la une du site NeuralPulse", w: 1440, h: 900, title: "Articles à la une", caption: "Cartes d'articles : catégorie, date, lecture." },
            { src: "/projects/web/neuralpulse/d3.jpg", alt: "Section domaines du site NeuralPulse", w: 1440, h: 900, title: "Domaines couverts", caption: "Six thèmes, six pictogrammes." },
          ],
        },
      ],
    },
  },
  {
    slug: "taj-auto-accessoire",
    name: "Taj Auto Accessoire",
    category: "Site web",
    url: "https://www.tajautoaccessoire.com",
    text: "Boutique d'accessoires automobiles à Casablanca : housses, tapis, cache-volants, promotions et nouveautés.",
    description:
      "Boutique en ligne d'accessoires automobiles premium à Casablanca : éclairage, intérieur, extérieur et performance. Catalogue par catégories, promotions, nouveautés, sélection saisonnière, favoris et panier.",
    highlights: ["Boutique en ligne", "Catalogue", "Promotions", "Version mobile"],
    cover: "/projects/web/taj-auto-accessoire/d1.jpg",
    gallery: [
      "/projects/web/taj-auto-accessoire/maquette.jpg",
      "/projects/web/taj-auto-accessoire/d2.jpg",
      "/projects/web/taj-auto-accessoire/m1.jpg",
    ],
    story: {
      client: "Taj Auto Accessoire",
      sector: "E-commerce automobile",
      place: "Casablanca, Maroc",
      services: ["Design UI/UX", "Développement web", "Version mobile", "Mise en ligne"],
      tagline: "Accessoires auto premium, performance et style.",
      heading: "Le style\net la performance,\nen boutique.",
      intro: [
        "Taj Auto Accessoire est un spécialiste casablancais des accessoires automobiles : housses, tapis sur mesure, cache-volants, éclairage et produits d'entretien.",
        "Le site devait faire ressortir les produits : fond noir, accent orange, titre fort, avec des collections en cartes, des promotions et des nouveautés. Favoris, panier et page de localisation complètent le parcours.",
        "Notre travail : la conception de l'interface, le développement de la boutique et sa mise en ligne.",
      ],
      facts: [
        { value: "3", label: "collections : housses, tapis, cache-volants" },
        { value: "4", label: "rubriques : accueil, catalogue, contact, localisation" },
        { value: "5", label: "sections d'accueil : collections, catégories, promotions, nouveautés, saison" },
      ],
      chapters: [
        {
          eyebrow: "01 · Le site",
          title: "Noir et orange, des produits au premier plan.",
          text: "Une accroche en grandes lettres, deux boutons (Voir le catalogue, Promotions) et trois arguments : livraison rapide, qualité garantie, prix compétitifs.",
          layout: "wide",
          images: [
            { src: "/projects/web/taj-auto-accessoire/maquette.jpg", alt: "Maquette du site Taj Auto Accessoire sur ordinateur et sur mobile", w: 1600, h: 1000, title: "Ordinateur et mobile", caption: "Le site s'adapte à tous les écrans." },
          ],
        },
        {
          eyebrow: "02 · Les pages",
          title: "Des collections qui se parcourent.",
          text: "Les collections Housses auto, Tapis auto et Cache-volants en cartes colorées, avec un bouton Découvrir, puis les catégories, promotions et nouveautés.",
          layout: "duo",
          images: [
            { src: "/projects/web/taj-auto-accessoire/d1.jpg", alt: "Page d'accueil du site Taj Auto Accessoire", w: 1440, h: 900, title: "Accueil", caption: "Accroche, boutons et arguments de confiance." },
            { src: "/projects/web/taj-auto-accessoire/d2.jpg", alt: "Section collections du site Taj Auto Accessoire", w: 1440, h: 900, title: "Nos collections", caption: "Housses, tapis et cache-volants en cartes." },
          ],
        },
      ],
    },
  },
  {
    slug: "art-glass",
    name: "Art Glass",
    category: "Site web",
    text: "Fabricant de vitrages isolants à Casablanca depuis 2010 : site web et communication publicitaire.",
    description:
      "Fabricant de vitrages isolants basé à Casablanca. Le site devait présenter clairement le savoir-faire technique et les gammes de produits, avec une communication publicitaire cohérente en soutien.",
    highlights: ["Conception du site web", "Communication publicitaire", "Présentation des gammes produits"],
    cover: "https://hdesign.ma/style/images/art/pub-hdesign-art-glass.jpg",
    gallery: [
      "https://hdesign.ma/style/images/art/creation-site-web.jpg",
      "https://hdesign.ma/style/images/art/site-web-art.jpg",
    ],
  },
  {
    slug: "goldin",
    name: "Goldin",
    category: "Site web",
    text: "Premier portail de bijouterie, joaillerie et horlogerie au Maroc : plateforme desktop et mobile.",
    description:
      "Portail dédié à la bijouterie, la joaillerie et l'horlogerie au Maroc. Un projet de plateforme complet, pensé desktop et mobile, avec une exigence particulière sur la mise en valeur visuelle des produits.",
    highlights: ["Conception UX/UI", "Développement desktop & mobile", "Mise en valeur des produits"],
    cover: "https://hdesign.ma/style/images/art/slider-hdesign.jpg",
    gallery: [
      "https://hdesign.ma/style/images/art/creation-site-web%20(2).jpg",
      "https://hdesign.ma/style/images/art/site-web-goldin.jpg",
      "https://hdesign.ma/style/images/art/site-web-portable-goldin.jpg",
    ],
  },
  {
    slug: "douceurs-du-maroc",
    name: "Les Douceurs du Maroc",
    category: "Impression",
    text: "Produits du terroir marocain en ligne : étiquettes, affiches et déclinaisons packaging.",
    description:
      "Marque de produits du terroir marocain vendus en ligne. Chaque référence (miel, amlou, épices...) a sa propre étiquette, avec une cohérence visuelle d'ensemble qui renforce la reconnaissance de la marque en rayon comme à l'écran.",
    highlights: ["Étiquettes produits", "Déclinaisons packaging", "Affiche saisonnière (Ftour)"],
    cover: "https://hdesign.ma/style/images/art/slider-les-etiquette-huile-miel.jpg",
    gallery: [
      "https://hdesign.ma/style/images/art/etiquette-amlou.jpg",
      "https://hdesign.ma/style/images/art/miel-caroubier.jpg",
      "https://hdesign.ma/style/images/art/etiquette-epices.jpg",
      "https://hdesign.ma/style/images/art/affiche-ftour.jpg",
    ],
  },
];

export const REFERENCES: [string, string][] = [
  ["ahlan", "https://hdesign.ma/style/images/art/ahlan-card.jpg"],
  ["amayya", "https://hdesign.ma/style/images/art/amayya.jpg"],
  ["Femme du Maroc", "https://hdesign.ma/style/images/art/fdm.jpg"],
  ["Ghita Chraibi", "https://hdesign.ma/style/images/art/ghita-chraibi.jpg"],
  ["GPS Fan", "https://hdesign.ma/style/images/art/gps-fan.jpg"],
  ["Iklil", "https://hdesign.ma/style/images/art/iklil.jpg"],
  ["Les Douceurs du Maroc", "https://hdesign.ma/style/images/art/les-douceurs-du-maroc.jpg"],
  ["Les Jardins du Rif", "https://hdesign.ma/style/images/art/les-jardins-du-rif.jpg"],
  ["Luno Business", "https://hdesign.ma/style/images/art/luno-business.jpg"],
  ["Olivart Art Gallery", "https://hdesign.ma/style/images/art/olivart-art-gallery.jpg"],
  ["Opes Cosmetics", "https://hdesign.ma/style/images/art/opes-cosmetics.jpg"],
  ["SerTV", "https://hdesign.ma/style/images/art/sertv.jpg"],
];

export const PROCESS_STEPS = [
  {
    title: "Brief",
    text: "On échange sur votre besoin, votre marché et vos objectifs pour cadrer le projet et son budget.",
  },
  {
    title: "Concept",
    text: "Vous recevez les premiers visuels sous 48h : pistes créatives, arborescence ou maquettes selon le projet.",
  },
  {
    title: "Réalisation",
    text: "Le concept validé est affiné et développé jusqu'au rendu final, avec des allers-retours réguliers.",
  },
  {
    title: "Livraison",
    text: "Vous recevez tous les fichiers sources, prêts à l'emploi, avec un accompagnement pour la mise en œuvre.",
  },
];

export const VALUES = [
  {
    title: "Deux experts, un seul projet",
    text: "Un infographiste et un développeur qui travaillent ensemble : le brief est unique, du logo au site en ligne.",
  },
  {
    title: "Réactivité",
    text: "Premiers visuels sous 48h et retours rapides à chaque étape, pour ne jamais perdre le rythme.",
  },
  {
    title: "Sur-mesure",
    text: "Chaque identité, chaque site est pensé pour votre marque — pas de template générique recyclé.",
  },
  {
    title: "Accompagnement",
    text: "Au-delà de la livraison, un suivi dans la durée pour garder une image cohérente sur tous vos supports.",
  },
];

export const FAQ = [
  {
    question: "Quels sont les délais habituels ?",
    answer:
      "Les premières pistes créatives arrivent sous 48h. Le délai total dépend du projet : quelques jours pour un support print simple, 2 à 6 semaines pour une identité complète ou un site web sur mesure.",
  },
  {
    question: "Comment se passe la facturation ?",
    answer:
      "Chaque projet fait l'objet d'un devis détaillé avant démarrage, avec un acompte au lancement et le solde à la livraison. Les tarifs dépendent de la nature et de l'ampleur du projet.",
  },
  {
    question: "Travaillez-vous en dehors de Casablanca ?",
    answer:
      "Oui. Basés à Casablanca, nous intervenons dans tout le Maroc et à l'international — la majorité des échanges se font à distance (téléphone, WhatsApp, visio).",
  },
  {
    question: "Combien de révisions sont incluses ?",
    answer:
      "Un nombre de séries de révisions raisonnable est inclus à chaque étape clé, précisé dans le devis, pour affiner le concept jusqu'à ce qu'il corresponde exactement à vos attentes.",
  },
  {
    question: "Puis-je vous confier uniquement le design ou uniquement le développement ?",
    answer:
      "Oui, les deux compétences sont complémentaires mais indépendantes : vous pouvez me confier uniquement l'identité visuelle, uniquement le développement d'un site déjà maquetté, ou l'ensemble du projet.",
  },
];
