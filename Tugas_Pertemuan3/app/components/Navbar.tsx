
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuNavigasi = [
  { href: "/", label: "Home" },
  { href: "/heroes", label: "Heroes" },
  { href: "/movies", label: "Movies" },
  { href: "/watchlist", label: "Watchlist" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <Link href="/" className="text-2xl font-black tracking-wider text-white">
          MARVEL<span className="text-red-600">VERSE</span>
        </Link>

        <ul className="flex items-center gap-6">
          {menuNavigasi.map((menu) => {
            const aktif =
              menu.href === "/"
                ? pathname === "/"
                : pathname.startsWith(menu.href);

            return (
              <li key={menu.href}>
                <Link
                  href={menu.href}
                  className={`text-sm font-semibold transition ${
                    aktif
                      ? "border-b-2 border-red-600 pb-2 text-red-500"
                      : "text-gray-300 hover:text-red-500"
                  }`}
                >
                  {menu.label}
                </Link>
              </li>
            );
          })}
        </ul>

      </nav>
    </header>
  );
}
