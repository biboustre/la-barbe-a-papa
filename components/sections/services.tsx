import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/reveal";

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-b border-zinc-200 bg-zinc-50 py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Nos services"
            title="Un savoir-faire pensé pour vos besoins."
            description="Découvrez nos principales prestations et choisissez celle qui correspond à votre projet."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3 ">
            {siteConfig.services.map((service, index) => {
              const serviceNumber = String(index + 1).padStart(2, "0");

              return (
                <article
                  key={service.title}
                  className="group relative flex min-h-72 flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-zinc-950/5 sm:p-8"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-100/60 blur-3xl transition duration-300 group-hover:bg-brand-200/70"
                  />

                  <div className="relative flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-sm font-bold text-brand-700">
                      {serviceNumber}
                    </span>

                    <span
                      aria-hidden="true"
                      className="text-2xl text-zinc-300 transition duration-300 group-hover:translate-x-1 group-hover:text-brand-600"
                    >
                      →
                    </span>
                  </div>

                  <div className="relative mt-auto pt-12">
                    <h3 className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 leading-7 text-zinc-600">
                      {service.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
