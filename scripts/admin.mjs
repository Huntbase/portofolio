// Membuat admin, atau mengganti password admin yang emailnya sudah ada.
import { createInterface } from "node:readline/promises";
import { buatHash } from "../src/server/sandi.mjs";
import { pool } from "./koneksi.mjs";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const email = (await rl.question("Email admin: ")).trim().toLowerCase();
const janji = rl.question("Password (minimal 12 karakter, tidak tampil saat diketik): ");
rl._writeToOutput = () => {};
const password = await janji;
rl.close();
console.log();

if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 12) {
  console.error("Gagal: email harus valid dan password minimal 12 karakter.");
  process.exit(1);
}
await pool.query(
  `insert into admin_users (email, password_hash) values ($1, $2)
   on conflict (email) do update set password_hash = excluded.password_hash`,
  [email, await buatHash(password)],
);
await pool.end();
console.log(`Admin ${email} siap. Masuk lewat /admin.`);
