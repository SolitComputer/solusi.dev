"use client";

import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { services } from "@/data/services";
import Reveal from "./Reveal";
import ServiceSchematic from "./ServiceSchematic";

export default function Services() {
  const [active, setActive] = useState(services[0]);

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-surface py-12 md:py-16">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <h2 id="services-heading" className="display display-section">
                Apa yang Kami Buat.
              </h2>
              <p className="lead mt-5 max-w-[28rem]">
                Solusi digital yang dirancang sesuai tujuan, kebutuhan usaha, dan kenyamanan pengguna Anda.
              </p>
            </Reveal>

            <div className="mt-12 hidden overflow-hidden rounded-xl border border-line bg-canvas p-4 lg:block">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={active.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <ServiceSchematic id={active.id} />
                </m.div>
              </AnimatePresence>
            </div>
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
                className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-line py-8 last:border-b md:gap-x-8 lg:py-10"
              >
                <Icon
                  aria-hidden
                  strokeWidth={1.5}
                  className={`mt-0.5 size-7 text-accent-soft transition-colors duration-300 md:size-8 ${
                    isActive ? "" : "lg:text-muted"
                  }`}
                />
                <div
                  className={`transition-transform duration-500 ease-out-soft motion-reduce:transform-none ${
                    isActive ? "lg:translate-x-2" : ""
                  }`}
                >
                  <h3 className="text-2xl leading-tight font-semibold tracking-[-0.025em] font-stretch-[110%] md:text-[1.75rem]">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-[32rem] leading-relaxed text-muted md:text-lg md:leading-relaxed">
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
