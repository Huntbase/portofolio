import { randomUUID } from "node:crypto";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { del, put } from "@vercel/blob";

const pakaiBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

export async function simpanGambar({ data, jenis }: { data: Buffer; jenis: string }) {
  const nama = `${randomUUID()}.${jenis}`;
  if (pakaiBlob()) {
    return (await put(`karya/${nama}`, data, { access: "public", contentType: `image/${jenis}` })).url;
  }
  // shortcut: folder lokal hanya terbaca oleh `next dev`, isi BLOB_READ_WRITE_TOKEN sebelum hosting.
  if (process.env.NODE_ENV === "production") throw new Error("BLOB_READ_WRITE_TOKEN belum diisi.");
  const folder = path.join(process.cwd(), "public", "uploads");
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, nama), data);
  return `/uploads/${nama}`;
}

/** Gagal menghapus file lama tidak boleh menggagalkan perubahan yang sudah tersimpan di database. */
export async function buangGambar(url: string) {
  try {
    if (url.startsWith("/uploads/")) {
      await rm(path.join(process.cwd(), "public", "uploads", path.basename(url)), { force: true });
    } else if (url.startsWith("https://") && pakaiBlob()) await del(url);
  } catch (e) {
    console.error("Gambar lama gagal dihapus:", url, e);
  }
}
