
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-black px-6 text-center text-white">

      <h1 className="text-8xl font-black text-red-600">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold">
        HERO NOT FOUND!
      </h2>

      <p className="mt-3 max-w-md text-gray-400">
        Sorry, this superhero or page could not be found
        in the Marvel Universe.
      </p>

      <Link
        href="/"
        className="mt-8 rounded-lg bg-red-600 px-6 py-3 font-bold text-white transition hover:bg-red-700"
      >
        Back to MarvelVerse
      </Link>

    </main>
  );
}
