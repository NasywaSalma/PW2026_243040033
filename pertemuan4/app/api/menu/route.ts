
import { NextResponse } from 'next/server';
import { getSemuaMenu } from '@/lib/menuStore';

// GET /api/menu
// GET /api/menu?cari=latte
// GET /api/menu?kategori=Kopi

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const kataKunci = (searchParams.get('cari') || '')
    .trim()
    .toLowerCase();

  const kategori = (searchParams.get('kategori') || '').trim();

  let hasil = getSemuaMenu();

  // Pencarian berdasarkan nama menu
  if (kataKunci) {
    hasil = hasil.filter((m) =>
      m.nama.toLowerCase().includes(kataKunci)
    );
  }

  // Filter berdasarkan kategori
  if (kategori && kategori !== 'Semua') {
    hasil = hasil.filter(
      (m) => m.kategori.toLowerCase() === kategori.toLowerCase()
    );
  }

  return NextResponse.json(
    {
      total: hasil.length,
      data: hasil,
    },
    { status: 200 }
  );
}

// POST /api/menu untuk menambahkan menu baru

export async function POST(request: Request) {
  try {
    const body: {
      nama?: unknown;
      kategori?: unknown;
      harga?: unknown;
    } = await request.json();

    const nama =
      typeof body.nama === 'string' ? body.nama.trim() : '';

    const kategori =
      typeof body.kategori === 'string'
        ? body.kategori.trim() || 'Kopi'
        : 'Kopi';

    const harga = Number(body.harga);

    // Validasi input
    if (!nama || !Number.isFinite(harga) || harga <= 0) {
      return NextResponse.json(
        {
          pesan: 'Nama menu dan harga lebih dari 0 wajib diisi.',
        },
        { status: 400 }
      );
    }

    const daftarMenu = getSemuaMenu();

    const idBaru =
      daftarMenu.length > 0
        ? Math.max(...daftarMenu.map((m) => m.id)) + 1
        : 1;

    const menuBaru = {
      id: idBaru,
      nama,
      kategori,
      harga,
      tersedia: true,
    };

    daftarMenu.push(menuBaru);

    return NextResponse.json(
      {
        pesan: 'Menu berhasil ditambahkan.',
        data: menuBaru,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}
