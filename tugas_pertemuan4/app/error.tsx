
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fff5f8] px-4">
      <div className="max-w-md rounded-3xl border border-[#f5d5e2] bg-white p-8 text-center shadow-sm">
        <div className="mb-4 text-5xl">🥺</div>

        <h2 className="text-2xl font-bold text-[#c05e88]">
          Oops! Terjadi Kesalahan
        </h2>

        <p className="mt-3 text-sm text-[#a4778c]">
          Maaf, halaman mengalami masalah. Silakan coba kembali.
        </p>

        <button
          onClick={() => reset()}
          className="mt-6 rounded-xl bg-[#d979a1] px-6 py-3 font-semibold text-white hover:bg-[#c45d89]"
        >
          Coba Lagi
        </button>
      </div>
    </main>
  );
}
