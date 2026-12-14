import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-16 text-center"
    >
      <p className="text-sm font-semibold uppercase tracking-widest text-brand">
        Erreur 404
      </p>

      <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        Page introuvable
      </h1>

      <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
        La page demandée n’existe pas ou a été déplacée.
      </p>

      <Link
        href="/"
        className="mt-8 rounded-lg bg-brand px-8 py-4 text-base font-semibold text-surface transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        Retour à l’accueil
      </Link>
    </main>
  );
}
