"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Status } from "@/components/Status";
import { Teknologi } from "@/components/Teknologi";
import type { Karya } from "@/server/karya-repo";

export function DetailKarya({ id }: { id: string }) {
  const [karya, setKarya] = useState<Karya>();
  const [gagal, setGagal] = useState(false);
  const [coba, setCoba] = useState(0);

  useEffect(() => {
    const batal = new AbortController();
    fetch(`/api/projects/${id}`, { signal: batal.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setKarya)
      .catch(() => !batal.signal.aborted && setGagal(true));
    return () => batal.abort();
  }, [id, coba]);

  if (gagal) {
    return (
      <div role="alert" className="py-16 text-center">
        <p className="mb-4 text-teks">Detail karya gagal dimuat.</p>
        <button
          className="tombol tombol-kedua"
          onClick={() => {
            setGagal(false);
            setCoba(coba + 1);
          }}
        >
          Coba lagi
        </button>
      </div>
    );
  }
  if (!karya) {
    return (
      <div role="status" className="motion-safe:animate-pulse">
        <span className="sr-only">Memuat detail karya</span>
        <div className="mb-8 h-11 max-w-md rounded-base bg-permukaan" />
        <div className="aspect-[4/3] rounded-base bg-permukaan" />
      </div>
    );
  }
  return (
    <article className="muncul">
      <h1 className="text-3xl leading-10 font-bold tracking-tight md:text-4xl md:leading-[44px]">{karya.title}</h1>
      <div className="mt-2 mb-8 flex flex-wrap gap-x-6 gap-y-1 text-sm text-teks">
        {karya.context && <span>{karya.context}</span>}
        {karya.status && <Status teks={karya.status} aktif={Boolean(karya.demo_url)} />}
      </div>
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <a
          href={karya.image_url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Buka gambar ${karya.title} ukuran penuh`}
          className="self-start overflow-hidden rounded-base border border-garis"
        >
          {/* width/height hanya rasio awal; h-auto mengikuti rasio asli gambar. */}
          <Image
            src={karya.image_url}
            alt={`Tampilan ${karya.title}`}
            width={1600}
            height={1200}
            quality={90}
            priority
            sizes="(min-width: 1024px) 760px, 100vw"
            className="h-auto w-full"
          />
        </a>
        <div>
          <p className="max-w-[70ch] whitespace-pre-line text-teks">{karya.description}</p>
          <div className="mt-6">
            <Teknologi isi={karya.stack} />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {karya.demo_url && (
              <a href={karya.demo_url} target="_blank" rel="noreferrer" className="tombol tombol-utama">
                Live Demo <ArrowUpRight size={16} aria-hidden />
              </a>
            )}
            {karya.source_url && (
              <a href={karya.source_url} target="_blank" rel="noreferrer" className="tombol tombol-kedua">
                Kode Sumber <ArrowUpRight size={16} aria-hidden />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
