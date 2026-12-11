# La Barbe à Papa

Site vitrine professionnel du salon de coiffure et barber La Barbe à Papa, situé à Saint-Raphaël.

## Stack technique

- Next.js 16.5.1 (App Router)
- React 19.2
- TypeScript strict
- Tailwind CSS 4.3
- ESLint
- Node.js 24
- pnpm
- Server Components par défaut

## Installation et démarrage

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Ouvrir http://localhost:3000.

## Fonctionnalités

- Présentation du salon
- Prestations et tarifs
- Galerie de réalisations
- Horaires et coordonnées
- Itinéraire Google Maps
- Intégration de la réservation externe Planity prévue
- Interface responsive
- Animations CSS avec Intersection Observer
- Respect des préférences de réduction des animations
- Référencement naturel local

## Configuration

Le fichier `config/site.ts` centralise les informations du salon :

- Identité et coordonnées
- Horaires d'ouverture
- Prestations et tarifs
- Navigation
- Contenus et images
- URL du site
- URL de réservation Planity

Aucune variable d'environnement n'est actuellement nécessaire au fonctionnement du site.

## Architecture

```text
app/                     Routes, layout et SEO technique
components/layout/       Header et Footer
components/sections/     Sections du site
components/ui/           Composants réutilisables
config/site.ts           Contenu et configuration du salon
public/images/           Images du salon
```

## Vérifications techniques

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm audit
```

## Vérifications avant mise en production

- Validation des textes, prestations et tarifs
- Validation des coordonnées et horaires
- Validation des photographies et des droits d'utilisation
- Configuration et test du lien Planity
- Configuration du domaine et des URL canoniques
- Mentions légales et confidentialité
- Accessibilité et navigation clavier
- Affichage mobile, tablette et ordinateur
- Performances et référencement local

## Principes techniques

Le projet privilégie une architecture simple, maintenable et performante.

Les Server Components sont utilisés par défaut. Les Client Components sont réservés aux interactions nécessitant JavaScript.

La réservation est destinée à être gérée par Planity, sans système de réservation interne ni base de données supplémentaire.