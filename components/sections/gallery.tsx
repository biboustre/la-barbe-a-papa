import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";

export function Gallery() {
  return (
    <section
      id="gallery"
      className="scroll-mt-24 border-b border-brand/20 bg-surface py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={siteConfig.gallery.eyebrow}
            title={siteConfig.gallery.title}
            description={siteConfig.gallery.description}
            centered
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.gallery.items.map((item, index) => (
            <Reveal key={item.image.src} delay={index * 150} className="h-full">
              <figure className="group h-full overflow-hidden rounded-2xl border border-brand/20 bg-white/3 transition-colors duration-300 hover:border-brand/60">
                <div className="relative aspect-4/5 overflow-hidden">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
                  />
                </div>

                <figcaption className="px-5 py-5 text-center font-heading text-xl font-semibold text-foreground">
                  {item.title}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
