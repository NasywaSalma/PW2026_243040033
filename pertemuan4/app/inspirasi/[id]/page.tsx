
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Resep {
  id: number;
  name: string;
  cuisine: string;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  difficulty: string;
  rating: number;
  servings: number;
  ingredients: string[];
  instructions: string[];
  image: string;
}

interface DetailResepProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DetailResep({
  params,
}: DetailResepProps) {
  const { id } = await params;

  // Validasi ID
  const idResep = Number(id);

  if (!Number.isInteger(idResep) || idResep <= 0) {
    notFound();
  }

  // Mengambil detail resep dari API publik
  const res = await fetch(
    `https://dummyjson.com/recipes/${idResep}`,
    {
      cache: 'no-store',
    }
  );

  // Jika resep tidak ditemukan
  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('Gagal mengambil detail resep.');
  }

  const resep: Resep = await res.json();

  return (
    <section className="space-y-6">

      {/* Tombol kembali */}
      <Link
        href="/inspirasi"
        className="text-sm font-semibold text-stone-700 hover:underline"
      >
        ← Kembali ke Inspirasi Resep
      </Link>

      {/* Informasi utama resep */}
      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold">
            {resep.cuisine}
          </span>

          <span className="text-sm font-semibold text-amber-600">
            Rating: {resep.rating}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold text-stone-900">
          {resep.name}
        </h1>

        <p className="mt-2 text-sm text-stone-600">
          Tingkat Kesulitan: {resep.difficulty}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
          <div className="rounded-lg bg-stone-50 p-3">
            <p className="text-xs text-stone-500">
              Waktu Persiapan
            </p>
            <p className="font-bold">
              {resep.prepTimeMinutes} menit
            </p>
          </div>

          <div className="rounded-lg bg-stone-50 p-3">
            <p className="text-xs text-stone-500">
              Waktu Memasak
            </p>
            <p className="font-bold">
              {resep.cookTimeMinutes} menit
            </p>
          </div>

          <div className="rounded-lg bg-stone-50 p-3">
            <p className="text-xs text-stone-500">
              Porsi
            </p>
            <p className="font-bold">
              {resep.servings} orang
            </p>
          </div>
        </div>
      </div>

      {/* Daftar bahan */}
      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-stone-900">
          Daftar Bahan (Ingredients)
        </h2>

        <ul className="mt-4 space-y-3">
          {resep.ingredients.map((bahan, index) => (
            <li
              key={index}
              className="flex items-start gap-3 text-sm text-stone-700"
            >
              <span className="font-bold text-stone-400">
                {index + 1}.
              </span>

              {bahan}
            </li>
          ))}
        </ul>
      </div>

      {/* Petunjuk memasak */}
      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-stone-900">
          Langkah Memasak (Instructions)
        </h2>

        <ol className="mt-4 space-y-4">
          {resep.instructions.map((langkah, index) => (
            <li
              key={index}
              className="flex items-start gap-3 text-sm text-stone-700"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-stone-900 text-xs font-bold text-white">
                {index + 1}
              </span>

              <p className="pt-1">{langkah}</p>
            </li>
          ))}
        </ol>
      </div>

    </section>
  );
}
