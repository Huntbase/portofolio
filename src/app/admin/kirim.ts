export type Hasil = { error: string; fields: Record<string, string> } | null;

/** Mengembalikan null bila berhasil, atau pesan kesalahan untuk ditampilkan di form. */
export async function kirim(url: string, method: string, body?: FormData): Promise<Hasil> {
  try {
    const r = await fetch(url, { method, body });
    if (r.ok) return null;
    const j = await r.json().catch(() => ({}));
    return { error: j.error ?? "Gagal. Coba lagi.", fields: j.fields ?? {} };
  } catch {
    return { error: "Tidak bisa terhubung ke server. Periksa koneksi internet.", fields: {} };
  }
}
