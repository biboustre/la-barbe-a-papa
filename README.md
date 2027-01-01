La Barbe à Papa

Site vitrine développé pour présenter La Barbe à Papa, un salon de coiffure et barbier situé à Saint-Raphaël. L’objectif est de permettre aux visiteurs de découvrir les prestations, les tarifs et les réalisations du salon, puis de trouver les informations utiles pour s’y rendre.

Ce projet met en pratique la création d’une interface React avec Next.js, la structuration de composants réutilisables et la séparation entre les contenus du site et leur présentation.

Technologies utilisées

Versions résolues dans pnpm-lock.yaml :

- Next.js 16.5.1 avec l’App Router.
- React et React DOM 19.2.7.
- TypeScript 5.9.3 avec le mode strict activé.
- Tailwind CSS 4.3.3 et son intégration PostCSS.
- ESLint 9.39.5 avec les configurations Next.js et TypeScript.

L’environnement déclaré dans package.json utilise Node.js 24.x et pnpm 10.15.0.

Fonctionnalités réalisées

- Présentation du salon et de ses activités : coiffure, taille de barbe, coloration, soins et tresses.
- Affichage des prestations et tarifs à partir d’une configuration centralisée.
- Galerie de photographies avec textes alternatifs et légendes.
- Affichage de l’adresse et des horaires, avec un lien d’itinéraire vers Google Maps.
- Navigation par ancres entre les sections et menu mobile ouvrable et refermable.
- Page de mentions légales et page dédiée aux adresses introuvables.

Interface et accessibilité

La mise en page s’adapte aux différentes largeurs d’écran avec les grilles, les conteneurs et les points de rupture de Tailwind CSS. Les sections, les tailles de texte et la navigation disposent de variantes pour mobile et grand écran.

Le code comprend un lien d’évitement vers le contenu principal, des éléments HTML sémantiques, des textes alternatifs pour les images et des styles de focus sur les principaux contrôles. Le bouton du menu mobile expose son état avec aria-expanded et référence la navigation avec aria-controls. Ces dispositions ne constituent pas une certification d’accessibilité.

Les animations d’apparition reposent sur CSS et Intersection Observer, l’API du navigateur qui détecte l’entrée d’un élément dans la zone visible. Le composant Reveal observe chaque élément jusqu’à sa première apparition. Les préférences de réduction des animations sont prises en compte avec prefers-reduced-motion.

Les images sont affichées avec next/image et des tailles adaptées aux écrans. L’image principale est préchargée. Les polices Inter et Playfair Display sont intégrées avec next/font.

Référencement naturel

Le projet utilise l’API Metadata de Next.js pour les titres, la description et les métadonnées Open Graph. Une image de partage est présente, ainsi que des données structurées JSON-LD de type HairSalon décrivant le salon, son adresse et ses horaires.

Les routes robots.txt et sitemap.xml sont générées depuis la configuration du site. Dans l’état actuel, indexable est défini à false : les métadonnées demandent de ne pas indexer les pages et le sitemap est vide. Le domaine reste configuré sur https://example.com.

Architecture

```text
app/                     Pages, layout commun, styles globaux et routes SEO
components/layout/       En-tête, navigation et pied de page
components/sections/     Présentation, prestations, galerie et contact
components/ui/           Conteneur, titres de section et composant Reveal
config/site.ts           Contenus du salon, tarifs, navigation et configuration SEO
config/legal.ts          Informations des mentions légales
public/images/           Photographies du site
.github/workflows/       Configuration de l’intégration continue
```

Les pages et sections utilisent des Server Components, rendus côté serveur. Les composants Header et Reveal sont des Client Components : ils utilisent JavaScript dans le navigateur pour gérer le menu et les animations. Les types et la configuration centralisée facilitent l’évolution des contenus sans dupliquer leur définition dans chaque section.

Installation et développement

Prérequis : Node.js 24.x et pnpm 10.15.0.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Le site est accessible à l’adresse http://localhost:3000. L’installation respecte les versions du fichier de verrouillage. Aucune variable d’environnement n’est nécessaire au fonctionnement actuel.

Vérifications et compilation

```bash
pnpm lint
pnpm typecheck
pnpm build
```

- pnpm lint analyse le code avec ESLint.
- pnpm typecheck vérifie les types TypeScript sans générer de fichiers JavaScript.
- pnpm build compile l’application pour la production.

Pour lancer la version compilée après un build réussi :

```bash
pnpm start
```

Un workflow GitHub Actions est configuré pour installer les dépendances, lancer le lint, vérifier les types et compiler le projet lors des push et des pull requests visant main.

État du projet

Le lien de réservation Planity reste à renseigner dans config/site.ts. En attendant, les boutons de réservation renvoient à la section contact. Le téléphone et l’adresse électronique sont également à compléter ; leur affichage est conditionnel.

La page de mentions légales est provisoire. Avant une mise en ligne définitive, le domaine, les informations du salon, les mentions légales et les autorisations de diffusion des photographies doivent être validés.
