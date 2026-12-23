import { tangani } from "@/server/galat";
import { keluar } from "@/server/sesi";

export const POST = () =>
  tangani(async () => {
    await keluar();
    return new Response(null, { status: 204 });
  });
