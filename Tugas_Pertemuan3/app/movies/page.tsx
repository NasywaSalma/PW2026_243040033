
import Image from "next/image";
import Link from "next/link";
import { daftarMovies } from "../data/movies";


export default function MoviesPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] px-6 py-12 text-white md:px-12">

      <section className="mb-10">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-500">
          Marvel Cinematic Universe
        </p>

        <h1 className="mt-3 text-5xl font-black">
          MARVEL <span className="text-red-600">MOVIES</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Explore movies and unforgettable stories from Marvel.
        </p>

        <Link
          href="/watchlist"
          className="mt-6 inline-block rounded-lg border border-red-600 px-5 py-3 font-bold text-red-500 hover:bg-red-600 hover:text-white"
        >
          ♡ My Watchlist
        </Link>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {daftarMovies.map((movie) => (
          <Link
            key={movie.id}
            href={`/movies/${movie.id}`}
            className="group overflow-hidden rounded-xl border border-white/10 bg-[#151515] transition hover:-translate-y-2 hover:border-red-600"
          >

            
<div className="relative aspect-[2/3] overflow-hidden bg-gradient-to-br from-red-950 via-[#171717] to-black">

  <Image
    src={movie.image}
    alt={movie.title}
    fill
    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
    className="object-cover transition duration-500 group-hover:scale-110"
  />

</div>


            <div className="p-5">

              <p className="text-xs font-bold uppercase tracking-widest text-red-500">
                {movie.phase}
              </p>

              <h2 className="mt-2 text-xl font-bold group-hover:text-red-500">
                {movie.title}
              </h2>

              <p className="mt-2 text-sm text-gray-400">
                {movie.year} · {movie.genre}
              </p>

              <p className="mt-4 text-sm text-gray-500">
                {movie.description}
              </p>

              <p className="mt-5 border-t border-white/10 pt-4 text-sm font-bold text-red-500">
                VIEW DETAILS →
              </p>

            </div>

          </Link>
        ))}

      </section>
    </main>
  );
}
