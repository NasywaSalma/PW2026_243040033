
export interface Task {
  id: number;
  judul: string;
  mataKuliah: string;
  deskripsi: string;
  deadline: string;
  prioritas: 'Rendah' | 'Sedang' | 'Tinggi';
  status: 'Belum Dikerjakan' | 'Sedang Proses' | 'Sudah Dikerjakan';
}

let daftarTugas: Task[] = [
  {
    id: 1,
    judul: 'Membuat Laporan Praktikum',
    mataKuliah: 'Pemrograman Web',
    deskripsi: 'Menyusun laporan praktikum pertemuan 4.',
    deadline: '2026-12-10',
    prioritas: 'Tinggi',
    status: 'Sedang Proses',
  },
  {
    id: 2,
    judul: 'Mengerjakan CBT',
    mataKuliah: 'Sistem Informasi',
    deskripsi: 'Menyelesaikan soal CBT materi perkuliahan.',
    deadline: '2026-12-08',
    prioritas: 'Sedang',
    status: 'Belum Dikerjakan',
  },
  {
    id: 3,
    judul: 'Membuat Diagram UML',
    mataKuliah: 'Rekayasa Perangkat Lunak',
    deskripsi: 'Menyelesaikan diagram sequence dan class.',
    deadline: '2026-12-12',
    prioritas: 'Tinggi',
    status: 'Sudah Dikerjakan',
  },
  {
    id: 4,
    judul: 'Membaca Materi Mingguan',
    mataKuliah: 'Interaksi Manusia dan Komputer',
    deskripsi: 'Mempelajari materi untuk pertemuan berikutnya.',
    deadline: '2026-12-15',
    prioritas: 'Rendah',
    status: 'Belum Dikerjakan',
  },
];

export function getSemuaTugas(): Task[] {
  return [...daftarTugas];
}

export function getTugasById(id: number): Task | undefined {
  return daftarTugas.find((task) => task.id === id);
}

export function tambahTugas(
  data: Omit<Task, 'id'>
): Task {
  const tugasBaru: Task = {
    id: Math.max(0, ...daftarTugas.map((task) => task.id)) + 1,
    ...data,
  };

  daftarTugas.push(tugasBaru);

  return tugasBaru;
}

export function updateTugas(
  id: number,
  perubahan: Partial<Omit<Task, 'id'>>
): Task | undefined {
  const index = daftarTugas.findIndex(
    (task) => task.id === id
  );

  if (index === -1) return undefined;

  daftarTugas[index] = {
    ...daftarTugas[index],
    ...perubahan,
  };

  return daftarTugas[index];
}

export function hapusTugas(id: number): boolean {
  const jumlahAwal = daftarTugas.length;

  daftarTugas = daftarTugas.filter(
    (task) => task.id !== id
  );

  return daftarTugas.length < jumlahAwal;
}
