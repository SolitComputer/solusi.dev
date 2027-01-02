import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import ButtonLink from "@/components/ButtonLink";
import CompareTable, { TABLE_BUTTON, TABLE_BUTTON_VARIANT } from "@/components/CompareTable";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import {
  generalTerms,
  getPackageWhatsAppUrl,
  getService,
  getStartingPrice,
  getWeddingWhatsAppUrl,
  PACKAGES,
  services,
  TERMS,
  weddingInvitation,
} from "@/data/service-pricing";
import { SITE } from "@/lib/constants";
import { serviceBreadcrumbJsonLd, serviceJsonLd } from "@/lib/structured-data";

export const instant = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/layanan/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  const title = service.seo.title;
  const description = `${service.seo.description} Paket Hemat ${service.price[0]}, Custom mulai ${service.price[1]}.`;
  const url = `/layanan/${service.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: SITE.name, locale: "id_ID", title, description, url, images: [OG_IMAGE] },
  };
}

/**
 * Gambar pratinjau link: sama dengan halaman utama (app/opengraph-image.png). Harus ditulis di sini,
 * karena openGraph milik halaman ini menggantikan seluruh openGraph dari layout, termasuk gambarnya.
 */
const OG_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Soldev, sketsa berubah menjadi aplikasi web yang sudah jadi",
};

/** Kotak tabel: sama dengan kotak perbandingan di halaman utama. */
const BOX = "overflow-hidden rounded-xl border border-line-strong bg-(--service-card-bg)";

const H2 = "text-2xl font-semibold tracking-[-0.025em] font-stretch-[110%]";

const BACK_LABEL = "Kembali ke Layanan";

/** Judul bagian di kiri (mulai 1024px), isinya di kanan. Di layar lebih kecil judul di atas isi. */
function Section({
  id,
  title,
  aside,
  hideChat = false,
  children,
}: {
  id: string;
  title: string;
  aside?: ReactNode;
  /** Bagian ini berisi tombol WhatsApp: tombol chat melayang disembunyikan di sini (ChatButton). */
  hideChat?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      data-hide-chat={hideChat || undefined}
      className="mt-14 grid gap-5 md:mt-20 lg:grid-cols-12 lg:gap-8"
    >
      <div className="lg:col-span-3">
        <h2 id={`${id}-heading`} className={H2}>
          {title}
        </h2>
        {aside}
      </div>
      <div className="min-w-0 lg:col-span-9">{children}</div>
    </section>
  );
}

export default async function ServicePage({ params }: PageProps<"/layanan/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const hasWedding = service.slug === weddingInvitation.serviceSlug;

  return (
    <>
      <JsonLd data={[serviceJsonLd(service), serviceBreadcrumbJsonLd(service)]} />
      <article className="shell pt-24 pb-16 md:pt-28 md:pb-24">
        <ButtonLink href="/#services" variant="secondary" size="compact">
          <ArrowLeft aria-hidden className="size-4" />
          {BACK_LABEL}
        </ButtonLink>

        <header className="mt-8 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <p className="text-lg font-semibold text-accent-soft">{getStartingPrice(service)}</p>
            <h1 className="display mt-3 text-[clamp(2.25rem,5vw,4rem)]">{service.name}</h1>
          </div>
          <p className="lead lg:col-span-5">{service.intro}</p>
        </header>

        <Section id="paket" title="Isi paket" hideChat>
          <CompareTable
            service={service}
            rows={service.details}
            label={`Isi paket ${service.name}`}
            showBasis
            actions
            className={BOX}
          />
          {service.notes.map((note) => (
            <p key={note} className="mt-4 leading-relaxed text-muted">
              {note}
            </p>
          ))}
        </Section>

        <Section id="biaya-tambahan" title="Biaya tambahan">
          <CompareTable
            service={service}
            rows={service.extras}
            label={`Biaya tambahan ${service.name}`}
            head="names"
            className={BOX}
          />
          {service.extraNote && (
            <div className="mt-6 max-w-[46rem]">
              <h3 className="font-semibold">{service.extraNote.title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted">{service.extraNote.text}</p>
            </div>
          )}
        </Section>

        {hasWedding && (
          <Section
            id={weddingInvitation.anchor}
            title={weddingInvitation.name}
            aside={<p className="mt-2 text-muted">{weddingInvitation.activePeriod}</p>}
            hideChat
          >
            <div role="table" aria-label={`Harga ${weddingInvitation.name}`} className={BOX}>
              <div role="row" className="relative grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_9rem_9rem]">
                <div role="columnheader" className="px-4 py-3 font-semibold max-sm:col-span-2">
                  Pilihan
                </div>
                <div role="columnheader" className="px-4 py-3 font-semibold max-sm:sr-only">
                  Harga
                </div>
                <div role="columnheader" className="sr-only">
                  Pesan
                </div>
              </div>
              {weddingInvitation.options.map((option) => (
                <div
                  key={option.name}
                  role="row"
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center border-t border-line-strong sm:grid-cols-[minmax(0,1fr)_9rem_9rem]"
                >
                  <div role="cell" className="px-4 pt-3 leading-6 max-sm:col-span-2 sm:py-3">
                    {option.label}
                  </div>
                  <div role="cell" className="px-4 py-3 text-lg font-semibold tracking-[-0.02em]">
                    {option.price}
                  </div>
                  <div role="cell" className="px-4 py-3">
                    <a
                      href={getWeddingWhatsAppUrl(option.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`min-w-24 ${TABLE_BUTTON} ${TABLE_BUTTON_VARIANT.Hemat}`}
                    >
                      Pilih<span className="sr-only">&nbsp;{option.label}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        <Section id="persiapan" title="Yang perlu disiapkan">
          <ul className="border-b border-line">
            {service.requirements.map((item) => (
              <li key={item} className="border-t border-line py-3.5 leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="istilah" title="Arti istilah">
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {service.terms.map((key) => (
              <div key={key} className="border-t border-line py-3.5">
                <dt className="font-semibold">{TERMS[key].term}</dt>
                <dd className="mt-1 leading-relaxed text-muted">{TERMS[key].meaning}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="ketentuan" title="Ketentuan umum">
          <ol className="border-b border-line">
            {generalTerms.map((term, index) => (
              <li key={term.title} className="grid grid-cols-[2rem_minmax(0,1fr)] border-t border-line py-3.5 leading-relaxed">
                <span className="text-muted">{index + 1}.</span>
                <p>
                  <span className="font-semibold">{term.title}:</span> {term.text}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <section
          aria-labelledby="pilih-heading"
          data-hide-chat
          className={`mt-14 p-6 md:mt-20 md:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10 ${BOX}`}
        >
          <div>
            <h2 id="pilih-heading" className={H2}>
              Sudah cocok dengan salah satu paket?
            </h2>
            <p className="mt-2 leading-relaxed text-muted">
              Kedua tombol membuka WhatsApp dengan pesan yang sudah berisi nama layanan dan paketnya.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:flex lg:mt-0 lg:shrink-0">
            {PACKAGES.map((name) => (
              <ButtonLink
                key={name}
                href={getPackageWhatsAppUrl(service, name)}
                variant={name === "Custom" ? "primary" : "secondary"}
              >
                Pilih {name}
                <span className="sr-only">&nbsp;untuk {service.name}</span>
              </ButtonLink>
            ))}
          </div>
        </section>

        <ButtonLink href="/#services" variant="secondary" size="compact" className="mt-10">
          <ArrowLeft aria-hidden className="size-4" />
          {BACK_LABEL}
        </ButtonLink>
      </article>
      <Footer />
    </>
  );
}
