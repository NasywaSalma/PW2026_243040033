
'use client';

import { useEffect, useState } from 'react';

interface Task {
  id: number;
  judul: string;
  mataKuliah: string;
  deskripsi: string;
  deadline: string;
  prioritas: 'Rendah' | 'Sedang' | 'Tinggi';
  status: 'Belum Dikerjakan' | 'Sedang Proses' | 'Sudah Dikerjakan';
}

const statusList = [
  'Belum Dikerjakan',
  'Sedang Proses',
  'Sudah Dikerjakan',
] as const;

const initialForm = {
  judul: '',
  mataKuliah: '',
  deskripsi: '',
  deadline: '',
  prioritas: 'Sedang' as Task['prioritas'],
  status: 'Belum Dikerjakan' as Task['status'],
};

export default function TaskListClient({
  initialTasks,
}: {
  initialTasks: Task[];
}) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Semua');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function loadTasks() {
    try {
      const response = await fetch('/api/tasks');
      const result = await response.json();

      if (response.ok) setTasks(result.data);
    } catch {
      setMessage('Gagal mengambil data tugas.');
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  const filteredTasks = tasks.filter((task) => {
    const cocokCari =
      task.judul.toLowerCase().includes(search.toLowerCase()) ||
      task.mataKuliah.toLowerCase().includes(search.toLowerCase());

    const cocokStatus =
      filter === 'Semua' || task.status === filter;

    return cocokCari && cocokStatus;
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(
        editingId ? `/api/tasks/${editingId}` : '/api/tasks',
        {
          method: editingId ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || 'Gagal menyimpan tugas.');
        return;
      }

      setForm(initialForm);
      setEditingId(null);
      setMessage(result.message);
      await loadTasks();
    } catch {
      setMessage('Terjadi kesalahan saat menyimpan tugas.');
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(task: Task) {
    setForm({
      judul: task.judul,
      mataKuliah: task.mataKuliah,
      deskripsi: task.deskripsi,
      deadline: task.deadline,
      prioritas: task.prioritas,
      status: task.status,
    });

    setEditingId(task.id);
    setMessage('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleDelete(id: number) {
    if (!window.confirm('Yakin ingin menghapus tugas ini?')) return;

    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || 'Gagal menghapus tugas.');
        return;
      }

      setMessage(result.message);
      await loadTasks();
    } catch {
      setMessage('Terjadi kesalahan saat menghapus tugas.');
    }
  }

  function cancelEdit() {
    setForm(initialForm);
    setEditingId(null);
    setMessage('');
  }

  const selesai = tasks.filter(
    (task) => task.status === 'Sudah Dikerjakan'
  ).length;

  const proses = tasks.filter(
    (task) => task.status === 'Sedang Proses'
  ).length;

  const belum = tasks.filter(
    (task) => task.status === 'Belum Dikerjakan'
  ).length;

  return (
    <main className="min-h-screen bg-[#fff5f8] px-4 py-8 text-[#593b4b] md:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 rounded-3xl bg-gradient-to-r from-[#f8c8dc] to-[#fce1eb] p-7 shadow-sm md:p-10">
          <p className="mb-2 text-sm font-semibold tracking-widest text-[#a34f75]">
            MY STUDY SPACE 🎀
          </p>
          <h1 className="text-3xl font-bold md:text-4xl">
            Daftar Tugas Kuliah
          </h1>
          <p className="mt-3 text-sm text-[#80576b] md:text-base">
            Atur tugas, pantau deadline, dan selesaikan satu per satu!
          </p>
        </header>

        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: 'Belum Dikerjakan', value: belum, icon: '📝' },
            { label: 'Sedang Proses', value: proses, icon: '⏳' },
            { label: 'Sudah Dikerjakan', value: selesai, icon: '🌷' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#f5d5e2] bg-white p-5 shadow-sm"
            >
              <p className="text-2xl">{item.icon}</p>
              <p className="mt-2 text-3xl font-bold text-[#c05e88]">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-[#987184]">
                {item.label}
              </p>
            </div>
          ))}
        </section>

        <section className="mb-8 rounded-3xl border border-[#f5d5e2] bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold">
            {editingId ? '✏️ Edit Tugas' : '💗 Tambahkan Tugas Baru'}
          </h2>

          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
            <input
              required
              placeholder="Judul tugas"
              value={form.judul}
              onChange={(e) =>
                setForm({ ...form, judul: e.target.value })
              }
              className="rounded-xl border border-[#edccda] p-3 outline-none focus:border-[#d979a1]"
            />

            <input
              required
              placeholder="Mata kuliah"
              value={form.mataKuliah}
              onChange={(e) =>
                setForm({ ...form, mataKuliah: e.target.value })
              }
              className="rounded-xl border border-[#edccda] p-3 outline-none focus:border-[#d979a1]"
            />

            <textarea
              required
              placeholder="Deskripsi tugas"
              value={form.deskripsi}
              onChange={(e) =>
                setForm({ ...form, deskripsi: e.target.value })
              }
              className="rounded-xl border border-[#edccda] p-3 outline-none focus:border-[#d979a1] md:col-span-2"
              rows={3}
            />

            <div>
              <label className="mb-2 block text-sm font-medium">
                Deadline
              </label>
              <input
                required
                type="date"
                value={form.deadline}
                onChange={(e) =>
                  setForm({ ...form, deadline: e.target.value })
                }
                className="w-full rounded-xl border border-[#edccda] p-3 outline-none focus:border-[#d979a1]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Prioritas
              </label>
              <select
                value={form.prioritas}
                onChange={(e) =>
                  setForm({
                    ...form,
                    prioritas: e.target.value as Task['prioritas'],
                  })
                }
                className="w-full rounded-xl border border-[#edccda] bg-white p-3 outline-none"
              >
                <option>Rendah</option>
                <option>Sedang</option>
                <option>Tinggi</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium">
                Status Tugas
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status: e.target.value as Task['status'],
                  })
                }
                className="w-full rounded-xl border border-[#edccda] bg-white p-3 outline-none"
              >
                {statusList.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap gap-3 md:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-[#d979a1] px-6 py-3 font-semibold text-white transition hover:bg-[#c45d89] disabled:opacity-50"
              >
                {loading
                  ? 'Menyimpan...'
                  : editingId
                    ? 'Simpan Perubahan'
                    : '+ Tambah Tugas'}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="rounded-xl bg-[#f7e5ed] px-6 py-3 font-semibold text-[#94516f]"
                >
                  Batal
                </button>
              )}
            </div>
          </form>

          {message && (
            <p className="mt-4 rounded-xl bg-[#fff0f5] p-3 text-sm text-[#a34f75]">
              {message}
            </p>
          )}
        </section>

        <section className="rounded-3xl border border-[#f5d5e2] bg-white p-6 shadow-sm">
          <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h2 className="text-xl font-bold">📚 Daftar Tugas</h2>

            <input
              placeholder="Cari tugas atau mata kuliah..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-xl border border-[#edccda] p-3 outline-none focus:border-[#d979a1]"
            />
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {['Semua', ...statusList].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`rounded-full px-4 py-2 text-sm font-medium ${
                  filter === status
                    ? 'bg-[#d979a1] text-white'
                    : 'bg-[#fff0f5] text-[#94516f] hover:bg-[#f8dce8]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {filteredTasks.length === 0 ? (
            <div className="rounded-2xl bg-[#fff5f8] p-8 text-center text-[#a4778c]">
              Belum ada tugas yang cocok. Yuk, tambahkan tugas baru! 🌸
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredTasks.map((task) => (
                <article
                  key={task.id}
                  className="rounded-2xl border border-[#f2dce6] bg-[#fffafd] p-5"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span
  className={`rounded-full px-3 py-1 text-xs font-semibold ${
    task.status === 'Belum Dikerjakan'
      ? 'bg-[#ffe8cc] text-[#b87333]'
      : task.status === 'Sedang Proses'
        ? 'bg-[#e5e0ff] text-[#7563bd]'
        : 'bg-[#d9f5e5] text-[#39865b]'
  }`}
>
  {task.status}
</span>
                    <span className="text-xs text-[#a4778c]">
                      Prioritas: {task.prioritas}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold">{task.judul}</h3>
                  <p className="mt-1 text-sm text-[#a4778c]">
                    {task.mataKuliah}
                  </p>
                  <p className="my-3 text-sm">{task.deskripsi}</p>

                  <p className="text-sm text-[#a4778c]">
                    📅 Deadline: {task.deadline}
                  </p>

                  <div className="mt-5 flex gap-2">
                    <button
                      onClick={() => handleEdit(task)}
                      className="rounded-lg bg-[#f8dce8] px-4 py-2 text-sm font-semibold text-[#94516f] hover:bg-[#f2c9da]"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="rounded-lg bg-[#fce8eb] px-4 py-2 text-sm font-semibold text-[#b34f67] hover:bg-[#f8d3dc]"
                    >
                      Hapus
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="py-8 text-center text-sm text-[#b18498]">
          Made with 💗 for a more organized study life.
        </footer>
      </div>
    </main>
  );
}
