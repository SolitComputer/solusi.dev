"use client";

import { animate, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { PAGES } from "@/lib/constants";

const PATHS: string[] = PAGES.map((p) => p.href);

const HASH_MAP: Record<string, string> = {
  "#home": "/",
  "#services": "/layanan",
  "#portfolio": "/portofolio",
  "#about": "/tentang",
  "#contact": "/kontak",
};

function getIndex(pathname: string): number {
  const i = PATHS.indexOf(pathname);
  return i >= 0 ? i : 0;
}

export default function PageSlider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const panels = Children.toArray(children);
  const count = panels.length;

  const [activeIndex, setActiveIndex] = useState(() => getIndex(pathname));
  const indexRef = useRef(activeIndex);
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isAnimating = useRef(false);

  const slideTo = useCallback(
    (index: number, instant = false) => {
      if (!trackRef.current) return;
      const target = `translateX(-${index * 100}%)`;
      if (instant || reduceMotion) {
        trackRef.current.style.transform = target;
      } else {
        isAnimating.current = true;
        animate(trackRef.current, { transform: target }, { duration: 0.5, ease: [0.22, 1, 0.36, 1] }).then(
          () => {
            isAnimating.current = false;
          },
        );
      }
    },
    [reduceMotion],
  );

  const goTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= count || index === indexRef.current || isAnimating.current) return;
      indexRef.current = index;
      setActiveIndex(index);
      router.push(PATHS[index], { scroll: false });
      slideTo(index);
      panelRefs.current[index]?.scrollTo(0, 0);
    },
    [count, router, slideTo],
  );

  useEffect(() => {
    const newIndex = getIndex(pathname);
    if (newIndex !== indexRef.current) {
      indexRef.current = newIndex;
      setActiveIndex(newIndex);
      slideTo(newIndex);
      panelRefs.current[newIndex]?.scrollTo(0, 0);
    }
  }, [pathname, slideTo]);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash && HASH_MAP[hash]) {
      router.replace(HASH_MAP[hash], { scroll: false });
    }
  }, [router]);

  // Keyboard: ArrowLeft / ArrowRight
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const el = document.activeElement;
      if (el instanceof HTMLInputElement && el.type === "range") return;
      if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) return;

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(indexRef.current - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(indexRef.current + 1);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goTo]);

  // Touch swipe
  useEffect(() => {
    const el = trackRef.current?.parentElement;
    if (!el) return;

    let startX = 0;
    let startY = 0;
    let tracking = false;

    const onStart = (e: TouchEvent) => {
      if ((e.target as HTMLElement).closest('input[type="range"]')) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      tracking = true;
    };

    const onEnd = (e: TouchEvent) => {
      if (!tracking) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) goTo(indexRef.current + 1);
        else goTo(indexRef.current - 1);
      }
    };

    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchend", onEnd);
    };
  }, [goTo]);

  // Trackpad horizontal scroll (wheel deltaX)
  useEffect(() => {
    const el = trackRef.current?.parentElement;
    if (!el) return;

    let acc = 0;
    let timeout: ReturnType<typeof setTimeout>;
    let fired = false;

    const handler = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) * 2) return;
      if (Math.abs(e.deltaX) > 3) e.preventDefault();

      acc += e.deltaX;
      clearTimeout(timeout);

      if (!fired && Math.abs(acc) > 60) {
        fired = true;
        if (acc > 0) goTo(indexRef.current + 1);
        else goTo(indexRef.current - 1);
      }

      timeout = setTimeout(() => {
        acc = 0;
        fired = false;
      }, 400);
    };

    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, [goTo]);

  const initialTransform = `translateX(-${getIndex(pathname) * 100}%)`;

  return (
    <div className="relative h-[calc(100dvh-var(--navbar-h))] overflow-hidden">
      <div
        ref={trackRef}
        className="flex h-full"
        style={{ transform: initialTransform, willChange: "transform" }}
      >
        {panels.map((panel, i) => (
          <div
            key={i}
            ref={(el) => {
              panelRefs.current[i] = el;
            }}
            className="h-full w-full shrink-0 overflow-y-auto"
          >
            {panel}
          </div>
        ))}
      </div>

      {activeIndex > 0 && (
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          aria-label={`Sebelumnya: ${PAGES[activeIndex - 1]?.label}`}
          className="fixed bottom-6 left-4 z-40 grid size-11 place-items-center rounded-full border border-line-strong bg-canvas/80 text-muted backdrop-blur-sm transition-colors duration-200 hover:text-ink md:bottom-auto md:top-1/2 md:left-5 md:size-10 md:-translate-y-1/2"
        >
          <ChevronLeft aria-hidden className="size-5" />
        </button>
      )}
      {activeIndex < count - 1 && (
        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          aria-label={`Berikutnya: ${PAGES[activeIndex + 1]?.label}`}
          className="fixed bottom-6 right-4 z-40 grid size-11 place-items-center rounded-full border border-line-strong bg-canvas/80 text-muted backdrop-blur-sm transition-colors duration-200 hover:text-ink md:bottom-auto md:top-1/2 md:right-5 md:size-10 md:-translate-y-1/2"
        >
          <ChevronRight aria-hidden className="size-5" />
        </button>
      )}
    </div>
  );
}
