"use client";

import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { services } from "@/data/services";
import Reveal from "./Reveal";
import ServiceSchematic from "./ServiceSchematic";

export default function Services() {
  const [active, setActive] = useState(services[0]);

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-surface py-14 md:py-20 lg:py-5">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 id="services-heading" className="display display-section lg:text-[2.375rem]">
              Apa yang Kami Buat.
            </h2>
            <p className="lead mt-5 max-w-[28rem] lg:mt-2">
              Solusi digital yang dirancang sesuai tujuan, kebutuhan usaha, dan kenyamanan pengguna Anda.
            </p>
          </Reveal>

          <div className="mt-10 hidden overflow-hidden rounded-xl border border-line bg-canvas p-4 lg:mt-3 lg:block lg:h-[19.5rem]">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={active.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="h-full"
              >
                <ServiceSchematic id={active.id} />
              </m.div>
            </AnimatePresence>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {services.map((service) => {
            const Icon = service.icon;
            const isActive = service.id === active.id;

            return (
              <li
                key={service.id}
                onPointerEnter={() => setActive(service)}
                className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-line py-7 last:border-b md:gap-x-8 lg:py-[0.625rem]"
              >
                <Icon
                  aria-hidden
                  strokeWidth={1.5}
                  className={`mt-0.5 size-7 text-accent-soft transition-colors duration-300 md:size-8 lg:size-[1.625rem] ${
                    isActive ? "" : "lg:text-muted"
                  }`}
                />
                <div
                  className={`transition-transform duration-500 ease-out-soft motion-reduce:transform-none ${
                    isActive ? "lg:translate-x-2" : ""
                  }`}
                >
                  <h3 className="text-2xl leading-tight font-semibold tracking-[-0.025em] font-stretch-[110%] md:text-[1.75rem] lg:text-[1.1875rem]">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-[32rem] leading-relaxed text-muted md:text-lg md:leading-relaxed lg:mt-1 lg:text-base lg:leading-snug">
                    {service.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
