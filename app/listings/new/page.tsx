import { createListing } from "@/app/action";
import ListingForm from "@/components/ListingForm";

export default function NewListingPage() {
  return (
    <section className="mx-auto max-w-2xl">
      <h1 className="mb-8 text-3xl font-bold">Ajouter une annonce</h1>

      <ListingForm action={createListing} />
    </section>
  );
}
