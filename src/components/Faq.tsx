import { Plus } from "lucide-react";
import { faqItems } from "@/data/faq";
import Reveal from "./Reveal";

/** Tanya jawab memakai <details>, jadi tetap bisa dibuka tanpa JavaScript dan isinya terbaca Google. */
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="border-b border-line py-16 md:py-20">
      <Reveal className="shell grid gap-8 lg:grid-cols-12">
        <h2 id="faq-heading" className="display display-section lg:col-span-4">
          Pertanyaan yang Sering Diajukan.
        </h2>

        <div className="border-b border-line lg:col-span-8">
          {faqItems.map((item) => (
            <details key={item.question} className="group border-t border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[1.1875rem] leading-snug font-semibold tracking-[-0.02em] font-stretch-[110%]">
                  {item.question}
                </h3>
                <Plus
                  aria-hidden
                  className="size-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                />
              </summary>
              <p className="max-w-[46rem] pb-6 leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
