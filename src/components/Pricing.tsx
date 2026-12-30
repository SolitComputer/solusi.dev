import { Check } from "lucide-react";
import { addOns, plans, getWhatsAppUrl, PRICING_NOTE } from "@/data/pricing";
import Reveal from "./Reveal";

export default function Pricing() {
  return (
    <section id="harga" aria-labelledby="pricing-heading" className="py-16 md:py-20">
      <div className="shell">
        <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <h2 id="pricing-heading" className="display display-section lg:col-span-7">
            Pilih Paket Sesuai Kebutuhan.
          </h2>
          <p className="lead lg:col-span-4 lg:col-start-9">{PRICING_NOTE}</p>
        </Reveal>

        <Reveal className="mt-10 md:mt-6">
          <div className="grid divide-y divide-line rounded-2xl border border-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {plans.map((plan) => (
              <div key={plan.name} className={`flex flex-col px-6 py-8 md:px-7 md:pt-5 md:pb-6 ${plan.recommended ? "border-l-[3px] border-l-accent md:border-l-0" : ""}`}>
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
                <p className="mt-2 leading-relaxed text-muted md:mt-1 md:text-[0.9375rem] md:leading-[1.55] md:text-pretty">
                  {plan.description}
                </p>

                <div className="mt-6 md:mt-3.5">
                  <p className="text-sm text-muted">Mulai dari</p>
                  <p className="mt-1 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em] font-stretch-[110%]">
                    {plan.price}
                  </p>
                </div>

                {plan.features.length > 0 && (
                  <ul className="mt-6 flex flex-col gap-3 md:mt-2.5 md:gap-1 md:text-[0.9375rem] md:leading-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-soft" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto pt-8 md:pt-4">
                  <a
                    href={getWhatsAppUrl(plan.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex min-h-13 w-full items-center justify-center rounded-lg font-semibold md:min-h-11 transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] ${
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

          {addOns.length > 0 && (
            <p className="mt-4 text-[0.9375rem] text-muted">
              Tambahan:{" "}
              {addOns.map((addOn, index) => (
                <span key={addOn.name}>
                  {index > 0 && ", "}
                  <span className="text-ink">{addOn.name}</span>{" "}
                  <span className="font-semibold text-ink">{addOn.price}</span>
                </span>
              ))}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
