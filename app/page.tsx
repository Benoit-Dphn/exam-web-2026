import Link from "next/link";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { listings } from "@/db/schema";
import ListingCard from "@/components/ListingCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const allListings = await db
    .select()
    .from(listings)
    .orderBy(desc(listings.createdAt), desc(listings.id));

  return (
    <section>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Annonces</h1>

        <Link
          href="/listings/new"
          className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          + Ajouter une annonce
        </Link>
      </div>

      {allListings.length === 0 ? (
        <p className="rounded-lg bg-white p-6 text-slate-600">
          Aucune annonce sur l'application.
        </p>
      ) : (
        <ul className="grid gap-6 md:grid-cols-2">
          {allListings.map((listing) => (
            <li key={listing.id}>
              <ListingCard listing={listing} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
