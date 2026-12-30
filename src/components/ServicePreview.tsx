"use client";

import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { services } from "@/data/services";
import CompareStage, { type CompareStageHandle } from "./CompareStage";

/** Saat layanan berganti: sketsa tampil sebentar, lalu garis bergerak dari kanan ke posisi diam (detik). */
const SKETCH_HOLD = 0.3;
const MOVE = 1;
/** Posisi garis, dalam persen dari kiri. START dibatasi EDGE, jadi pegangan tetap di dalam panel. */
const START = 100;
const REST = 28;
const EDGE = 24;
/** Jatah waktu tiap layanan saat putaran otomatis (ms). */
const AUTOPLAY_STEP = 2600;

/** Kelima layanan satu kali, lalu kembali ke layanan pertama dan berhenti di sana. */
const AUTOPLAY_ORDER = [...services.map((_, index) => index), 0];

/** Bagian panel yang harus terlihat sebelum putaran otomatis dimulai. */
const START_RATIO = 0.6;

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

type Layers = { sketch: (HTMLDivElement | null)[]; final: (HTMLDivElement | null)[] };

export default function ServicePreview({ ref, onAutoplayStep, className = "" }: ServicePreviewProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<CompareStageHandle>(null);
  const layersRef = useRef<Layers>({ sketch: [], final: [] });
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

    const director = new Director(layersRef.current, stageRef, (index) => onStepRef.current(index));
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

  /**
   * Gambar asli (1680 px) dikirim apa adanya, tanpa diperkecil dan dikompres ulang oleh
   * Next.js, supaya teks kecil di dalamnya tetap tajam di layar 1,5x dan 2x. Berkasnya
   * WebP 40-80 KB, dan hanya sketsa tema yang aktif yang diunduh.
   */
  const layer = (kind: keyof Layers) => (
    <div className="absolute inset-[3.5%]">
      {services.map((service, index) =>
        index === 0 || nearby ? (
          <div
            key={service.id}
            ref={(element) => {
              layersRef.current[kind][index] = element;
            }}
            className={`absolute inset-0 ${index === 0 ? "" : "invisible"}`}
          >
            {kind === "sketch" ? (
              <>
                <Image
                  src={`/services/${service.image}-sketsa-gelap.webp`}
                  alt=""
                  fill
                  unoptimized
                  draggable={false}
                  className="wireframe-dark select-none"
                />
                <Image
                  src={`/services/${service.image}-sketsa-terang.webp`}
                  alt=""
                  fill
                  unoptimized
                  draggable={false}
                  className="wireframe-light select-none"
                />
              </>
            ) : (
              <Image
                src={`/services/${service.image}-jadi.webp`}
                alt={service.imageAlt}
                fill
                unoptimized
                draggable={false}
                className="select-none"
              />
            )}
          </div>
        ) : null,
      )}
    </div>
  );

  return (
    <div
      ref={panelRef}
      id="services-preview"
      className={`service-panel relative aspect-[960/616] overflow-hidden rounded-xl border border-line ${className}`}
    >
      <CompareStage
        ref={stageRef}
        sketch={layer("sketch")}
        finished={layer("final")}
        label="Bandingkan sketsa dengan hasil jadi"
        initial={REST}
        edge={EDGE}
        className="absolute inset-0"
        lineClassName="inset-y-0"
        handleClassName="size-10"
        iconClassName="size-4"
        onUserInput={() => directorRef.current?.userInput()}
      />
    </div>
  );
}

/**
 * Mengatur layanan mana yang tampil, gerakan garis saat layanan berganti, dan putaran
 * otomatis. Pergantian terjadi lewat DOM (visibility), tanpa render ulang React.
 *
 * Layanan yang tidak aktif disembunyikan dengan visibility, bukan display atau clip-path:
 * Chrome tidak memuat gambar lazy yang tidak punya kotak atau terpotong penuh.
 */
class Director {
  private requested = 0;
  private shown = 0;
  private token = 0;
  /** Token pergantian saat pengunjung terakhir menggeser garis. */
  private inputToken = -1;
  private live = false;
  private primed = false;
  private reduceMotion = false;
  private autoplay: "idle" | "running" | "done" = autoplayUsed ? "done" : "idle";
  private timer: Animation | null = null;

  constructor(
    private readonly layers: Layers,
    private readonly stage: { readonly current: CompareStageHandle | null },
    private readonly onAutoplayStep: (index: number) => void,
  ) {}

  select(index: number) {
    autoplayUsed = true;
    this.stopAutoplay();
    if (index === this.requested && !this.primed) return;
    void this.present(index, !this.reduceMotion);
  }

  /** Pengunjung menggeser garis: putaran otomatis berhenti, garis tetap di tempatnya. */
  userInput() {
    autoplayUsed = true;
    this.stopAutoplay();
    this.primed = false;
    this.inputToken = this.token;
  }

  startAutoplay() {
    if (this.autoplay !== "idle" || this.reduceMotion) return;
    this.autoplay = "running";
    autoplayUsed = true;
    void this.autoplayStep(0);
  }

  setLive(live: boolean) {
    this.live = live;
    if (live) {
      this.stage.current?.resume();
      if (this.timer?.playState === "paused") this.timer.play();
    } else {
      this.stage.current?.pause();
      if (this.timer?.playState === "running") this.timer.pause();
    }
  }

  setReduceMotion(reduce: boolean) {
    this.reduceMotion = reduce;
    if (reduce) {
      this.stopAutoplay();
      this.primed = false;
      this.stage.current?.set(REST);
    } else if (this.autoplay === "idle" && this.shown === 0) {
      // Sebelum putaran otomatis dimulai, layanan pertama menunggu dalam keadaan sketsa.
      this.stage.current?.set(START);
      this.primed = true;
    }
  }

  /** Lapisan baru terpasang: pastikan yang tampil sesuai permintaan terakhir. */
  sync() {
    if (this.shown !== this.requested) void this.present(this.requested, false);
  }

  destroy() {
    this.stopAutoplay();
    this.stage.current?.stop();
  }

  private stopAutoplay() {
    this.autoplay = "done";
    this.timer?.cancel();
    this.timer = null;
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
   * Ganti ke layanan `index`. Layanan lama tetap tampil sampai gambar yang baru siap
   * digambar, lalu keduanya ditukar dalam satu frame sehingga tidak ada kedipan.
   */
  private async present(index: number, animate: boolean) {
    const token = ++this.token;
    this.requested = index;
    const sketch = this.layers.sketch[index];
    const final = this.layers.final[index];
    if (!sketch || !final) return false;

    await decodeVisibleImages([sketch, final]);
    if (token !== this.token) return false;

    for (const group of [this.layers.sketch, this.layers.final]) {
      group.forEach((element, i) => {
        if (element) element.style.visibility = i === index ? "visible" : "hidden";
      });
    }
    this.shown = index;
    this.primed = false;

    // Garis yang baru digeser pengunjung tidak ditarik kembali.
    if (this.inputToken === token) return true;
    const stage = this.stage.current;
    if (animate) {
      stage?.play({ from: START, to: REST, duration: MOVE, delay: SKETCH_HOLD });
      if (!this.live) stage?.pause();
    } else {
      stage?.set(REST);
    }
    return true;
  }
}

/** Tunggu gambar yang sedang dipakai (bukan sketsa tema lain) selesai diunduh dan didekode. */
function decodeVisibleImages(layers: HTMLElement[]) {
  const images = layers
    .flatMap((layer) => Array.from(layer.querySelectorAll("img")))
    .filter((image) => image.getClientRects().length > 0);
  return Promise.all(images.map((image) => image.decode().catch(() => undefined)));
}
