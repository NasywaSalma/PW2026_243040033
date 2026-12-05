
import { NextRequest, NextResponse } from 'next/server';
import {
  getSemuaTugas,
  tambahTugas,
} from '@/lib/taskStore';

// GET: Menampilkan semua tugas
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const cari = searchParams.get('cari')?.toLowerCase();
  const status = searchParams.get('status');

  let daftarTugas = getSemuaTugas();

  if (cari) {
    daftarTugas = daftarTugas.filter(
      (task) =>
        task.judul.toLowerCase().includes(cari) ||
        task.mataKuliah.toLowerCase().includes(cari)
    );
  }

  if (status) {
    daftarTugas = daftarTugas.filter(
      (task) => task.status === status
    );
  }

  return NextResponse.json({
    success: true,
    total: daftarTugas.length,
    data: daftarTugas,
  });
}

// POST: Menambahkan tugas baru
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      judul,
      mataKuliah,
      deskripsi,
      deadline,
      prioritas,
      status,
    } = body;

    if (
      !judul?.trim() ||
      !mataKuliah?.trim() ||
      !deskripsi?.trim() ||
      !deadline ||
      !prioritas ||
      !status
    ) {
      return NextResponse.json(
        {
          success: false,
          message: 'Semua data tugas wajib diisi.',
        },
        { status: 400 }
      );
    }

    if (!['Rendah', 'Sedang', 'Tinggi'].includes(prioritas)) {
      return NextResponse.json(
        {
          success: false,
          message: 'Prioritas tidak valid.',
        },
        { status: 400 }
      );
    }

    if (
      ![
        'Belum Dikerjakan',
        'Sedang Proses',
        'Sudah Dikerjakan',
      ].includes(status)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: 'Status tugas tidak valid.',
        },
        { status: 400 }
      );
    }

    const tugasBaru = tambahTugas({
      judul: judul.trim(),
      mataKuliah: mataKuliah.trim(),
      deskripsi: deskripsi.trim(),
      deadline,
      prioritas,
      status,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Tugas berhasil ditambahkan.',
        data: tugasBaru,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: 'Format data JSON tidak valid.',
      },
      { status: 400 }
    );
  }
}
