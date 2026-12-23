# AGENTS.md — mau bikin portofolio pribadi

> Project Idea: mau bikin portofolio pribadi
> Tech Stack: Next.js 15 (App Router), PostgreSQL, Vercel
> Note: `CLAUDE.md` imports this file (`@AGENTS.md`) as the single source of truth.

## 1. Build, Test & Run Commands
- **Frontend / Node Install**: `npm install` (atau `pnpm install` jika memakai `pnpm-lock.yaml`).
- **Dev Server**: `npm run dev`
- **Build & Typecheck**: `npx tsc --noEmit && npm run build`
- **Test & Lint**: `npm test && npm run lint`

## 2. Code Conventions & Architecture
- Pisahkan tanggung jawab antar layer (handler/route, business logic/service, dan data access/repository) agar mudah diuji.
- Validasi semua input pengguna di API boundary (server-side) dan kembalikan pesan error yang jelas tanpa membocorkan stack trace internal.
- Gunakan penamaan file, tipe, dan variabel yang konsisten dengan struktur folder yang sudah ada di repository.
- Tulis kode ringkas, modular, dan hindari duplikasi logika (ekstrak helper jika pola berulang).
- Di Next.js App Router, utamakan Server Components secara default dan gunakan `'use client'` hanya untuk komponen interaktif.

## 3. Aturan "Jangan Lakukan X" (Guardrails)
- **Jangan kerjakan fitur di luar scope**: Selalu cek bagian *Batasan Scope* dan *Non-Goals* di `docs/PRD.md` sebelum menambah modul baru.
- **Jangan ubah tech stack atau arsitektur** yang sudah dikunci di `docs/architecture.md` tanpa persetujuan eksplisit.
- **Jangan hardcode secret, API key, atau credential** di source code; selalu gunakan environment variable.
- **Jangan berhenti menunggu persetujuan per fitur**: kerjakan semua fitur di `docs/PRD.md` berurutan sampai aplikasi jalan. Tanya user hanya kalau ada keputusan yang tidak tertulis di dokumen.
- **Jangan lanjut ke fitur berikutnya sebelum build/test lulus** untuk fitur yang baru selesai.
- **Jangan lewati validasi atau hapus test** hanya agar build terlihat hijau.
- **Jangan baca semua dokumen sekaligus**: Muat file di `docs/` dan `SKILL.md` secara *on-demand* hanya saat dibutuhkan task aktif.

## 4. Project Knowledge Index (LOAD ON-DEMAND)
Do NOT read all files at once. Read specific documents only when needed for the active task:
- **Product Requirements, Scope & Non-Goals**: Read `docs/PRD.md` when planning features, checking user flows, or verifying what is in-scope vs non-goals.
- **User Flow**: Read `docs/feature-map.md` when building screens, navigation, and user-facing logic.
- **Architecture Guidelines**: Read `docs/architecture.md` before writing code to follow stack decisions and specifications.
- **Design System**: Read `docs/design.md` before building or styling any UI: colors, fonts, spacing, and component rules come only from its tokens.
