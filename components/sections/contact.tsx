import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";

export function Contact() {
  const { contact, openingHours, booking } = siteConfig;

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.address)}`;

  return (
    <section id="contact" className="scroll-mt-24 bg-surface py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Contact & accès"
            title="Venez nous rencontrer."
            description="Retrouvez La Barbe à Papa au cœur de Saint-Raphaël."
            centered
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col items-start rounded-2xl border border-brand/20 bg-white/3 p-7 sm:p-8">
              <h3 className="font-heading text-2xl font-semibold text-foreground">
                Notre adresse
              </h3>

              <address className="mt-5 leading-7 text-muted not-italic">
                {contact.address}
              </address>

              {contact.phoneDisplay && contact.phoneHref && (
                <a
                  href={`tel:${contact.phoneHref}`}
                  className="mt-4 text-brand transition-colors hover:text-foreground"
                >
                  {contact.phoneDisplay}
                </a>
              )}

              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-3 break-all text-brand transition-colors hover:text-foreground"
                >
                  {contact.email}
                </a>
              )}

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex rounded-lg border border-brand px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-surface"
              >
                Voir l&apos;itinéraire
              </a>
            </div>
          </Reveal>

          <Reveal delay={150} className="h-full">
            <div className="h-full rounded-2xl border border-brand/20 bg-white/3 p-7 sm:p-8">
              <h3 className="font-heading text-2xl font-semibold text-foreground">
                Nos horaires
              </h3>

              <p className="mt-5 text-muted">{openingHours.days}</p>

              <p className="mt-4 text-3xl font-semibold text-brand">
                {openingHours.opens.replace(":", "h")} –{" "}
                {openingHours.closes.replace(":", "h")}
              </p>

              <p className="mt-4 text-sm text-muted">Ouvert 7 jours sur 7</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="mt-5 rounded-2xl border border-brand/30 bg-brand/5 p-8 text-center sm:p-12">
            <h3 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
              Prêt à changer de style ?
            </h3>

            {booking.url ? (
              <>
                <p className="mt-4 text-muted">
                  Réservez votre prochain rendez-vous en ligne.
                </p>

                <a
                  href={booking.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex rounded-lg bg-brand px-7 py-3.5 text-sm font-semibold text-surface transition-colors hover:bg-brand/90"
                >
                  {booking.label}
                </a>
              </>
            ) : (
              <p className="mt-4 text-muted">
                Retrouvez-nous directement au salon.
              </p>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
