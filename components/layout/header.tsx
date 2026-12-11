"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);

  const bookingHref = siteConfig.booking.url ?? "/#contact";

  return (
    <header className="sticky top-0 z-40 border-b border-brand/20 bg-surface/95 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex flex-col rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          aria-label={`${siteConfig.name} - Accueil`}
        >
          <span className="font-heading text-xl font-semibold tracking-tight text-brand sm:text-2xl">
            {siteConfig.name}
          </span>

          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
            Coiffeur & Barber
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 lg:flex"
        >
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={`/${item.href}`}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {item.label}
            </Link>
          ))}

          <Link
            href={bookingHref}
            className="ml-3 inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-md bg-brand px-5 py-3 text-sm font-semibold text-surface transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            {siteConfig.booking.label}
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex size-11 shrink-0 items-center justify-center rounded-md border border-brand/40 text-brand transition-colors hover:bg-brand/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <span className="relative block h-4 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition-transform duration-200 ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-0.5 w-5 bg-current transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] h-0.5 w-5 bg-current transition-transform duration-200 ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </Container>

      <nav
        id="mobile-navigation"
        aria-label="Navigation mobile"
        className={`border-t border-brand/20 bg-surface ${
          open ? "block" : "hidden"
        } lg:hidden`}
      >
        <Container className="flex flex-col gap-1 py-4">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={`/${item.href}`}
              onClick={() => setOpen(false)}
              className="rounded-md px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-brand/10 hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
            >
              {item.label}
            </Link>
          ))}

          <Link
            href={bookingHref}
            onClick={() => setOpen(false)}
            className="mt-3 rounded-md bg-brand px-5 py-3 text-center text-sm font-semibold text-surface transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            {siteConfig.booking.label}
          </Link>
        </Container>
      </nav>
    </header>
  );
}
