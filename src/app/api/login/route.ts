import { tangani } from "@/server/galat";
import { masuk } from "@/server/sesi";
import { bacaForm } from "@/server/validasi";

export const POST = (req: Request) =>
  tangani(async () => {
    const form = await bacaForm(req);
    await masuk(form.get("email"), form.get("password"));
    return new Response(null, { status: 204 });
  });
