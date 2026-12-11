import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/reveal";
import Image from "next/image";

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-b border-zinc-200 bg-zinc-950 py-24 text-white sm:py-32"
    >
      <Container>
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
              {siteConfig.projects.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {siteConfig.projects.title}
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-300 sm:text-lg">
              {siteConfig.projects.description}
            </p>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {siteConfig.projects.items.map((project, index) => (
              <article
                key={project.title}
                className="group relative min-h-96 overflow-hidden rounded-3xl border border-white/10 bg-zinc-900"
              >
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10"
                />

                <div className="relative z-10 flex min-h-96 flex-col justify-end p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-300">
                      {project.category}
                    </p>

                    <span className="text-sm text-zinc-300/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="mt-4 leading-7 text-zinc-200">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
