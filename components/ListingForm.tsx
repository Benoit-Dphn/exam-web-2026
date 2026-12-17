import Link from "next/link";
import type { Listing } from "@/db/schema";

type ListingFormProps = {
  listing?: Listing;
  action: (formData: FormData) => Promise<void>;
};

export default function ListingForm({ listing, action }: ListingFormProps) {
  return (
    <form
      action={action}
      className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <label htmlFor="title" className="mb-2 block font-semibold">
          Titre
        </label>

        <input
          id="title"
          name="title"
          type="text"
          required
          maxLength={255}
          defaultValue={listing?.title ?? ""}
          className="w-full rounded-lg border border-slate-300 p-3"
        />
      </div>

      <div>
        <label htmlFor="author" className="mb-2 block font-semibold">
          Auteur
        </label>

        <input
          id="author"
          name="author"
          type="text"
          required
          maxLength={255}
          defaultValue={listing?.author ?? ""}
          className="w-full rounded-lg border border-slate-300 p-3"
        />
      </div>

      <div>
        <label htmlFor="summary" className="mb-2 block font-semibold">
          Description
        </label>

        <textarea
          id="summary"
          name="summary"
          required
          rows={8}
          defaultValue={listing?.summary ?? ""}
          className="w-full rounded-lg border border-slate-300 p-3"
        />
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          {listing ? "Enregistrer les modifications" : "Ajouter l'annonce"}
        </button>

        <Link
          href={listing ? `/listings/${listing.id}` : "/"}
          className="rounded-lg bg-slate-200 px-5 py-3 hover:bg-slate-300"
        >
          Annuler
        </Link>
      </div>
    </form>
  );
}
