"use client";

import { animate, type AnimationPlaybackControls } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { useImperativeHandle, useRef, type ChangeEvent, type CSSProperties, type ReactNode, type Ref } from "react";

/** Gerakan otomatis garis. Posisi dalam persen lebar panggung, waktu dalam detik. */
export type SeamMove = { from: number; to: number; duration: number; delay?: number };

export type CompareStageHandle = {
  /** Gerakkan garis dari `from` ke `to`. Berhenti begitu pengunjung menggeser garis. */
  play: (move: SeamMove) => void;
  /** Pindahkan garis langsung, tanpa animasi. */
  set: (value: number) => void;
  /** Jeda dan lanjutkan gerakan yang sedang berjalan. */
  pause: () => void;
  resume: () => void;
  stop: () => void;
};

type CompareStageProps = {
  ref?: Ref<CompareStageHandle>;
  /** Tampil di kiri garis. */
  sketch: ReactNode;
  /** Tampil di kanan garis. */
  finished: ReactNode;
  label: string;
  /** Posisi garis saat dirender di server, dalam persen. */
  initial: number;
  /** Jarak minimal garis dari tepi kiri dan kanan panggung (px), supaya pegangan tidak terpotong. */
  edge?: number;
  /** Ukuran dan posisi panggung. */
  className: string;
  /** Panjang garis terhadap panggung, misalnya "-inset-y-5". */
  lineClassName: string;
  handleClassName: string;
  iconClassName: string;
  /** Dipanggil setiap pengunjung menggeser garis sendiri (mouse, sentuhan, atau keyboard). */
  onUserInput?: () => void;
};

const EASE = [0.65, 0, 0.2, 1] as const;

type SeamStyle = CSSProperties & Record<"--seam", string>;

/**
 * Pembanding sketsa dan hasil jadi dengan garis yang bisa digeser, dipakai hero dan Layanan.
 * Garis digerakkan lewat satu variabel CSS --seam, jadi potongan gambar, garis, dan pegangan
 * selalu berpindah bersama di frame yang sama. Input range tak terlihat di atas panggung
 * menangani mouse, sentuhan, dan tombol panah.
 */
export default function CompareStage({
  ref,
  sketch,
  finished,
  label,
  initial,
  edge = 0,
  className,
  lineClassName,
  handleClassName,
  iconClassName,
  onUserInput,
}: CompareStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const motionRef = useRef<AnimationPlaybackControls | null>(null);

  /** Batasi posisi supaya garis tetap `edge` px dari tepi panggung. */
  const clampSeam = (value: number) => {
    const width = stageRef.current?.clientWidth;
    if (!edge || !width) return value;
    const limit = Math.min(50, (edge / width) * 100);
    return Math.min(100 - limit, Math.max(limit, value));
  };

  const moveSeam = (value: number) => {
    stageRef.current?.style.setProperty("--seam", `${value}%`);
    if (inputRef.current) inputRef.current.value = String(value);
  };

  const stopMotion = () => {
    motionRef.current?.stop();
    motionRef.current = null;
  };

  useImperativeHandle(ref, () => ({
    play({ from, to, duration, delay = 0 }) {
      stopMotion();
      const start = clampSeam(from);
      moveSeam(start);
      motionRef.current = animate(start, clampSeam(to), { duration, delay, ease: EASE, onUpdate: moveSeam });
    },
    set(value) {
      stopMotion();
      moveSeam(clampSeam(value));
    },
    pause() {
      if (motionRef.current?.state === "running") motionRef.current.pause();
    },
    resume() {
      if (motionRef.current?.state === "paused") motionRef.current.play();
    },
    stop: stopMotion,
  }));

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    stopMotion();
    const raw = Number(event.target.value);
    const value = clampSeam(raw);
    if (value !== raw) event.target.value = String(value);
    stageRef.current?.style.setProperty("--seam", `${value}%`);
    onUserInput?.();
  };

  const initialStyle: SeamStyle = { "--seam": `${initial}%` };

  return (
    <div ref={stageRef} style={initialStyle} className={className}>
      <div className="absolute inset-0 [clip-path:inset(0_calc(100%-var(--seam))_0_0)]">{sketch}</div>
      <div className="absolute inset-0 [clip-path:inset(0_0_0_var(--seam))]">{finished}</div>

      <input
        ref={inputRef}
        type="range"
        min={0}
        max={100}
        step={0.5}
        defaultValue={initial}
        onChange={handleChange}
        aria-label={label}
        className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize touch-pan-y appearance-none opacity-0"
      />

      <div
        aria-hidden
        className={`pointer-events-none absolute ${lineClassName} left-[var(--seam)] w-0.5 -translate-x-1/2 bg-accent-soft shadow-[0_0_28px_2px_var(--color-accent)] peer-focus-visible:[&>span]:ring-4 peer-focus-visible:[&>span]:ring-ink`}
      >
        <span
          className={`absolute top-1/2 left-1/2 grid ${handleClassName} -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-on-accent`}
        >
          <MoveHorizontal className={iconClassName} />
        </span>
      </div>
    </div>
  );
}
