"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { WHATSAPP_URL } from "@/lib/constants";
import { useViewMode } from "@/lib/view-mode";

/**
 * Bagian yang sudah punya tombol WhatsApp sendiri: Layanan (tombol di tiap paket), Kontak, footer,
 * dan bagian bertanda data-hide-chat (tabel paket di halaman /layanan/[slug]). Selama salah satunya
 * ada di layar di sekitar tombol ini, tombol disembunyikan supaya tidak menutupi tombol-tombol di sana.
 */
const HIDE_OVER = "#services, #contact, footer, [data-hide-chat]";

/** Jarak (px) di atas tombol yang ikut diperiksa. */
const CLEARANCE = 16;

/** Tombol WhatsApp kecil yang melayang di kanan bawah, di semua halaman. */
export default function ChatButton() {
  const ref = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();
  const mode = useViewMode();
  const isSlide = pathname === "/" && mode === "slide";
  // Halaman dan mode saat tombol terakhir disembunyikan. Pindah halaman atau mode berarti diperiksa
  // ulang, dan tombol tampil lagi kalau di sana tidak ada bagian di atas.
  const key = `${pathname}|${isSlide}`;
  const [hiddenOn, setHiddenOn] = useState<string | null>(null);
  const hidden = hiddenOn === key;

  useEffect(() => {
    const button = ref.current;
    if (!button) return;
    let observer: IntersectionObserver | undefined;

    const watch = () => {
      observer?.disconnect();
      const covered = new Set<Element>();
      // Pita yang diperiksa: dari sedikit di atas tombol sampai bawah layar, selebar layar. Tepi
      // kiri, kanan, dan bawahnya dipersempit 1px, supaya bagian yang hanya bersentuhan tepi
      // (mis. layar Layanan tepat di sebelah layar yang sedang dibuka di Mode Geser) tidak dihitung.
      const top =
        window.innerHeight - parseFloat(getComputedStyle(button).bottom) - button.offsetHeight - CLEARANCE;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) covered.add(entry.target);
            else covered.delete(entry.target);
          }
          setHiddenOn(covered.size > 0 ? key : null);
        },
        { rootMargin: `${-Math.max(0, Math.round(top))}px -1px -1px -1px` },
      );
      for (const section of document.querySelectorAll(HIDE_OVER)) observer.observe(section);
    };

    watch();
    window.addEventListener("resize", watch);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", watch);
    };
  }, [key]);

  // Mode Geser: di atas bilah bawah HP (3,75rem), dan di dalam bilah penanda desktop (3rem), jadi
  // tidak menutupi tombol panah, penanda, atau isi layar.
  const position = isSlide ? "bottom-18 md:bottom-1" : "bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] md:bottom-6";

  return (
    <a
      ref={ref}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat lewat WhatsApp"
      className={`fixed right-[calc(1rem+env(safe-area-inset-right,0px))] z-40 inline-flex size-12 items-center justify-center gap-2 rounded-lg bg-accent font-semibold text-on-accent shadow-[0_6px_20px_-6px_rgb(0_0_0/0.45)] transition-[background-color,opacity,translate,scale,visibility] duration-200 hover:bg-accent-strong active:scale-[0.98] motion-reduce:transition-none md:right-6 md:h-10 md:w-auto md:px-4 md:text-[0.9375rem] ${position} ${
        hidden ? "pointer-events-none invisible translate-y-2 opacity-0" : ""
      }`}
    >
      <MessageCircle aria-hidden className="size-5" />
      <span className="hidden md:inline">WhatsApp</span>
    </a>
  );
}
