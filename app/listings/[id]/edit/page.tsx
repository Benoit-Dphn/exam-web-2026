import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { listings } from "@/db/schema";
import { updateListing } from "@/app/action";
import ListingForm from "@/components/ListingForm";

export const dynamic = "force-dynamic";

type EditListingPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditListingPage({
  params,
}: EditListingPageProps) {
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

  const updateListingWithId = updateListing.bind(null, listing.id);

  return (
    <section className="mx-auto max-w-2xl">
      <h1 className="mb-8 text-3xl font-bold">Modifier une annonce</h1>

      <ListingForm listing={listing} action={updateListingWithId} />
    </section>
  );
}
