
import Image from "next/image";
import Link from "next/link";
import { daftarHeroes } from "./data/heroes";


export default function HomePage() {
  const featuredHeroes = daftarHeroes.slice(0, 3);

  return (
    <div className="bg-[#0a0a0a] text-white">

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-black via-[#250808] to-red-950 px-8 py-24 md:px-16">

        <div className="relative z-10 max-w-3xl">

          <span className="text-sm font-bold uppercase tracking-[0.3em] text-red-500">
            Welcome to MarvelVerse
          </span>

          <h1 className="mt-5 text-5xl font-black leading-tight md:text-7xl">
            EXPLORE THE
            <span className="block text-red-600">
              MARVEL UNIVERSE
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-gray-300">
            Discover legendary superheroes, explore their
            extraordinary powers, and learn their stories
            across the Marvel Universe.
          </p>

          <Link
            href="/heroes"
            className="mt-8 inline-block rounded-lg bg-red-600 px-7 py-3 font-bold text-white transition hover:bg-red-700"
          >
            EXPLORE HEROES →
          </Link>

        </div>

        <div className="pointer-events-none absolute -right-10 -top-20 text-[300px] font-black text-white/[0.04]">
          M
        </div>

      </section>

      {/* Featured Heroes */}
      <section className="px-8 py-16 md:px-16">

        <div className="mb-8 flex items-center justify-between">

          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-red-500">
              Meet The Legends
            </p>

            <h2 className="mt-2 text-3xl font-black">
              FEATURED HEROES
            </h2>
          </div>

          <Link
            href="/heroes"
            className="text-sm font-semibold text-red-500 hover:text-red-400"
          >
            View All →
          </Link>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {featuredHeroes.map((hero) => (

            <Link
              key={hero.id}
              href={`/heroes/${hero.id}`}
              className="group overflow-hidden rounded-xl border border-white/10 bg-[#151515] transition hover:-translate-y-2 hover:border-red-600"
            >

              
<div className="relative h-52 overflow-hidden bg-gradient-to-br from-red-950 to-black">

  <Image
    src={hero.image}
    alt={hero.name}
    fill
    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
    className="object-cover object-[center_10%] transition duration-500 group-hover:scale-110"
  />

</div>


              <div className="p-5">

                <span className="text-xs font-bold uppercase tracking-widest text-red-500">
                  {hero.team}
                </span>

                <h3 className="mt-2 text-xl font-bold group-hover:text-red-500">
                  {hero.name}
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  {hero.realName}
                </p>

                <p className="mt-4 text-sm text-gray-500">
                  {hero.category}
                </p>

              </div>

            </Link>

          ))}

        </div>

      </section>

    </div>
  );
}
