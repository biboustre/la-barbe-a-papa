import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  const { contact, openingHours } = siteConfig;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: siteConfig.name,
    description: siteConfig.description,

    ...(siteConfig.indexable
      ? {
          url: siteConfig.url,
          image: new URL(siteConfig.hero.image.src, siteConfig.url).href,
        }
      : {}),

    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.phoneHref ? { telephone: contact.phoneHref } : {}),

    address: {
      "@type": "PostalAddress",
      streetAddress: contact.streetAddress,
      postalCode: contact.postalCode,
      addressLocality: contact.city,
      addressCountry: contact.country,
    },

    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: openingHours.daysOfWeek,
        opens: openingHours.opens,
        closes: openingHours.closes,
      },
    ],
  };

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Hero />
      <Services />
      <About />
      <Gallery />
      <Contact />
    </main>
  );
}
