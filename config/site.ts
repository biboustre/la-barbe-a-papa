export const siteConfig = {
  name: "La Barbe à Papa",
  shortName: "La Barbe à Papa",
  title: "La Barbe à Papa | Coiffeur et barbier à Saint-Raphaël",
  description:
    "La Barbe à Papa, salon de coiffure et barbier à Saint-Raphaël. Coupe homme dès 17 €, taille de barbe, coloration, soins du visage et tresses.",
  url: "https://example.com",
  indexable: false,
  locale: "fr_FR",
  contact: {
    phoneDisplay: "",
    phoneHref: "",
    email: "",
    address: "123 rue Waldeck-Rousseau, 83700 Saint-Raphaël",
    streetAddress: "123 rue Waldeck-Rousseau",
    postalCode: "83700",
    city: "Saint-Raphaël",
    country: "FR",
  },
  openingHours: {
    days: "Du lundi au dimanche",
    daysOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "09:00",
    closes: "19:00",
  },
  booking: {
    provider: "Planity",
    url: null,
    label: "Prendre rendez-vous",
  },
  navigation: [
    { label: "Prestations", href: "#services" },
    { label: "Galerie", href: "#gallery" },
    { label: "Le salon", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "Coiffeur & Barber à Saint-Raphaël",
    title: "Votre style, notre savoir-faire.",
    description:
      "Découvrez La Barbe à Papa, votre salon de coiffure et barber à Saint-Raphaël. Coupe, barbe, coloration et tresses : affirmez votre style.",
    primaryCta: {
      label: "Prendre rendez-vous",
      href: "#contact",
    },
    secondaryCta: {
      label: "Découvrir nos prestations",
      href: "#services",
    },
    image: {
      src: "/images/hero/la-barbe-a-papa-interieur.webp",
      alt: "Intérieur du salon La Barbe à Papa avec fauteuils de coiffure, miroirs lumineux et mur végétal.",
    },
  },
  services: [
    {
      title: "Coupe",
      description: "Une coupe adaptée à votre style et à vos envies.",
      price: 17,
    },
    {
      title: "Barbe",
      description: "Une taille de barbe précise et des contours soignés.",
      price: 10,
    },
    {
      title: "Coupe + barbe",
      description: "Une prestation complète pour votre coupe et votre barbe.",
      price: 25,
    },
    {
      title: "Coloration",
      description: "Une coloration adaptée au résultat souhaité.",
      price: 70,
    },
    {
      title: "Barbe + soin du visage",
      description: "Associez l'entretien de votre barbe à un soin du visage.",
      price: 40,
    },
    {
      title: "Tresses",
      description: "Des coiffures tressées adaptées à votre style.",
      price: null,
    },
  ],

  gallery: {
    eyebrow: "Notre galerie",
    title: "Découvrez notre savoir-faire.",
    description: "Découvrez nos réalisations et l'univers de La Barbe à Papa.",
    items: [
      {
        title: "Dégradé avec raie",
        image: {
          src: "/images/gallery/coupe-degrade-raie.webp",
          alt: "Coupe masculine avec dégradé progressif et raie sur le côté.",
        },
      },
      {
        title: "Dégradé texturé",
        image: {
          src: "/images/gallery/coupe-degrade-texture.webp",
          alt: "Coupe masculine avec cheveux texturés et dégradé sur les côtés.",
        },
      },
      {
        title: "Notre espace coiffure",
        image: {
          src: "/images/gallery/espace-coiffure.webp",
          alt: "Espace coiffure du salon La Barbe à Papa à Saint-Raphaël.",
        },
      },
    ],
  },

  about: {
    eyebrow: "Le salon",
    title: "Un salon dédié à votre style.",
    description:
      "Situé à Saint-Raphaël, La Barbe à Papa vous accueille pour vos coupes, tailles de barbe, colorations, soins du visage et coiffures tressées.",
    advice: "Retrouvez-nous tous les jours, de 9h à 19h.",
    image: {
      src: "/images/about/la-barbe-a-papa-salon.webp",
      alt: "Intérieur du salon La Barbe à Papa avec ses fauteuils de coiffure, ses miroirs lumineux et son espace d'attente.",
    },
    highlights: [
      {
        title: "Coiffure",
        description: "Des coupes adaptées à votre style et à vos envies.",
      },
      {
        title: "Barber",
        description: "Taille de barbe et entretien des contours.",
      },
      {
        title: "Coloration et tresses",
        description: "Des prestations pour personnaliser votre coiffure.",
      },
      {
        title: "Au cœur de Saint-Raphaël",
        description: "Un salon de proximité situé rue Waldeck-Rousseau.",
      },
    ],
  },
  testimonials: [] as readonly {
    quote: string;
    author: string;
    context: string;
  }[],
} as const;

export type SiteConfig = typeof siteConfig;
