import type { ComponentProps } from "react";

type Props = { label: string; salah?: string; bantuan?: string } & (
  | ({ panjang?: false } & ComponentProps<"input">)
  | ({ panjang: true } & ComponentProps<"textarea">)
);

const gaya =
  "w-full rounded-base border bg-latar px-3 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-aksen";

export function Isian({ label, salah, bantuan, ...sisa }: Props) {
  const { panjang, ...p } = sisa;
  const id = `isian-${p.name}`;
  const umum = {
    id,
    "aria-invalid": Boolean(salah),
    "aria-describedby": salah || bantuan ? `${id}-ket` : undefined,
  };
  const warna = salah ? "border-danger" : "border-garis-input";
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      {panjang ? (
        <textarea {...umum} {...(p as ComponentProps<"textarea">)} rows={6} className={`${gaya} ${warna} py-2`} />
      ) : (
        <input
          {...umum}
          {...(p as ComponentProps<"input">)}
          className={`${gaya} ${warna} ${"type" in p && p.type === "file" ? "py-2 text-sm" : "h-11 md:h-10"}`}
        />
      )}
      {(salah || bantuan) && (
        <p id={`${id}-ket`} className={`mt-1 text-sm ${salah ? "text-danger" : "text-teks"}`}>
          {salah || bantuan}
        </p>
      )}
    </div>
  );
}
