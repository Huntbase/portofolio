export function Status({ teks, aktif }: { teks: string; aktif: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-teks">
      <span aria-hidden className={`size-2 rounded-full ${aktif ? "bg-aksen" : "bg-teks"}`} />
      {teks}
    </span>
  );
}
