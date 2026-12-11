import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/reveal";

export function About() {
  return (
    <section
      id="about"
      className="relative isolate scroll-mt-24 overflow-hidden bg-zinc-950 py-24 text-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" />
        <div className="absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-brand-500/10 blur-3xl" />
      </div>

      <Reveal>
        <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">
              {siteConfig.about.eyebrow}
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              {siteConfig.about.title}
            </h2>

            <p className="mt-6 text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
              {siteConfig.about.description}
            </p>

            <div className="mt-8 border-l-2 border-brand-500 pl-5">
              <p className="text-sm leading-6 text-zinc-400">
                {siteConfig.about.advice}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {siteConfig.about.highlights.map((highlight, index) => (
              <article
                key={highlight.title}
                className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.07]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-brand-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-brand-500 transition duration-300 group-hover:scale-125"
                  />
                </div>

                <h3 className="mt-8 text-lg font-semibold text-white sm:text-xl">
                  {highlight.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {highlight.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
