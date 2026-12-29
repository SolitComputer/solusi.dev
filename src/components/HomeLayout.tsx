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
  navigateToPanel,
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

  // Set body overflow on mount, restore on unmount
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Track active panel from scroll position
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

  // Intercept all hash link clicks in slide mode
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href^='/#']");
      if (!anchor) return;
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

  // Handle browser back/forward and initial hash
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.replace("#", "");
      const panelIndex = HASH_TO_PANEL[hash];
      if (panelIndex != null) {
        const container = containerRef.current;
        if (container) {
          container.scrollTo({ left: panelIndex * container.clientWidth, behavior: "instant" });
          setActivePanel(panelIndex);
        }
      }
    };

    window.addEventListener("popstate", scrollToHash);

    // Navigate to initial hash on mount
    if (window.location.hash) {
      requestAnimationFrame(scrollToHash);
    }

    return () => window.removeEventListener("popstate", scrollToHash);
  }, []);

  // Keyboard navigation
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

  // Re-snap on resize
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

      <div
        aria-live="polite"
        className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 rounded-full border border-line bg-canvas/80 px-4 py-1.5 text-sm font-medium text-muted backdrop-blur-sm"
      >
        {activePanel + 1} dari {PANEL_COUNT}
      </div>

      {activePanel > 0 && (
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Layar sebelumnya"
          className="fixed left-4 top-1/2 z-40 -translate-y-1/2 grid size-10 place-items-center rounded-full border border-line bg-canvas/80 text-muted backdrop-blur-sm transition-colors hover:text-ink"
        >
          <ChevronLeft aria-hidden className="size-5" />
        </button>
      )}
      {activePanel < PANEL_COUNT - 1 && (
        <button
          type="button"
          onClick={goToNext}
          aria-label="Layar berikutnya"
          className="fixed right-4 top-1/2 z-40 -translate-y-1/2 grid size-10 place-items-center rounded-full border border-line bg-canvas/80 text-muted backdrop-blur-sm transition-colors hover:text-ink"
        >
          <ChevronRight aria-hidden className="size-5" />
        </button>
      )}
    </>
  );
}
