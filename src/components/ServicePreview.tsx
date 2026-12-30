"use client";

import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { services } from "@/data/services";

/** Lama sketsa tampil, lama garis menyapu, dan jatah waktu tiap layanan saat putaran otomatis (ms). */
const SKETCH_HOLD = 300;
const SWEEP = 950;
const AUTOPLAY_STEP = 2600;
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

/** Kelima layanan satu kali, lalu kembali ke layanan pertama dan berhenti di sana. */
const AUTOPLAY_ORDER = [...services.map((_, index) => index), 0];

/** Bagian panel yang harus terlihat sebelum putaran otomatis dimulai. */
const START_RATIO = 0.6;

/** Gambar mengisi panel dikurangi jarak dalam 3,5% di kiri dan kanan. */
const SIZES = "(min-width: 82rem) 29rem, 36vw";

/** Putaran otomatis cukup sekali per kunjungan, juga setelah pindah Mode Scroll/Geser. */
let autoplayUsed = false;

export type ServicePreviewHandle = {
  /** Tampilkan layanan pilihan pengunjung dan hentikan putaran otomatis. */
  select: (index: number) => void;
};

type ServicePreviewProps = {
  ref?: Ref<ServicePreviewHandle>;
  /** Dipanggil setiap putaran otomatis pindah layanan, untuk menandai daftar. */
  onAutoplayStep: (index: number) => void;
  className?: string;
};

export default function ServicePreview({ ref, onAutoplayStep, className = "" }: ServicePreviewProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<(HTMLDivElement | null)[]>([]);
  const directorRef = useRef<Director | null>(null);
  const onStepRef = useRef(onAutoplayStep);
  const [nearby, setNearby] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;

  useImperativeHandle(ref, () => ({ select: (index) => directorRef.current?.select(index) }), []);

  useEffect(() => {
    onStepRef.current = onAutoplayStep;
  }, [onAutoplayStep]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const director = new Director(layersRef.current, sweepRef, (index) => onStepRef.current(index));
    directorRef.current = director;

    let inView = false;
    const updateLive = () => director.setLive(inView && document.visibilityState === "visible");

    const viewObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio > 0;
        updateLive();
        if (entry.intersectionRatio >= START_RATIO && document.visibilityState === "visible") {
          director.startAutoplay();
        }
      },
      { threshold: [0, START_RATIO] },
    );

    // Layanan 2-5 baru dipasang (dan diunduh) saat panel mendekati layar. Panel yang
    // disembunyikan di layar kecil tidak pernah berpotongan, jadi gambarnya tidak diunduh.
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNearby(true);
        nearObserver.disconnect();
      },
      { rootMargin: "100% 0px" },
    );

    viewObserver.observe(panel);
    nearObserver.observe(panel);
    document.addEventListener("visibilitychange", updateLive);

    return () => {
      viewObserver.disconnect();
      nearObserver.disconnect();
      document.removeEventListener("visibilitychange", updateLive);
      director.destroy();
      directorRef.current = null;
    };
  }, []);

  useEffect(() => {
    directorRef.current?.setReduceMotion(reduceMotion);
  }, [reduceMotion]);

  useEffect(() => {
    if (nearby) directorRef.current?.sync();
  }, [nearby]);

  return (
    <div
      ref={panelRef}
      id="services-preview"
      className={`service-panel relative aspect-[960/616] overflow-hidden rounded-xl border border-line ${className}`}
    >
      {services.map((service, index) =>
        index === 0 || nearby ? (
          <div
            key={service.id}
            ref={(element) => {
              layersRef.current[index] = element;
            }}
            className={`absolute inset-[3.5%] ${index === 0 ? "" : "invisible"}`}
          >
            {/* Tiap gambar ada di dalam "jendela" overflow-hidden. Saat menyapu, jendela digeser
                dan isinya digeser berlawanan, jadi gambar diam di tempat sementara tepinya ikut garis. */}
            <div data-sketch className="invisible absolute inset-0 overflow-hidden">
              <div className="absolute inset-0">
                <Image
                  src={`/services/${service.image}-sketsa-gelap.webp`}
                  alt=""
                  fill
                  sizes={SIZES}
                  draggable={false}
                  className="wireframe-dark select-none"
                />
                <Image
                  src={`/services/${service.image}-sketsa-terang.webp`}
                  alt=""
                  fill
                  sizes={SIZES}
                  draggable={false}
                  className="wireframe-light select-none"
                />
              </div>
            </div>
            <div data-final className="absolute inset-0 overflow-hidden">
              <div className="absolute inset-0">
                <Image
                  src={`/services/${service.image}-jadi.webp`}
                  alt={service.imageAlt}
                  fill
                  sizes={SIZES}
                  draggable={false}
                  className="select-none"
                />
              </div>
            </div>
          </div>
        ) : null,
      )}

      <div
        ref={sweepRef}
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-[3.5%] left-[3.5%] opacity-0"
      >
        <div className="absolute inset-y-0 left-0 w-20 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,color-mix(in_oklab,var(--color-accent)_24%,transparent),transparent)]" />
        <div className="absolute inset-y-0 left-0 w-0.5 -translate-x-1/2 bg-accent-soft shadow-[0_0_16px_2px_var(--color-accent)]" />
      </div>
    </div>
  );
}

const shift = (percent: number) => ({ transform: `translateX(${percent}%)` });

/**
 * Mengatur lapisan gambar: lapisan mana yang tampil, animasi sketsa ke hasil jadi, dan
 * putaran otomatis. Semua perubahan tampilan terjadi lewat DOM dan Web Animations
 * (transform dan opacity, dijalankan compositor), tanpa render ulang React tiap frame.
 *
 * Saat diam, sketsa disembunyikan dengan visibility, bukan dengan menggeser jendelanya:
 * Chrome tidak memuat gambar lazy yang terpotong penuh, jadi gambarnya tidak akan siap.
 */
class Director {
  private requested = 0;
  private shown = 0;
  private token = 0;
  private live = false;
  private primed = false;
  private reduceMotion = false;
  private autoplay: "idle" | "running" | "done" = autoplayUsed ? "done" : "idle";
  private animations: Animation[] = [];
  private styled: HTMLElement[] = [];
  private timer: Animation | null = null;

  constructor(
    private readonly layers: (HTMLDivElement | null)[],
    private readonly sweep: { readonly current: HTMLDivElement | null },
    private readonly onAutoplayStep: (index: number) => void,
  ) {}

  select(index: number) {
    autoplayUsed = true;
    this.stopAutoplay();
    if (index === this.requested && !this.primed) return;
    void this.present(index, !this.reduceMotion);
  }

  startAutoplay() {
    if (this.autoplay !== "idle" || this.reduceMotion) return;
    this.autoplay = "running";
    autoplayUsed = true;
    void this.autoplayStep(0);
  }

  setLive(live: boolean) {
    this.live = live;
    for (const animation of this.timeline()) {
      if (live && animation.playState === "paused") animation.play();
      if (!live && animation.playState === "running") animation.pause();
    }
  }

  setReduceMotion(reduce: boolean) {
    this.reduceMotion = reduce;
    if (reduce) {
      this.stopAutoplay();
      void this.present(this.requested, false);
    } else if (this.autoplay === "idle") {
      this.prime();
    }
  }

  /** Lapisan baru terpasang: pastikan yang tampil sesuai permintaan terakhir. */
  sync() {
    if (this.shown !== this.requested) void this.present(this.requested, false);
  }

  destroy() {
    this.stopAutoplay();
    this.clear();
  }

  private stopAutoplay() {
    this.autoplay = "done";
    this.timer?.cancel();
    this.timer = null;
  }

  /** Sebelum putaran otomatis dimulai, layanan pertama menunggu dalam keadaan sketsa. */
  private prime() {
    const parts = this.parts(0);
    if (!parts || this.requested !== 0) return;
    this.style(parts.sketch, "visible");
    this.style(parts.final, "hidden");
    this.primed = true;
  }

  private async autoplayStep(step: number) {
    const index = AUTOPLAY_ORDER[step];
    this.onAutoplayStep(index);
    const shown = await this.present(index, true);
    if (!shown || this.autoplay !== "running") return;

    if (step === AUTOPLAY_ORDER.length - 1) {
      this.autoplay = "done";
      return;
    }

    // Pengatur waktu berupa animasi tanpa target, supaya ikut berhenti saat panel tidak terlihat.
    const timer = new Animation(new KeyframeEffect(null, null, AUTOPLAY_STEP));
    timer.onfinish = () => {
      if (this.timer !== timer) return;
      this.timer = null;
      void this.autoplayStep(step + 1);
    };
    this.timer = timer;
    timer.play();
    if (!this.live) timer.pause();
  }

  /**
   * Ganti ke lapisan `index`. Lapisan lama tetap tampil sampai gambar yang baru siap
   * digambar, lalu keduanya ditukar dalam satu frame sehingga tidak ada kedipan.
   */
  private async present(index: number, sweep: boolean) {
    const token = ++this.token;
    this.requested = index;
    const layer = this.layers[index];
    if (!layer) return false;

    await decodeVisibleImages(layer);
    if (token !== this.token) return false;

    this.clear();
    this.layers.forEach((element, i) => {
      if (element) element.style.visibility = i === index ? "visible" : "hidden";
    });
    this.shown = index;
    if (sweep) this.animate(index);
    return true;
  }

  private animate(index: number) {
    const parts = this.parts(index);
    if (!parts) return;

    const timing: KeyframeAnimationOptions = {
      delay: SKETCH_HOLD,
      duration: SWEEP,
      easing: EASE,
      fill: "both",
    };
    const { sketch, final } = parts;
    this.style(sketch, "visible");

    const animations = [
      // Hasil jadi terbuka dari kiri, sketsa tertutup dari kiri, garis berada di tepinya.
      final.animate([shift(-100), shift(0)], timing),
      (final.firstElementChild as HTMLElement).animate([shift(100), shift(0)], timing),
      sketch.animate([shift(0), shift(100)], timing),
      (sketch.firstElementChild as HTMLElement).animate([shift(0), shift(-100)], timing),
    ];
    const line = this.sweep.current;
    if (line) {
      animations.push(
        line.animate(
          [
            { ...shift(0), opacity: 0 },
            { opacity: 1, offset: 0.06 },
            { opacity: 1, offset: 0.9 },
            { ...shift(100), opacity: 0 },
          ],
          timing,
        ),
      );
    }

    // Keadaan akhir sama dengan gaya dasar (hasil jadi utuh, sketsa dan garis tersembunyi),
    // jadi animasi yang selesai cukup dilepas.
    animations[0].onfinish = () => {
      if (this.animations === animations) this.clear();
    };
    this.animations = animations;
    if (!this.live) for (const animation of animations) animation.pause();
  }

  /** Lepas animasi dan gaya sementara; yang tersisa adalah hasil jadi utuh. */
  private clear() {
    for (const animation of this.animations) animation.cancel();
    this.animations = [];
    for (const element of this.styled) element.style.removeProperty("visibility");
    this.styled = [];
    this.primed = false;
  }

  private style(element: HTMLElement, visibility: "visible" | "hidden") {
    element.style.visibility = visibility;
    this.styled.push(element);
  }

  private timeline() {
    return this.timer ? [...this.animations, this.timer] : this.animations;
  }

  private parts(index: number) {
    const layer = this.layers[index];
    const sketch = layer?.querySelector<HTMLElement>("[data-sketch]");
    const final = layer?.querySelector<HTMLElement>("[data-final]");
    return sketch && final ? { sketch, final } : null;
  }
}

/** Tunggu gambar yang sedang dipakai (bukan sketsa tema lain) selesai diunduh dan didekode. */
function decodeVisibleImages(layer: HTMLElement) {
  const images = Array.from(layer.querySelectorAll("img")).filter((image) => image.getClientRects().length > 0);
  return Promise.all(images.map((image) => image.decode().catch(() => undefined)));
}
