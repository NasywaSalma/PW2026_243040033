
import type { ReactNode } from "react";

type HeroesLayoutProps = {
  children: ReactNode;
};

export default function HeroesLayout({
  children,
}: HeroesLayoutProps) {
  return (
    <div>
      <div className="border-b border-white/10 bg-[#151515] px-6 py-3 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-red-500">
          MarvelVerse — Character Directory
        </p>
      </div>

      {children}
    </div>
  );
}
