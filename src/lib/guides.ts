/** Practical guides (FR + EN). General professional knowledge: no prices, no invented figures. */
export type Guide = {
  slug: string;
  lang: "fr" | "en";
  alt: string;
  title: string;
  description: string;
  h1: string;
  date: string;
  readMin: number;
  intro: string;
  sections: { h2: string; paras: string[]; bullets?: string[] }[];
  /** slug of the landing page to link to (same language). */
  landing: string;
};

export const GUIDES: Guide[] = [
  /* ---------------------------------------------------------------- FR */
  {
    slug: "site-vitrine-ou-boutique-en-ligne",
    lang: "fr",
    alt: "showcase-website-or-online-store",
    title: "Site vitrine ou boutique en ligne : que choisir ? | MedStudio",
    description: "Site vitrine ou boutique en ligne ? Les différences, les questions à se poser et comment choisir selon votre activité, votre budget et vos clients.",
    h1: "Site vitrine ou boutique en ligne : que choisir ?",
    date: "2026-12-23",
    readMin: 4,
    intro: "Avant de lancer un site web, la première décision est simple en apparence : voulez-vous présenter votre activité, ou vendre directement en ligne ? Le choix change le design, le budget et le temps de réalisation. Voici comment trancher.",
    sections: [
      {
        h2: "Le site vitrine : se faire connaître et se faire contacter",
        paras: ["Un site vitrine présente votre entreprise, vos services et vos réalisations. Il a un objectif principal : amener le visiteur à vous appeler, vous écrire sur WhatsApp ou demander un devis. Il convient très bien aux entreprises de services, aux artisans, aux hôtels, aux cabinets et à toute activité où la vente se conclut par un échange."],
        bullets: ["Mise en ligne plus rapide", "Entretien léger", "Idéal pour apparaître sur Google avec votre activité et votre ville"],
      },
      {
        h2: "La boutique en ligne : vendre sans intermédiaire",
        paras: ["Une boutique permet au client de choisir un produit, de le mettre au panier et de commander. Elle demande un catalogue, des fiches produits soignées, un parcours d'achat simple sur mobile et une gestion des commandes. C'est un projet plus riche, mais il fonctionne même quand vous ne répondez pas au téléphone."],
        bullets: ["Catalogue et fiches produits", "Panier et prise de commande", "Espace d'administration pour gérer vos articles"],
      },
      {
        h2: "Cinq questions pour décider",
        paras: ["Répondez honnêtement à ces questions :"],
        bullets: [
          "Vos clients achètent-ils sans vous parler ? Si oui, pensez boutique.",
          "Avez-vous un catalogue qui change souvent ? Une boutique facilite les mises à jour.",
          "Vos prix dépendent-ils de chaque cas ? Un site vitrine avec demande de devis est plus adapté.",
          "Pouvez-vous gérer des commandes et des livraisons au quotidien ?",
          "Voulez-vous commencer simplement et grandir ensuite ? Un site vitrine bien conçu peut évoluer vers une boutique.",
        ],
      },
      {
        h2: "Dans les deux cas : mobile, vitesse et sécurité",
        paras: ["La majorité des visites viennent du téléphone : le site doit être lisible, rapide et rassurant. Le HTTPS, des formulaires protégés et un design clair comptent autant pour un site vitrine que pour une boutique."],
      },
    ],
    landing: "creation-site-web-casablanca",
  },
  {
    slug: "comment-choisir-un-logo-professionnel",
    lang: "fr",
    alt: "how-to-choose-a-professional-logo",
    title: "Comment choisir un logo professionnel : 7 critères | MedStudio",
    description: "Un bon logo est simple, lisible et durable. Les 7 critères pour juger un logo et préparer un brief efficace avec votre infographiste.",
    h1: "Comment choisir un logo professionnel : 7 critères",
    date: "2026-12-23",
    readMin: 4,
    intro: "Votre logo apparaît sur vos emballages, votre site, vos cartes de visite et votre enseigne. Mieux vaut le choisir avec méthode. Voici sept critères pour juger un logo, et comment préparer un brief qui aide votre infographiste.",
    sections: [
      {
        h2: "Les 7 critères d'un bon logo",
        paras: ["Un logo réussi n'est pas le plus compliqué : c'est celui qui fonctionne partout."],
        bullets: [
          "Simple : reconnaissable en quelques secondes.",
          "Lisible en petit : testez-le sur un écran de téléphone et sur un tampon.",
          "Adapté à votre activité : il reflète votre univers, pas celui du voisin.",
          "Décliné : il existe en couleur, en noir et blanc, sur fond clair et sur fond sombre.",
          "Durable : il évite les modes qui vieillissent vite.",
          "Original : il ne ressemble pas à un concurrent.",
          "Vectoriel : le fichier peut être agrandi sans perdre en qualité.",
        ],
      },
      {
        h2: "Préparer un brief efficace",
        paras: ["Plus le brief est clair, plus les premières pistes sont justes. Préparez :"],
        bullets: ["Votre activité et vos clients types", "Trois mots qui décrivent votre marque", "Des logos que vous aimez (et ceux que vous n'aimez pas)", "Les endroits où le logo sera utilisé"],
      },
      {
        h2: "Les erreurs fréquentes",
        paras: ["Trop de détails, trop de couleurs, une police illisible, un logo copié ou un fichier livré uniquement en image basse définition. Demandez toujours les fichiers vectoriels et une version pour fond sombre."],
      },
      {
        h2: "Du logo à l'identité complète",
        paras: ["Un logo seul ne fait pas une marque. Une charte graphique (couleurs, typographies, règles d'usage) garde votre image cohérente sur vos supports imprimés et sur votre site."],
      },
    ],
    landing: "creation-logo-casablanca",
  },
  {
    slug: "fichiers-pour-imprimeur-fond-perdu-cmjn",
    lang: "fr",
    alt: "print-ready-files-bleed-cmyk",
    title: "Fichiers pour l'imprimeur : fond perdu, CMJN, vectoriel | MedStudio",
    description: "Fond perdu, CMJN, résolution, polices vectorisées : le guide pour préparer des fichiers prêts à imprimer et éviter les mauvaises surprises.",
    h1: "Fichiers pour l'imprimeur : fond perdu, CMJN et résolution",
    date: "2026-12-23",
    readMin: 4,
    intro: "Un beau design peut être gâché par un fichier mal préparé : bords blancs, couleurs ternes, texte flou. Voici les bases à connaître avant d'envoyer un fichier à l'imprimeur.",
    sections: [
      {
        h2: "Le fond perdu",
        paras: ["Les machines coupent le papier avec une légère tolérance. Pour éviter un liseré blanc, le visuel doit dépasser du format final : c'est le fond perdu, souvent de 3 mm de chaque côté. Les textes importants restent à l'intérieur d'une marge de sécurité."],
      },
      {
        h2: "CMJN ou RVB ?",
        paras: ["Les écrans affichent en RVB, l'impression utilise le CMJN (cyan, magenta, jaune, noir). Un design conçu en RVB peut paraître plus terne une fois imprimé. Travaillez en CMJN pour le print et demandez une épreuve quand la couleur est critique, par exemple pour un logo ou un emballage."],
      },
      {
        h2: "La résolution des images",
        paras: ["Pour l'impression, les images doivent généralement avoir une résolution de 300 ppp à la taille finale. Une image téléchargée sur un site web, souvent en basse définition, donnera un résultat flou."],
      },
      {
        h2: "Polices, traits et format de fichier",
        paras: ["Vectorisez ou incorporez les polices pour éviter les substitutions. Gardez les logos en vectoriel. Le PDF imprimeur, avec repères de coupe et fonds perdus, est le format le plus sûr ; demandez à votre imprimeur ses exigences exactes."],
      },
      {
        h2: "Vérifier avant de lancer la production",
        paras: ["Relisez les textes, vérifiez les mentions obligatoires sur les étiquettes et demandez une épreuve ou un mockup pour valider le rendu."],
      },
    ],
    landing: "design-print-packaging-casablanca",
  },
  {
    slug: "checklist-site-web-rapide-et-securise",
    lang: "fr",
    alt: "fast-secure-website-checklist",
    title: "Checklist : un site web rapide et sécurisé | MedStudio",
    description: "HTTPS, mobile, vitesse, formulaires protégés, mises à jour, sauvegardes : la checklist pour un site fiable et bien vu par Google.",
    h1: "Checklist : un site web rapide, sécurisé et bien référencé",
    date: "2026-12-23",
    readMin: 5,
    intro: "Un site lent ou peu sûr fait fuir les visiteurs et nuit à votre image. Cette checklist reprend les points essentiels à vérifier, que vous créiez un site neuf ou que vous fassiez auditer l'existant.",
    sections: [
      {
        h2: "Sécurité",
        paras: ["Les bases protègent vos visiteurs et votre réputation."],
        bullets: ["HTTPS actif sur toutes les pages", "Formulaires protégés contre le spam et les injections", "Mots de passe solides et accès d'administration limités", "Mises à jour régulières des outils et extensions", "Sauvegardes régulières, testées"],
      },
      {
        h2: "Vitesse",
        paras: ["Une page qui s'affiche vite retient mieux le visiteur et plaît aussi à Google."],
        bullets: ["Images compressées et aux bonnes dimensions", "Peu de scripts inutiles", "Polices limitées", "Affichage soigné sur connexion mobile"],
      },
      {
        h2: "Mobile",
        paras: ["La majorité des visites viennent du téléphone. Testez votre site sur un vrai téléphone : texte lisible, boutons faciles à toucher, bouton d'appel ou de WhatsApp visible."],
      },
      {
        h2: "Référencement de base",
        paras: ["Chaque page doit avoir un titre et une description uniques, un seul titre principal, des images décrites, un plan du site (sitemap) et un fichier robots.txt. Les données structurées aident Google à comprendre votre activité."],
      },
      {
        h2: "Contenu et contact",
        paras: ["Indiquez clairement qui vous êtes, ce que vous proposez, où vous êtes et comment vous joindre. Des exemples de réalisations rassurent plus qu'une longue présentation."],
      },
    ],
    landing: "developpeur-web-casablanca",
  },
  {
    slug: "fiche-google-business-profile-guide",
    lang: "fr",
    alt: "google-business-profile-guide",
    title: "Google Business Profile : bien configurer votre fiche | MedStudio",
    description: "Comment créer et optimiser votre fiche Google Business Profile : catégorie, description, photos, avis et lien vers votre site pour être mieux vu.",
    h1: "Google Business Profile : comment bien configurer votre fiche",
    date: "2026-12-23",
    readMin: 4,
    intro: "Quand quelqu'un cherche un service près de chez lui, Google affiche d'abord les fiches d'entreprises. Une fiche Google Business Profile complète vous rend visible et rassure avant même le premier contact.",
    sections: [
      {
        h2: "1. Renseigner les informations de base",
        paras: ["Le nom doit correspondre à votre nom réel, sans mots-clés ajoutés. Choisissez la catégorie principale la plus précise possible, ajoutez vos catégories secondaires, votre téléphone, vos horaires et votre zone d'intervention."],
      },
      {
        h2: "2. Rédiger une description claire",
        paras: ["Expliquez en quelques phrases ce que vous faites, pour qui et où. Écrivez naturellement, sans bourrage de mots-clés ni promesse que vous ne pouvez pas tenir."],
      },
      {
        h2: "3. Ajouter de vraies photos",
        paras: ["Un logo carré, une photo de couverture et des photos de vos réalisations donnent confiance. Utilisez de vraies images de votre activité."],
      },
      {
        h2: "4. Obtenir des avis authentiques",
        paras: ["Demandez un avis à vos clients satisfaits, sans jamais en acheter ni en inventer. Répondez à chaque avis, positif ou critique, avec courtoisie."],
      },
      {
        h2: "5. Relier la fiche à votre site",
        paras: ["Ajoutez l'adresse de votre site : il doit être rapide, lisible sur mobile et afficher les mêmes coordonnées que la fiche. Un site bien structuré et une fiche à jour se renforcent mutuellement."],
      },
    ],
    landing: "creation-site-web-casablanca",
  },
  /* ---------------------------------------------------------------- EN */
  {
    slug: "showcase-website-or-online-store",
    lang: "en",
    alt: "site-vitrine-ou-boutique-en-ligne",
    title: "Showcase Website or Online Store: Which to Choose? | MedStudio",
    description: "Showcase website or online store? The differences, the questions to ask and how to choose based on your business, budget and customers.",
    h1: "Showcase website or online store: which one should you choose?",
    date: "2026-12-23",
    readMin: 4,
    intro: "Before launching a website, the first decision looks simple: do you want to present your business, or sell directly online? The choice changes the design, the budget and the timeline. Here is how to decide.",
    sections: [
      {
        h2: "The showcase website: get known and get contacted",
        paras: ["A showcase website presents your company, your services and your work. It has one main goal: to lead visitors to call you, message you on WhatsApp or ask for a quote. It suits service companies, craftspeople, hotels, practices and any business where the sale is closed through a conversation."],
        bullets: ["Faster to launch", "Light upkeep", "Ideal to appear on Google with your business and your city"],
      },
      {
        h2: "The online store: sell without an intermediary",
        paras: ["A store lets customers choose a product, add it to a cart and order. It needs a catalogue, well-made product pages, a simple mobile buying journey and order management. It is a bigger project, but it works even when you cannot answer the phone."],
        bullets: ["Catalogue and product pages", "Cart and ordering", "Admin area to manage your products"],
      },
      {
        h2: "Five questions to decide",
        paras: ["Answer these honestly:"],
        bullets: [
          "Do your customers buy without talking to you? If yes, think store.",
          "Does your catalogue change often? A store makes updates easier.",
          "Do your prices depend on each case? A showcase site with a quote request fits better.",
          "Can you handle orders and deliveries day to day?",
          "Do you want to start simple and grow later? A well-built showcase site can evolve into a store.",
        ],
      },
      {
        h2: "Either way: mobile, speed and security",
        paras: ["Most visits come from phones: the site must be readable, fast and reassuring. HTTPS, protected forms and a clear design matter as much for a showcase site as for a store."],
      },
    ],
    landing: "web-design-casablanca",
  },
  {
    slug: "how-to-choose-a-professional-logo",
    lang: "en",
    alt: "comment-choisir-un-logo-professionnel",
    title: "How to Choose a Professional Logo: 7 Criteria | MedStudio",
    description: "A good logo is simple, readable and lasting. Seven criteria to judge a logo and how to prepare an effective brief for your designer.",
    h1: "How to choose a professional logo: 7 criteria",
    date: "2026-12-23",
    readMin: 4,
    intro: "Your logo appears on your packaging, your website, your business cards and your sign. It deserves a method. Here are seven criteria to judge a logo, and how to prepare a brief that helps your designer.",
    sections: [
      {
        h2: "The 7 criteria of a good logo",
        paras: ["A successful logo is not the most complicated one: it is the one that works everywhere."],
        bullets: [
          "Simple: recognisable in seconds.",
          "Readable small: test it on a phone screen and on a stamp.",
          "Fit for your business: it reflects your world, not your neighbour's.",
          "Versatile: it exists in colour, in black and white, on light and on dark backgrounds.",
          "Lasting: it avoids trends that age quickly.",
          "Original: it does not look like a competitor.",
          "Vector: the file can be enlarged without losing quality.",
        ],
      },
      {
        h2: "Preparing an effective brief",
        paras: ["The clearer the brief, the better the first routes. Prepare:"],
        bullets: ["Your business and typical customers", "Three words that describe your brand", "Logos you like (and ones you dislike)", "Where the logo will be used"],
      },
      {
        h2: "Common mistakes",
        paras: ["Too much detail, too many colours, an unreadable typeface, a copied logo, or files delivered only as low-resolution images. Always ask for vector files and a version for dark backgrounds."],
      },
      {
        h2: "From a logo to a full identity",
        paras: ["A logo alone does not make a brand. Brand guidelines (colours, typefaces, usage rules) keep your image consistent across printed materials and your website."],
      },
    ],
    landing: "logo-design-casablanca",
  },
  {
    slug: "print-ready-files-bleed-cmyk",
    lang: "en",
    alt: "fichiers-pour-imprimeur-fond-perdu-cmjn",
    title: "Print-Ready Files: Bleed, CMYK and Resolution | MedStudio",
    description: "Bleed, CMYK, resolution, outlined fonts: the guide to preparing print-ready files and avoiding unpleasant surprises at the printer.",
    h1: "Print-ready files: bleed, CMYK and resolution",
    date: "2026-12-23",
    readMin: 4,
    intro: "A good design can be ruined by a badly prepared file: white edges, dull colours, blurry text. Here are the basics to know before sending a file to the printer.",
    sections: [
      {
        h2: "Bleed",
        paras: ["Machines cut paper with a slight tolerance. To avoid a white edge, the artwork must extend past the final size: this is the bleed, often 3 mm on each side. Important text stays inside a safety margin."],
      },
      {
        h2: "CMYK or RGB?",
        paras: ["Screens display in RGB, while print uses CMYK (cyan, magenta, yellow, black). A design made in RGB can look duller once printed. Work in CMYK for print, and ask for a proof when colour is critical, for example for a logo or packaging."],
      },
      {
        h2: "Image resolution",
        paras: ["For print, images generally need a resolution of 300 ppi at final size. An image saved from a website, usually low resolution, will look blurry."],
      },
      {
        h2: "Fonts, lines and file format",
        paras: ["Outline or embed fonts to avoid substitutions. Keep logos as vectors. A print PDF with crop marks and bleed is the safest format; ask your printer for its exact requirements."],
      },
      {
        h2: "Check before production",
        paras: ["Proofread the text, check the mandatory mentions on labels and ask for a proof or mockup to approve the result."],
      },
    ],
    landing: "print-packaging-design-casablanca",
  },
  {
    slug: "fast-secure-website-checklist",
    lang: "en",
    alt: "checklist-site-web-rapide-et-securise",
    title: "Checklist: A Fast and Secure Website | MedStudio",
    description: "HTTPS, mobile, speed, protected forms, updates and backups: the checklist for a reliable website that Google understands.",
    h1: "Checklist: a fast, secure and search-friendly website",
    date: "2026-12-23",
    readMin: 5,
    intro: "A slow or unsafe site drives visitors away and harms your image. This checklist covers the essentials to check, whether you are building a new site or auditing an existing one.",
    sections: [
      {
        h2: "Security",
        paras: ["The basics protect your visitors and your reputation."],
        bullets: ["HTTPS enabled on every page", "Forms protected against spam and injection", "Strong passwords and limited admin access", "Regular updates of tools and plugins", "Regular, tested backups"],
      },
      {
        h2: "Speed",
        paras: ["A page that loads quickly keeps visitors and pleases Google."],
        bullets: ["Compressed, correctly sized images", "Few unnecessary scripts", "Limited fonts", "A careful display on mobile connections"],
      },
      {
        h2: "Mobile",
        paras: ["Most visits come from phones. Test your site on a real phone: readable text, buttons easy to tap, a visible call or WhatsApp button."],
      },
      {
        h2: "SEO basics",
        paras: ["Every page needs a unique title and description, a single main heading, described images, a sitemap and a robots.txt file. Structured data helps Google understand your business."],
      },
      {
        h2: "Content and contact",
        paras: ["State clearly who you are, what you offer, where you are and how to reach you. Examples of your work reassure more than a long presentation."],
      },
    ],
    landing: "web-developer-casablanca",
  },
  {
    slug: "google-business-profile-guide",
    lang: "en",
    alt: "fiche-google-business-profile-guide",
    title: "Google Business Profile: Set Up Your Listing Well | MedStudio",
    description: "How to create and optimise your Google Business Profile: category, description, photos, reviews and a link to your website to be seen more.",
    h1: "Google Business Profile: how to set up your listing well",
    date: "2026-12-23",
    readMin: 4,
    intro: "When someone looks for a service nearby, Google shows business listings first. A complete Google Business Profile makes you visible and reassures people before the first contact.",
    sections: [
      {
        h2: "1. Fill in the basic information",
        paras: ["The name must match your real business name, with no added keywords. Pick the most precise main category, add secondary categories, your phone number, opening hours and service area."],
      },
      {
        h2: "2. Write a clear description",
        paras: ["Explain in a few sentences what you do, for whom and where. Write naturally, without keyword stuffing or promises you cannot keep."],
      },
      {
        h2: "3. Add real photos",
        paras: ["A square logo, a cover photo and photos of your work build trust. Use real images of your activity."],
      },
      {
        h2: "4. Collect authentic reviews",
        paras: ["Ask satisfied customers for a review, and never buy or invent one. Reply to every review, positive or critical, politely."],
      },
      {
        h2: "5. Link the listing to your website",
        paras: ["Add your website address: it should be fast, readable on mobile and show the same contact details as the listing. A well-structured site and an up-to-date listing reinforce each other."],
      },
    ],
    landing: "web-design-casablanca",
  },
];

export const guidesFor = (lang: "fr" | "en") => GUIDES.filter((g) => g.lang === lang);
