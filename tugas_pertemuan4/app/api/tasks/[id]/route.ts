
import { NextRequest, NextResponse } from 'next/server';
import {
  getTugasById,
  updateTugas,
  hapusTugas,
} from '@/lib/taskStore';

// GET: Menampilkan detail tugas berdasarkan ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const taskId = Number(id);

  if (!Number.isInteger(taskId) || taskId <= 0) {
    return NextResponse.json(
      { success: false, message: 'ID tugas tidak valid.' },
      { status: 400 }
    );
  }

  const tugas = getTugasById(taskId);

  if (!tugas) {
    return NextResponse.json(
      { success: false, message: 'Tugas tidak ditemukan.' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: tugas,
  });
}

// PATCH: Mengubah data tugas
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const taskId = Number(id);

  if (!Number.isInteger(taskId) || taskId <= 0) {
    return NextResponse.json(
      { success: false, message: 'ID tugas tidak valid.' },
      { status: 400 }
    );
  }

  try {
    const body = await request.json();

    const dataDiizinkan = [
      'judul',
      'mataKuliah',
      'deskripsi',
      'deadline',
      'prioritas',
      'status',
    ];

    const kunci = Object.keys(body);

    if (
      kunci.length === 0 ||
      kunci.some((key) => !dataDiizinkan.includes(key))
    ) {
      return NextResponse.json(
        { success: false, message: 'Data perubahan tidak valid.' },
        { status: 400 }
      );
    }

    if (
      body.judul !== undefined &&
      (typeof body.judul !== 'string' || !body.judul.trim())
    ) {
      return NextResponse.json(
        { success: false, message: 'Judul tidak boleh kosong.' },
        { status: 400 }
      );
    }

    if (
      body.mataKuliah !== undefined &&
      (typeof body.mataKuliah !== 'string' || !body.mataKuliah.trim())
    ) {
      return NextResponse.json(
        { success: false, message: 'Mata kuliah tidak boleh kosong.' },
        { status: 400 }
      );
    }

    if (
      body.deskripsi !== undefined &&
      (typeof body.deskripsi !== 'string' || !body.deskripsi.trim())
    ) {
      return NextResponse.json(
        { success: false, message: 'Deskripsi tidak boleh kosong.' },
        { status: 400 }
      );
    }

    if (
      body.prioritas !== undefined &&
      !['Rendah', 'Sedang', 'Tinggi'].includes(body.prioritas)
    ) {
      return NextResponse.json(
        { success: false, message: 'Prioritas tidak valid.' },
        { status: 400 }
      );
    }

    if (
      body.status !== undefined &&
      ![
        'Belum Dikerjakan',
        'Sedang Proses',
        'Sudah Dikerjakan',
      ].includes(body.status)
    ) {
      return NextResponse.json(
        { success: false, message: 'Status tidak valid.' },
        { status: 400 }
      );
    }

    const perubahan = { ...body };

    if (perubahan.judul !== undefined) {
      perubahan.judul = perubahan.judul.trim();
    }

    if (perubahan.mataKuliah !== undefined) {
      perubahan.mataKuliah = perubahan.mataKuliah.trim();
    }

    if (perubahan.deskripsi !== undefined) {
      perubahan.deskripsi = perubahan.deskripsi.trim();
    }

    const tugasDiubah = updateTugas(taskId, perubahan);

    if (!tugasDiubah) {
      return NextResponse.json(
        { success: false, message: 'Tugas tidak ditemukan.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Tugas berhasil diperbarui.',
      data: tugasDiubah,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: 'Format data JSON tidak valid.' },
      { status: 400 }
    );
  }
}

// DELETE: Menghapus tugas
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const taskId = Number(id);

  if (!Number.isInteger(taskId) || taskId <= 0) {
    return NextResponse.json(
      { success: false, message: 'ID tugas tidak valid.' },
      { status: 400 }
    );
  }

  const berhasil = hapusTugas(taskId);

  if (!berhasil) {
    return NextResponse.json(
      { success: false, message: 'Tugas tidak ditemukan.' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    message: 'Tugas berhasil dihapus.',
  });
}
