
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { daftarMovies } from "../data/movies";

export default function WatchlistClient() {

  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("marvel-watchlist") || "[]"
    );

    setSavedIds(saved);
    setLoaded(true);
  }, []);

  function removeMovie(id: string) {
    const updated = savedIds.filter(
      (movieId) => movieId !== id
    );

    localStorage.setItem(
      "marvel-watchlist",
      JSON.stringify(updated)
    );

    setSavedIds(updated);
  }

  const savedMovies = daftarMovies.filter(
    (movie) => savedIds.includes(movie.id)
  );

  if (!loaded) {
    return (
      <div className="py-20 text-center text-gray-400">
        Loading your watchlist...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] px-6 py-12 text-white md:px-12">

      <div className="mb-10">
        <p className="font-bold uppercase tracking-widest text-red-500">
          Your Collection
        </p>

        <h1 className="mt-3 text-4xl font-black">
          MY <span className="text-red-600">WATCHLIST</span>
        </h1>

        <p className="mt-3 text-gray-400">
          Movies you have saved to watch later.
        </p>

        <p className="mt-4 text-sm text-gray-500">
          {savedMovies.length} movies saved
        </p>
      </div>

      {savedMovies.length === 0 ? (

        <div className="rounded-xl border border-white/10 bg-[#151515] px-6 py-16 text-center">

          <p className="text-6xl">🎬</p>

          <h2 className="mt-5 text-2xl font-bold">
            Your Watchlist is Empty
          </h2>

          <p className="mt-3 text-gray-400">
            Start adding your favorite Marvel movies!
          </p>

          <Link
            href="/movies"
            className="mt-7 inline-block rounded-lg bg-red-600 px-6 py-3 font-bold hover:bg-red-700"
          >
            EXPLORE MOVIES →
          </Link>

        </div>

      ) : (

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {savedMovies.map((movie) => (

            <article
              key={movie.id}
              className="overflow-hidden rounded-xl border border-white/10 bg-[#151515]"
            >

              <Link href={`/movies/${movie.id}`}>

                
<div className="relative aspect-[2/3] overflow-hidden bg-gradient-to-br from-red-950 via-[#171717] to-black">

  <Image
    src={movie.image}
    alt={movie.title}
    fill
    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
    className="object-cover transition duration-500 group-hover:scale-110"
  />

</div>


              </Link>

              <div className="p-5">

                <p className="text-xs font-bold uppercase text-red-500">
                  {movie.phase}
                </p>

                <h2 className="mt-2 text-xl font-bold">
                  {movie.title}
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                  {movie.year}
                </p>

                <div className="mt-5 flex gap-3">

                  <Link
                    href={`/movies/${movie.id}`}
                    className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-center text-sm font-bold hover:bg-red-700"
                  >
                    Details
                  </Link>

                  <button
                    onClick={() => removeMovie(movie.id)}
                    className="rounded-lg border border-white/20 px-3 py-2 text-sm font-bold text-gray-300 hover:border-red-500 hover:text-red-500"
                  >
                    Remove
                  </button>

                </div>

              </div>

            </article>

          ))}

        </div>

      )}

    </main>
  );
}
