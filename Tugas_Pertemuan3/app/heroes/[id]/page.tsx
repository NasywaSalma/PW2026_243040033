
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { daftarHeroes } from "../../data/heroes";

type DetailHeroProps = {
  params: Promise<{ id: string }>;
};

// Komponen untuk mengambil data superhero
async function DetailHeroContent({
  params,
}: DetailHeroProps) {

  const { id } = await params;

  const hero = daftarHeroes.find(
    (item) => item.id === id
  );

  if (!hero) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] px-6 py-12 text-white">

      <div className="mx-auto max-w-6xl">

        <Link
          href="/heroes"
          className="font-semibold text-red-500 hover:text-red-400"
        >
          ← BACK TO HEROES
        </Link>

        <section className="mt-8 grid gap-10 md:grid-cols-2">

          {/* Placeholder gambar sementara */}
          {/* Gambar Superhero */}
<div className="relative aspect-[2/3] overflow-hidden bg-gradient-to-br from-red-950 via-[#171717] to-black">

  <Image
    src={hero.image}
    alt={hero.name}
    fill
    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
    className="object-cover transition duration-500 group-hover:scale-110"
  />

</div>

          {/* Informasi Superhero */}
          <div className="flex flex-col justify-center">

            <p className="font-bold uppercase tracking-widest text-red-500">
              {hero.team}
            </p>

            <h1 className="mt-3 text-5xl font-black">
              {hero.name}
            </h1>

            <p className="mt-3 text-xl text-gray-400">
              {hero.realName}
            </p>

            <div className="mt-8 border-y border-white/10 py-6">

              <h2 className="text-lg font-bold">
                CHARACTER OVERVIEW
              </h2>

              <p className="mt-3 leading-relaxed text-gray-400">
                {hero.description}
              </p>

            </div>

            <div className="mt-6">
              <p className="text-sm text-gray-500">
                ORIGIN
              </p>

              <p className="mt-1 font-semibold">
                {hero.origin}
              </p>
            </div>

            <div className="mt-5">
              <p className="text-sm text-gray-500">
                CATEGORY
              </p>

              <p className="mt-1 font-semibold">
                {hero.category}
              </p>
            </div>

            <div className="mt-8">

              <h2 className="text-lg font-bold">
                SUPERPOWERS
              </h2>

              <div className="mt-4 flex flex-wrap gap-3">

                {hero.powers.map((power) => (
                  <span
                    key={power}
                    className="rounded-full border border-red-600/40 bg-red-600/10 px-4 py-2 text-sm text-red-400"
                  >
                    {power}
                  </span>
                ))}

              </div>

            </div>

          </div>

        </section>
      </div>
    </main>
  );
}

// Halaman utama menggunakan Suspense
export default function DetailHeroPage({
  params,
}: DetailHeroProps) {

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] text-white">
          <p className="font-bold text-red-500">
            Loading Marvel Hero...
          </p>
        </div>
      }
    >
      <DetailHeroContent params={params} />
    </Suspense>
  );
}
