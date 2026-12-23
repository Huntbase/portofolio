import { tangani } from "@/server/galat";
import { daftarKarya, tambahKarya } from "@/server/karya";
import { wajibMasuk } from "@/server/sesi";
import { bacaForm } from "@/server/validasi";

export const dynamic = "force-dynamic";

export const GET = () => tangani(async () => Response.json(await daftarKarya()));

export const POST = (req: Request) =>
  tangani(async () => {
    await wajibMasuk();
    return Response.json(await tambahKarya(await bacaForm(req)), { status: 201 });
  });
