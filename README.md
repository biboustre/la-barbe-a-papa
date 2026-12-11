# Next.js Business Starter

Template de site vitrine professionnel, conçu pour être dupliqué et adapté rapidement à des commerces, artisans et indépendants.

## Stack

- Next.js 16.3.3 (App Router)
- React 19.2
- TypeScript strict
- Tailwind CSS 4.3
- ESLint / Core Web Vitals
- Server Components par défaut

## Démarrage

```bash
pnpm install
pnpm dev
```

Puis ouvre http://localhost:3000.

## Personnalisation rapide

Commence par `config/site.ts`. Ce fichier centralise le nom, les coordonnées, la navigation, le Hero, les services et les avis.

Ensuite adapte :

1. Les textes et coordonnées dans `config/site.ts`.
2. Les couleurs dans `app/globals.css`.
3. Les sections dans `components/sections/`.
4. Le domaine dans `siteConfig.url`.
5. Les vraies photos du client avec `next/image` si nécessaire.

## Formulaire de contact

Le formulaire fonctionne avec l'API REST de Resend sans SDK supplémentaire. Copie `.env.example` vers `.env.local` et renseigne :

```env
RESEND_API_KEY=...
CONTACT_TO_EMAIL=...
CONTACT_FROM_EMAIL=...
```

Sans ces variables, le site reste utilisable et le formulaire indique au visiteur de contacter l'entreprise par email ou téléphone.

## Vérifications avant livraison

```bash
pnpm lint
pnpm typecheck
pnpm build
```

Vérifie aussi :

- textes, prix et mentions légales ;
- téléphone, email et adresse ;
- domaine canonique ;
- formulaire ;
- affichage mobile ;
- images optimisées ;
- Lighthouse / accessibilité ;
- politique de confidentialité si collecte de données.

## Architecture

```text
app/                     Routes, metadata, SEO technique et API
components/layout/       Header / Footer
components/sections/     Sections métier de la landing page
components/ui/           Petits composants de présentation réutilisables
config/site.ts           Contenu et configuration du client
public/                   Images et ressources statiques
```

L'objectif est volontairement de rester simple : pas de state manager, pas de TanStack Query, pas de CMS et pas de bibliothèque d'animation tant que le besoin ne le justifie pas.
