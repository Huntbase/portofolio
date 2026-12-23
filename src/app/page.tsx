import { Galeri } from "@/components/Galeri";
import { Kontak } from "@/components/Kontak";
import { NavBagian } from "@/components/NavBagian";
import { profil } from "@/konten/profil";
import { daftarKarya } from "@/server/karya";

export const dynamic = "force-dynamic";

const bagian = [
  { id: "tentang", nama: "Tentang" },
  { id: "pengalaman", nama: "Pengalaman" },
  { id: "karya", nama: "Karya" },
  { id: "skill", nama: "Skill" },
];
const h2 = "mb-6 text-[22px] leading-[30px] font-semibold";

export default async function Beranda() {
  const karya = await daftarKarya();
  return (
    <div className="mx-auto max-w-[1200px] px-4 md:px-8 lg:grid lg:grid-cols-[360px_1fr] lg:gap-16">
      <header className="flex flex-col gap-8 pt-12 lg:sticky lg:top-0 lg:h-dvh lg:justify-between lg:overflow-y-auto lg:pb-8">
        <div className="muncul">
          <h1 className="text-4xl leading-[44px] font-bold tracking-tight">{profil.nama}</h1>
          <p className="mt-3 text-[22px] leading-[30px] font-semibold">{profil.peran}</p>
          <p className="mt-3 text-teks">{profil.judul}</p>
          <a href="#karya" className="tombol tombol-kedua mt-6">
            Lihat Karya
          </a>
        </div>
        <div className="muncul hidden [animation-delay:120ms] lg:block">
          <NavBagian bagian={bagian} />
        </div>
        <div className="muncul [animation-delay:240ms]">
          <p className="mb-4 font-medium">{profil.ajakan}</p>
          <Kontak />
        </div>
      </header>

      <main className="space-y-16 py-16 lg:space-y-24 lg:py-12">
        <section id="tentang" className="scroll-mt-12">
          <h2 className={h2}>Tentang</h2>
          <p className="max-w-[65ch] text-teks">{profil.bio}</p>
        </section>

        <section id="pengalaman" className="scroll-mt-12">
          <h2 className={h2}>Pengalaman dan Pendidikan</h2>
          <ol className="space-y-8">
            {profil.pengalaman.map((p) => (
              <li key={p.judul} className="timbul gap-6 sm:grid sm:grid-cols-[160px_1fr]">
                <p className="text-sm leading-6 text-teks">{p.waktu}</p>
                <div>
                  <h3 className="font-semibold">{p.judul}</h3>
                  <p className="text-teks">{p.tempat}</p>
                  <ul className="mt-2 max-w-[65ch] list-disc space-y-1 pl-5 text-teks marker:text-garis-input">
                    {p.poin.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="karya" className="scroll-mt-12">
          <h2 className={h2}>Karya</h2>
          <Galeri karya={karya} />
        </section>

        <section id="skill" className="scroll-mt-12">
          <h2 className={h2}>Skill</h2>
          <dl className="timbul divide-y divide-garis border-y border-garis">
            {profil.skill.map((s) => (
              <div key={s.nama} className="gap-6 py-4 sm:grid sm:grid-cols-[120px_1fr]">
                <dt className="font-semibold">{s.nama}</dt>
                <dd className="text-teks">{s.isi.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <footer className="text-sm text-teks">
          © {new Date().getFullYear()} {profil.nama}
        </footer>
      </main>
    </div>
  );
}
