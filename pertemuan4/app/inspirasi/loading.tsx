
export default function Loading() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">
          Inspirasi Resep Kafe
        </h1>

        <p className="text-sm text-stone-600">
          Sedang mengambil data dari API publik...
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="animate-pulse rounded-xl border border-stone-200 bg-white p-4"
          >
            <div className="h-3 w-24 rounded bg-stone-200" />

            <div className="mt-4 h-5 w-3/4 rounded bg-stone-200" />

            <div className="mt-3 h-3 w-1/2 rounded bg-stone-200" />
          </div>
        ))}
      </div>
    </section>
  );
}
