"use client";

import type { MouseEvent } from "react";
import { goToHomeSection } from "@/lib/view-mode";
import ButtonLink from "./ButtonLink";

/**
 * Layar di bawah 23rem (368px): padding dan teks sedikit lebih kecil, supaya kedua tombol tetap
 * berdampingan dalam satu baris sampai lebar 320px. Ukuran normalnya butuh ±320px ruang.
 */
const NARROW = "whitespace-nowrap max-[23rem]:px-4 max-[23rem]:text-[0.9375rem]";

/** Dua tombol hero. Tanpa JavaScript keduanya tetap tautan biasa ke /#services dan /#portfolio. */
export default function HeroActions() {
  // Fase capture: berjalan sebelum onClick milik Link, sehingga Next.js tidak ikut menavigasi.
  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    // Ctrl/Cmd/Shift-klik dan klik tengah tetap membuka tab atau jendela baru.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const hash = (event.target as HTMLElement).closest("a")?.hash.slice(1);
    if (!hash) return;
    event.preventDefault();
    goToHomeSection(hash);
  };

  return (
    <div data-hero-actions onClickCapture={handleClickCapture} className="mt-6 flex gap-3 lg:mt-7">
      <ButtonLink href="/#services" className={NARROW}>
        Lihat Harga
      </ButtonLink>
      <ButtonLink href="/#portfolio" variant="secondary" className={NARROW}>
        Lihat Portofolio
      </ButtonLink>
    </div>
  );
}
