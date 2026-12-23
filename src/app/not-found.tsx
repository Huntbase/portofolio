import Link from "next/link";

export default function TidakAda() {
  return (
    <main className="mx-auto max-w-[640px] px-4 py-24 text-center">
      <h1 className="text-[28px] leading-9 font-semibold">Halaman tidak ditemukan</h1>
      <p className="mt-2 mb-6 text-teks">Karya ini mungkin sudah dihapus.</p>
      <Link href="/#karya" className="tombol tombol-utama">
        Kembali ke Galeri
      </Link>
    </main>
  );
}
