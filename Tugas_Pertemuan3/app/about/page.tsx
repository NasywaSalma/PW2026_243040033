
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-black via-red-950 to-black px-6 py-24 text-center">

        <p className="text-sm font-bold uppercase tracking-[0.4em] text-red-500">
          About Our Universe
        </p>

        <h1 className="mt-5 text-5xl font-black md:text-7xl">
          ABOUT <span className="text-red-600">MARVELVERSE</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-gray-300">
          Discover the legendary superheroes, extraordinary powers,
          and unforgettable stories that shape the Marvel Universe.
        </p>

      </section>

      {/* About Content */}
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center">

        {/* Image */}
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-red-950 via-[#171717] to-black">

          <div className="text-center">
            <p className="text-8xl font-black text-red-600">
              M
            </p>

            <p className="mt-3 font-bold tracking-[0.3em] text-white">
              MARVELVERSE
            </p>
          </div>

        </div>

        {/* Description */}
        <div>

          <p className="text-sm font-bold uppercase tracking-widest text-red-500">
            Our Story
          </p>

          <h2 className="mt-3 text-3xl font-black">
            EXPLORE THE WORLD OF SUPERHEROES
          </h2>

          <p className="mt-5 leading-relaxed text-gray-400">
            MarvelVerse is a fan-made digital encyclopedia
            created to introduce the fascinating world of
            Marvel superheroes.
          </p>

          <p className="mt-4 leading-relaxed text-gray-400">
            Through this website, users can explore superhero
            profiles, discover their unique abilities, learn
            about their origins, and browse movies from the
            Marvel Cinematic Universe.
          </p>

        </div>

      </section>

      {/* Features */}
      <section className="border-y border-white/10 bg-[#121212] px-6 py-16">

        <div className="mx-auto max-w-6xl">

          <h2 className="text-center text-3xl font-black">
            WHAT YOU CAN <span className="text-red-600">EXPLORE</span>
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">

            <div className="rounded-xl border border-white/10 bg-[#1b1b1b] p-6">
              <p className="text-4xl">🦸</p>
              <h3 className="mt-4 text-xl font-bold">
                Superheroes
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                Discover superhero identities, origins,
                teams, and extraordinary powers.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#1b1b1b] p-6">
              <p className="text-4xl">🎬</p>
              <h3 className="mt-4 text-xl font-bold">
                Marvel Movies
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                Explore movie collections and memorable
                stories from the Marvel Cinematic Universe.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#1b1b1b] p-6">
              <p className="text-4xl">⚡</p>
              <h3 className="mt-4 text-xl font-bold">
                Superpowers
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                Learn about the unique abilities and
                strengths of different characters.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* Closing */}
      <section className="px-6 py-16 text-center">

        <h2 className="text-3xl font-black">
          READY TO EXPLORE?
        </h2>

        <p className="mt-3 text-gray-400">
          Your journey into the Marvel Universe starts here.
        </p>

        <Link
          href="/heroes"
          className="mt-7 inline-block rounded-lg bg-red-600 px-7 py-3 font-bold transition hover:bg-red-700"
        >
          DISCOVER HEROES →
        </Link>

      </section>

    </main>
  );
}
