import { db } from "./db";

export type IsiKarya = {
  title: string;
  description: string;
  context: string;
  stack: string[];
  status: string;
  demo_url: string | null;
  source_url: string | null;
};
export type Karya = IsiKarya & { id: string; image_url: string; created_at: Date; updated_at: Date };

const nilai = (k: IsiKarya, gambar: string) => [
  k.title, k.description, k.context, k.stack, k.status, k.demo_url, k.source_url, gambar,
];

export async function semua() {
  return (await db.query<Karya>("select * from projects order by created_at desc")).rows;
}

export async function satu(id: string) {
  return (await db.query<Karya>("select * from projects where id = $1", [id])).rows[0];
}

export async function tambah(k: IsiKarya, gambar: string) {
  const { rows } = await db.query<Karya>(
    `insert into projects (title, description, context, stack, status, demo_url, source_url, image_url)
     values ($1,$2,$3,$4,$5,$6,$7,$8) returning *`,
    nilai(k, gambar),
  );
  return rows[0];
}

export async function ubah(id: string, k: IsiKarya, gambar: string) {
  const { rows } = await db.query<Karya>(
    `update projects set title=$1, description=$2, context=$3, stack=$4, status=$5, demo_url=$6,
       source_url=$7, image_url=$8, updated_at=now() where id=$9 returning *`,
    [...nilai(k, gambar), id],
  );
  return rows[0];
}

export async function hapus(id: string) {
  return (await db.query<Karya>("delete from projects where id = $1 returning *", [id])).rows[0];
}
