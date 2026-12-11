import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-semibold text-brand-600">Erreur 404</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-zinc-950">Page introuvable</h1>
      <p className="mt-4 max-w-xl text-zinc-600">La page demandée n’existe pas ou a été déplacée.</p>
      <Link href="/" className="mt-8 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800">
        Retour à l’accueil
      </Link>
    </main>
  );
}
