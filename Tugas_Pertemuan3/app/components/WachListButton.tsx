
"use client";

import { useEffect, useState } from "react";

type WatchlistButtonProps = {
  movieId: string;
};

export default function WatchlistButton({
  movieId,
}: WatchlistButtonProps) {

  const [isSaved, setIsSaved] = useState(false);

  // Mengecek apakah film sudah tersimpan
  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("marvel-watchlist") || "[]"
    );

    setIsSaved(saved.includes(movieId));
  }, [movieId]);

  // Menambah atau menghapus film
  function toggleWatchlist() {
    const saved: string[] = JSON.parse(
      localStorage.getItem("marvel-watchlist") || "[]"
    );

    let updated: string[];

    if (saved.includes(movieId)) {
      updated = saved.filter((id) => id !== movieId);
    } else {
      updated = [...saved, movieId];
    }

    localStorage.setItem(
      "marvel-watchlist",
      JSON.stringify(updated)
    );

    setIsSaved(updated.includes(movieId));
  }

  return (
    <button
      onClick={toggleWatchlist}
      className={`mt-8 rounded-lg px-7 py-3 font-bold transition ${
        isSaved
          ? "border border-green-500 bg-green-600/20 text-green-400"
          : "bg-red-600 text-white hover:bg-red-700"
      }`}
    >
      {isSaved
        ? "✓ Added to Watchlist"
        : "+ Add to Watchlist"}
    </button>
  );
}
