import { Pool } from "pg";

// Disimpan di globalThis agar hot reload tidak membuka pool baru terus-menerus.
const g = globalThis as { pool?: Pool };

export const db = (g.pool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 5 }));
