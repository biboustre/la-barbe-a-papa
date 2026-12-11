import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/reveal";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 border-b border-zinc-200 bg-white py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Avis clients"
            title="Des clients satisfaits, des projets qui inspirent confiance."
            description="Quelques retours d’expérience qui montrent la qualité du service et l’attention portée à chaque projet."
            centered
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {siteConfig.testimonials.map((testimonial) => {
              const initials = testimonial.author
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();

              return (
                <figure
                  key={testimonial.author}
                  className="group flex min-h-80 flex-col rounded-3xl border border-zinc-200 bg-zinc-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-xl hover:shadow-zinc-950/5 sm:p-8"
                >
                  <div
                    aria-label="5 étoiles sur 5"
                    className="flex gap-1 text-brand-600"
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <span key={index} aria-hidden="true">
                        ★
                      </span>
                    ))}
                  </div>

                  <blockquote className="mt-7 text-lg leading-8 text-zinc-700">
                    <span aria-hidden="true" className="text-brand-500">
                      “
                    </span>
                    {testimonial.quote}
                    <span aria-hidden="true" className="text-brand-500">
                      ”
                    </span>
                  </blockquote>

                  <figcaption className="mt-auto flex items-center gap-4 pt-8">
                    <div
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-sm font-semibold text-white"
                    >
                      {initials}
                    </div>

                    <div>
                      <p className="font-semibold text-zinc-950">
                        {testimonial.author}
                      </p>
                      <p className="mt-1 text-sm text-zinc-500">
                        {testimonial.context}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
