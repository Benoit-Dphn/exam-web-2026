type ListingMetadataProps = {
  price: string;
  createdAt: Date;
};

export default function ListingMetadata({
  price,
  createdAt,
}: ListingMetadataProps) {
  return (
    <div className="space-y-1 text-sm text-slate-600">
      <p>Prix : {price}</p>

      <p>
        Ajouté le{" "}
        <time dateTime={createdAt.toISOString()}>
          {createdAt.toLocaleDateString("fr-BE", {
            timeZone: "Europe/Brussels",
          })}
        </time>
      </p>
    </div>
  );
}
