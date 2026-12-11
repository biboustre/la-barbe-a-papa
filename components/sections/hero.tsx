import Link from "next/link";
import Image from "next/image";

import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-zinc-200 bg-white">
      {/* Décoration d'arrière-plan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.12),transparent_32%)]" />
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-brand-100/40 blur-3xl" />
      </div>

      <Container className="grid min-h-[calc(100svh-5rem)] items-center gap-14 py-20 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-28">
        {/* Contenu principal */}
        <div className="max-w-3xl animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-brand-600" />

            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700 sm:text-sm">
              {siteConfig.hero.eyebrow}
            </p>
          </div>

          <h1 className="mt-7 text-4xl font-bold tracking-[-0.04em] text-zinc-950 sm:text-5xl lg:text-6xl xl:text-7xl">
            {siteConfig.hero.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
            {siteConfig.hero.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={siteConfig.hero.primaryCta.href}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            >
              {siteConfig.hero.primaryCta.label}
            </Link>

            <Link
              href={siteConfig.hero.secondaryCta.href}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-zinc-300 bg-white px-7 py-3 text-sm font-semibold text-zinc-900 transition duration-200 hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2"
            >
              {siteConfig.hero.secondaryCta.label}
            </Link>
          </div>

          {/* Réassurance */}
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-5 border-t border-zinc-200 pt-7">
            <div>
              <p className="text-lg font-bold text-zinc-950">Local</p>
              <p className="mt-1 text-xs leading-5 text-zinc-500">
                Un service proche de vous
              </p>
            </div>

            <div>
              <p className="text-lg font-bold text-zinc-950">Sur mesure</p>
              <p className="mt-1 text-xs leading-5 text-zinc-500">
                Adapté à votre activité
              </p>
            </div>

            <div>
              <p className="text-lg font-bold text-zinc-950">Responsive</p>
              <p className="mt-1 text-xs leading-5 text-zinc-500">
                Pensé pour tous les écrans
              </p>
            </div>
          </div>
        </div>

   
        {/* Visuel */}
        <div className="relative mx-auto w-full max-w-xl animate-fade-in lg:mx-0">
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[2rem] bg-brand-100/70 blur-2xl"
          />

          <div className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white p-3 shadow-2xl shadow-zinc-950/10">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] sm:aspect-[4/3] lg:aspect-[4/5]">
              <Image
                src={siteConfig.hero.image.src}
                alt={siteConfig.hero.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
                <p className="max-w-md text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                  Une présence à la hauteur de votre savoir-faire.
                </p>

                <p className="mt-3 max-w-sm text-sm leading-6 text-white/80">
                  Une image professionnelle pour valoriser votre activité.
                </p>
              </div>
            </div>
          </div>

          {/* Carte flotante */}
          <div className="absolute -bottom-5 -left-3 rounded-2xl border border-zinc-200 bg-white px-5 py-4 shadow-xl shadow-zinc-950/10 sm:-left-8">
            <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              Disponible sur
            </p>

            <p className="mt-1 text-sm font-semibold text-zinc-950">
              Mobile · Tablette · Desktop
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
