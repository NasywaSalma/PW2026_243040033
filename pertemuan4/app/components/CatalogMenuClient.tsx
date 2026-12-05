
'use client';

import { useEffect, useState } from 'react';

interface Menu {
  id: number;
  nama: string;
  kategori: string;
  harga: number;
  tersedia: boolean;
}

interface ResponMenu {
  total: number;
  data: Menu[];
}

const KATEGORI_LIST = [
  'Semua',
  'Kopi',
  'Non-Kopi',
  'Camilan',
];

export default function KatalogMenuClient() {
  const [daftarMenu, setDaftarMenu] = useState<Menu[]>([]);
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');

  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Kopi');
  const [harga, setHarga] = useState('');
  const [editHargaId, setEditHargaId] = useState<number | null>(null);
  const [hargaEdit, setHargaEdit] = useState('');

  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');

  // Mengambil data menu dari API
  async function muatMenu(
    kata = cari,
    kat = filterKategori
  ) {
    setLoading(true);
    setPesanError('');

    try {
      const params = new URLSearchParams();

      if (kata.trim()) {
        params.set('cari', kata.trim());
      }

      if (kat !== 'Semua') {
        params.set('kategori', kat);
      }

      const res = await fetch(
        `/api/menu?${params.toString()}`
      );

      if (!res.ok) {
        throw new Error('Gagal memuat daftar menu.');
      }

      const json: ResponMenu = await res.json();

      setDaftarMenu(json.data);
    } catch (error) {
      setPesanError(
        error instanceof Error
          ? error.message
          : 'Terjadi kesalahan.'
      );
    } finally {
      setLoading(false);
    }
  }

  // Memuat data pertama kali
  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/menu');

        if (!res.ok) {
          throw new Error('Gagal memuat daftar menu.');
        }

        const json: ResponMenu = await res.json();

        setDaftarMenu(json.data);
      } catch (error) {
        setPesanError(
          error instanceof Error
            ? error.message
            : 'Terjadi kesalahan.'
        );
      } finally {
        setLoading(false);
      }
    }

    void ambilAwal();
  }, []);

  // Menambahkan menu baru
  async function handleTambah(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setPesanError('');

    try {
      const res = await fetch('/api/menu', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nama,
          kategori,
          harga: Number(harga),
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        setPesanError(
          json.pesan || 'Gagal menambahkan menu.'
        );
        return;
      }

      setNama('');
      setHarga('');

      await muatMenu(cari, filterKategori);
    } catch {
      setPesanError('Gagal terhubung ke server.');
    }
  }

  // Mengubah status ketersediaan menu
  async function handleToggleStatus(menu: Menu) {
    try {
      const res = await fetch(
        `/api/menu/${menu.id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            tersedia: !menu.tersedia,
          }),
        }
      );

      const json = await res.json();

      if (!res.ok) {
        throw new Error(
          json.pesan || 'Gagal mengubah status menu.'
        );
      }

      await muatMenu(cari, filterKategori);
    } catch (error) {
      setPesanError(
        error instanceof Error
          ? error.message
          : 'Terjadi kesalahan.'
      );
    }
  }


// Mengedit harga menu menggunakan PATCH
async function handleEditHarga(id: number) {
  const hargaBaru = Number(hargaEdit);

  if (!Number.isFinite(hargaBaru) || hargaBaru <= 0) {
    setPesanError('Harga harus lebih dari 0.');
    return;
  }

  try {
    const res = await fetch(`/api/menu/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        harga: hargaBaru,
      }),
    });

    const json = await res.json();

    if (!res.ok) {
      throw new Error(
        json.pesan || 'Gagal mengubah harga.'
      );
    }

    setEditHargaId(null);
    setHargaEdit('');

    await muatMenu(cari, filterKategori);
  } catch (error) {
    setPesanError(
      error instanceof Error
        ? error.message
        : 'Terjadi kesalahan.'
    );
  }
}


  // Menghapus menu
  async function handleHapus(id: number) {
    const yakin = window.confirm(
      'Apakah kamu yakin ingin menghapus menu ini?'
    );

    if (!yakin) return;

    try {
      const res = await fetch(`/api/menu/${id}`, {
        method: 'DELETE',
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(
          json.pesan || 'Gagal menghapus menu.'
        );
      }

      await muatMenu(cari, filterKategori);
    } catch (error) {
      setPesanError(
        error instanceof Error
          ? error.message
          : 'Terjadi kesalahan.'
      );
    }
  }

  // Menghitung ringkasan stok
  const totalTersedia = daftarMenu.filter(
    (menu) => menu.tersedia
  ).length;

  const totalHabis =
    daftarMenu.length - totalTersedia;

  return (
    <div className="space-y-6">

      {/* Ringkasan KPI */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">
            Manajemen Menu KopiKampus
          </h1>

          <p className="text-sm text-stone-600">
            Kelola daftar minuman dan camilan melalui
            Route Handler /api/menu.
          </p>
        </div>

        <div className="flex gap-3">
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold">
              {daftarMenu.length}
            </div>
            <div className="text-[11px] font-semibold text-stone-500">
              TOTAL MENU
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-green-700">
              {totalTersedia}
            </div>
            <div className="text-[11px] font-semibold text-stone-500">
              TERSEDIA
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-amber-700">
              {totalHabis}
            </div>
            <div className="text-[11px] font-semibold text-stone-500">
              HABIS
            </div>
          </div>
        </div>
      </div>

      {/* Form Tambah Menu */}
      <form
        onSubmit={handleTambah}
        className="space-y-3 rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
      >
        <h2 className="text-sm font-bold text-stone-900">
          Tambah Menu Baru (POST /api/menu)
        </h2>

        <div className="grid gap-3 md:grid-cols-4">
          <input
            type="text"
            placeholder="Nama menu"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            required
            className="rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
          />

          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
          >
            <option value="Kopi">Kopi</option>
            <option value="Non-Kopi">Non-Kopi</option>
            <option value="Camilan">Camilan</option>
          </select>

          <input
            type="number"
            placeholder="Harga (Rp)"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            min="1"
            required
            className="rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
          />

          <button
            type="submit"
            className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800"
          >
            + Simpan Menu
          </button>
        </div>
      </form>

      {/* Pencarian dan Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 gap-2">
          <input
            type="text"
            placeholder="Cari menu, misalnya latte..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                void muatMenu(cari, filterKategori);
              }
            }}
            className="min-w-0 flex-1 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
          />

          <button
            type="button"
            onClick={() => void muatMenu(cari, filterKategori)}
            className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Cari
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {KATEGORI_LIST.map((kat) => (
            <button
              type="button"
              key={kat}
              onClick={() => {
                setFilterKategori(kat);
                void muatMenu(cari, kat);
              }}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                filterKategori === kat
                  ? 'border-stone-900 bg-stone-900 text-white'
                  : 'border-stone-300 bg-white text-stone-700'
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {/* Pesan Error */}
      {pesanError && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {pesanError}
        </p>
      )}

      {/* Daftar Menu */}
      {loading ? (
        <p className="text-sm text-stone-500">
          Memuat data dari /api/menu...
        </p>
      ) : daftarMenu.length === 0 ? (
        <p className="text-sm text-stone-500">
          Tidak ada menu yang cocok.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarMenu.map((menu) => (
            <div
              key={menu.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-stone-500">
                    {menu.kategori}
                  </span>

                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      menu.tersedia
                        ? 'bg-green-100 text-green-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {menu.tersedia ? 'Tersedia' : 'Habis'}
                  </span>
                </div>

                <h3 className="mt-1 text-base font-bold text-stone-900">
                  {menu.nama}
                </h3>

                <p className="text-sm font-semibold text-stone-700">
                  Rp {menu.harga.toLocaleString('id-ID')}
                </p>
              </div>


{editHargaId === menu.id ? (
  <div className="mt-3 flex flex-wrap gap-2">
    <input
      type="number"
      min="1"
      placeholder="Harga baru"
      value={hargaEdit}
      onChange={(e) => setHargaEdit(e.target.value)}
      className="w-32 rounded-lg border border-stone-300 px-3 py-2 text-sm"
    />

    <button
      type="button"
      onClick={() => void handleEditHarga(menu.id)}
      className="rounded-lg bg-stone-900 px-3 py-2 text-xs font-semibold text-white"
    >
      Simpan
    </button>

    <button
      type="button"
      onClick={() => {
        setEditHargaId(null);
        setHargaEdit('');
      }}
      className="rounded-lg border border-stone-300 px-3 py-2 text-xs"
    >
      Batal
    </button>
  </div>
) : (
  <button
    type="button"
    onClick={() => {
      setEditHargaId(menu.id);
      setHargaEdit(String(menu.harga));
    }}
    className="mt-3 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700"
  >
    Edit Harga (PATCH)
  </button>
)}


              <div className="flex flex-wrap gap-2 border-t border-stone-100 pt-3">
                <button
                  type="button"
                  onClick={() => void handleToggleStatus(menu)}
                  className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                >
                  {menu.tersedia
                    ? 'Tandai Habis (PATCH)'
                    : 'Tandai Tersedia (PATCH)'}
                </button>

                <button
                  type="button"
                  onClick={() => void handleHapus(menu.id)}
                  className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  Hapus (DELETE)
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
