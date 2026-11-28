
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import Navbar from "./components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "MarvelVerse | Explore The Marvel Universe",
  description:
    "Explore Marvel superheroes, their powers, origins, and movies.",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0a0a0a] font-sans text-white antialiased">

        <Suspense
          fallback={
            <header className="border-b border-white/10 bg-black px-6 py-5">
              <span className="text-2xl font-black">
                MARVEL<span className="text-red-600">VERSE</span>
              </span>
            </header>
          }
        >
          <Navbar />
        </Suspense>

        <main>
          {children}
        </main>

        <footer className="border-t border-white/10 bg-black px-6 py-6 text-center">
          <p className="text-sm text-gray-500">
            MARVELVERSE © 2026
          </p>

          <p className="mt-1 text-xs text-gray-600">
            A fan-made project for educational purposes.
            Not affiliated with Marvel.
          </p>
        </footer>

      </body>
    </html>
  );
}
