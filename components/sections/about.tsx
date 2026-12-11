import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-b border-brand/20 bg-surface py-24 sm:py-32"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="rounded-2xl border border-brand/30 p-2">
            <div className="relative aspect-4/3 overflow-hidden rounded-xl">
              <Image
                src={siteConfig.about.image.src}
                alt={siteConfig.about.image.alt}
                fill
                sizes="(min-width: 1280px) 600px, (min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <SectionHeading
            eyebrow={siteConfig.about.eyebrow}
            title={siteConfig.about.title}
            description={siteConfig.about.description}
          />

          <ul className="mt-8 space-y-5">
            {siteConfig.about.highlights.map((highlight) => (
              <li key={highlight.title} className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="mt-2 size-2 shrink-0 rounded-full bg-brand"
                />

                <div>
                  <h3 className="font-semibold text-foreground">
                    {highlight.title}
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-muted">
                    {highlight.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-l-2 border-brand pl-5">
            <p className="text-sm leading-6 text-muted">
              {siteConfig.about.advice}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
