"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "./Reveal";
import StageDrawing from "./StageDrawing";

const steps = [
  {
    number: "01",
    title: "Diskusi Awal",
    description: "Memahami usaha Anda, tujuannya, dan apa yang dibutuhkan.",
  },
  {
    number: "02",
    title: "Perencanaan & Desain",
    description: "Menyusun struktur, alur penggunaan, dan arah tampilan visual.",
  },
  {
    number: "03",
    title: "Pengembangan",
    description: "Membangun dan mengimplementasikan solusi dengan teknologi terkini.",
  },
  {
    number: "04",
    title: "Peluncuran & Pendampingan",
    description:
      "Meluncurkan project dan memberikan pendampingan setelahnya sesuai lingkup yang disepakati.",
  },
];

export default function WorkProcess() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 80%", "end 60%"] });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section aria-labelledby="process-heading" className="bg-surface py-16 md:py-24">
      <div className="shell">
        <Reveal>
          <h2 id="process-heading" className="display display-section">
            Dari Ide Jadi Kenyataan.
          </h2>
        </Reveal>

        <div ref={timelineRef} className="relative mt-12 lg:mt-16">
          {/* Garis vertikal untuk mobile dan tablet, horizontal untuk desktop. */}
          <div aria-hidden className="absolute top-2 bottom-0 left-[7px] w-0.5 bg-line lg:hidden">
            <m.div style={{ scaleY: progress }} className="h-full origin-top bg-accent-soft" />
          </div>
          <div aria-hidden className="absolute inset-x-0 top-[calc(10rem+7px)] hidden h-0.5 bg-line lg:block">
            <m.div style={{ scaleX: progress }} className="h-full origin-left bg-accent-soft" />
          </div>

          <ol className="grid gap-14 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, index) => (
              <li key={step.number} className="relative pl-10 lg:pl-0">
                <span
                  aria-hidden
                  className="absolute top-1.5 left-0 size-4 rounded-full border-2 border-accent-soft bg-surface lg:top-40"
                />
                <div className="max-w-[13rem] lg:flex lg:h-40 lg:max-w-none lg:items-start lg:pr-6">
                  <StageDrawing index={index} />
                </div>
                <div className="mt-6 lg:mt-12">
                  <h3 className="flex gap-3 text-[1.375rem] leading-tight font-semibold tracking-[-0.02em] font-stretch-[110%]">
                    <span className="font-normal text-accent-soft">{step.number}</span>
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[24rem] leading-relaxed text-muted">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
