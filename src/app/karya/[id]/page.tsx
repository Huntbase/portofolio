import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Kepala } from "@/components/Kepala";
import { Galat } from "@/server/galat";
import { ambilKarya } from "@/server/karya";
import { DetailKarya } from "./DetailKarya";

type Props = { params: Promise<{ id: string }> };

// cache: metadata dan halaman memakai satu query yang sama.
const ambil = cache(async (id: string) => {
  try {
    return await ambilKarya(id);
  } catch (e) {
    if (e instanceof Galat) notFound();
    throw e;
  }
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const k = await ambil((await params).id);
  return { title: k.title, description: k.description.slice(0, 160) };
}

export default async function Halaman({ params }: Props) {
  const { id } = await ambil((await params).id); // karya yang tidak ada berstatus 404
  return (
    <>
      <Kepala />
      <main className="mx-auto max-w-[1200px] px-4 py-8 md:px-8">
        <Link href="/#karya" className="mb-6 inline-flex items-center gap-2 py-2 text-sm font-medium text-teks hover:text-aksen">
          <ArrowLeft size={16} aria-hidden /> Kembali ke Galeri
        </Link>
        <DetailKarya id={id} />
      </main>
    </>
  );
}
