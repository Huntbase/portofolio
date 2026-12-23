# Design System — mau bikin portofolio pribadi

> Baca file ini sebelum membuat atau mengubah UI apa pun. Semua warna, font, radius, dan spacing WAJIB lewat token di bawah. Jangan menulis hex atau ukuran acak di komponen.

## 1. Gaya: Minimal Clean

Bersih, banyak ruang kosong, fokus ke konten.

- Mode tema: **Dark** (palet mengikuti brittanychiang.com atas permintaan pemilik)
- Font heading: **Inter**, font body: **Inter** (Google Fonts)
- Radius dasar: **8px**

## 2. Warna

| Token | Hex | Dipakai untuk |
|---|---|---|
| `latar` | `#0F172A` | Latar halaman, teks di atas `aksen` dan `danger` |
| `permukaan` | `#1E293B` | Tombol kedua, placeholder |
| `garis` | `#334155` | Border, garis pemisah, hover tombol kedua |
| `garis-input` | `#64748B` | Border input (butuh kontras 3:1). Jangan untuk teks. |
| `teks` | `#94A3B8` | Teks isi dan keterangan |
| `teks-kuat` | `#E2E8F0` | Judul, label, teks penting |
| `aksen` | `#5EEAD4` | CTA utama, tautan, fokus, hover, label teknologi (latar `aksen` 10%) |
| `danger` | `#F87171` | Error, aksi hapus |

Kontras minimal 4.5:1 untuk teks biasa, 3:1 untuk teks besar, ikon, dan border input. Cek ulang kalau mengganti warna.

## 3. Tipografi

| Peran | Font | Ukuran / line-height | Weight |
|---|---|---|---|
| Display | Inter | 48px / 56px | 700 |
| H1 | Inter | 36px / 44px | 700 |
| H2 | Inter | 28px / 36px | 600 |
| H3 | Inter | 22px / 30px | 600 |
| Body | Inter | 16px / 24px | 400 |
| Small | Inter | 14px / 20px | 400 |
| Label | Inter | 14px / 20px | 500 |

Di mobile, turunkan Display ke 36px dan H1 ke 30px.

## 4. Spacing, radius, elevasi

- Spacing kelipatan 4px: 4, 8, 12, 16, 24, 32, 48, 64.
- Radius: `8px` untuk tombol, input, kartu; `9999px` untuk badge/avatar.
- Elevasi: maksimal 2 level shadow (kartu, lalu modal/dropdown). Utamakan border `garis` daripada shadow.
- Lebar konten maksimal 1200px; area baca teks panjang maksimal 70 karakter per baris.

## 5. Komponen

- **Button primary**: bg `aksen`, teks `latar`, tinggi 40px (mobile 44px), padding x 16px.
- **Button secondary**: bg `permukaan`, teks `teks-kuat`, hover `garis`.
- **Button destructive**: bg `danger`, teks `latar`. Wajib ada konfirmasi untuk aksi hapus.
- **Input**: tinggi 40px, border `garis-input`, fokus ring 2px `aksen`, label di atas field, pesan error `danger` di bawah field.
- **Card**: border `garis`, hover border `aksen`, padding 16–24px.
- **Navigasi**: item aktif pakai `teks-kuat`, item lain `teks`.
- **State wajib**: setiap komponen interaktif punya hover, focus-visible, disabled, dan loading. Setiap list punya empty state.

## 6. Do & Don't

- Pakai warna `aksen` hanya untuk link dan aksi penting; sisanya monokrom.
- Pisahkan bagian dengan whitespace dan border tipis `garis`, bukan dengan background berwarna.
- Pakai satu set ikon saja (mis. Lucide), ukuran 16/20/24px. Jangan pakai emoji sebagai ikon.
- Jangan pakai gradient ungu-biru generik atau glassmorphism kecuali diminta.
- Jangan menambah warna baru di luar token. Butuh variasi? Pakai opasitas token.
- Semua elemen interaktif bisa diakses keyboard dan punya focus ring yang terlihat.

## 7. Token siap pakai

Tailwind CSS v4: taruh di CSS utama, lalu kelas seperti `bg-aksen`, `text-teks-kuat`, `font-heading`, `rounded-base` langsung tersedia. Tanpa Tailwind: ganti `@theme` menjadi `:root` dan pakai `var(--color-aksen)`.

```css
@theme {
  --color-latar: #0F172A;
  --color-permukaan: #1E293B;
  --color-garis: #334155;
  --color-garis-input: #64748B;
  --color-teks: #94A3B8;
  --color-teks-kuat: #E2E8F0;
  --color-aksen: #5EEAD4;
  --color-danger: #F87171;
  --radius-base: 8px;
  --font-heading: "Inter", sans-serif;
  --font-sans: "Inter", sans-serif;
}
```

Tailwind v3 atau framework lain: petakan nama token yang sama di config tema.
