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

/* ---------- Navigation helpers ---------- */

export function navigateToPanel(index: number) {
  const container = document.getElementById("home-panels");
  if (!container) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  container.scrollTo({
    left: index * container.clientWidth,
    behavior: reducedMotion ? "instant" : "smooth",
  });
  window.history.replaceState(null, "", `/#${PANEL_TO_HASH[index]}`);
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
