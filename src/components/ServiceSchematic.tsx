import type { ReactNode } from "react";
import type { ServiceId } from "@/data/services";

/** Sketsa garis untuk setiap layanan, satu bahasa visual dengan wireframe di hero. */
const drawings: Record<ServiceId, ReactNode> = {
  "company-profile": (
    <>
      <path d="M40 74h400M64 57h44M300 57h28M342 57h28M384 57h32" />
      <path d="M64 112h190M64 138h130" strokeWidth="7" />
      <path d="M64 168h150M64 182h120" opacity=".5" />
      <rect x="64" y="206" width="84" height="26" rx="4" className="fill-accent" stroke="none" />
      <path d="M292 232V120l56-24v136M348 136h64v96M280 232h144M308 140h22M308 160h22M308 180h22M308 200h22M366 158h28M366 178h28M366 198h28" />
      <path d="M64 268h108v52H64zM186 268h108v52H186zM308 268h108v52H308z" opacity=".5" />
    </>
  ),
  "information-system": (
    <>
      <path d="M130 40v300M60 72h44M60 108h50M60 134h38M60 160h46M60 186h34" />
      <path d="M154 64h80v56h-80zM246 64h80v56h-80zM338 64h80v56h-80z" />
      <path d="M154 140h264v84H154z" opacity=".5" />
      <path d="M168 208l40-26 36 12 44-34 40 14 76-20" className="stroke-accent" strokeWidth="4" />
      <path d="M154 248h264M154 276h264M154 304h264M154 262h60M154 290h84M154 318h48M340 262h40M340 290h52M340 318h34" />
      <path d="M168 84h28M260 84h28M352 84h28" opacity=".5" />
    </>
  ),
  "e-commerce": (
    <>
      <path d="M40 74h400M64 57h44M392 50h20l4 16h-28z" />
      <path d="M64 96h104v116H64zM188 96h104v116H188zM312 96h104v116H312z" />
      <path d="M92 190l8-62h32l8 62zM216 190v-44l24-18 24 18v44zM340 190c0-40 48-40 48 0z" opacity=".6" />
      <path d="M64 230h70M188 230h58M312 230h74M64 246h40M188 246h40M312 246h40" opacity=".5" />
      <path d="M64 272h352v52H64zM84 298h96" />
      <rect x="312" y="284" width="90" height="28" rx="4" className="fill-accent" stroke="none" />
    </>
  ),
  "landing-page": (
    <>
      <path d="M130 88h220M166 116h148" strokeWidth="7" />
      <path d="M150 146h180M176 160h128" opacity=".5" />
      <rect x="194" y="182" width="92" height="30" rx="4" className="fill-accent" stroke="none" />
      <path d="M110 238h260v102M110 238v102M110 258h260M130 280h100v60M250 280h100v60M130 280v60M250 280v60" />
      <path d="M64 57h44M384 57h32" />
    </>
  ),
  "web-app": (
    <>
      <path d="M64 62h70M360 62h56" />
      <path d="M64 84h104v244H64zM188 84h104v244H188zM312 84h104v244H312z" opacity=".45" />
      <path d="M76 98h80v50H76zM76 158h80v36H76zM200 98h80v36h-80zM324 98h80v50h-80zM324 158h80v50h-80zM324 218h80v36h-80z" />
      <path d="M88 114h44M88 128h28M336 114h44M336 128h28M336 174h38M212 114h38" opacity=".6" />
      <rect x="208" y="150" width="80" height="50" rx="3" className="fill-accent" stroke="none" transform="rotate(-5 248 175)" />
      <path d="M168 224c18 0 26-8 32-20" strokeDasharray="5 5" />
    </>
  ),
};

export default function ServiceSchematic({ id }: { id: ServiceId }) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="h-auto w-full text-accent-soft"
    >
      <rect x="40" y="40" width="400" height="300" rx="10" />
      {drawings[id]}
    </svg>
  );
}
