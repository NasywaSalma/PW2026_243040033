
import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'KopiKampus - Modul 4 Praktikum Web',
  description: 'Data Fetching dan Route Handlers API',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="bg-[#FAF8F5] text-stone-900 min-h-screen">
        <nav className="border-b border-stone-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
            <span className="font-bold text-stone-900">
              KopiKampus
            </span>

            <div className="flex gap-6 text-sm font-semibold text-stone-700">
              <Link href="/">Katalog Menu</Link>

              <Link href="/inspirasi">
                Inspirasi Resep
              </Link>

              <Link href="/api/menu" target="_blank">
                JSON API
              </Link>
            </div>
          </div>
        </nav>

        <main className="mx-auto max-w-5xl px-6 py-7">
          {children}
        </main>
      </body>
    </html>
  );
}
