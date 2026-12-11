import Link from "next/link";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

export function Footer() {
  const { contact, openingHours, navigation } = siteConfig;

  return (
    <footer className="border-t border-brand/20 bg-surface text-muted">
      <Container>
        <div className="grid gap-10 py-14 md:grid-cols-3 md:py-16">
          <div>
            <Link
              href="/"
              className="inline-flex flex-col"
              aria-label={`${siteConfig.name} - Accueil`}
            >
              <span className="font-heading text-2xl font-semibold text-brand">
                {siteConfig.name}
              </span>

              <span className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">
                Coiffeur & Barber
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-foreground">
              Navigation
            </h2>

            <nav
              aria-label="Navigation du pied de page"
              className="mt-5 flex flex-col items-start gap-3"
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={`/${item.href}`}
                  className="text-sm transition-colors hover:text-brand"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-foreground">
              Contact & horaires
            </h2>

            <address className="mt-5 flex flex-col items-start gap-3 text-sm not-italic">
              <p className="leading-6">{contact.address}</p>

              {contact.phoneDisplay && contact.phoneHref && (
                <a
                  href={`tel:${contact.phoneHref}`}
                  className="transition-colors hover:text-brand"
                >
                  {contact.phoneDisplay}
                </a>
              )}

              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all transition-colors hover:text-brand"
                >
                  {contact.email}
                </a>
              )}
            </address>

            <div className="mt-5 space-y-2 text-sm">
              <p>{openingHours.days}</p>

              <p className="font-semibold text-brand">
                {openingHours.opens.replace(":", "h")} –{" "}
                {openingHours.closes.replace(":", "h")}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 border-t border-brand/20 py-6 text-center text-xs sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Tous droits
            réservés.
          </p>

          <Link
            href="/mentions-legales"
            className="transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            Mentions légales
          </Link>
        </div>
      </Container>
    </footer>
  );
}
