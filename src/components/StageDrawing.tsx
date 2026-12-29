import type { ReactNode } from "react";

/** Satu layar yang sama di empat tahap: catatan, wireframe, sedang dibangun, sudah online. */
const stages: ReactNode[] = [
  <g key="discovery" className="stroke-muted">
    <path d="M34 38c30-8 66 5 104-4M34 56c22-5 44 4 74-2" />
    <path d="M40 84c22-9 58-7 62 9s-44 24-62 14-14-18 0-23zM146 92c18-10 52-6 52 8s-40 20-54 10-10-12 2-18z" />
    <path d="M106 98c8-5 14-5 24-1M124 92l7 5-7 6" className="stroke-accent-soft" />
  </g>,
  <g key="planning" className="stroke-accent-soft">
    <rect x="28" y="22" width="184" height="106" rx="6" />
    <path d="M28 40h184M42 58h64M42 70h46M42 86h34v14H42zM128 54h70v46h-70zM128 54l70 46M198 54l-70 46M42 114h156" />
  </g>,
  <g key="development">
    <rect x="28" y="22" width="184" height="106" rx="6" className="stroke-accent-soft" />
    <path d="M28 40h184M128 54h70v46h-70zM128 54l70 46M198 54l-70 46M120 114h78" className="stroke-accent-soft" />
    <path d="M42 58h64M42 70h46" className="stroke-ink" strokeWidth="5" />
    <rect x="42" y="84" width="38" height="16" rx="3" className="fill-accent" />
    <path d="M42 114h48" className="stroke-ink/50" strokeWidth="4" />
  </g>,
  <g key="launch">
    <rect x="28" y="22" width="184" height="106" rx="6" className="fill-ink" />
    <path d="M28 40h184" className="stroke-canvas/20" />
    <path d="M42 58h64M42 70h46" className="stroke-canvas" strokeWidth="5" />
    <rect x="42" y="84" width="38" height="16" rx="3" className="fill-accent" />
    <rect x="128" y="54" width="70" height="46" rx="3" className="fill-accent/20" />
    <path d="M132 96l18-22 14 14 12-10 18 18z" className="fill-accent" />
    <path d="M42 114h48M106 114h36M158 114h40" className="stroke-canvas/40" strokeWidth="4" />
  </g>,
];

export default function StageDrawing({ index }: { index: number }) {
  return (
    <svg
      viewBox="27 14 200 122"
      fill="none"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="h-auto w-full max-w-[15rem]"
    >
      {stages[index]}
    </svg>
  );
}
