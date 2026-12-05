
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTugasById } from '@/lib/taskStore';

export const instant = false;

export default async function DetailTugas({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const taskId = Number(id);

  if (!Number.isInteger(taskId) || taskId <= 0) {
    notFound();
  }

  const tugas = getTugasById(taskId);

  if (!tugas) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#fff5f8] px-4 py-10">
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#f5d5e2] bg-white p-8 shadow-sm">
        <p className="mb-3 text-sm font-semibold text-[#c05e88]">
          MY STUDY SPACE 🎀
        </p>

        <h1 className="text-3xl font-bold text-[#593b4b]">
          Detail Tugas
        </h1>

        <div className="mt-7 space-y-5">
          <div>
            <p className="text-sm text-[#a4778c]">Judul Tugas</p>
            <h2 className="text-xl font-bold">{tugas.judul}</h2>
          </div>

          <div>
            <p className="text-sm text-[#a4778c]">Mata Kuliah</p>
            <p>{tugas.mataKuliah}</p>
          </div>

          <div>
            <p className="text-sm text-[#a4778c]">Deskripsi</p>
            <p>{tugas.deskripsi}</p>
          </div>

          <div>
            <p className="text-sm text-[#a4778c]">Deadline</p>
            <p>{tugas.deadline}</p>
          </div>

          <div>
            <p className="text-sm text-[#a4778c]">Prioritas</p>
            <p>{tugas.prioritas}</p>
          </div>

          <div>
            <p className="text-sm text-[#a4778c]">Status</p>
            <span className="inline-block rounded-full bg-[#fce3ed] px-4 py-2 text-sm font-semibold text-[#a34f75]">
              {tugas.status}
            </span>
          </div>
        </div>

        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-[#d979a1] px-6 py-3 font-semibold text-white hover:bg-[#c45d89]"
        >
          ← Kembali ke Daftar Tugas
        </Link>
      </div>
    </main>
  );
}
