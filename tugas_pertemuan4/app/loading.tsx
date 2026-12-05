
export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fff5f8] px-4">
      <div className="text-center">
        <div className="mb-5 text-5xl animate-bounce">
          🌸
        </div>

        <h2 className="text-xl font-bold text-[#c05e88]">
          Loading your study space...
        </h2>

        <p className="mt-2 text-sm text-[#a4778c]">
          Tunggu sebentar ya, sedang menyiapkan daftar tugasmu 💗
        </p>

        <div className="mx-auto mt-6 h-2 w-48 overflow-hidden rounded-full bg-[#f5d5e2]">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-[#d979a1]" />
        </div>
      </div>
    </main>
  );
}
