"use client";

import { useSyncExternalStore } from "react";

export type ViewMode = "scroll" | "slide";

/* ---------- Persisted view mode ---------- */

function subscribeMode(cb: () => void) {
  window.addEventListener("viewmodechange", cb);
  return () => window.removeEventListener("viewmodechange", cb);
}

function getModeSnapshot(): ViewMode {
  return (document.documentElement.dataset.viewMode as ViewMode) || "scroll";
}

function getServerModeSnapshot(): ViewMode {
  return "scroll";
}

export function useViewMode(): ViewMode {
  return useSyncExternalStore(subscribeMode, getModeSnapshot, getServerModeSnapshot);
}

export function setViewMode(mode: ViewMode) {
  localStorage.setItem("viewMode", mode);
  if (mode === "slide") {
    document.documentElement.dataset.viewMode = "slide";
  } else {
    delete document.documentElement.dataset.viewMode;
  }
  window.dispatchEvent(new Event("viewmodechange"));
}

/* ---------- Ephemeral active panel ---------- */

let _panel = 0;
const _subs = new Set<() => void>();

function subscribePanels(cb: () => void) {
  _subs.add(cb);
  return () => {
    _subs.delete(cb);
  };
}

function getPanelSnapshot() {
  return _panel;
}

export function useActivePanel(): number {
  return useSyncExternalStore(subscribePanels, getPanelSnapshot, () => 0);
}

export function setActivePanel(index: number) {
  if (_panel === index) return;
  _panel = index;
  for (const fn of _subs) fn();
}

export function getActivePanel(): number {
  return _panel;
}

/* ---------- Panel constants ---------- */

export const PANEL_COUNT = 5;

export const HASH_TO_PANEL: Record<string, number> = {
  home: 0,
  services: 1,
  portfolio: 2,
  about: 3,
  contact: 4,
};

export const PANEL_TO_HASH = ["home", "services", "portfolio", "about", "contact"] as const;

export const PANEL_LABELS = ["Beranda", "Layanan", "Portofolio", "Tentang", "Kontak"] as const;

/** Bagian harga punya alamat sendiri (/#harga), tetapi berada di dalam layar Beranda. */
export const PRICING_HASH = "harga";

/* ---------- Navigation helpers ---------- */

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
}

/**
 * Riwayat: navbar dan panah mengganti alamat (replace). Tombol hero menambah satu langkah
 * (push), supaya tombol back kembali ke posisi semula. Alamat yang sama tidak ditambah lagi.
 */
function updateHash(hash: string, push: boolean) {
  if (push && window.location.hash !== `#${hash}`) {
    window.history.pushState(null, "", `/#${hash}`);
  } else {
    window.history.replaceState(null, "", `/#${hash}`);
  }
}

export function navigateToPanel(index: number, { push = false } = {}) {
  const container = document.getElementById("home-panels");
  if (!container) return;
  container.scrollTo({
    left: index * container.clientWidth,
    behavior: scrollBehavior(),
  });
  updateHash(PANEL_TO_HASH[index], push);
}

/* ---------- Tombol hero ---------- */

/** Posisi gulir layar Beranda saat tombol hero diklik (Mode Geser), dipulihkan oleh tombol back. */
let homeScrollBeforeHero: number | null = null;

/** Mode Geser: tombol back kembali ke Beranda di posisi gulir sebelum tombol hero diklik. */
export function restoreHomeScroll() {
  const home = document.getElementById("home-panels")?.children[0];
  if (home) home.scrollTop = homeScrollBeforeHero ?? 0;
}

/**
 * Tombol hero menuju bagian di halaman ini, di kedua mode.
 * Mode Scroll: halaman menggulir ke bagian itu.
 * Mode Geser: bagian di dalam layar Beranda (harga) digulir di layar itu tanpa pindah layar;
 * bagian yang punya layar sendiri (portofolio) pindah ke layarnya, mulai dari paling atas.
 * Posisi berhenti diatur CSS (scroll-margin), sehingga sama dengan saat alamatnya dibuka langsung.
 */
export function goToHomeSection(hash: string) {
  const container = document.getElementById("home-panels");
  const isSlide = getModeSnapshot() === "slide" && container !== null;
  const willPush = window.location.hash !== `#${hash}`;

  if (isSlide && willPush) {
    homeScrollBeforeHero = container.children[0]?.scrollTop ?? 0;
  }

  const panelIndex = HASH_TO_PANEL[hash];
  if (isSlide && panelIndex != null) {
    const panel = container.children[panelIndex];
    if (panel) panel.scrollTop = 0;
    navigateToPanel(panelIndex, { push: true });
    return;
  }

  // Alamat diganti sebelum menggulir, supaya browser menyimpan posisi semula untuk tombol back.
  updateHash(hash, true);
  document.getElementById(hash)?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
}

export function toggleViewMode() {
  const current = getModeSnapshot();
  const next: ViewMode = current === "slide" ? "scroll" : "slide";

  let currentHash = "home";
  if (current === "scroll") {
    for (const hash of ["contact", "about", "portfolio", "services", "home"]) {
      const el = document.getElementById(hash);
      if (el && el.getBoundingClientRect().top <= window.innerHeight / 2) {
        currentHash = hash;
        break;
      }
    }
  } else {
    currentHash = PANEL_TO_HASH[_panel];
  }

  setViewMode(next);

  requestAnimationFrame(() => {
    if (next === "slide") {
      const panelIndex = HASH_TO_PANEL[currentHash] ?? 0;
      const container = document.getElementById("home-panels");
      if (container) {
        container.scrollTo({ left: panelIndex * container.clientWidth, behavior: "instant" });
      }
      setActivePanel(panelIndex);
    } else {
      const el = document.getElementById(currentHash);
      el?.scrollIntoView({ behavior: "instant" });
    }
  });
}
