// Isi awal galeri. Dilewati bila galeri sudah berisi.
import { pool } from "./koneksi.mjs";

const gh = "https://github.com/Huntbase/";
const karya = [
  {
    title: "Pembukuan Bengkel",
    context: "Proyek pribadi",
    description:
      "Aplikasi pembukuan bengkel motor: nota servis, antrean, stok sparepart, kas dan bank, sampai laporan laba rugi. Admin dan Kasir punya hak akses berbeda yang ditegakkan langsung di database, setiap perubahan tercatat di audit log, dan stok tetap benar saat dua perangkat menjual bersamaan. Aturan database dijaga oleh 89 uji otomatis.",
    stack: ["JavaScript", "PostgreSQL", "Supabase"],
    status: "Live, perlu login",
    demo_url: "https://bukubengkel.netlify.app/",
    image_url: "/karya/pembukuan-bengkel.png",
  },
  {
    title: "Pasar Lokal",
    context: "Magang, Dinas Koperasi & UMKM Kota Bogor",
    description:
      "Basis data terpusat untuk 535 pasar di Bogor: 519 minimarket, 14 pasar tradisional, dan 2 pasar bersertifikat SNI. Menggantikan data yang sebelumnya tersebar di Google Maps. Dikerjakan solo, dari direktori publik hingga panel admin.",
    stack: ["React", "Firebase Firestore", "Netlify"],
    status: "Live",
    demo_url: "https://pasarlokal.netlify.app/",
    source_url: gh + "Pasar-Lokal",
    image_url: "/karya/pasar-lokal.png",
  },
  {
    title: "Kas Bengkel",
    context: "Proyek pribadi",
    description:
      "Versi HP yang sederhana untuk pemilik bengkel kecil, dengan huruf dan tombol besar agar mudah dipakai orang tua. Mencatat uang masuk dan keluar, stok, serta untung per bulan. Catatan tetap bisa dibuat tanpa internet dan terkirim sendiri saat tersambung lagi.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase"],
    status: "Tanpa demo publik",
    image_url: "/karya/kas-bengkel.png",
  },
  {
    title: "Warehouse Management System",
    context: "Proyek akademik, solo",
    description:
      "Sistem gudang dengan hak akses tiga tingkat (Admin, Supervisor, Staff) dan audit log untuk setiap perubahan produk dan user. Lewat audit keamanan mandiri, saya menemukan dan memperbaiki hash password yang bocor ke log. Skema data transfer stok antar gudang sudah dirancang, alur persetujuannya menyusul.",
    stack: ["Laravel 12", "MySQL", "Bootstrap"],
    status: "Deploy dalam proses",
    source_url: gh + "Warehouse-Management-System",
    image_url: "/karya/warehouse.png",
  },
  {
    title: "Smart Home Energy AI",
    context: "Proyek akademik, solo",
    description:
      "Backend Go yang mengintegrasikan Hugging Face Inference API (Tapas & Phi-3.5) untuk analisis konsumsi energi dan rekomendasi hemat via chat.",
    stack: ["Go", "Hugging Face API", "REST"],
    status: "Deploy dalam proses",
    source_url: gh + "Project-Ahkir-RG",
    image_url: "/karya/smart-home.png",
  },
  {
    title: "Pettopia",
    context: "Kontribusi: login & user testing",
    description:
      "Sistem manajemen petshop (booking grooming, penjualan produk, data hewan). Bertanggung jawab atas login/autentikasi dan pengujian alur pengguna.",
    stack: ["PHP", "HTML", "CSS"],
    status: "Proyek tim",
    source_url: gh + "Pettopia-Pet-Shop-Web-Application",
    image_url: "/karya/pettopia.png",
  },
];

const { rows } = await pool.query("select count(*)::int as n from projects");
if (rows[0].n > 0) {
  console.log("Galeri sudah berisi, seed dilewati.");
} else {
  for (const [i, k] of karya.entries()) {
    // Galeri urut terbaru dulu, jadi tiap karya dibuat sedikit lebih lama dari sebelumnya.
    await pool.query(
      `insert into projects (title, context, description, stack, status, demo_url, source_url, image_url, created_at)
       values ($1,$2,$3,$4,$5,$6,$7,$8, now() - make_interval(mins => $9))`,
      [k.title, k.context, k.description, k.stack, k.status, k.demo_url ?? null, k.source_url ?? null, k.image_url, i],
    );
  }
  console.log(`${karya.length} karya ditambahkan.`);
}
await pool.end();
