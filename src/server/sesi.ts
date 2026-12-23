import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { db } from "./db";
import { Galat } from "./galat";
import { buatHash, cocok } from "./sandi.mjs";

const COOKIE = "sesi";
const UMUR = 7 * 24 * 60 * 60; // detik

function tanda(isi: string) {
  const kunci = process.env.SESSION_SECRET ?? "";
  if (kunci.length < 32) throw new Error("SESSION_SECRET harus minimal 32 karakter.");
  return createHmac("sha256", kunci).update(isi).digest("hex");
}

export function buatToken(id: string, sekarang = Date.now()) {
  const isi = `${id}.${sekarang + UMUR * 1000}`;
  return `${isi}.${tanda(isi)}`;
}

export function tokenSah(token: string, sekarang = Date.now()) {
  const [id, habis, ttd = ""] = token.split(".");
  const benar = Buffer.from(tanda(`${id}.${habis}`));
  const diberi = Buffer.from(ttd);
  return benar.length === diberi.length && timingSafeEqual(benar, diberi) && Number(habis) > sekarang;
}

export async function sudahMasuk() {
  const token = (await cookies()).get(COOKIE)?.value;
  return token ? tokenSah(token) : false;
}

export async function wajibMasuk() {
  if (!(await sudahMasuk())) throw new Galat(401, "Sesi habis. Silakan masuk lagi.");
}

let hashPalsu: Promise<string> | undefined;

export async function masuk(email: unknown, sandi: unknown) {
  if (typeof email !== "string" || typeof sandi !== "string" || sandi.length > 200) {
    throw new Galat(400, "Email dan password wajib diisi.");
  }
  const { rows } = await db.query<{ id: string; password_hash: string }>(
    "select id, password_hash from admin_users where email = $1",
    [email.trim().toLowerCase()],
  );
  // Tetap menghitung hash walau email tidak ada, supaya waktu respons tidak membocorkan email terdaftar.
  const hash = rows[0]?.password_hash ?? (await (hashPalsu ??= buatHash("palsu")));
  // shortcut: tanpa batas percobaan login, tambah rate limit bila log menunjukkan tebakan password.
  if (!(await cocok(sandi, hash)) || !rows[0]) throw new Galat(401, "Email atau password salah.");
  (await cookies()).set(COOKIE, buatToken(rows[0].id), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: UMUR,
  });
}

export async function keluar() {
  (await cookies()).delete(COOKIE);
}
