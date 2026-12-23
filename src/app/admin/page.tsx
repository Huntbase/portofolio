import type { Metadata } from "next";
import { daftarKarya } from "@/server/karya";
import { sudahMasuk } from "@/server/sesi";
import { FormMasuk } from "./FormMasuk";
import { PanelAdmin } from "./PanelAdmin";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default async function Admin() {
  return (await sudahMasuk()) ? <PanelAdmin karya={await daftarKarya()} /> : <FormMasuk />;
}
