import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { legalConfig } from "@/config/legal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales et informations relatives à la protection des données personnelles du site La Barbe à Papa.",
  alternates: {
    canonical: "/mentions-legales",
  },
  robots: {
    index: false,
    follow: true,
  },
};

type LegalSectionProps = {
  title: string;
  children: ReactNode;
};

function LegalSection({ title, children }: LegalSectionProps) {
  return (
    <section className="space-y-5 border-b border-brand/20 pb-8">
      <h2 className="font-heading text-2xl font-semibold text-brand sm:text-3xl">
        {title}
      </h2>

      <div className="space-y-4 text-sm leading-7 text-muted sm:text-base">
        {children}
      </div>
    </section>
  );
}

function LegalValue({ value }: { value: string | null }) {
  return value || "À compléter";
}

export default function LegalPage() {
  const { company, hosting, professionalActivity, mediation } = legalConfig;

  const { contact } = siteConfig;

  return (
    <main id="main-content" className="bg-surface py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="text-sm font-medium text-brand transition-colors hover:text-foreground"
          >
            ← Retour à l&apos;accueil
          </Link>

          <header className="mt-10 border-b border-brand/20 pb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Informations légales
            </p>

            <h1 className="mt-4 font-heading text-4xl font-semibold text-foreground sm:text-5xl">
              Mentions légales
            </h1>

            <p className="mt-5 leading-7 text-muted">
              Informations relatives à l&apos;édition du site
              {` ${siteConfig.name}`} et à la protection des données
              personnelles.
            </p>
          </header>

          <p className="mt-8 rounded-lg border border-brand/30 bg-brand/5 p-4 text-sm text-brand">
            Document provisoire — informations en cours de vérification avant
            publication.
          </p>

          <div className="mt-12 space-y-10">
            <LegalSection title="1. Éditeur du site">
              <p>Nom commercial : {siteConfig.name}</p>
              <p>Dénomination sociale : {company.legalName}</p>
              <p>Forme juridique : {company.legalForm}</p>

              <p>
                Siège social : <LegalValue value={company.registeredOffice} />
              </p>

              <p>Adresse du salon : {contact.address}</p>

              <p>
                Capital social : <LegalValue value={company.shareCapital} />
              </p>

              <p>
                SIREN : <LegalValue value={company.siren} />
              </p>

              <p>
                SIRET : <LegalValue value={company.siret} />
              </p>

              <p>
                RCS : <LegalValue value={company.rcs} />
              </p>

              <p>
                RNE : <LegalValue value={company.rne} />
              </p>

              <p>
                TVA intracommunautaire :{" "}
                <LegalValue value={company.vatNumber} />
              </p>

              <p>
                Téléphone : <LegalValue value={contact.phoneDisplay} />
              </p>

              <p>
                E-mail : <LegalValue value={contact.email} />
              </p>
            </LegalSection>

            <LegalSection title="2. Directeur de la publication">
              <p>
                <LegalValue value={company.publicationDirector} />
              </p>
            </LegalSection>

            <LegalSection title="3. Hébergement">
              <p>
                Hébergeur : <LegalValue value={hosting.name} />
              </p>

              <p>
                Adresse : <LegalValue value={hosting.address} />
              </p>

              <p>
                Téléphone : <LegalValue value={hosting.phone} />
              </p>

              <p>
                Site internet : <LegalValue value={hosting.website} />
              </p>
            </LegalSection>

            <LegalSection title="4. Activité professionnelle">
              <p>Activité : {professionalActivity.title}</p>

              <p>
                Qualification professionnelle :{" "}
                <LegalValue value={professionalActivity.qualification} />
              </p>

              <p>
                Pays de délivrance :{" "}
                <LegalValue value={professionalActivity.qualificationCountry} />
              </p>

              <p>
                Organisme compétent :{" "}
                <LegalValue value={professionalActivity.competentAuthority} />
              </p>

              <p>
                Adresse de l&apos;organisme :{" "}
                <LegalValue value={professionalActivity.authorityAddress} />
              </p>
            </LegalSection>

            <LegalSection title="5. Médiation de la consommation">
              <p>
                En cas de litige non résolu à la suite d&apos;une réclamation
                préalable auprès du salon, le consommateur peut recourir
                gratuitement au médiateur de la consommation compétent.
              </p>

              <p>
                Médiateur : <LegalValue value={mediation.name} />
              </p>

              <p>
                Adresse : <LegalValue value={mediation.address} />
              </p>

              <p>
                Site internet : <LegalValue value={mediation.website} />
              </p>
            </LegalSection>

            <LegalSection title="6. Propriété intellectuelle">
              <p>
                Les textes, photographies, éléments graphiques et autres
                contenus présents sur ce site sont protégés par les dispositions
                applicables en matière de propriété intellectuelle.
              </p>

              <p>
                Leur reproduction ou leur utilisation est soumise à
                l&apos;autorisation des titulaires des droits, sauf exceptions
                prévues par la loi.
              </p>
            </LegalSection>

            <LegalSection title="7. Protection des données personnelles">
              <p>
                Ce site a pour vocation de présenter le salon, ses prestations,
                ses tarifs et ses coordonnées. Il ne comporte ni formulaire de
                contact ni espace utilisateur.
              </p>

              <p>
                Des données techniques peuvent être traitées lors de la
                consultation du site, notamment pour assurer son fonctionnement
                et sa sécurité.
              </p>

              <p>
                Les informations relatives au responsable du traitement, aux
                finalités, aux bases légales, aux destinataires, aux durées de
                conservation et aux éventuels transferts de données seront
                précisées avant la publication définitive.
              </p>

              <p>
                Conformément à la réglementation applicable, les personnes
                concernées disposent notamment de droits d&apos;accès, de
                rectification et, selon les conditions prévues par la loi,
                d&apos;effacement, d&apos;opposition, de limitation et de
                portabilité.
              </p>

              <p>
                Contact pour exercer ces droits :{" "}
                <LegalValue value={contact.email} />
              </p>

              <p>
                Une réclamation peut également être adressée à la{" "}
                <a
                  href="https://www.cnil.fr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline underline-offset-4"
                >
                  CNIL
                </a>
                .
              </p>
            </LegalSection>

            <LegalSection title="8. Cookies et traceurs">
              <p>
                Aucun outil publicitaire ou de mesure d&apos;audience n&apos;est
                actuellement intégré au site.
              </p>

              <p>
                Les éventuels cookies et traceurs utilisés seront vérifiés avant
                la mise en production afin d&apos;adapter les informations et
                les mécanismes de consentement aux obligations applicables.
              </p>
            </LegalSection>

            <LegalSection title="9. Liens externes et réservation">
              <p>
                Le site peut proposer des liens vers des services externes,
                notamment Google Maps pour les itinéraires et Planity pour la
                réservation.
              </p>

              <p>
                Lorsque le visiteur accède à ces services, les conditions
                d&apos;utilisation et les politiques de confidentialité propres
                à ces plateformes s&apos;appliquent.
              </p>
            </LegalSection>
          </div>
        </div>
      </Container>
    </main>
  );
}
