
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { daftarMovies } from "../../data/movies";
import WatchlistButton from "../../components/WachListButton";

type MovieDetailProps = {
  params: Promise<{ id: string }>;
};

// Komponen untuk mengambil data film
async function MovieDetailContent({
  params,
}: MovieDetailProps) {

  const { id } = await params;

  const movie = daftarMovies.find(
    (item) => item.id === id
  );

  if (!movie) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] px-6 py-12 text-white">

      <div className="mx-auto max-w-6xl">

        <Link
          href="/movies"
          className="font-semibold text-red-500 hover:text-red-400"
        >
          ← BACK TO MOVIES
        </Link>

        <section className="mt-8 grid gap-10 md:grid-cols-2">

          {/* Movie Poster */}
          
<div className="relative aspect-[2/3] overflow-hidden bg-gradient-to-br from-red-950 via-[#171717] to-black">

  <Image
    src={movie.image}
    alt={movie.title}
    fill
    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
    className="object-cover transition duration-500 group-hover:scale-110"
  />

</div>


          {/* Movie Information */}
          <div className="flex flex-col justify-center">

            <p className="font-bold uppercase tracking-widest text-red-500">
              {movie.phase}
            </p>

            <h1 className="mt-4 text-4xl font-black md:text-5xl">
              {movie.title}
            </h1>

            <p className="mt-4 text-gray-400">
              {movie.year} · {movie.genre}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">

              <div className="rounded-lg bg-[#191919] p-4">
                <p className="text-xs text-gray-500">
                  DURATION
                </p>
                <p className="mt-2 font-bold">
                  {movie.duration}
                </p>
              </div>

              <div className="rounded-lg bg-[#191919] p-4">
                <p className="text-xs text-gray-500">
                  RATING
                </p>
                <p className="mt-2 font-bold">
                  ⭐ {movie.rating}
                </p>
              </div>

            </div>

            <div className="mt-8 border-y border-white/10 py-6">

              <h2 className="text-xl font-bold">
                MOVIE SYNOPSIS
              </h2>

              <p className="mt-4 leading-relaxed text-gray-400">
                {movie.synopsis}
              </p>

            </div>

            <WatchlistButton movieId={movie.id} />

          </div>

        </section>
      </div>
    </main>
  );
}

// Halaman utama dengan Suspense
export default function MovieDetailPage({
  params,
}: MovieDetailProps) {

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] text-white">
          <p className="font-bold text-red-500">
            Loading Marvel Movie...
          </p>
        </div>
      }
    >
      <MovieDetailContent params={params} />
    </Suspense>
  );
}
