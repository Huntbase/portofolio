// PostgreSQL khusus proyek ini di .pgdata, port 5433, hanya bisa diakses dari komputer ini.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

const run = (cmd, ...args) => execFileSync(cmd, args, { stdio: "inherit" });

if (process.argv[2] === "stop") {
  run("pg_ctl", "-D", ".pgdata", "stop");
  process.exit();
}
const baru = !existsSync(".pgdata");
if (baru) run("initdb", "-D", ".pgdata", "-U", "postgres", "-A", "trust", "-E", "UTF8", "--locale=C");
try {
  execFileSync("pg_ctl", ["-D", ".pgdata", "status"], { stdio: "ignore" });
  console.log("Database sudah berjalan.");
} catch {
  // stdio "ignore": server yang mewarisi output terminal membuat perintah ini tidak pernah selesai.
  execFileSync("pg_ctl", ["-D", ".pgdata", "-l", ".pgdata/server.log", "-o", "-p 5433 -h 127.0.0.1", "-w", "start"], { stdio: "ignore" });
  console.log("Database berjalan di 127.0.0.1:5433.");
}
if (baru) run("createdb", "-h", "127.0.0.1", "-p", "5433", "-U", "postgres", "portofolio");
