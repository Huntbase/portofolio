import pg from "pg";

try {
  process.loadEnvFile(".env.local");
} catch {
  // Tanpa .env.local, pakai environment variable yang sudah ada.
}
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL belum diisi. Salin .env.example menjadi .env.local.");
  process.exit(1);
}
export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
