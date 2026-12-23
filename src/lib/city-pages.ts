/** Local landing pages: one service, one city. Each has its own unique text, FAQ and examples. */
export type CityPage = {
  slug: string;
  lang: "fr" | "en";
  /** Slug of the same page in the other language (hreflang). */
  alt: string;
  /** Short label used in links. */
  label: string;
  title: string;
  description: string;
  h1: string;
  kicker: string;
  intro: string[];
  offers: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  projects: string[];
  faq: { question: string; answer: string }[];
  serviceType: string;
};

export const CITY_PAGES: CityPage[] = [
  {
    slug: "creation-site-web-casablanca",
    lang: "fr",
    alt: "web-design-casablanca",
    label: "Création de site web à Casablanca",
    title: "Création de site web à Casablanca | MedStudio",
    description:
      "Création de site web à Casablanca : site vitrine, boutique en ligne, blog. Design sur mesure, mobile-first et sécurisé. Devis gratuit, réponse rapide.",
    h1: "Création de site web à Casablanca",
    kicker: "Site vitrine · Boutique en ligne · Blog",
    intro: [
      "Vous cherchez un site web qui présente vraiment votre activité et qui donne envie de vous contacter ? À Casablanca, MedStudio conçoit et développe des sites sur mesure pour les entreprises, les commerces, les hôtels et les indépendants : un design propre, un site rapide et lisible sur téléphone, et une mise en ligne clé en main.",
      "Le développement est réalisé par Najah Taha, ingénieur en cybersécurité de formation : HTTPS, formulaires protégés et données clients traitées avec rigueur dès la conception. Le design est assuré par Mohamed Nassik, infographiste, pour que le site reprenne votre logo, vos couleurs et l'esprit de vos supports imprimés.",
    ],
    offers: [
      { title: "Site vitrine", text: "Présentez vos services, vos réalisations et vos coordonnées, avec un parcours simple jusqu'au bouton d'appel, de WhatsApp ou de devis." },
      { title: "Site de réservation ou de services", text: "Chambres, prestations, tarifs, formulaire de demande : un site pensé pour que vos clients passent à l'action." },
      { title: "Blog et site de contenu", text: "Un site éditorial rapide, bien structuré et prêt pour le référencement, que vous pouvez faire vivre." },
      { title: "Refonte de site existant", text: "Un site ancien, lent ou peu lisible sur mobile ? Nous le repensons en gardant ce qui fonctionne." },
    ],
    steps: [
      { title: "Appel découverte", text: "Nous écoutons votre activité, vos clients et vos objectifs." },
      { title: "Maquette validée", text: "Vous voyez et validez le design avant tout développement." },
      { title: "Développement", text: "Site responsive, rapide et sécurisé, testé sur mobile et ordinateur." },
      { title: "Mise en ligne", text: "Nous publions le site, vérifions le référencement de base et vous expliquons comment le gérer." },
    ],
    projects: ["pressing-zerktouni", "hotel-ryad", "zuoss-shop", "taj-auto-accessoire"],
    faq: [
      { question: "Combien de temps pour créer un site web à Casablanca ?", answer: "Comptez en général de 2 à 6 semaines selon le nombre de pages et les fonctionnalités. Un site vitrine simple est plus rapide ; une boutique en ligne demande plus de temps. Le délai précis est donné dans le devis." },
      { question: "Mon site sera-t-il lisible sur téléphone ?", answer: "Oui. Chaque site est conçu en priorité pour le mobile, puis adapté à la tablette et à l'ordinateur, car la majorité des visites viennent du téléphone." },
      { question: "Le site sera-t-il sécurisé ?", answer: "Oui. Nous mettons en place le HTTPS, protégeons les formulaires contre le spam et les injections, et traitons les données de vos clients avec rigueur dès la conception." },
      { question: "Pouvez-vous refaire mon site actuel ?", answer: "Oui. Nous analysons l'existant, conservons les contenus utiles et reconstruisons un site plus rapide, plus clair et plus facile à trouver sur Google." },
    ],
    serviceType: "Création de site web",
  },
  {
    slug: "creation-logo-casablanca",
    lang: "fr",
    alt: "logo-design-casablanca",
    label: "Création de logo et identité visuelle à Casablanca",
    title: "Création de logo à Casablanca | MedStudio",
    description:
      "Création de logo et d'identité visuelle à Casablanca : logo, charte graphique, papeterie et supports sur mesure pour votre marque. Devis gratuit.",
    h1: "Création de logo et d'identité visuelle à Casablanca",
    kicker: "Logo · Charte graphique · Papeterie",
    intro: [
      "Une marque forte se reconnaît en un coup d'œil. À Casablanca, MedStudio crée des logos et des identités visuelles qui traduisent votre positionnement et restent lisibles partout : sur un emballage, une enseigne, un écran de téléphone ou une carte de visite.",
      "Mohamed Nassik, infographiste, conçoit chaque identité sur mesure : recherche et pistes de logo, choix des couleurs et des typographies, puis charte graphique pour que votre image reste cohérente sur tous vos supports, imprimés comme numériques.",
    ],
    offers: [
      { title: "Logo", text: "Plusieurs pistes créatives, une version finale en formats vectoriel et web, utilisable en couleur, en noir et blanc et sur fond sombre." },
      { title: "Charte graphique", text: "Couleurs, typographies, règles d'usage du logo : tout ce qu'il faut pour garder une image cohérente dans le temps." },
      { title: "Papeterie et supports", text: "Cartes de visite, en-têtes, plaquettes, présentations et kits réseaux sociaux, aux couleurs de votre marque." },
      { title: "Refonte de logo", text: "Votre logo a vieilli ou ne convient plus à votre activité ? Nous le modernisons en gardant ce qui vous identifie." },
    ],
    steps: [
      { title: "Brief", text: "Votre activité, vos clients, vos valeurs et vos références." },
      { title: "Pistes créatives", text: "Les premières propositions arrivent rapidement, pour avancer ensemble." },
      { title: "Affinage", text: "Vous choisissez une piste, nous la peaufinons jusqu'à la validation." },
      { title: "Livraison des fichiers", text: "Logo et charte dans tous les formats utiles, prêts pour l'imprimeur et le web." },
    ],
    projects: ["volt", "eclats-de-reves", "ifni", "aqua-fun-club"],
    faq: [
      { question: "Que comprend la création d'un logo ?", answer: "Une phase de recherche, plusieurs pistes, des retouches jusqu'à validation, puis la livraison des fichiers dans les formats utiles (vectoriel, images pour le web et pour l'impression)." },
      { question: "Combien de temps faut-il pour créer une identité visuelle ?", answer: "Les premières pistes arrivent en quelques jours. Une identité complète avec charte graphique demande ensuite quelques semaines, selon le nombre de supports." },
      { question: "Puis-je utiliser mon logo à l'impression et sur le web ?", answer: "Oui. Vous recevez des fichiers adaptés aux deux usages, y compris des versions sur fond clair, sur fond sombre et en noir et blanc." },
      { question: "Pouvez-vous aussi créer mon site ou mes supports imprimés ?", answer: "Oui. Le design et le développement web sont réalisés au sein de MedStudio, ce qui garantit une image cohérente du logo jusqu'au site." },
    ],
    serviceType: "Création de logo et identité visuelle",
  },
  {
    slug: "design-print-packaging-casablanca",
    lang: "fr",
    alt: "print-packaging-design-casablanca",
    label: "Design print et packaging à Casablanca",
    title: "Design print et packaging à Casablanca | MedStudio",
    description:
      "Design print et packaging à Casablanca : brochures, catalogues, flyers, étiquettes et emballages. Fichiers prêts pour l'imprimeur. Devis gratuit.",
    h1: "Design print et packaging à Casablanca",
    kicker: "Brochures · Catalogues · Étiquettes · Emballages",
    intro: [
      "Un bon support imprimé se remarque, se lit facilement et reflète votre marque. MedStudio crée à Casablanca des brochures, catalogues, flyers, affiches, étiquettes et emballages pour les marques de l'agroalimentaire, de la cosmétique, de l'hôtellerie, de la santé et de la distribution.",
      "Chaque fichier est préparé aux normes de l'imprimerie : formats, fonds perdus, couleurs et mentions. Vous pouvez le confier à l'imprimeur de votre choix, ou nous pouvons assurer le suivi de fabrication avec vous.",
    ],
    offers: [
      { title: "Catalogues et brochures", text: "Mise en page claire, photographie valorisée et hiérarchie des informations, du dépliant au catalogue produits." },
      { title: "Packaging et étiquettes", text: "Sachets, boîtes, bocaux, flacons : des emballages lisibles en rayon, avec les mentions réglementaires bien intégrées." },
      { title: "Flyers, affiches et roll-ups", text: "Des supports d'événement et de communication qui captent le regard et restent lisibles à distance." },
      { title: "Mockups et présentation", text: "Des visuels réalistes de vos supports avant impression, pour valider et présenter votre projet." },
    ],
    steps: [
      { title: "Brief et format", text: "Support, quantité, dimensions et contraintes d'impression." },
      { title: "Création", text: "Premières propositions, puis ajustements jusqu'à validation." },
      { title: "Fichiers prêts à imprimer", text: "Export aux normes de l'imprimeur, avec fonds perdus et repères de coupe." },
      { title: "Suivi de fabrication", text: "Sur demande, nous vérifions l'épreuve et le rendu final avec votre imprimeur." },
    ],
    projects: ["luno-food-industry", "balea", "galderma", "eclats-de-reves"],
    faq: [
      { question: "Livrez-vous des fichiers prêts pour l'imprimeur ?", answer: "Oui. Les fichiers sont préparés aux bonnes normes d'impression (dimensions, fonds perdus, couleurs) et livrés dans les formats demandés par votre imprimeur." },
      { question: "Faites-vous aussi des emballages et des étiquettes ?", answer: "Oui : sachets, boîtes, étiquettes de produits alimentaires et cosmétiques, avec les mentions utiles intégrées à la mise en page." },
      { question: "Peut-on recevoir un aperçu avant impression ?", answer: "Oui. Nous réalisons des mockups réalistes de vos supports pour valider le rendu avant de lancer la production." },
      { question: "Travaillez-vous avec n'importe quel imprimeur ?", answer: "Oui. Vous choisissez votre imprimeur, ou nous pouvons nous charger du suivi de fabrication avec lui." },
    ],
    serviceType: "Design print et packaging",
  },
  {
    slug: "boutique-en-ligne-casablanca",
    lang: "fr",
    alt: "online-store-casablanca",
    label: "Boutique en ligne à Casablanca",
    title: "Création de boutique en ligne à Casablanca | MedStudio",
    description:
      "Création de boutique en ligne à Casablanca : catalogue, panier, commandes et site sécurisé, adapté au mobile. Boutique e-commerce sur mesure. Devis gratuit.",
    h1: "Création de boutique en ligne à Casablanca",
    kicker: "E-commerce · Catalogue · Commandes",
    intro: [
      "Vendre en ligne demande un site clair, rapide et rassurant. MedStudio crée à Casablanca des boutiques en ligne sur mesure : catalogue de produits, fiches détaillées, panier, prise de commande et gestion simple de vos articles, avec un design à l'image de votre marque.",
      "Najah Taha, développeur et ingénieur en cybersécurité de formation, soigne la fiabilité de la boutique : site en HTTPS, formulaires protégés et données clients traitées avec sérieux. Mohamed Nassik, infographiste, conçoit des visuels et un parcours d'achat qui donnent confiance.",
    ],
    offers: [
      { title: "Catalogue et fiches produits", text: "Catégories, filtres, photos, descriptions et promotions, pour que vos clients trouvent vite ce qu'ils cherchent." },
      { title: "Panier et commande", text: "Un parcours d'achat court et lisible sur mobile, pour limiter les abandons." },
      { title: "Gestion simple", text: "Un espace d'administration pour ajouter vos produits, modifier les prix et suivre les commandes, avec une prise en main expliquée." },
      { title: "Visuels et marque", text: "Bannières, visuels de collection et identité cohérente avec vos supports imprimés." },
    ],
    steps: [
      { title: "Cadrage", text: "Produits, volumes, mode de livraison et de paiement souhaités." },
      { title: "Maquette", text: "Page d'accueil, fiche produit et panier validés avant développement." },
      { title: "Développement", text: "Boutique rapide, sécurisée et testée sur mobile." },
      { title: "Formation et lancement", text: "Nous vous montrons comment gérer vos produits, puis nous mettons la boutique en ligne." },
    ],
    projects: ["zuoss-shop", "taj-auto-accessoire", "pressing-zerktouni", "hotel-ryad"],
    faq: [
      { question: "Combien de temps pour lancer une boutique en ligne ?", answer: "En général de 3 à 6 semaines selon le nombre de produits et de fonctionnalités. Le délai précis est indiqué dans le devis." },
      { question: "Pourrai-je gérer mes produits moi-même ?", answer: "Oui. Vous disposez d'un espace d'administration pour ajouter des produits, modifier les prix et suivre les commandes, et nous vous expliquons comment l'utiliser." },
      { question: "La boutique sera-t-elle sécurisée ?", answer: "Oui. Le site est en HTTPS, les formulaires sont protégés et les données clients sont traitées avec rigueur dès la conception." },
      { question: "La boutique fonctionnera-t-elle bien sur téléphone ?", answer: "Oui. Elle est conçue d'abord pour le mobile, où se font la plupart des achats, puis adaptée à l'ordinateur." },
    ],
    serviceType: "Création de boutique en ligne",
  },
  {
    slug: "infographiste-casablanca",
    lang: "fr",
    alt: "graphic-designer-casablanca",
    label: "Infographiste à Casablanca",
    title: "Infographiste à Casablanca | MedStudio",
    description:
      "Infographiste à Casablanca : logo, identité visuelle, brochures, catalogues, étiquettes et packaging. Mohamed Nassik crée vos supports. Devis gratuit.",
    h1: "Infographiste à Casablanca",
    kicker: "Logo · Print · Packaging · Réseaux sociaux",
    intro: [
      "Vous cherchez un infographiste à Casablanca pour donner une vraie image à votre marque ? Mohamed Nassik conçoit des logos, des identités visuelles et tous les supports du quotidien : cartes de visite, brochures, catalogues, flyers, étiquettes, emballages et visuels pour les réseaux sociaux.",
      "Il travaille pour des marques de l'agroalimentaire, de la cosmétique, de l'hôtellerie, de la santé et de la distribution. Chaque projet commence par un brief clair, passe par des pistes créatives que vous validez, et se termine par des fichiers propres, prêts pour l'imprimeur comme pour le web.",
    ],
    offers: [
      { title: "Logo et identité visuelle", text: "Un logo lisible partout, une palette et des typographies cohérentes, et une charte pour garder la même image dans le temps." },
      { title: "Brochures et catalogues", text: "Une mise en page claire qui valorise vos produits et facilite la lecture, du dépliant au catalogue complet." },
      { title: "Packaging et étiquettes", text: "Des emballages qui se démarquent en rayon, avec les mentions utiles bien intégrées." },
      { title: "Visuels et mockups", text: "Des présentations réalistes de vos supports pour valider avant impression et présenter votre projet." },
    ],
    steps: [
      { title: "Brief", text: "Votre activité, vos clients et vos références." },
      { title: "Pistes créatives", text: "Premières propositions rapides pour avancer ensemble." },
      { title: "Ajustements", text: "Nous affinons jusqu'à ce que le rendu vous corresponde." },
      { title: "Fichiers livrés", text: "Fichiers sources et formats prêts pour l'imprimeur et le web." },
    ],
    projects: ["volt", "eclats-de-reves", "luno-food-industry", "balea"],
    faq: [
      { question: "Quelle est la différence entre un infographiste et un graphiste ?", answer: "Dans l'usage courant, les deux termes désignent le même métier : concevoir des visuels (logos, supports imprimés, packaging, visuels web). Au Maroc, « infographiste » est le terme le plus employé." },
      { question: "Travaillez-vous uniquement à Casablanca ?", answer: "Nous sommes basés à Casablanca, mais la plupart des échanges se font à distance (téléphone, WhatsApp, visio) : nous travaillons avec des clients dans tout le Maroc et à l'international." },
      { question: "Puis-je vous confier le logo puis le site web ?", answer: "Oui. Mohamed Nassik conçoit l'identité et Najah Taha, développeur web, réalise le site : le brief est unique et l'image reste cohérente du logo jusqu'à l'écran." },
      { question: "Quels fichiers recevrai-je ?", answer: "Les fichiers sources et les exports utiles : formats vectoriels, images pour le web et fichiers prêts pour l'impression, selon les supports commandés." },
    ],
    serviceType: "Services d'infographie",
  },
  {
    slug: "developpeur-web-casablanca",
    lang: "fr",
    alt: "web-developer-casablanca",
    label: "Développeur web à Casablanca",
    title: "Développeur web à Casablanca | MedStudio",
    description:
      "Développeur web à Casablanca : sites vitrines, boutiques en ligne et applications sur mesure, rapides et sécurisés. Najah Taha, ingénieur en cybersécurité.",
    h1: "Développeur web à Casablanca",
    kicker: "Sites sur mesure · Sécurité · Performance",
    intro: [
      "Besoin d'un développeur web à Casablanca pour un site qui soit à la fois beau, rapide et sûr ? Najah Taha conçoit et développe des sites vitrines, des boutiques en ligne et des interfaces sur mesure, avec les technologies web modernes.",
      "Ingénieur en cybersécurité de formation, il intègre la sécurité dès le départ : HTTPS, formulaires protégés, gestion soignée des données. Il travaille main dans la main avec l'infographiste de MedStudio pour que le design validé soit fidèlement reproduit à l'écran.",
    ],
    offers: [
      { title: "Sites vitrines et de services", text: "Un site clair qui présente votre activité et mène vos visiteurs jusqu'au contact." },
      { title: "Boutiques en ligne", text: "Catalogue, panier et commandes, avec une administration simple pour gérer vos produits." },
      { title: "Performance et référencement de base", text: "Pages rapides, balises soignées, plan du site et données structurées pour être bien compris par Google." },
      { title: "Sécurité et maintenance", text: "Bonnes pratiques de sécurité à la conception, puis un accompagnement pour garder le site à jour." },
    ],
    steps: [
      { title: "Cadrage", text: "Objectifs, pages, fonctionnalités et contraintes techniques." },
      { title: "Maquette", text: "Le design est validé avant le développement." },
      { title: "Développement", text: "Code propre, site responsive, testé sur mobile et ordinateur." },
      { title: "Mise en ligne et suivi", text: "Publication, vérifications et explications pour le gérer vous-même." },
    ],
    projects: ["pressing-zerktouni", "hotel-ryad", "zuoss-shop", "taj-auto-accessoire"],
    faq: [
      { question: "Quelles technologies utilisez-vous ?", answer: "Des technologies web modernes (HTML, CSS, React) pour des sites rapides, ainsi que d'autres outils selon le besoin du projet. Le choix est expliqué dans le devis." },
      { question: "Mon site sera-t-il sécurisé ?", answer: "Oui. Le HTTPS, la protection des formulaires et la gestion soignée des données font partie du travail dès la conception." },
      { question: "Pouvez-vous reprendre un site existant ?", answer: "Oui. Nous analysons l'existant, conservons ce qui fonctionne et corrigeons la lenteur, la sécurité ou l'affichage mobile." },
      { question: "Pouvez-vous développer un design que j'ai déjà ?", answer: "Oui. Si vous disposez déjà d'une maquette, nous pouvons nous occuper uniquement du développement." },
    ],
    serviceType: "Développement web",
  },
];
