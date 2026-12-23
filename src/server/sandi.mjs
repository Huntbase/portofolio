// .mjs supaya bisa dipakai bersama oleh aplikasi dan scripts/admin.mjs.
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

/** @type {(sandi: string, garam: string, panjang: number) => Promise<Buffer>} */
const turunkan = promisify(scrypt);

/** @param {string} sandi */
export async function buatHash(sandi) {
  const garam = randomBytes(16).toString("hex");
  return `${garam}:${(await turunkan(sandi, garam, 64)).toString("hex")}`;
}

/** @param {string} sandi @param {string} hash */
export async function cocok(sandi, hash) {
  const [garam, kunci] = hash.split(":");
  return timingSafeEqual(Buffer.from(kunci, "hex"), await turunkan(sandi, garam, 64));
}
