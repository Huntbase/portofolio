import { tangani } from "@/server/galat";
import { ambilKarya, hapusKarya, ubahKarya } from "@/server/karya";
import { wajibMasuk } from "@/server/sesi";
import { bacaForm } from "@/server/validasi";

type Ctx = { params: Promise<{ id: string }> };

export const GET = (_: Request, { params }: Ctx) =>
  tangani(async () => Response.json(await ambilKarya((await params).id)));

export const PATCH = (req: Request, { params }: Ctx) =>
  tangani(async () => {
    await wajibMasuk();
    return Response.json(await ubahKarya((await params).id, await bacaForm(req)));
  });

export const DELETE = (_: Request, { params }: Ctx) =>
  tangani(async () => {
    await wajibMasuk();
    await hapusKarya((await params).id);
    return new Response(null, { status: 204 });
  });
