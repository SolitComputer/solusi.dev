"use client";

import { AnimatePresence, m } from "framer-motion";
import { Columns2, Menu, MessageCircle, Moon, Rows2, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { NAV_LINKS, SITE, WHATSAPP_URL } from "@/lib/constants";
import { toggleViewMode, useActivePanel, useViewMode } from "@/lib/view-mode";
import ButtonLink from "./ButtonLink";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import ViewModeToggle from "./ViewModeToggle";

const SECTION_IDS = ["home", "services", "portfolio", "about", "contact"] as const;

function subscribeTheme(cb: () => void) {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
}
function getTheme(): "dark" | "light" {
  return (localStorage.getItem("theme") as "dark" | "light") ?? "dark";
}
function getThemeServer(): "dark" | "light" {
  return "dark";
}

function setTheme(next: "dark" | "light") {
  localStorage.setItem("theme", next);
  document.documentElement.classList.toggle("light", next === "light");
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", next === "light" ? "#f8fafc" : "#080d18");
  window.dispatchEvent(new StorageEvent("storage"));
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollActiveIndex, setScrollActiveIndex] = useState(0);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const mode = useViewMode();
  const activePanel = useActivePanel();
  const isSlide = isHome && mode === "slide";
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getThemeServer);

  const getActiveIndex = useCallback(() => {
    if (isSlide) return activePanel;
    if (!isHome) return -1;
    return scrollActiveIndex;
  }, [isSlide, activePanel, isHome, scrollActiveIndex]);

  useEffect(() => {
    if (!isHome || isSlide) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const midpoint = window.innerHeight / 3;
        let active = 0;
        for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
          const el = document.getElementById(SECTION_IDS[i]);
          if (el && el.getBoundingClientRect().top <= midpoint) {
            active = i;
            break;
          }
        }
        setScrollActiveIndex(active);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome, isSlide]);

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

  const currentActive = getActiveIndex();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-canvas/95 backdrop-blur-lg">
      <div className="shell flex h-14 items-center justify-between md:h-16 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/#home"
          aria-label={`${SITE.name}, beranda`}
          className="justify-self-start py-2"
          onClick={() => setIsOpen(false)}
        >
          <Logo />
        </Link>

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link, index) => {
              const isActive = currentActive === index;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`group relative block px-4 py-2.5 text-[0.875rem] font-medium transition-colors duration-200 hover:text-ink ${
                      isActive ? "text-ink" : "text-muted"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute inset-x-4 bottom-1.5 h-px origin-left bg-accent-soft transition-transform duration-300 ease-out-soft ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 justify-self-end lg:flex">
          {isHome && <ViewModeToggle />}
          <ThemeToggle />
          <ButtonLink href="/#contact" size="compact">
            Hubungi Kami
          </ButtonLink>
        </div>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          onClick={() => setIsOpen((open) => !open)}
          className="grid size-11 place-items-center rounded-lg lg:hidden"
        >
          {isOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
        </button>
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
            className="absolute inset-x-0 top-full h-[calc(100dvh-3.5rem)] overflow-y-auto bg-canvas md:h-[calc(100dvh-4rem)] lg:hidden"
          >
            <div className="shell flex min-h-full flex-col justify-between pb-[env(safe-area-inset-bottom,0px)]">
              <ul className="pt-2">
                {NAV_LINKS.map((link, index) => {
                  const isActive = currentActive === index;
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
                        onClick={() => setIsOpen(false)}
                        className={`display block min-h-[3rem] py-4 text-[1.625rem] ${
                          isActive ? "text-accent-soft" : ""
                        }`}
                      >
                        {link.label}
                      </Link>
                    </m.li>
                  );
                })}
              </ul>

              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.25 }}
                className="mt-auto space-y-4 pb-6 pt-8"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-3 text-base font-medium">
                    {theme === "dark" ? <Moon aria-hidden className="size-5" /> : <Sun aria-hidden className="size-5" />}
                    Tema
                  </span>
                  <div className="inline-flex overflow-hidden rounded-lg border border-line">
                    <button
                      type="button"
                      onClick={() => setTheme("light")}
                      className={`min-h-[2.75rem] px-5 text-sm font-semibold transition-colors ${
                        theme === "light" ? "bg-accent text-on-accent" : "text-muted"
                      }`}
                    >
                      Terang
                    </button>
                    <button
                      type="button"
                      onClick={() => setTheme("dark")}
                      className={`min-h-[2.75rem] px-5 text-sm font-semibold transition-colors ${
                        theme === "dark" ? "bg-accent text-on-accent" : "text-muted"
                      }`}
                    >
                      Gelap
                    </button>
                  </div>
                </div>

                {isHome && (
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-3 text-base font-medium">
                      {mode === "slide" ? <Columns2 aria-hidden className="size-5" /> : <Rows2 aria-hidden className="size-5" />}
                      Cara pindah
                    </span>
                    <div className="inline-flex overflow-hidden rounded-lg border border-line">
                      <button
                        type="button"
                        onClick={() => { if (mode === "slide") { toggleViewMode(); } }}
                        className={`min-h-[2.75rem] px-5 text-sm font-semibold transition-colors ${
                          mode === "scroll" ? "bg-accent text-on-accent" : "text-muted"
                        }`}
                      >
                        Scroll
                      </button>
                      <button
                        type="button"
                        onClick={() => { if (mode === "scroll") { toggleViewMode(); } }}
                        className={`min-h-[2.75rem] px-5 text-sm font-semibold transition-colors ${
                          mode === "slide" ? "bg-accent text-on-accent" : "text-muted"
                        }`}
                      >
                        Geser
                      </button>
                    </div>
                  </div>
                )}

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-[3.125rem] w-full items-center justify-center gap-2.5 rounded-lg bg-accent text-base font-semibold text-on-accent transition-colors active:bg-accent-strong"
                >
                  <MessageCircle aria-hidden className="size-5" />
                  Chat lewat WhatsApp
                </a>
              </m.div>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
