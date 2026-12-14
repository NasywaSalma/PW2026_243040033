
export const instant = false;

import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from "./actions";

type HomePageProps = {
  searchParams: Promise<{
    keyword?: string;
  }>;
};

function formatDateForInput(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export default async function HomePage({
  searchParams,
}: HomePageProps) {
  const params = await searchParams;
  const keyword = params.keyword || "";
  const tasks = await getTasks(keyword);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800">
      <div className="mx-auto max-w-4xl space-y-8">

        {/* HEADER */}
        <header>
          <p className="text-sm font-semibold text-indigo-600">
            STUDENT PRODUCTIVITY
          </p>
          <h1 className="mt-2 text-3xl font-bold">
            Student Task Manager
          </h1>
          <p className="mt-2 text-slate-500">
            Kelola dan pantau seluruh tugas kuliahmu.
          </p>
        </header>

        {/* FORM CREATE */}
        <section className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-bold">
            Tambah Tugas Baru
          </h2>

          <form action={createTask} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">
                Judul Tugas
              </label>
              <input
                name="title"
                placeholder="Contoh: Praktikum Pemrograman Web"
                required
                className="w-full rounded-lg border p-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Deskripsi Tugas
              </label>
              <textarea
                name="description"
                placeholder="Tuliskan deskripsi tugas..."
                required
                rows={3}
                className="w-full rounded-lg border p-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Deadline
              </label>
              <input
                type="datetime-local"
                name="deadline"
                required
                className="w-full rounded-lg border p-3 text-sm"
              />
            </div>

            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              + Tambah Tugas
            </button>
          </form>
        </section>

        {/* SEARCH */}
        <section className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold">
            Cari Tugas
          </h2>

          <form method="GET" className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              name="keyword"
              defaultValue={keyword}
              placeholder="Cari berdasarkan judul tugas..."
              className="flex-1 rounded-lg border p-3 text-sm"
            />

            <button
              type="submit"
              className="rounded-lg bg-slate-800 px-5 py-3 text-sm font-semibold text-white"
            >
              Cari
            </button>

            <a
              href="/"
              className="rounded-lg border px-5 py-3 text-center text-sm font-semibold"
            >
              Reset
            </a>
          </form>
        </section>

        {/* READ */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">
              Daftar Tugas
            </h2>
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">
              {tasks.length} tugas
            </span>
          </div>

          {tasks.length === 0 ? (
            <div className="rounded-xl border bg-white p-8 text-center text-slate-500">
              {keyword
                ? "Tugas tidak ditemukan."
                : "Belum ada tugas. Silakan tambahkan tugas baru."}
            </div>
          ) : (
            tasks.map((task) => (
              <article
                key={task.id}
                className="space-y-4 rounded-xl border bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold">
                    {task.title}
                  </h3>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      task.isCompleted
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {task.isCompleted ? "Selesai" : "Belum Selesai"}
                  </span>
                </div>

                <p className="text-sm text-slate-600">
                  {task.description}
                </p>

                <p className="text-xs text-slate-500">
                  Deadline: {task.deadline.toLocaleString("id-ID")}
                </p>

                {/* UPDATE */}
                <details className="rounded-lg border p-4">
                  <summary className="cursor-pointer text-sm font-semibold text-indigo-600">
                    Edit Tugas
                  </summary>

                  <form action={updateTask} className="mt-4 space-y-3">
                    <input
                      type="hidden"
                      name="id"
                      value={task.id}
                    />

                    <input
                      name="title"
                      defaultValue={task.title}
                      required
                      className="w-full rounded-lg border p-3 text-sm"
                    />

                    <textarea
                      name="description"
                      defaultValue={task.description}
                      required
                      rows={3}
                      className="w-full rounded-lg border p-3 text-sm"
                    />

                    <input
                      type="datetime-local"
                      name="deadline"
                      defaultValue={formatDateForInput(task.deadline)}
                      required
                      className="w-full rounded-lg border p-3 text-sm"
                    />

                    <select
                      name="isCompleted"
                      defaultValue={String(task.isCompleted)}
                      className="w-full rounded-lg border p-3 text-sm"
                    >
                      <option value="false">Belum Selesai</option>
                      <option value="true">Selesai</option>
                    </select>

                    <button
                      type="submit"
                      className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
                    >
                      Simpan Perubahan
                    </button>
                  </form>
                </details>

                {/* DELETE */}
                <form action={deleteTask}>
                  <input
                    type="hidden"
                    name="id"
                    value={task.id}
                  />

                  <button
                    type="submit"
                    className="text-sm font-semibold text-red-600 hover:text-red-800"
                  >
                    Hapus Tugas
                  </button>
                </form>
              </article>
            ))
          )}
        </section>

        <footer className="border-t pt-5 text-center text-xs text-slate-400">
          Student Task Manager | Next.js + Prisma + Supabase
        </footer>
      </div>
    </main>
  );
}
