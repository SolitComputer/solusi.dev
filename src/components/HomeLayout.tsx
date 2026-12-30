"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, type ReactNode } from "react";
import {
  useViewMode,
  useActivePanel,
  setActivePanel,
  PANEL_COUNT,
  PANEL_LABELS,
  HASH_TO_PANEL,
  PRICING_HASH,
  navigateToPanel,
  restoreHomeScroll,
} from "@/lib/view-mode";

type HomeLayoutProps = {
  panels: [ReactNode, ReactNode, ReactNode, ReactNode, ReactNode];
};

export default function HomeLayout({ panels }: HomeLayoutProps) {
  const mode = useViewMode();
  const isSlide = mode === "slide";

  return (
    <>
      {isSlide ? <SliderView panels={panels} /> : <ScrollView panels={panels} />}
    </>
  );
}

function ScrollView({ panels }: { panels: ReactNode[] }) {
  return (
    <div id="home-panels" className="home-panels">
      {panels.map((panel, i) => (
        <div key={i} className="home-panel">
          {panel}
        </div>
      ))}
    </div>
  );
}

function SliderView({ panels }: { panels: ReactNode[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activePanel = useActivePanel();

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const index = Math.round(container.scrollLeft / container.clientWidth);
        setActivePanel(Math.max(0, Math.min(index, PANEL_COUNT - 1)));
      });
    };

    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href^='/#']");
      if (!anchor) return;
      // Tombol hero punya aturan sendiri (goToHomeSection), termasuk menambah riwayat.
      if (anchor.closest("[data-hero-actions]")) return;
      const href = anchor.getAttribute("href");
      if (!href) return;
      const hash = href.replace("/#", "");
      const panelIndex = HASH_TO_PANEL[hash];
      if (panelIndex != null) {
        e.preventDefault();
        navigateToPanel(panelIndex);
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    // Alamat dibuka langsung, atau tombol back/forward browser.
    const scrollToHash = (fromHistory: boolean) => {
      const container = containerRef.current;
      if (!container || window.location.pathname !== "/") return;
      const hash = window.location.hash.replace("#", "");
      const isPricing = hash === PRICING_HASH;
      // Tanpa hash (mis. kembali dari /#harga atau /#portfolio) berarti Beranda.
      const panelIndex = isPricing ? 0 : HASH_TO_PANEL[hash || "home"];
      if (panelIndex == null) return;
      container.scrollTo({ left: panelIndex * container.clientWidth, behavior: "instant" });
      setActivePanel(panelIndex);
      if (isPricing) {
        document.getElementById(PRICING_HASH)?.scrollIntoView({ behavior: "instant", block: "start" });
      } else if (fromHistory && panelIndex === 0) {
        restoreHomeScroll();
      }
    };

    const onPopState = () => scrollToHash(true);
    window.addEventListener("popstate", onPopState);

    if (window.location.hash) {
      requestAnimationFrame(() => scrollToHash(false));
    }

    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT") return;

      const container = containerRef.current;
      if (!container) return;
      const current = Math.round(container.scrollLeft / container.clientWidth);

      if (e.key === "ArrowRight" && current < PANEL_COUNT - 1) {
        e.preventDefault();
        navigateToPanel(current + 1);
      } else if (e.key === "ArrowLeft" && current > 0) {
        e.preventDefault();
        navigateToPanel(current - 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onResize = () => {
      const container = containerRef.current;
      if (!container) return;
      const current = Math.round(container.scrollLeft / container.clientWidth);
      container.scrollTo({ left: current * container.clientWidth, behavior: "instant" });
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const goToPrev = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const current = Math.round(container.scrollLeft / container.clientWidth);
    if (current > 0) navigateToPanel(current - 1);
  }, []);

  const goToNext = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const current = Math.round(container.scrollLeft / container.clientWidth);
    if (current < PANEL_COUNT - 1) navigateToPanel(current + 1);
  }, []);

  const isFirst = activePanel === 0;
  const isLast = activePanel === PANEL_COUNT - 1;

  return (
    <>
      <div
        ref={containerRef}
        id="home-panels"
        className="home-panels slide"
      >
        {panels.map((panel, i) => (
          <div
            key={i}
            className="home-panel"
            role="group"
            aria-label={PANEL_LABELS[i]}
            inert={i !== activePanel || undefined}
          >
            {panel}
          </div>
        ))}
      </div>

      {/* Desktop: penanda di bilah bawah setinggi 3rem. Layar geser berhenti di atas bilah ini
          (lihat .home-panels.slide di globals.css), jadi penanda tidak pernah menutupi isi. */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 hidden h-12 items-center justify-center md:flex">
        <div
          aria-live="polite"
          className="rounded-full border border-line bg-canvas px-3 py-0.5 text-sm font-medium text-muted"
        >
          {activePanel + 1} dari {PANEL_COUNT}
        </div>
      </div>

      {/* Panah samping. Di bawah lebar 79rem, ruang di samping isi hanya 2,5rem: panah 2rem,
          0,25rem dari tepi, supaya tidak menimpa teks, tombol, atau kartu. */}
      {activePanel > 0 && (
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Layar sebelumnya"
          className="fixed left-1 top-1/2 z-40 hidden -translate-y-1/2 place-items-center rounded-full border border-line bg-canvas/80 text-muted backdrop-blur-sm transition-colors hover:text-ink md:grid md:size-8 min-[79rem]:left-2 min-[79rem]:size-10"
        >
          <ChevronLeft aria-hidden className="size-5" />
        </button>
      )}
      {activePanel < PANEL_COUNT - 1 && (
        <button
          type="button"
          onClick={goToNext}
          aria-label="Layar berikutnya"
          className="fixed right-1 top-1/2 z-40 hidden -translate-y-1/2 place-items-center rounded-full border border-line bg-canvas/80 text-muted backdrop-blur-sm transition-colors hover:text-ink md:grid md:size-8 min-[79rem]:right-2 min-[79rem]:size-10"
        >
          <ChevronRight aria-hidden className="size-5" />
        </button>
      )}

      {/* Mobile: bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex h-[3.75rem] items-center justify-between border-t border-line bg-canvas/95 px-5 backdrop-blur-lg pb-[env(safe-area-inset-bottom,0px)] md:hidden">
        <button
          type="button"
          onClick={goToPrev}
          disabled={isFirst}
          aria-label="Layar sebelumnya"
          className={`grid size-11 place-items-center rounded-lg transition-colors active:bg-overlay-soft ${
            isFirst ? "text-line-strong" : "text-muted"
          }`}
        >
          <ChevronLeft aria-hidden className="size-5" />
        </button>
        <span aria-live="polite" className="text-sm font-medium text-muted">
          {activePanel + 1} dari {PANEL_COUNT}
        </span>
        <button
          type="button"
          onClick={goToNext}
          disabled={isLast}
          aria-label="Layar berikutnya"
          className={`grid size-11 place-items-center rounded-lg transition-colors active:bg-overlay-soft ${
            isLast ? "text-line-strong" : "text-muted"
          }`}
        >
          <ChevronRight aria-hidden className="size-5" />
        </button>
      </div>
    </>
  );
}
