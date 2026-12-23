# Flow Aplikasi: mau bikin portofolio pribadi

## Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
  %% Nodes
  start(["Kunjungi portofolio"]):::terminal
  view_home["Lihat beranda"]
  check_gallery{"Ada karya?"}:::decision
  empty_state["Tampil kosong"]
  browse_works["Jelajahi galeri"]
  select_item["Pilih satu karya"]
  view_detail["Baca detail proyek"]
  end_success(["Informasi didapat"]):::terminal

  %% Edges / Relations
  start --> view_home
  view_home --> check_gallery
  check_gallery -->|Tidak| empty_state
  check_gallery -->|Ya| browse_works
  empty_state --> end_success
  browse_works --> select_item
  select_item --> view_detail
  view_detail --> end_success

  %% Visual Styling
  classDef terminal fill:#2a706b,stroke:#1f5550,color:#ffffff,stroke-width:2px;
  classDef decision fill:#fdecea,stroke:#e0605c,color:#1f2421,stroke-width:2px;
```

## Langkah Alur
1. Kunjungi portofolio (Mulai)
2. Lihat beranda (Langkah)
3. Ada karya? (Keputusan)
4. Tampil kosong (Langkah)
5. Jelajahi galeri (Langkah)
6. Pilih satu karya (Langkah)
7. Baca detail proyek (Langkah)
8. Informasi didapat (Selesai)
