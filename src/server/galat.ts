/** Kesalahan yang pesannya aman ditampilkan ke pengguna. */
export class Galat extends Error {
  constructor(
    public status: number,
    pesan: string,
    public fields: Record<string, string> = {},
  ) {
    super(pesan);
  }
}

/** Mengubah error menjadi respons JSON tanpa membocorkan detail internal. */
export async function tangani(kerja: () => Promise<Response>) {
  try {
    return await kerja();
  } catch (e) {
    if (e instanceof Galat) return Response.json({ error: e.message, fields: e.fields }, { status: e.status });
    console.error(e);
    return Response.json({ error: "Terjadi kesalahan di server. Coba lagi." }, { status: 500 });
  }
}
