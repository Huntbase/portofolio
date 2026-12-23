import { readFile } from "node:fs/promises";
import { pool } from "./koneksi.mjs";

await pool.query(await readFile(new URL("../db/schema.sql", import.meta.url), "utf8"));
await pool.end();
console.log("Tabel siap.");
