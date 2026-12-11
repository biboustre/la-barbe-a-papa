import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";

export function Services() {
  const bookingHref = siteConfig.booking.url ?? "#contact";

  return (
    <section
      id="services"
      className="scroll-mt-24 border-b border-brand/20 bg-surface py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Nos prestations"
            title="Des prestations adaptées à votre style."
            description="Découvrez nos services et nos tarifs."
            centered
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service, index) => (
            <Reveal key={service.title} delay={index * 150} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-brand/20 bg-white/3 p-7 transition-colors duration-300 hover:border-brand/60 sm:p-8">
                <h3 className="font-heading text-2xl font-semibold text-foreground">
                  {service.title}
                </h3>

                <p className="mt-4 text-3xl font-semibold text-brand">
                  {service.price !== null
                    ? `${service.price} €`
                    : "Nous consulter"}
                </p>

                <p className="mt-5 leading-7 text-muted">
                  {service.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex justify-center">
          <Link
            href={bookingHref}
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-brand px-6 py-3 text-center text-sm font-semibold text-surface transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            {siteConfig.booking.label}
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
