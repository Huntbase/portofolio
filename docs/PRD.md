# PRD — Portofolio Pribadi Minimalis
> Product Requirements Document (MVP)

## 1. Tujuan & Ringkasan Masalah
Profesional kreatif sering kesulitan menampilkan karya secara cepat dan estetis tanpa hambatan teknis. MVP ini bertujuan menyediakan platform portofolio statis yang ringan, fokus pada visualisasi galeri karya untuk menarik klien potensial. Nilai inti adalah kecepatan akses informasi proyek dan kemudahan pembaruan konten melalui upload file otomatis.

## 2. Target Pengguna
*   **Pemilik Portofolio:** Desainer/Developer yang butuh showcase profesional dengan maintenance minimal.
*   **Klien Potensial:** Pengunjung yang ingin menilai kualitas kerja melalui visual dan studi kasus singkat dalam waktu <30 detik per item.

## 3. Fitur Utama

### F1. Landing Page & Hero Section
Pengguna melihat identitas pemilik dan navigasi utama saat pertama kali membuka situs.
Selesai jika:
- Halaman memuat nama, peran, dan bio singkat (<50 kata).
- Tombol "Lihat Karya" mengarahkan ke bagian galeri.
- Desain responsif berfungsi di mobile dan desktop.

### F2. Galeri Karya Grid
Pengguna dapat menjelajahi daftar proyek dalam format grid visual yang rapi.
Selesai jika:
- Menampilkan thumbnail gambar dari database PostgreSQL.
- Layout menyesuaikan jumlah kolom berdasarkan lebar layar (1-4 kolom).
- State kosong ("No works yet") tampil jika database tidak memiliki data.

### F3. Detail Proyek Modal/Halaman
Pengguna dapat membaca deskripsi lengkap satu karya setelah memilih item di galeri.
Selesai jika:
- Klik thumbnail membuka view detail berisi judul, deskripsi teks, dan gambar resolusi tinggi.
- Data diambil via API route Next.js dari PostgreSQL.
- Navigasi "Back to Gallery" tersedia untuk kembali ke list.

### F4. Admin Upload Otomatis
Pemilik portofolio dapat menambahkan karya baru melalui antarmuka admin sederhana.
Selesai jika:
- Form input menerima judul, deskripsi, dan file gambar.
- File gambar tersimpan ke storage (Vercel Blob/S3) dan URL disimpan ke DB.
- Galeri publik langsung ter-update setelah submit berhasil.

## 4. Batasan Scope (In-Scope MVP)
*   Frontend menggunakan Next.js 15 App Router dengan Tailwind CSS.
*   Backend API Routes untuk CRUD dasar karya.
*   Database PostgreSQL untuk metadata proyek.
*   Autentikasi admin sederhana (password protected route atau magic link email).
*   Hosting di Vercel dengan domain kustom opsional.

## 5. Apa yang Tidak Dibuat (Non-Goals)
*   Sistem komentar atau interaksi sosial pengunjung.
*   Multi-user support atau kolaborasi tim.
*   Integrasi analitik mendalam atau heatmap perilaku pengguna.
*   Template theme switcher atau kustomisasi desain oleh end-user.
*   Blog atau artikel panjang terpisah dari studi kasus proyek.

## 6. Model Data Konsep
*   **Project:** `id` (UUID), `title` (string), `description` (text), `image_url` (string), `created_at` (timestamp), `updated_at` (timestamp).
*   **AdminUser:** `id` (UUID), `email` (string), `password_hash` (string), `role` (enum: 'admin').