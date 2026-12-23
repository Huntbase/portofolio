"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Isian } from "./Isian";
import { kirim, type Hasil } from "./kirim";

export function FormMasuk() {
  const router = useRouter();
  const [sibuk, setSibuk] = useState(false);
  const [hasil, setHasil] = useState<Hasil>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setSibuk(true);
    const h = await kirim("/api/login", "POST", data);
    setHasil(h);
    setSibuk(false);
    if (!h) router.refresh();
  }

  return (
    <main className="mx-auto max-w-sm px-4 py-24">
      <h1 className="mb-6 text-[28px] leading-9 font-semibold">Masuk admin</h1>
      <form method="post" onSubmit={submit} className="space-y-4">
        <Isian label="Email" name="email" type="email" autoComplete="username" required />
        <Isian label="Password" name="password" type="password" autoComplete="current-password" required />
        {hasil && (
          <p role="alert" className="text-sm text-danger">
            {hasil.error}
          </p>
        )}
        <button disabled={sibuk} className="tombol tombol-utama w-full">
          {sibuk ? "Memeriksa…" : "Masuk"}
        </button>
      </form>
    </main>
  );
}
