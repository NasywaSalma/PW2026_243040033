
import Link from 'next/link';

interface Resep {
  id: number;
  name: string;
  cuisine: string;
  prepTimeMinutes: number;
  difficulty: string;
  rating: number;
}

interface ResponResep {
  recipes: Resep[];
  total: number;
  skip: number;
  limit: number;
}

export default async function HalamanInspirasi() {
  const res = await fetch(
    'https://dummyjson.com/recipes?limit=6',
    {
      cache: 'no-store',
    }
  );

  if (!res.ok) {
    throw new Error(
      'Gagal mengambil data dari API publik DummyJSON.'
    );
  }

  const hasil: ResponResep = await res.json();
  const daftarResep = hasil.recipes;

  return (
    <section className="space-y-6">

      {/* Header halaman */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">
            Inspirasi Resep Kafe (API Publik Gratis)
          </h1>

          <p className="text-sm text-stone-600">
            Data diambil langsung di Server Component
            dari dummyjson.com/recipes.
          </p>
        </div>

        <Link
          href="/"
          className="text-sm font-semibold underline text-stone-800"
        >
          Kembali ke Katalog Menu
        </Link>
      </div>

      {/* Daftar resep */}
      <div className="grid gap-4 md:grid-cols-2">
        {daftarResep.map((resep) => (
          <article
            key={resep.id}
            className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
              <span>{resep.cuisine}</span>

              <span>Rating: {resep.rating}</span>
            </div>

            {/* Link menuju detail resep */}
            <Link
              href={`/inspirasi/${resep.id}`}
              className="mt-1 block text-base font-bold text-stone-900 hover:underline"
            >
              {resep.name}
            </Link>

            <p className="mt-2 text-xs text-stone-600">
              Persiapan: {resep.prepTimeMinutes} menit
              {' | '}
              Level: {resep.difficulty}
            </p>

            <p className="mt-3 text-xs font-semibold text-blue-700">
              Klik nama resep untuk melihat detail →
            </p>
          </article>
        ))}
      </div>

    </section>
  );
}
