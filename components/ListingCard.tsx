import Link from "next/link";
import type { Listing } from "@/db/schema";
import ListingMetadata from "./ListingMetadata";

type ListingCardProps = {
  listing: Listing;
};

export default function ListingCard({ listing }: ListingCardProps) {
  return (
    <article className="space-y-3 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold">
        <Link
          href={`/listings/${listing.id}`}
          className="text-blue-700 hover:underline"
        >
          {listing.title}
        </Link>
      </h2>

      <ListingMetadata author={listing.author} createdAt={listing.createdAt} />

      <p className="text-slate-700">
        {listing.summary.length > 150
          ? `${listing.summary.slice(0, 150)}...`
          : listing.summary}
      </p>

      <Link
        href={`/listings/${listing.id}`}
        className="inline-block font-semibold text-blue-600 hover:underline"
      >
        Voir l'annonce
      </Link>
    </article>
  );
}
