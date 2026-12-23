/** Local landing pages: one service, one city. Each has its own unique text, FAQ and examples. */
export type CityPage = {
  slug: string;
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
];
