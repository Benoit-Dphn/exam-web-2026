import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { listings } from "@/db/schema";
import { deleteListing } from "@/app/action";
import ListingMetadata from "@/components/ListingMetadata";

export const dynamic = "force-dynamic";

type ListingPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ListingPage({ params }: ListingPageProps) {
  const { id } = await params;
  const listingId = Number(id);

  if (
    !Number.isInteger(listingId) ||
    listingId <= 0 ||
    listingId > 2147483647
  ) {
    notFound();
  }

  const [listing] = await db
    .select()
    .from(listings)
    .where(eq(listings.id, listingId))
    .limit(1);

  if (!listing) {
    notFound();
  }

  const deleteListingWithId = deleteListing.bind(null, listing.id);

  return (
    <article className="space-y-6 rounded-xl bg-white p-8 shadow-sm">
      <Link href="/" className="text-blue-600 hover:underline">
        ← Retour aux annonces
      </Link>

      <h1 className="text-3xl font-bold">{listing.title}</h1>

      <ListingMetadata author={listing.author} createdAt={listing.createdAt} />

      <section>
        <h2 className="mb-3 text-xl font-semibold">Description</h2>

        <p className="whitespace-pre-wrap leading-relaxed">{listing.summary}</p>
      </section>

      <div className="flex flex-wrap gap-4">
        <Link
          href={`/listings/${listing.id}/edit`}
          className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Modifier
        </Link>

        <form action={deleteListingWithId}>
          <button
            type="submit"
            className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
          >
            Supprimer
          </button>
        </form>
      </div>
    </article>
  );
}
