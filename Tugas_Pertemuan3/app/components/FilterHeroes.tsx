
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { daftarHeroes } from "../data/heroes";

const categories = [
  "All",
  "Technology",
  "Superhuman",
  "Super Soldier",
  "Asgardian",
  "Magic",
];

export default function FilterHeroes() {
  const [kategoriAktif, setKategoriAktif] = useState("All");

  const heroesFiltered =
    kategoriAktif === "All"
      ? daftarHeroes
      : daftarHeroes.filter(
          (hero) => hero.category === kategoriAktif
        );

  return (
    <section className="px-6 py-12 md:px-12">

      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-widest text-red-500">
          Marvel Characters
        </p>

        <h1 className="mt-2 text-4xl font-black">
          EXPLORE HEROES
        </h1>

        <p className="mt-3 text-gray-400">
          Discover your favorite superheroes from the Marvel Universe.
        </p>
      </div>

      {/* Filter Categories */}
      <div className="mb-8 flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setKategoriAktif(category)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              kategoriAktif === category
                ? "bg-red-600 text-white"
                : "border border-white/20 text-gray-300 hover:border-red-500 hover:text-red-500"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Hero Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {heroesFiltered.map((hero) => (
          <Link
            key={hero.id}
            href={`/heroes/${hero.id}`}
            className="group overflow-hidden rounded-xl border border-white/10 bg-[#151515] transition hover:-translate-y-2 hover:border-red-600"
          >

            {/* Hero Image */}
            <div className="relative aspect-[2/3] overflow-hidden bg-[#202020]">
              <Image
                src={hero.image}
                alt={hero.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5">
                <p className="text-xs font-bold uppercase tracking-widest text-red-500">
                  {hero.team}
                </p>

                <h2 className="mt-1 text-2xl font-black text-white">
                  {hero.name}
                </h2>

                <p className="text-sm text-gray-300">
                  {hero.realName}
                </p>
              </div>

            </div>

            <div className="flex items-center justify-between p-4">
              <span className="text-xs font-semibold text-gray-400">
                {hero.category}
              </span>

              <span className="text-sm font-bold text-red-500">
                VIEW PROFILE →
              </span>
            </div>

          </Link>
        ))}

      </div>

      {heroesFiltered.length === 0 && (
        <p className="py-12 text-center text-gray-400">
          No heroes found.
        </p>
      )}

    </section>
  );
}
