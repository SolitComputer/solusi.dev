"use client";

import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { serviceOffers } from "@/data/service-pricing";
import CompareStage, { type CompareStageHandle } from "./CompareStage";

/** Saat layanan berganti: sketsa tampil sebentar, lalu garis bergerak dari kanan ke posisi diam (detik). */
const SKETCH_HOLD = 0.3;
const MOVE = 1;
/** Posisi garis, dalam persen dari kiri. START dibatasi EDGE, jadi pegangan tetap di dalam panel. */
const START = 100;
const REST = 28;
const EDGE = 24;

export type ServicePreviewHandle = {
  /** Tampilkan gambar layanan ke-`index` (urutan di serviceOffers). */
  select: (index: number) => void;
};

type ServicePreviewProps = {
  ref?: Ref<ServicePreviewHandle>;
  className?: string;
};

type Layers = { sketch: (HTMLDivElement | null)[]; final: (HTMLDivElement | null)[] };

/**
 * Panel gambar di bagian Layanan dan Harga. Tampil layanan pertama saat dimuat, lalu hanya berganti
 * lewat select(), yaitu saat pengunjung membuka layanan lain. Garisnya bisa digeser kapan saja.
 */
export default function ServicePreview({ ref, className = "" }: ServicePreviewProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<CompareStageHandle>(null);
  const layersRef = useRef<Layers>({ sketch: [], final: [] });
  const directorRef = useRef<Director | null>(null);
  const [nearby, setNearby] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;

  useImperativeHandle(ref, () => ({ select: (index) => directorRef.current?.select(index) }), []);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const director = new Director(layersRef.current, stageRef);
    directorRef.current = director;

    let inView = false;
    const updateLive = () => director.setLive(inView && document.visibilityState === "visible");

    // Gerakan garis berhenti sementara saat panel tidak terlihat.
    const viewObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateLive();
    });

    // Layanan 2-4 baru dipasang (dan diunduh) saat panel mendekati layar. Panel yang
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
      {serviceOffers.map((service, index) =>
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
 * Mengatur layanan mana yang tampil dan gerakan garis saat layanan berganti. Pergantian
 * terjadi lewat DOM (visibility), tanpa render ulang React.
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
  private reduceMotion = false;

  constructor(
    private readonly layers: Layers,
    private readonly stage: { readonly current: CompareStageHandle | null },
  ) {}

  select(index: number) {
    // Layanan yang sama dibuka lagi: gambar dan garis dibiarkan seperti sebelumnya.
    if (index === this.requested) return;
    void this.present(index, !this.reduceMotion);
  }

  /** Pengunjung menggeser garis: garis tetap di tempatnya sampai layanan berganti lagi. */
  userInput() {
    this.inputToken = this.token;
  }

  setLive(live: boolean) {
    this.live = live;
    if (live) this.stage.current?.resume();
    else this.stage.current?.pause();
  }

  setReduceMotion(reduce: boolean) {
    this.reduceMotion = reduce;
    // Gerakan yang sedang berjalan langsung selesai, kecuali garis sudah digeser pengunjung.
    if (reduce && this.inputToken !== this.token) this.stage.current?.set(REST);
  }

  /** Lapisan baru terpasang: pastikan yang tampil sesuai permintaan terakhir. */
  sync() {
    if (this.shown !== this.requested) void this.present(this.requested, false);
  }

  destroy() {
    this.stage.current?.stop();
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
    if (!sketch || !final) return;

    await decodeVisibleImages([sketch, final]);
    if (token !== this.token) return;

    for (const group of [this.layers.sketch, this.layers.final]) {
      group.forEach((element, i) => {
        if (element) element.style.visibility = i === index ? "visible" : "hidden";
      });
    }
    this.shown = index;

    // Garis yang baru digeser pengunjung tidak ditarik kembali.
    if (this.inputToken === token) return;
    const stage = this.stage.current;
    if (animate) {
      stage?.play({ from: START, to: REST, duration: MOVE, delay: SKETCH_HOLD });
      if (!this.live) stage?.pause();
    } else {
      stage?.set(REST);
    }
  }
}

/** Tunggu gambar yang sedang dipakai (bukan sketsa tema lain) selesai diunduh dan didekode. */
function decodeVisibleImages(layers: HTMLElement[]) {
  const images = layers
    .flatMap((layer) => Array.from(layer.querySelectorAll("img")))
    .filter((image) => image.getClientRects().length > 0);
  return Promise.all(images.map((image) => image.decode().catch(() => undefined)));
}
