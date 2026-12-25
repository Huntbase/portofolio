# Portofolio pribadi

[![Uji](https://github.com/Huntbase/portofolio/actions/workflows/uji.yml/badge.svg)](https://github.com/Huntbase/portofolio/actions/workflows/uji.yml)

Next.js 15, PostgreSQL, Tailwind CSS. Kebutuhan ada di `docs/PRD.md`, aturan tampilan di `docs/design.md`.

## Menjalankan di komputer

Butuh Node.js 20+ dan PostgreSQL (`initdb` dan `pg_ctl` ada di PATH).

1. `npm install`
2. Salin `.env.example` menjadi `.env.local`, lalu isi `SESSION_SECRET`.
3. `npm run db` menyalakan database lokal (ulangi setelah komputer dinyalakan ulang; matikan dengan `npm run db -- stop`).
4. `npm run migrate` membuat tabel, `npm run seed` mengisi karya awal.
5. `npm run admin` membuat akun admin, atau mengganti passwordnya.
6. `npm run dev`, lalu buka http://localhost:3000 dan http://localhost:3000/admin.

## Mengubah isi

- Karya: lewat `/admin`.
- Nama, bio, skill, kontak: `src/konten/profil.ts`.

## Hosting di Vercel

1. Buat database PostgreSQL dan Blob store (akses publik) di Vercel.
2. Isi environment variable `DATABASE_URL`, `SESSION_SECRET`, dan `BLOB_READ_WRITE_TOKEN`.
3. Jalankan `migrate`, `seed`, dan `admin` sekali dengan `DATABASE_URL` milik hosting.
