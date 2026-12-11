import Link from "next/link";
import Image from "next/image";

import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

export function Hero() {
  const bookingHref = siteConfig.booking.url ?? siteConfig.hero.primaryCta.href;

  return (
    <section className="relative isolate overflow-hidden border-b border-brand/20 bg-surface">
      {/* Décoration d'arrière-plan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -right-32 -top-32 size-[500px] rounded-full bg-brand/10 blur-3xl" />
      </div>

      <Container className="grid min-h-[calc(100svh-5rem)] items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        {/* Contenu principal */}
        <div className="max-w-3xl animate-fade-up">
          <div className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 shrink-0 bg-brand" />

            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand sm:text-sm">
              {siteConfig.hero.eyebrow}
            </p>
          </div>

          <h1 className="mt-7 font-heading text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
            {siteConfig.hero.title}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {siteConfig.hero.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={bookingHref}
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-brand px-6 py-3 text-center text-sm font-semibold text-surface transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {siteConfig.booking.label}
            </Link>

            <Link
              href={siteConfig.hero.secondaryCta.href}
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-brand/50 px-6 py-3 text-center text-sm font-semibold text-brand transition-colors hover:border-brand hover:bg-brand/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {siteConfig.hero.secondaryCta.label}
            </Link>
          </div>

          {/* Horaires d'ouverture */}
          <div className="mt-10 border-t border-brand/20 pt-6">
            <p className="text-sm font-semibold text-brand">
              {siteConfig.openingHours.days}
            </p>

            <p className="mt-2 text-sm leading-6 text-muted">
              {siteConfig.openingHours.opens} – {siteConfig.openingHours.closes}{" "}
              sans interruption
            </p>
          </div>
        </div>

        {/* Visuel */}
        <div className="relative mx-auto w-full max-w-xl animate-fade-in lg:mx-0">
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-3xl bg-brand/10 blur-2xl"
          />

          <div className="overflow-hidden rounded-2xl border border-brand/30 p-2">
            <div className="relative aspect-4/5 overflow-hidden rounded-xl sm:aspect-4/3 lg:aspect-4/5">
              <Image
                src={siteConfig.hero.image.src}
                alt={siteConfig.hero.image.alt}
                fill
                preload
                sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, (min-width: 640px) 576px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
