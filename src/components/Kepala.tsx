import Link from "next/link";
import { profil } from "@/konten/profil";

const menu = [
  { nama: "Tentang", href: "/#tentang" },
  { nama: "Pengalaman", href: "/#pengalaman" },
  { nama: "Karya", href: "/#karya" },
  { nama: "Skill", href: "/#skill" },
];

export function Kepala() {
  return (
    <header className="border-b border-garis">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 px-4 py-2 md:px-8 md:py-4">
        <Link href="/" className="py-2 font-semibold">
          {profil.nama}
        </Link>
        <nav aria-label="Utama" className="flex gap-6 text-sm font-medium text-teks">
          {menu.map((m) => (
            <Link key={m.href} href={m.href} className="py-3 hover:text-aksen">
              {m.nama}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
