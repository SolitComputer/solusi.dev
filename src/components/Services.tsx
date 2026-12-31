"use client";

import Link from "next/link";
import { Fragment, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import {
  getStartingPrice,
  services,
  SERVICES_FOOTNOTE,
  SERVICES_HEADING,
  SERVICES_INTRO,
  WEDDING_TEASER,
  WEDDING_URL,
} from "@/data/service-pricing";
import CompareTable from "./CompareTable";
import Reveal from "./Reveal";
import ServicePreview, { type ServicePreviewHandle } from "./ServicePreview";

/*
 * Mulai 1024px: empat tombol pilihan berjajar, lalu satu kotak berisi gambar (kiri, ±sepertiga
 * lebar) dan tabel perbandingan (kanan). Lebar tombol mengikuti panjang namanya (kolom grid auto),
 * supaya "Landing Page, Company Profile" tetap satu baris di 1265px. Di layar yang lebih sempit,
 * tombol dengan nama pendek tidak ikut menyempit, jadi hanya nama panjang yang turun ke baris kedua. Di bawah 1024px tombol pilihan
 * menjadi 2 x 2 dan gambar disembunyikan. Di bawah 640px tabel menjadi dua kolom (lihat CompareTable).
 *
 * Jarak antarbagian dan jarak atas-bawah tombol serta baris tabel mulai 1024px (--services-*) diatur
 * di globals.css, supaya Mode Geser di layar pendek bisa merapatkannya.
 */

const PANEL_ID = "services-panel";

const tabId = (slug: string) => `services-tab-${slug}`;

/** Link teks bergaris bawah biru, sama dengan "Lihat Project" di Portofolio. */
const textLink =
  "font-semibold underline decoration-accent-soft decoration-2 underline-offset-[6px] transition-[text-underline-offset] duration-200 hover:underline-offset-[9px]";

export default function Services() {
  // Landing Page (layanan pertama) terpilih dari awal, sama dengan gambar pertama di panel.
  const [active, setActive] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const previewRef = useRef<ServicePreviewHandle>(null);

  const select = (index: number) => {
    setActive(index);
    previewRef.current?.select(index);
  };

  // Keyboard: panah kiri/kanan pindah ke tombol sebelah dan langsung memilihnya, Home/End ke ujung.
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = services.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    // Mode Geser memakai panah kiri/kanan untuk pindah layar: jangan ikut pindah.
    event.stopPropagation();
    select(next);
    tabsRef.current[next]?.focus();
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-surface pt-15 pb-16 md:py-20 lg:pt-6 lg:pb-10"
    >
      <div className="shell">
        <Reveal className="lg:flex lg:items-baseline lg:justify-between lg:gap-8">
          <h2 id="services-heading" className="display display-section lg:text-[2.375rem]">
            {SERVICES_HEADING}
          </h2>
          <p className="lead mt-3.5 lg:mt-0 lg:text-right">{SERVICES_INTRO}</p>
        </Reveal>

        <div
          role="tablist"
          aria-label="Jenis website"
          onKeyDown={handleKeyDown}
          className="mt-6 grid grid-cols-2 gap-2 lg:mt-(--services-gap) lg:grid-cols-[repeat(4,auto)] lg:gap-3"
        >
          {services.map((service, index) => {
            const selected = index === active;
            const Icon = service.icon;
            return (
              <button
                key={service.slug}
                ref={(element) => {
                  tabsRef.current[index] = element;
                }}
                type="button"
                role="tab"
                id={tabId(service.slug)}
                aria-selected={selected}
                aria-controls={PANEL_ID}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(index)}
                className={`flex flex-col items-start gap-2 rounded-xl border px-3.5 py-3 text-left transition-[background-color,border-color,color] duration-200 motion-reduce:transition-none lg:flex-row lg:items-center lg:gap-3 lg:px-4 lg:py-(--services-tab-py) ${
                  selected
                    ? "border-accent bg-accent text-on-accent"
                    : "border-line-strong bg-(--service-card-bg) hover:border-line-hover"
                }`}
              >
                <Icon aria-hidden strokeWidth={1.75} className={`size-5 shrink-0 ${selected ? "" : "text-muted"}`} />
                <span className="min-w-0">
                  <span className="block leading-[1.375rem] font-semibold">{service.name}</span>
                  <span className={`mt-0.5 block leading-5 lg:whitespace-nowrap ${selected ? "text-on-accent/85" : "text-muted"}`}>
                    {getStartingPrice(service)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Satu panel untuk keempat tombol. Isinya mengikuti layanan yang dipilih. */}
        <div
          role="tabpanel"
          id={PANEL_ID}
          aria-labelledby={tabId(services[active].slug)}
          className="mt-3 overflow-hidden rounded-xl border border-line-strong bg-(--service-card-bg) lg:mt-(--services-gap-sm) lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)]"
        >
          <div className="border-b border-line-strong p-4 lg:border-r lg:border-b-0">
            <ServicePreview ref={previewRef} className="mb-3 hidden lg:block" />
            <Layers
              active={active}
              layers={services.map((service) => (
                <Fragment key={service.slug}>
                  <p className="leading-6">{service.summary}</p>
                  {/* relative: teks sr-only tetap di dalam layar Layanan di Mode Geser, tidak melebarkan halaman. */}
                  <Link href={`/layanan/${service.slug}`} className={`relative mt-1 inline-block leading-6 ${textLink}`}>
                    Lihat rincian lengkap<span className="sr-only">: {service.name}</span>
                  </Link>
                </Fragment>
              ))}
            />
          </div>

          <Layers
            active={active}
            layers={services.map((service) => (
              <CompareTable
                key={service.slug}
                service={service}
                rows={service.highlights}
                label={`Perbandingan paket ${service.name}`}
                actions
                compact
                className="h-full"
              />
            ))}
          />
        </div>

        <div className="mt-5 flex flex-col gap-2 leading-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-8 lg:mt-(--services-gap-sm)">
          <p className="text-muted">{SERVICES_FOOTNOTE}</p>
          <Link href={WEDDING_URL} className={`shrink-0 ${textLink}`}>
            {WEDDING_TEASER}
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * Isi keempat layanan ditumpuk di satu sel grid, jadi tinggi kotak selalu mengikuti isi yang
 * tertinggi dan tidak melompat saat berpindah layanan. Yang tidak dipilih disembunyikan dengan
 * visibility, sehingga juga keluar dari urutan Tab dan tidak dibaca pembaca layar.
 */
function Layers({ active, layers }: { active: number; layers: ReactNode[] }) {
  return (
    <div className="grid h-full">
      {layers.map((layer, index) => (
        <div
          key={index}
          className={`col-start-1 row-start-1 min-w-0 ${
            index === active ? "transition-opacity duration-200 motion-reduce:transition-none" : "invisible opacity-0"
          }`}
        >
          {layer}
        </div>
      ))}
    </div>
  );
}
