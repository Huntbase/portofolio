import { expect, test } from "vitest";
import { buatHash, cocok } from "./sandi.mjs";
import { buatToken, tokenSah } from "./sesi";
import { bacaGambar, bacaKarya, jenisGambar, MAKS_GAMBAR } from "./validasi";

process.env.SESSION_SECRET = "x".repeat(32);

const form = (isi: Record<string, string | File>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(isi)) f.set(k, v);
  return f;
};
const galat = (kerja: () => unknown) => {
  try {
    kerja();
  } catch (e) {
    return (e as { fields: Record<string, string> }).fields;
  }
};

test("karya valid dirapikan", () => {
  const k = bacaKarya(form({ title: " A ", description: "B", stack: "Go, , REST ", demo_url: "https://a.id" }));
  expect(k).toMatchObject({ title: "A", stack: ["Go", "REST"], demo_url: "https://a.id/", source_url: null });
});

test("karya salah ditolak per field", () => {
  expect(galat(() => bacaKarya(form({ title: " ", description: "x".repeat(5001), demo_url: "javascript:alert(1)" })))).toEqual({
    title: "Wajib diisi.",
    description: "Maksimal 5000 karakter.",
    demo_url: "Tautan harus diawali http:// atau https://.",
  });
});

test("gambar dikenali dari isinya", async () => {
  expect(jenisGambar(Buffer.from("\x89PNG\r\n", "latin1"))).toBe("png");
  expect(jenisGambar(Buffer.from("RIFF0000WEBP"))).toBe("webp");
  await expect(bacaGambar(form({ image: new File(["<svg/>"], "a.png", { type: "image/png" }) }))).rejects.toThrow("PNG");
  await expect(bacaGambar(form({ image: new File([new Uint8Array(MAKS_GAMBAR + 1)], "a.png") }))).rejects.toThrow("4 MB");
  expect(await bacaGambar(form({}))).toBeNull();
});

test("token palsu dan kedaluwarsa ditolak", () => {
  const t = buatToken("abc", 0);
  expect(tokenSah(t, 1000)).toBe(true);
  expect(tokenSah(t, 8 * 86_400_000)).toBe(false);
  expect(tokenSah(t.replace("abc", "abd"), 1000)).toBe(false);
  expect(tokenSah("ngawur", 0)).toBe(false);
});

test("password", async () => {
  const h = await buatHash("rahasia-sekali");
  expect(await cocok("rahasia-sekali", h)).toBe(true);
  expect(await cocok("salah", h)).toBe(false);
});
