"use client";

export default function Kesalahan({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-[640px] px-4 py-24 text-center">
      <h1 className="text-[28px] leading-9 font-semibold">Halaman gagal dimuat</h1>
      <p className="mt-2 mb-6 text-teks">Ada gangguan di server. Coba lagi sebentar lagi.</p>
      <button onClick={reset} className="tombol tombol-utama">
        Coba lagi
      </button>
    </main>
  );
}
