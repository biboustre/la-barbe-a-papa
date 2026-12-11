export const siteConfig = {
  name: "Atelier Nova",
  shortName: "Nova",
  description:
    "Un site vitrine moderne pour présenter votre activité, rassurer vos clients et faciliter la prise de contact.",
  url: "https://example.com",
  locale: "fr_FR",
  contact: {
    phoneDisplay: "06 12 34 56 78",
    phoneHref: "+33612345678",
    email: "bonjour@example.com",
    address: "12 rue du Commerce, 75000 Paris",
    city: "Paris",
  },
  navigation: [
    { label: "Services", href: "#services" },
    { label: "Réalisations", href: "#projects" },
    { label: "À propos", href: "#about" },
    { label: "Avis", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "Entreprise locale • Service de proximité",
    title: "Un savoir-faire local, présenté avec professionnalisme.",
    description:
      "Nous accompagnons nos clients avec des prestations fiables, humaines et adaptées à leurs besoins.",
    primaryCta: { label: "Demander un devis", href: "#contact" },
    secondaryCta: { label: "Découvrir nos services", href: "#services" },
    image: {
      src: "/images/hero/hero-main.png",
      alt: "Présentation professionnelle du savoir-faire d'Atelier Nova",
    },
  },
  services: [
    {
      title: "Service principal",
      description:
        "Présente ici le service le plus important de l'entreprise et son bénéfice client.",
    },
    {
      title: "Accompagnement personnalisé",
      description:
        "Explique ce qui différencie l'entreprise et la manière dont elle accompagne ses clients.",
    },
    {
      title: "Intervention rapide",
      description:
        "Mets en avant la disponibilité, la zone d'intervention ou un engagement concret.",
    },
  ],

  projects: {
    eyebrow: "Nos réalisations",
    title: "Quelques projets qui illustrent notre savoir-faire.",
    description:
      "Présentez ici une sélection de réalisations représentatives pour aider les visiteurs à se projeter.",
    items: [
      {
        title: "Projet résidentiel",
        category: "Aménagement",
        description:
          "Une réalisation pensée pour combiner esthétique, fonctionnalité et finitions soignées.",
        image: {
          src: "/images/projects/project-residential.png",
          alt: "Projet résidentiel réalisé par Atelier Nova",
        },
      },
      {
        title: "Projet professionnel",
        category: "Entreprise",
        description:
          "Un projet adapté aux contraintes d’un espace professionnel et aux besoins du client.",
        image: {
          src: "/images/projects/project-custom.png",
          alt: "Projet professionnel réalisé par Atelier Nova",
        },
      },
      {
        title: "Intervention sur mesure",
        category: "Sur mesure",
        description:
          "Une prestation personnalisée avec une attention particulière portée aux détails.",
        image: {
          src: "/images/projects/project-professional.png",
          alt: "Intervention sur mesure réalisée par Atelier Nova",
        },
      },
    ],
  },

  about: {
    eyebrow: "À propos",
    title: "Une relation de confiance avant tout.",
    description:
      "Présentez ici l'entreprise, son expérience, sa manière de travailler et ce qui la différencie. Cette section doit donner au visiteur une raison concrète de vous faire confiance.",
    advice:
      "Conseil : privilégiez des éléments précis et vérifiables comme l'ancienneté, la zone d'intervention, les certifications ou le nombre de projets réalisés.",
    highlights: [
      {
        title: "Interlocuteur unique",
        description:
          "Un contact clair du premier échange jusqu’à la livraison.",
      },
      {
        title: "Devis transparent",
        description:
          "Des prestations définies à l’avance, sans mauvaise surprise.",
      },
      {
        title: "Travail soigné",
        description:
          "Une attention portée aux détails, au rendu et à la qualité.",
      },
      {
        title: "Service local",
        description:
          "Une relation de proximité avec une entreprise accessible.",
      },
    ],
  },
  testimonials: [
    {
      quote:
        "Service impeccable, équipe réactive et résultat conforme à nos attentes.",
      author: "Camille R.",
      context: "Cliente",
    },
    {
      quote:
        "Très bonne communication du début à la fin. Je recommande sans hésiter.",
      author: "Thomas M.",
      context: "Client",
    },
    {
      quote:
        "Une prestation sérieuse, claire et réalisée dans les délais annoncés.",
      author: "Sarah L.",
      context: "Cliente",
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
