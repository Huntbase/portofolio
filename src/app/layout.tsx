import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { profil } from "@/konten/profil";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: { default: `${profil.nama} | ${profil.peran}`, template: `%s | ${profil.nama}` },
  description: profil.bio,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={inter.variable}>
      <body className="bg-latar font-sans text-teks-kuat antialiased">{children}</body>
    </html>
  );
}
