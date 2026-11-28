
import type { ReactNode } from "react";

type BukuLayoutProps = {
  children: ReactNode;
};

export default function BukuLayout({
  children,
}: BukuLayoutProps) {
  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-slate-300 bg-slate-100 px-5 py-4">
        <p className="text-sm font-semibold text-slate-900">
          Info Peminjaman — Maksimal 3 buku selama 7 hari kerja dengan
          menunjukkan KTM aktif.
        </p>

        <p className="mt-1 text-xs text-slate-600">
        </p>
      </div>

      {children}
    </section>
  );
}
