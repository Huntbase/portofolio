import { Galat } from "./galat";
import * as repo from "./karya-repo";
import { buangGambar, simpanGambar } from "./storage";
import { bacaGambar, bacaKarya, uuidValid } from "./validasi";

const tidakAda = () => new Galat(404, "Karya tidak ditemukan.");

export const daftarKarya = repo.semua;

export async function ambilKarya(id: string) {
  const karya = uuidValid(id) ? await repo.satu(id) : undefined;
  if (!karya) throw tidakAda();
  return karya;
}

export async function tambahKarya(form: FormData) {
  const isi = bacaKarya(form);
  const gambar = await bacaGambar(form);
  if (!gambar) throw new Galat(400, "Pilih gambar dulu.", { image: "Wajib diisi." });
  const url = await simpanGambar(gambar);
  try {
    return await repo.tambah(isi, url);
  } catch (e) {
    await buangGambar(url);
    throw e;
  }
}

export async function ubahKarya(id: string, form: FormData) {
  const lama = await ambilKarya(id);
  const isi = bacaKarya(form);
  const gambar = await bacaGambar(form);
  const url = gambar ? await simpanGambar(gambar) : lama.image_url;
  try {
    const baru = await repo.ubah(id, isi, url);
    if (!baru) throw tidakAda();
    if (gambar) await buangGambar(lama.image_url);
    return baru;
  } catch (e) {
    if (gambar) await buangGambar(url);
    throw e;
  }
}

export async function hapusKarya(id: string) {
  await ambilKarya(id);
  const karya = await repo.hapus(id);
  if (karya) await buangGambar(karya.image_url);
}
