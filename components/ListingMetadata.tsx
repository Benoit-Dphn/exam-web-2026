type ListingMetadataProps = {
  author: string;
  createdAt: Date;
};

export default function ListingMetadata({
  author,
  createdAt,
}: ListingMetadataProps) {
  return (
    <div className="space-y-1 text-sm text-slate-600">
      <p>Auteur : {author}</p>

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
