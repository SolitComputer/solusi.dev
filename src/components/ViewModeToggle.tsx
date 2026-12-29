"use client";

import { Columns2, Rows2 } from "lucide-react";
import { toggleViewMode, useViewMode } from "@/lib/view-mode";

export default function ViewModeToggle() {
  const mode = useViewMode();
  const isSlide = mode === "slide";
  const label = isSlide ? "Mode Scroll" : "Mode Geser";

  return (
    <button
      type="button"
      onClick={toggleViewMode}
      aria-label={label}
      title={label}
      className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-[0.8125rem] font-medium text-muted transition-colors duration-200 hover:text-ink"
    >
      {isSlide ? <Rows2 aria-hidden className="size-4" /> : <Columns2 aria-hidden className="size-4" />}
      <span className="hidden min-[480px]:inline">{label}</span>
    </button>
  );
}
