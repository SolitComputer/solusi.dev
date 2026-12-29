"use client";

import { animate, useReducedMotion, type AnimationPlaybackControls } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { useEffect, useRef, type ChangeEvent, type CSSProperties, type ReactNode } from "react";

type HeroStageProps = {
  wireframe: ReactNode;
  finished: ReactNode;
};

const START = 88;
const REST = 36;

type SeamStyle = CSSProperties & Record<"--seam", string>;

export default function HeroStage({ wireframe, finished }: HeroStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const introRef = useRef<AnimationPlaybackControls | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const moveSeam = (value: number) => {
      stageRef.current?.style.setProperty("--seam", `${value}%`);
      if (inputRef.current) inputRef.current.value = String(value);
    };

    if (reduceMotion) {
      moveSeam(REST);
      return;
    }

    introRef.current = animate(START, REST, {
      duration: 1.9,
      delay: 0.5,
      ease: [0.65, 0, 0.2, 1],
      onUpdate: moveSeam,
    });
    return () => introRef.current?.stop();
  }, [reduceMotion]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    introRef.current?.stop();
    stageRef.current?.style.setProperty("--seam", `${event.target.value}%`);
  };

  const initialStyle: SeamStyle = { "--seam": `${START}%` };

  return (
    <div className="relative -mr-5 md:mr-0">
      <div
        ref={stageRef}
        style={initialStyle}
        className="relative aspect-[39/49] w-full md:aspect-[200/156]"
      >
        <div className="absolute inset-0 [clip-path:inset(0_calc(100%-var(--seam))_0_0)]">{wireframe}</div>
        <div className="absolute inset-0 [clip-path:inset(0_0_0_var(--seam))]">{finished}</div>

        <input
          ref={inputRef}
          type="range"
          min={0}
          max={100}
          step={0.5}
          defaultValue={START}
          onChange={handleChange}
          aria-label="Bandingkan sketsa dengan tampilan jadi"
          className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize touch-pan-y appearance-none opacity-0"
        />

        <div
          aria-hidden
          className="pointer-events-none absolute -inset-y-5 left-[var(--seam)] w-0.5 -translate-x-1/2 bg-accent-soft shadow-[0_0_28px_2px_var(--color-accent)] peer-focus-visible:[&>span]:ring-4 peer-focus-visible:[&>span]:ring-ink"
        >
          <span className="absolute top-1/2 left-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-on-accent md:size-12">
            <MoveHorizontal className="size-4 md:size-5" />
          </span>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted lg:sr-only">
        Geser garis untuk membandingkan sketsa dan tampilan jadi. Antarmuka konsep dengan data contoh.
      </p>
    </div>
  );
}
