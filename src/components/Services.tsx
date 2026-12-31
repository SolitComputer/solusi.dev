"use client";

import { ChevronDown } from "lucide-react";
import { useRef, useState } from "react";
import {
  getPackageWhatsAppUrl,
  getQuoteWhatsAppUrl,
  priceNotes,
  SERVICE_ACTIONS,
  serviceOffers,
  SERVICES_HEADING,
  SERVICES_INTRO,
  type PackagePrice,
  type ServiceOffer,
  type ServicePackage,
} from "@/data/service-pricing";
import Reveal from "./Reveal";
import ServicePreview, { type ServicePreviewHandle } from "./ServicePreview";

/*
 * Lebar 900px (56.25rem) ke atas: dua kolom, gambar di kiri dan daftar layanan di kanan.
 * Di bawahnya disusun ke bawah dan gambar disembunyikan. Di bawah 560px (35rem), kotak Hemat
 * dan Custom juga disusun ke bawah.
 *
 * Jarak baris layanan (--service-row-py) dan jarak ke keterangan di bawah daftar
 * (--service-notes-gap) diatur di globals.css, supaya Mode Geser di layar pendek bisa merapatkannya.
 */

/** Tombol WhatsApp di kotak paket dan kotak Tanya Harga. */
const actionClass =
  "flex h-12 items-center justify-center rounded-lg border border-line-strong bg-(--service-card-bg) font-semibold transition-[background-color,border-color,transform] duration-200 hover:border-line-hover hover:bg-overlay-soft active:scale-[0.98] min-[56.25rem]:h-11";

const cardClass = "rounded-xl border border-line-strong bg-(--service-card-bg)";

export default function Services() {
  // Landing Page (layanan pertama) terbuka dari awal, sama dengan gambar pertama di panel.
  const [open, setOpen] = useState<number | null>(0);
  const previewRef = useRef<ServicePreviewHandle>(null);

  const toggle = (index: number) => {
    // Menutup layanan yang terbuka: gambar terakhir tetap tampil.
    if (open === index) {
      setOpen(null);
      return;
    }
    setOpen(index);
    previewRef.current?.select(index);
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-surface pt-15 pb-16 md:py-20 min-[56.25rem]:pt-6 min-[56.25rem]:pb-10"
    >
      <div className="shell">
        <div className="grid gap-y-6 min-[56.25rem]:grid-cols-[minmax(0,443fr)_minmax(0,638fr)] min-[56.25rem]:gap-x-8 min-[75rem]:gap-x-14">
          <div>
            <Reveal>
              <h2 id="services-heading" className="display display-section lg:text-[2.375rem]">
                {SERVICES_HEADING}
              </h2>
              <p className="lead mt-3.5 max-w-[28rem] min-[56.25rem]:mt-4">{SERVICES_INTRO}</p>
            </Reveal>

            <ServicePreview ref={previewRef} className="mt-5 hidden min-[56.25rem]:block" />
          </div>

          {/* self-start: garis bawah daftar tetap tepat di bawah layanan terakhir, tidak ikut turun
              ke bawah gambar saat daftar lebih pendek. */}
          <ul className="self-start border-b border-line-strong">
            {serviceOffers.map((service, index) => (
              <ServiceItem
                key={service.id}
                service={service}
                isOpen={open === index}
                onToggle={() => toggle(index)}
              />
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-3 leading-[1.6] min-[56.25rem]:mt-(--service-notes-gap) min-[56.25rem]:flex-row min-[56.25rem]:flex-wrap min-[56.25rem]:items-baseline min-[56.25rem]:justify-between min-[56.25rem]:gap-x-10 min-[56.25rem]:gap-y-1 min-[56.25rem]:leading-6">
          {priceNotes.map((note) => (
            <p key={note.label}>
              <span className="font-semibold">{note.label}</span> {note.text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

type ServiceItemProps = {
  service: ServiceOffer;
  isOpen: boolean;
  onToggle: () => void;
};

function ServiceItem({ service, isOpen, onToggle }: ServiceItemProps) {
  const Icon = service.icon;
  const buttonId = `service-${service.id}-button`;
  const panelId = `service-${service.id}-panel`;

  return (
    <li className="border-t border-line-strong">
      <h3>
        {/* Seluruh baris adalah tombol. Harga tetap terlihat saat layanan ditutup. */}
        <button
          type="button"
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 py-3 text-left min-[56.25rem]:gap-x-4.5 min-[56.25rem]:py-(--service-row-py)"
        >
          <Icon
            aria-hidden
            strokeWidth={1.5}
            className={`size-6 transition-colors duration-200 motion-reduce:transition-none ${
              isOpen ? "text-accent-soft" : "text-muted"
            }`}
          />
          <span className="flex flex-col min-[56.25rem]:flex-row min-[56.25rem]:items-baseline min-[56.25rem]:justify-between min-[56.25rem]:gap-x-4">
            <span className="text-[1.1875rem] leading-7 font-semibold tracking-[-0.02em] font-stretch-[110%]">
              {service.title}
            </span>
            <span className="mt-px leading-6 text-muted min-[56.25rem]:mt-0 min-[56.25rem]:font-medium min-[56.25rem]:whitespace-nowrap min-[56.25rem]:text-ink">
              {service.priceLabel}
            </span>
          </span>
          <ChevronDown
            aria-hidden
            className={`size-5 transition-[rotate,color] duration-250 ease-out-soft motion-reduce:transition-none ${
              isOpen ? "rotate-180 text-accent-soft" : "text-muted group-hover:text-ink"
            }`}
          />
        </button>
      </h3>

      {/* Buka tutup memakai grid-template-rows 0fr ↔ 1fr, jadi tinggi isi tidak perlu diukur.
          Isi yang tertutup juga dikeluarkan dari urutan Tab dan pembaca layar (inert). */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!isOpen || undefined}
        className={`grid transition-[grid-template-rows,visibility] duration-250 ease-out-soft motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="pb-4.5 min-[56.25rem]:pl-10.5">
            <p className="leading-[1.6] text-muted min-[56.25rem]:leading-6">{service.description}</p>
            {"packages" in service ? (
              <PackageList service={service} packages={service.packages} />
            ) : (
              <QuoteCard service={service} note={service.quoteNote} />
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

function PackageList({ service, packages }: { service: ServiceOffer; packages: ServicePackage[] }) {
  return (
    <ul className="mt-2.5 grid gap-3 min-[35rem]:grid-cols-2 min-[56.25rem]:mt-3.25">
      {packages.map((servicePackage) => (
        <li key={servicePackage.name} className={`flex flex-col px-4 pt-3 pb-3.5 ${cardClass}`}>
          <h4 className="leading-6 font-semibold">{servicePackage.name}</h4>
          <PackagePrices prices={servicePackage.prices} />
          <ul className="mt-0.5 flex-1 leading-6 text-muted">
            {servicePackage.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <a
            href={getPackageWhatsAppUrl(service, servicePackage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${SERVICE_ACTIONS.package}: ${service.title} paket ${servicePackage.name}`}
            className={`mt-2.5 ${actionClass}`}
          >
            {SERVICE_ACTIONS.package}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Satu harga besar (Landing Page), atau harga per jumlah halaman dengan garis di antaranya. */
function PackagePrices({ prices }: { prices: PackagePrice[] }) {
  if (prices.every((price) => !price.label)) {
    return (
      <p className="text-[1.75rem] leading-[2.125rem] font-semibold tracking-[-0.03em]">
        {prices.map((price) => price.amount).join(" / ")}
      </p>
    );
  }

  return (
    <dl className="divide-y divide-line-strong">
      {prices.map((price) => (
        // Kotak sempit (lebar 900-1024px): harga turun ke baris berikutnya, tetap rata kanan (ml-auto).
        <div key={price.label} className="flex flex-wrap items-baseline justify-between gap-x-3 py-1">
          <dt className="leading-6">{price.label}</dt>
          <dd className="ml-auto text-[1.375rem] leading-[1.625rem] font-semibold tracking-[-0.03em]">
            {price.amount}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function QuoteCard({ service, note }: { service: ServiceOffer; note: string }) {
  return (
    <div
      className={`mt-2.5 flex flex-col gap-5 px-4 py-3.5 min-[35rem]:flex-row min-[35rem]:items-center min-[35rem]:justify-between min-[35rem]:gap-x-6 min-[56.25rem]:mt-3.25 ${cardClass}`}
    >
      <p className="min-w-0 leading-6">{note}</p>
      <a
        href={getQuoteWhatsAppUrl(service)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${SERVICE_ACTIONS.quote}: ${service.title}`}
        className={`shrink-0 px-5 ${actionClass}`}
      >
        {SERVICE_ACTIONS.quote}
      </a>
    </div>
  );
}
