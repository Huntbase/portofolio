"use client";

import { Pencil, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import type { Karya } from "@/server/karya-repo";
import { Isian } from "./Isian";
import { kirim, type Hasil } from "./kirim";

export function PanelAdmin({ karya }: { karya: Karya[] }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [edit, setEdit] = useState<Karya>();
  const [dihapus, setDihapus] = useState<Karya>();
  const [versi, setVersi] = useState(0); // ganti key = form kosong lagi
  const [sibuk, setSibuk] = useState(false);
  const [hasil, setHasil] = useState<Hasil>(null);
  const [gagalHapus, setGagalHapus] = useState<Hasil>(null);
  const [pesan, setPesan] = useState("");

  function bukaForm(k?: Karya) {
    setEdit(k);
    setHasil(null);
    setVersi((v) => v + 1);
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const file = data.get("image");
    setPesan("");
    // Dicek di sini juga karena Vercel memutus body terlalu besar sebelum sampai ke API.
    if (file instanceof File && file.size > 4 * 1024 * 1024) {
      setHasil({ error: "Periksa lagi isian yang ditandai.", fields: { image: "Ukuran gambar maksimal 4 MB." } });
      return;
    }
    setSibuk(true);
    const h = await kirim(edit ? `/api/projects/${edit.id}` : "/api/projects", edit ? "PATCH" : "POST", data);
    setSibuk(false);
    setHasil(h);
    if (h) return;
    setPesan(edit ? "Perubahan tersimpan." : "Karya ditambahkan ke galeri.");
    bukaForm();
    router.refresh();
  }

  async function hapus() {
    if (!dihapus) return;
    setSibuk(true);
    const h = await kirim(`/api/projects/${dihapus.id}`, "DELETE");
    setSibuk(false);
    setGagalHapus(h);
    if (h) return;
    dialog.current?.close();
    setPesan(`"${dihapus.title}" dihapus.`);
    if (edit?.id === dihapus.id) bukaForm();
    router.refresh();
  }

  async function keluar() {
    const h = await kirim("/api/logout", "POST");
    if (h) setPesan(h.error);
    else router.refresh();
  }

  const salah = hasil?.fields ?? {};
  return (
    <main className="mx-auto max-w-[1200px] px-4 py-8 md:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[28px] leading-9 font-semibold">Kelola karya</h1>
        <div className="flex gap-3">
          <Link href="/" className="tombol tombol-kedua">
            Lihat situs
          </Link>
          <button onClick={keluar} className="tombol tombol-kedua">
            Keluar
          </button>
        </div>
      </div>
      <p role="status" className="mb-4 min-h-5 text-sm font-medium text-teks">
        {pesan}
      </p>

      <div className="grid items-start gap-12 lg:grid-cols-2">
        <form key={versi} method="post" onSubmit={submit} noValidate className="space-y-4">
          <h2 className="text-[22px] leading-[30px] font-semibold">{edit ? `Ubah: ${edit.title}` : "Tambah karya"}</h2>
          <Isian label="Judul" name="title" defaultValue={edit?.title} salah={salah.title} />
          <Isian label="Deskripsi" name="description" panjang defaultValue={edit?.description} salah={salah.description} />
          <Isian
            label={edit ? "Ganti gambar (opsional)" : "Gambar"}
            name="image"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            bantuan="PNG, JPG, atau WebP, maksimal 4 MB."
            salah={salah.image}
          />
          <Isian label="Konteks (opsional)" name="context" defaultValue={edit?.context} bantuan="Contoh: Proyek akademik, solo" salah={salah.context} />
          <Isian label="Teknologi (opsional)" name="stack" defaultValue={edit?.stack.join(", ")} bantuan="Pisahkan dengan koma." salah={salah.stack} />
          <Isian label="Status (opsional)" name="status" defaultValue={edit?.status} bantuan="Contoh: Live" salah={salah.status} />
          <Isian label="Tautan demo (opsional)" name="demo_url" type="url" defaultValue={edit?.demo_url ?? ""} salah={salah.demo_url} />
          <Isian label="Tautan kode sumber (opsional)" name="source_url" type="url" defaultValue={edit?.source_url ?? ""} salah={salah.source_url} />
          {hasil && (
            <p role="alert" className="text-sm text-danger">
              {hasil.error}
            </p>
          )}
          <div className="flex gap-3">
            <button disabled={sibuk} className="tombol tombol-utama">
              {sibuk ? "Menyimpan…" : edit ? "Simpan perubahan" : "Tambah karya"}
            </button>
            {edit && (
              <button type="button" onClick={() => bukaForm()} className="tombol tombol-kedua">
                Batal
              </button>
            )}
          </div>
        </form>

        <section>
          <h2 className="mb-4 text-[22px] leading-[30px] font-semibold">Di galeri ({karya.length})</h2>
          {karya.length === 0 && <p className="text-teks">Belum ada karya. Tambahkan yang pertama lewat form.</p>}
          <ul className="divide-y divide-garis">
            {karya.map((k) => (
              <li key={k.id} className="flex items-center gap-4 py-3">
                <Image src={k.image_url} alt="" width={80} height={60} className="h-15 w-20 rounded-base border border-garis object-cover object-top" />
                <span className="min-w-0 flex-1 font-medium">{k.title}</span>
                <button
                  aria-label={`Ubah ${k.title}`}
                  className="tombol tombol-kedua"
                  onClick={() => {
                    setPesan("");
                    bukaForm(k);
                    window.scrollTo({ top: 0 });
                  }}
                >
                  <Pencil size={16} aria-hidden />
                </button>
                <button
                  aria-label={`Hapus ${k.title}`}
                  className="tombol tombol-kedua"
                  onClick={() => {
                    setDihapus(k);
                    setGagalHapus(null);
                    dialog.current?.showModal();
                  }}
                >
                  <Trash2 size={16} aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="judul-hapus"
        className="m-auto w-[calc(100%-32px)] max-w-md rounded-base border border-garis bg-latar p-6 text-teks-kuat shadow-lg backdrop:bg-latar/80"
      >
        <h2 id="judul-hapus" className="text-[22px] leading-[30px] font-semibold">
          Hapus karya ini?
        </h2>
        <p className="mt-2 text-teks">
          &ldquo;{dihapus?.title}&rdquo; dan gambarnya dihapus permanen dari galeri.
        </p>
        {gagalHapus && (
          <p role="alert" className="mt-2 text-sm text-danger">
            {gagalHapus.error}
          </p>
        )}
        <div className="mt-6 flex justify-end gap-3">
          <button autoFocus onClick={() => dialog.current?.close()} className="tombol tombol-kedua">
            Batal
          </button>
          <button disabled={sibuk} onClick={hapus} className="tombol tombol-bahaya">
            {sibuk ? "Menghapus…" : "Hapus"}
          </button>
        </div>
      </dialog>
    </main>
  );
}
