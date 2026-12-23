"use client";

import { useEffect, useState } from "react";

type Bagian = { id: string; nama: string };

/** Menu samping yang menandai bagian yang sedang dibaca. */
export function NavBagian({ bagian }: { bagian: Bagian[] }) {
  const [aktif, setAktif] = useState(bagian[0].id);

  useEffect(() => {
    const cek = () => {
      const diDasar = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const lewat = bagian.filter((b) => {
        const el = document.getElementById(b.id);
        return el && el.getBoundingClientRect().top <= 120; // sedikit di bawah scroll-mt
      });
      // Bagian terakhir bisa terlalu pendek untuk mencapai batas, jadi dasar halaman dihitung juga.
      setAktif(((diDasar ? bagian : lewat).at(-1) ?? bagian[0]).id);
    };
    cek();
    window.addEventListener("scroll", cek, { passive: true });
    window.addEventListener("resize", cek);
    return () => {
      window.removeEventListener("scroll", cek);
      window.removeEventListener("resize", cek);
    };
  }, [bagian]);

  return (
    <nav aria-label="Bagian halaman" className="hidden lg:block">
      <ul>
        {bagian.map((b) => {
          const ini = b.id === aktif;
          return (
            <li key={b.id}>
              <a
                href={`#${b.id}`}
                aria-current={ini ? "location" : undefined}
                className={`group flex w-fit items-center gap-4 py-1 text-sm font-medium transition-colors ${
                  ini ? "text-teks-kuat" : "text-teks hover:text-aksen"
                }`}
              >
                <span
                  aria-hidden
                  className={`h-px bg-current transition-[width] motion-reduce:transition-none ${ini ? "w-16" : "w-8 group-hover:w-16"}`}
                />
                {b.nama}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
