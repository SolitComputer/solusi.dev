"use client";

import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PAGES, SITE } from "@/lib/constants";
import ButtonLink from "./ButtonLink";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const SLIDER_PATHS = new Set<string>(PAGES.map((p) => p.href));

export default function Navbar() {
  const pathname = usePathname();
  const isSliderPage = SLIDER_PATHS.has(pathname);

  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => setIsScrolled(value > 16));

  useEffect(() => {
    if (!isOpen) return;

    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => desktop.matches && setIsOpen(false);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };

    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", closeOnDesktop);
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      desktop.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const isSolid = isSliderPage || isScrolled || isOpen;
  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        isSolid ? "border-line bg-canvas/85 backdrop-blur-lg" : "border-transparent"
      }`}
    >
      <div className="shell flex h-14 items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label={`${SITE.name}, beranda`}
          className="justify-self-start py-2"
        >
          <Logo />
        </Link>

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {PAGES.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative block px-4 py-2.5 text-[0.875rem] font-medium transition-colors duration-200 ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute inset-x-4 bottom-1.5 h-px bg-accent-soft transition-transform duration-300 ease-out-soft ${
                        isActive ? "scale-x-100" : "origin-left scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 justify-self-end lg:flex">
          <ThemeToggle />
          <ButtonLink href="/kontak" size="compact">
            Hubungi Kami
          </ButtonLink>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Tutup menu" : "Buka menu"}
            onClick={() => setIsOpen((open) => !open)}
            className="grid size-11 place-items-center rounded-lg"
          >
            {isOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <m.nav
            id="mobile-menu"
            aria-label="Menu mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-var(--navbar-h))] overflow-y-auto bg-canvas lg:hidden"
          >
            <div className="shell flex min-h-full flex-col justify-between gap-10 pt-6 pb-8">
              <ul>
                {PAGES.map((link, index) => {
                  const isActive = pathname === link.href;
                  return (
                    <m.li
                      key={link.href}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.04 * index }}
                      className="border-b border-line"
                    >
                      <Link
                        href={link.href}
                        onClick={closeMenu}
                        aria-current={isActive ? "page" : undefined}
                        className={`display block py-4 text-2xl ${isActive ? "text-accent-soft" : ""}`}
                      >
                        {link.label}
                      </Link>
                    </m.li>
                  );
                })}
              </ul>
              <ButtonLink href="/kontak" className="w-full">
                Hubungi Kami
              </ButtonLink>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
