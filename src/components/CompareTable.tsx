import { getPackageWhatsAppUrl, PACKAGES, type CompareRow, type Service } from "@/data/service-pricing";

/**
 * Tabel perbandingan Hemat dan Custom, dipakai di bagian Layanan (halaman utama) dan di halaman
 * rincian /layanan/[slug].
 *
 * Mulai 640px: tiga kolom, yaitu nama rincian, Hemat, dan Custom. Di HP: dua kolom Hemat dan
 * Custom, dengan nama rincian di atas nilainya, jadi tidak perlu digeser ke samping. Setiap baris
 * memakai kolom grid yang sama, jadi semua nilai tetap sejajar. Semua teks minimal 16px.
 *
 * Memakai role table/row/cell, bukan elemen <table>, karena susunan di HP mengubah bentuk baris.
 */

type CompareTableProps = {
  service: Service;
  rows: CompareRow[];
  /** Nama tabel untuk pembaca layar. */
  label: string;
  /** "full": nama paket, keterangan pendek, dan harga. "names": nama paket saja. */
  head?: "full" | "names";
  /** Teks di bawah harga, mis. "1 halaman, online 1 tahun". */
  showBasis?: boolean;
  /** Baris terakhir: tombol WhatsApp Pilih Hemat dan Pilih Custom. */
  actions?: boolean;
  /**
   * Halaman utama: baris lebih rapat mulai 1024px, supaya seluruh bagian Layanan muat satu layar.
   * Jaraknya dari variabel --services-*-py di globals.css (Mode Geser di layar pendek lebih rapat).
   */
  compact?: boolean;
  className?: string;
};

const ROW = "relative grid grid-cols-2 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)]";

/** Kolom Custom berlatar biru sangat tipis (--service-tint di globals.css). */
const TINT = "bg-(--service-tint)";

/** HP: nama rincian memenuhi lebar baris. Separuh kanannya ikut berlatar biru, supaya kolom Custom tetap menyambung. */
const LABEL_TINT = "max-sm:bg-[linear-gradient(to_right,transparent_50%,var(--service-tint)_50%)]";

/** Tombol di dalam tabel: gaya ButtonLink, dengan teks 16px. Dipakai juga tabel undangan. */
export const TABLE_BUTTON =
  "inline-flex min-h-11 w-full items-center justify-center rounded-lg px-2 text-center leading-5 font-semibold sm:px-4 transition-[background-color,border-color,transform] duration-200 active:scale-[0.98]";

export const TABLE_BUTTON_VARIANT: Record<(typeof PACKAGES)[number], string> = {
  Hemat: "border border-line-strong hover:border-line-hover hover:bg-overlay-soft",
  Custom: "bg-accent text-on-accent hover:bg-accent-strong",
};

export default function CompareTable({
  service,
  rows,
  label,
  head = "full",
  showBasis = false,
  actions = false,
  compact = false,
  className = "",
}: CompareTableProps) {
  const padX = "px-3 sm:px-4";
  const rowY = compact ? "sm:py-2.5 lg:py-[var(--services-row-py,0.375rem)]" : "sm:py-3";
  const headY =
    head === "names" ? "py-3" : compact ? "py-3 lg:py-[var(--services-head-py,0.625rem)]" : "py-3.5 sm:py-4";
  const actionY = compact ? "lg:py-[var(--services-action-py,0.625rem)]" : "";
  const priceSize = compact ? "text-[1.375rem] sm:text-[1.625rem]" : "text-[1.5rem] sm:text-[2rem]";

  return (
    <div role="table" aria-label={label} className={`flex flex-col ${className}`}>
      <div role="rowgroup">
        <div role="row" className={ROW}>
          {/* Kolom nama rincian: kosong di layar, tetap terbaca pembaca layar. */}
          <div role="columnheader" className={`max-sm:sr-only ${padX}`}>
            <span className="sr-only">Rincian</span>
          </div>
          {PACKAGES.map((name, i) => (
            <div key={name} role="columnheader" className={`flex flex-col ${padX} ${headY} ${i === 1 ? TINT : ""}`}>
              <span className="leading-6 font-semibold">{name}</span>
              {head === "full" && (
                <>
                  <span className="leading-6 text-muted">{service.tagline[i]}</span>
                  {/* mt-auto: harga Hemat dan Custom tetap sejajar walau keterangannya beda panjang. */}
                  <span className="mt-auto pt-1.5 leading-tight">
                    {i === 1 && <span className="text-muted">mulai </span>}
                    <span className={`font-semibold tracking-[-0.03em] whitespace-nowrap ${priceSize}`}>
                      {service.price[i]}
                    </span>
                  </span>
                  {showBasis && <span className="mt-1 leading-6 text-muted">{service.priceBasis}</span>}
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* grow: kalau kotaknya lebih tinggi dari tabel, baris tombol yang memanjang, jadi kolom Custom
          tetap sampai bawah. */}
      <div role="rowgroup" className="flex grow flex-col">
        {rows.map((row) => (
          <div key={row.label} role="row" className={`${ROW} border-t border-line-strong`}>
            <div
              role="rowheader"
              className={`col-span-2 pt-3 pb-1 leading-6 text-muted sm:col-span-1 ${padX} ${rowY} ${LABEL_TINT}`}
            >
              {row.label}
            </div>
            {row.values.map((value, i) => (
              <div key={PACKAGES[i]} role="cell" className={`pb-3 leading-6 ${padX} ${rowY} ${i === 1 ? TINT : ""}`}>
                {value}
              </div>
            ))}
          </div>
        ))}

        {actions && (
          <div role="row" className={`${ROW} grow border-t border-line-strong`}>
            <div role="cell" className="max-sm:sr-only" />
            {PACKAGES.map((name, i) => (
              <div key={name} role="cell" className={`py-3 ${padX} ${actionY} ${i === 1 ? TINT : ""}`}>
                <a
                  href={getPackageWhatsAppUrl(service, name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${TABLE_BUTTON} ${TABLE_BUTTON_VARIANT[name]}`}
                >
                  Pilih {name}
                  <span className="sr-only">&nbsp;untuk {service.name}</span>
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
