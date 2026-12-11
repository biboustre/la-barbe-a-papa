import Link from "next/link";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950 text-zinc-400">
      <Container>
        <div className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
          <div>
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
              aria-label={`${siteConfig.name} - Accueil`}
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-white text-sm font-bold text-zinc-950 transition-transform duration-300 group-hover:scale-105">
                {siteConfig.shortName.charAt(0)}
              </span>

              <span className="font-bold tracking-tight text-white">
                {siteConfig.name}
              </span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-zinc-400">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Navigation</p>

            <nav
              aria-label="Navigation du pied de page"
              className="mt-4 flex flex-col items-start gap-3"
            >
              {siteConfig.navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Contact</p>

            <div className="mt-4 flex flex-col items-start gap-3 text-sm">
              <Link
                href={`tel:${siteConfig.contact.phoneHref}`}
                className="transition-colors hover:text-white"
              >
                {siteConfig.contact.phoneDisplay}
              </Link>

              <Link
                href={`mailto:${siteConfig.contact.email}`}
                className="break-all transition-colors hover:text-white"
              >
                {siteConfig.contact.email}
              </Link>

              <p className="leading-6">
                {siteConfig.contact.address}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Tous droits réservés.
          </p>

          <p>
            Site conçu avec soin pour une expérience simple et professionnelle.
          </p>
        </div>
      </Container>
    </footer>
  );
}