import { Galat } from "./galat";
import type { IsiKarya } from "./karya-repo";

// Vercel menolak body di atas 4,5 MB; sisanya ruang untuk field teks.
export const MAKS_GAMBAR = 4 * 1024 * 1024;

export const uuidValid = (id: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

function tautan(s: string) {
  if (!s) return null;
  const url = URL.canParse(s) ? new URL(s) : null;
  return url && /^https?:$/.test(url.protocol) ? url.href : undefined;
}

export function bacaKarya(form: FormData): IsiKarya {
  const teks = (nama: string) => {
    const v = form.get(nama);
    return typeof v === "string" ? v.trim() : "";
  };
  const fields: Record<string, string> = {};
  const batas = (nama: string, maks: number, wajib = false) => {
    const v = teks(nama);
    if (wajib && !v) fields[nama] = "Wajib diisi.";
    else if (v.length > maks) fields[nama] = `Maksimal ${maks} karakter.`;
    return v;
  };
  const url = (nama: string) => {
    const v = tautan(batas(nama, 500));
    if (v === undefined) fields[nama] = "Tautan harus diawali http:// atau https://.";
    return v ?? null;
  };
  const isi = {
    title: batas("title", 120, true),
    description: batas("description", 5000, true),
    context: batas("context", 120),
    stack: batas("stack", 300).split(",").map((s) => s.trim()).filter(Boolean),
    status: batas("status", 40),
    demo_url: url("demo_url"),
    source_url: url("source_url"),
  };
  if (Object.keys(fields).length) throw new Galat(400, "Periksa lagi isian yang ditandai.", fields);
  return isi;
}

/** Jenis gambar dibaca dari isi file, bukan dari nama atau tipe yang dikirim browser. */
export function jenisGambar(b: Uint8Array) {
  const ascii = (dari: number, sampai: number) => String.fromCharCode(...b.subarray(dari, sampai));
  if (b[0] === 0x89 && ascii(1, 4) === "PNG") return "png";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpeg";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "webp";
  return null;
}

export async function bacaGambar(form: FormData) {
  const file = form.get("image");
  if (!(file instanceof File) || file.size === 0) return null;
  const tolak = (pesan: string) => new Galat(400, pesan, { image: pesan });
  if (file.size > MAKS_GAMBAR) throw tolak("Ukuran gambar maksimal 4 MB.");
  const data = Buffer.from(await file.arrayBuffer());
  const jenis = jenisGambar(data);
  if (!jenis) throw tolak("Gambar harus berformat PNG, JPG, atau WebP.");
  return { data, jenis };
}

export async function bacaForm(req: Request) {
  return req.formData().catch(() => {
    throw new Galat(400, "Data form tidak terbaca.");
  });
}
