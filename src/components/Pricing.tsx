import { Check, Lock } from "lucide-react";
import {
  CUSTOM_QUOTE_URL,
  customQuote,
  databaseAddOn,
  getWhatsAppUrl,
  plans,
  PRICING_NOTE,
} from "@/data/pricing";
import Reveal from "./Reveal";

/* Paket berjajar mulai lebar 900px (56.25rem); di bawahnya disusun ke bawah. Sudut kartu mengikuti
   sudut panel supaya latar dan garis paket Rekomendasi tidak keluar dari panel. */
const cardCorners =
  "max-[56.25rem]:first:rounded-t-[15px] max-[56.25rem]:last:rounded-b-[15px] min-[56.25rem]:first:rounded-l-[15px] min-[56.25rem]:last:rounded-r-[15px]";

function ExampleAddress({ address, recommended }: { address: string; recommended?: boolean }) {
  const dot = address.indexOf(".");
  // relative: teks sr-only (position absolute) tetap di dalam kolom ini. Tanpa itu, di Mode Geser teks
  // tersebut lepas dari layar Beranda setelah animasi Reveal selesai dan halaman ikut bisa digulir.
  return (
    <p
      className={`relative mt-3.5 flex h-10 items-center gap-2.5 rounded-full border bg-canvas px-4 ${
        recommended ? "border-accent-soft" : "border-line-strong"
      }`}
    >
      <Lock aria-hidden className="size-4 shrink-0 text-muted" />
      <span className="whitespace-nowrap">
        <span className="sr-only">Contoh alamat: </span>
        <span className="font-semibold">{address.slice(0, dot)}</span>
        <span className="text-muted">{address.slice(dot)}</span>
      </span>
    </p>
  );
}

export default function Pricing() {
  return (
    <section id="harga" aria-labelledby="pricing-heading" className="py-16 md:py-20">
      <div className="shell">
        <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <h2 id="pricing-heading" className="display display-section lg:col-span-7">
            Pilih Paket Sesuai Kebutuhan.
          </h2>
          <p className="lead lg:col-span-5 lg:col-start-8 lg:max-w-[27rem] lg:justify-self-end">{PRICING_NOTE}</p>
        </Reveal>

        <Reveal className="mt-4.5">
          {/* Tiap paket memakai subgrid enam baris (nama, keterangan, alamat, harga, isi, tombol),
              jadi baris yang sama selalu sejajar di semua paket walaupun panjang teksnya berbeda. */}
          <div className="grid divide-y divide-line rounded-2xl border border-line bg-(--plan-bg) min-[56.25rem]:grid-cols-3 min-[56.25rem]:divide-x min-[56.25rem]:divide-y-0">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`row-span-6 grid grid-rows-subgrid px-5 pt-5 pb-5.5 min-[56.25rem]:px-6 min-[56.25rem]:pt-4.5 ${cardCorners} ${
                  plan.recommended ? "bg-(--plan-recommended-bg) outline-2 -outline-offset-1 outline-accent" : ""
                }`}
              >
                <h3 className="text-[1.1875rem] leading-7 font-semibold tracking-[-0.02em] font-stretch-[110%]">
                  {plan.name}
                </h3>
                <p className="mt-px leading-6 text-muted">{plan.description}</p>

                <ExampleAddress address={plan.exampleAddress} recommended={plan.recommended} />

                {/* Harga mengecil di kartu sempit supaya label Rekomendasi tetap muat di sampingnya.
                    Container query dipasang di baris ini, bukan di kartu: container di kartu mematikan subgrid. */}
                <div className="@container mt-3.75 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <p className="text-[length:clamp(1.625rem,calc(22.4cqi-1.5rem),2.125rem)] leading-[1.15] font-semibold tracking-[-0.03em] font-stretch-[110%]">
                    {plan.price}
                  </p>
                  {plan.recommended && (
                    <span className="rounded-md bg-accent px-2 py-1 text-xs leading-5 font-semibold text-on-accent @min-[17rem]:text-sm">
                      Rekomendasi
                    </span>
                  )}
                </div>

                <ul className="mt-2.75 flex flex-col gap-2 min-[56.25rem]:gap-1.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-1.5 leading-6">
                      <Check aria-hidden strokeWidth={2.5} className="mt-1 -ml-0.5 size-5 shrink-0 text-accent-soft" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={getWhatsAppUrl(plan.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-4.75 flex min-h-[3.125rem] w-full items-center justify-center rounded-lg font-semibold transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] min-[56.25rem]:min-h-11.5 ${
                    plan.recommended
                      ? "bg-accent text-on-accent hover:bg-accent-strong"
                      : "border border-line-strong text-ink hover:border-line-hover hover:bg-overlay-soft"
                  }`}
                >
                  Tanya Paket Ini
                </a>
              </div>
            ))}
          </div>

          <div className="mt-5.5 grid gap-x-10 gap-y-4.5 min-[56.25rem]:mt-4.5 min-[56.25rem]:grid-cols-2">
            <div>
              <p className="leading-6 font-semibold">
                {databaseAddOn.title}, {databaseAddOn.price}
              </p>
              <p className="leading-[1.55] text-muted">{databaseAddOn.description}</p>
            </div>
            <div>
              <p className="leading-6 font-semibold">{customQuote.title}</p>
              <p className="leading-[1.55] text-muted">
                {customQuote.description}{" "}
                <a
                  href={CUSTOM_QUOTE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-0.5 font-semibold text-ink underline decoration-accent-soft decoration-2 underline-offset-[5px]"
                >
                  {customQuote.linkLabel}
                </a>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
