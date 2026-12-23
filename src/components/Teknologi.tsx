export function Teknologi({ isi }: { isi: string[] }) {
  if (!isi.length) return null;
  return (
    <ul aria-label="Teknologi" className="flex flex-wrap gap-2">
      {isi.map((s) => (
        <li key={s} className="rounded-full bg-aksen/10 px-3 py-1 text-sm text-aksen">
          {s}
        </li>
      ))}
    </ul>
  );
}
