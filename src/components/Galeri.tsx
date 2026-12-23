import Image from "next/image";
import Link from "next/link";
import type { Karya } from "@/server/karya-repo";
import { Status } from "./Status";
import { Teknologi } from "./Teknologi";

export function Galeri({ karya }: { karya: Karya[] }) {
  if (!karya.length) {
    return (
      <p className="rounded-base border border-dashed border-garis-input px-6 py-16 text-center text-teks">
        Belum ada karya.
      </p>
    );
  }
  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {karya.map((k, i) => (
        <li key={k.id} className="timbul">
          <Link
            href={`/karya/${k.id}`}
            className="group flex h-full flex-col overflow-hidden rounded-base border border-garis transition-colors hover:border-aksen"
          >
            <div className="relative aspect-[4/3] overflow-hidden border-b border-garis bg-permukaan">
              <Image
                src={k.image_url}
                alt=""
                fill
                priority={i === 0}
                sizes="(min-width: 1280px) 370px, (min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-4">
              <h3 className="font-semibold transition-colors group-hover:text-aksen">{k.title}</h3>
              {k.context && <p className="text-sm text-teks">{k.context}</p>}
              <p className="line-clamp-3 text-sm text-teks">{k.description}</p>
              <Teknologi isi={k.stack} />
              {k.status && (
                <p className="mt-auto pt-2">
                  <Status teks={k.status} aktif={Boolean(k.demo_url)} />
                </p>
              )}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
