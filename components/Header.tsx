import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-slate-900 text-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-5">
        <Link href="/" className="text-xl font-bold">
          Petites annonces
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/" className="hover:text-blue-300">
            Accueil
          </Link>

          <Link
            href="/listings/new"
            className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700"
          >
            Ajouter une annonce
          </Link>
        </div>
      </nav>
    </header>
  );
}
