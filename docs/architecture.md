# Panduan Arsitektur & Aturan Teknis: mau bikin portofolio pribadi

## Pilihan Teknologi (Tech Stack)
- **Fullstack Framework**: Next.js 15 (App Router)
- **Database**: PostgreSQL
- **Deploy**: Vercel
- **Pola Arsitektur**: fullstack

## Keputusan Spesifikasi & Pertanyaan Terjawab
- **Siapa yang akan melihat portofolio ini?**: Klien potensial (dipilih AI)
- **Apa aksi utama pengunjung di halaman ini?**: Lihat galeri karya
- **Bagaimana cara update konten portofolionya?**: Upload file otomatis

## Konvensi Rekayasa Perangkat Lunak
1. **Keterbacaan**: Utamakan kode yang jelas dan memiliki kepemilikan layer yang tegas.
2. **Keamanan Boundary**: Validasi semua input pengguna di API boundary (server-side).
3. **Konsistensi Gaya**: Ikuti pola penamaan file dan struktur folder yang sudah ada di codebase.
