import { ArrowUpRight, Mail } from "lucide-react";
import { profil } from "@/konten/profil";

export function Kontak() {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
      <a href={`mailto:${profil.email}`} className="tombol tombol-utama">
        <Mail size={16} aria-hidden /> Kirim Email
      </a>
      {profil.tautan.map((t) => (
        <a key={t.url} href={t.url} target="_blank" rel="noreferrer" className="tautan inline-flex items-center gap-1 py-2 text-sm font-medium">
          {t.nama} <ArrowUpRight size={16} aria-hidden />
        </a>
      ))}
    </div>
  );
}
