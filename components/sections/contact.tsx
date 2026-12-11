import Link from "next/link";
import { ContactForm } from "@/components/sections/contact-form";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/reveal";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-zinc-950 py-24 text-white sm:py-32"
    >
      <Reveal>
        <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">
              Contact
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-5xl">
              Parlons de votre projet.
            </h2>

            <p className="mt-6 text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
              Décrivez-nous votre besoin en quelques lignes. Nous reviendrons
              vers vous rapidement pour échanger sur votre projet et vous
              proposer une solution adaptée.
            </p>

            <div className="mt-10 space-y-6">
              <div>
                <p className="text-sm font-medium text-zinc-500">Téléphone</p>
                <Link
                  href={`tel:${siteConfig.contact.phoneHref}`}
                  className="mt-1 inline-block text-lg font-semibold text-white transition hover:text-brand-300"
                >
                  {siteConfig.contact.phoneDisplay}
                </Link>
              </div>

              <div>
                <p className="text-sm font-medium text-zinc-500">Email</p>
                <Link
                  href={`mailto:${siteConfig.contact.email}`}
                  className="mt-1 inline-block font-semibold text-white transition hover:text-brand-300"
                >
                  {siteConfig.contact.email}
                </Link>
              </div>

              <div>
                <p className="text-sm font-medium text-zinc-500">Adresse</p>
                <p className="mt-1 text-zinc-300">
                  {siteConfig.contact.address}
                </p>
              </div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="text-sm leading-6 text-zinc-400">
                Réponse généralement sous 24 à 48 heures ouvrées.
              </p>
            </div>
          </div>

          <ContactForm />
        </Container>
      </Reveal>
    </section>
  );
}
