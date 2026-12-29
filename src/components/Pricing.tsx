import { Check } from "lucide-react";
import { plans, getWhatsAppUrl } from "@/data/pricing";
import Reveal from "./Reveal";

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="py-16 md:py-20">
      <div className="shell">
        <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <h2 id="pricing-heading" className="display display-section lg:col-span-7">
            Pilih Paket Sesuai Kebutuhan.
          </h2>
          <p className="lead lg:col-span-4 lg:col-start-9">
            Harga akhir menyesuaikan jumlah halaman dan fitur yang Anda butuhkan.
          </p>
        </Reveal>

        <Reveal className="mt-10 md:mt-14">
          <div className="grid divide-y divide-line rounded-2xl border border-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {plans.map((plan) => (
              <div key={plan.name} className={`flex flex-col px-6 py-8 md:px-7 lg:px-8 ${plan.recommended ? "border-l-[3px] border-l-accent md:border-l-0" : ""}`}>
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] font-stretch-[110%]">
                    {plan.name}
                  </h3>
                  {plan.recommended && (
                    <span className="rounded-full bg-accent/15 px-3 py-0.5 text-sm font-semibold text-accent-soft">
                      Rekomendasi
                    </span>
                  )}
                </div>
                <p className="mt-2 leading-relaxed text-muted">{plan.description}</p>

                <div className="mt-6">
                  <p className="text-sm text-muted">Mulai dari</p>
                  <p className="mt-1 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em] font-stretch-[110%]">
                    {plan.priceFrom}
                  </p>
                  <p className="mt-1 text-sm text-muted">sampai {plan.priceTo}</p>
                </div>

                <ul className="mt-6 flex flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-soft" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <a
                    href={getWhatsAppUrl(plan.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex min-h-13 w-full items-center justify-center rounded-lg font-semibold transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] ${
                      plan.recommended
                        ? "bg-accent text-on-accent hover:bg-accent-strong"
                        : "border border-line-strong text-ink hover:border-line-hover hover:bg-overlay-soft"
                    }`}
                  >
                    Tanya Paket Ini
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
