
export interface Menu {
  id: number;
  nama: string;
  kategori: string;
  harga: number;
  tersedia: boolean;
}

// Data awal menu KopiKampus
const dataAwal: Menu[] = [
  {
    id: 1,
    nama: 'Es Kopi Susu Latte',
    kategori: 'Kopi',
    harga: 22000,
    tersedia: true,
  },
  {
    id: 2,
    nama: 'Americano Dingin',
    kategori: 'Kopi',
    harga: 18000,
    tersedia: true,
  },
  {
    id: 3,
    nama: 'Croissant Mentega',
    kategori: 'Camilan',
    harga: 20000,
    tersedia: false,
  },
];

// Menyimpan data di globalThis agar bertahan saat Hot Reload
declare global {
  var daftarMenuStore: Menu[] | undefined;
}

if (!globalThis.daftarMenuStore) {
  globalThis.daftarMenuStore = [...dataAwal];
}

// Mengambil seluruh data menu
export function getSemuaMenu(): Menu[] {
  return globalThis.daftarMenuStore ?? [];
}

// Mengubah seluruh data menu
export function setSemuaMenu(daftarBaru: Menu[]): void {
  globalThis.daftarMenuStore = daftarBaru;
}
