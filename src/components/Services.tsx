"use client";

import { useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { services } from "@/data/services";
import Reveal from "./Reveal";
import ServicePreview, { type ServicePreviewHandle } from "./ServicePreview";

/** Panel gambar hanya tampil mulai lebar ini (breakpoint lg). */
const DESKTOP_QUERY = "(min-width: 64rem)";

function subscribeDesktop(callback: () => void) {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export default function Services() {
  const [active, setActive] = useState(0);
  const previewRef = useRef<ServicePreviewHandle>(null);
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  );

  const select = (index: number) => {
    setActive(index);
    previewRef.current?.select(index);
  };

  const handlePointerMove = (index: number, event: PointerEvent) => {
    // Hanya gerakan kursor sungguhan. Saat halaman di-scroll di bawah kursor yang diam,
    // browser bisa mengirim pointermove tanpa perpindahan; itu tidak menghentikan putaran otomatis.
    if (event.pointerType === "touch" || (event.movementX === 0 && event.movementY === 0)) return;
    select(index);
  };

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-surface py-16 md:py-20 lg:py-5">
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

          <ServicePreview ref={previewRef} onAutoplayStep={setActive} className="hidden lg:mt-3 lg:block" />
        </div>

        <ul className="lg:col-span-7">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isActive = index === active;

            return (
              <li
                key={service.id}
                onPointerMove={(event) => handlePointerMove(index, event)}
                onPointerDown={() => select(index)}
                className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-line py-7 last:border-b md:gap-x-8 lg:py-[0.625rem]"
              >
                <Icon
                  aria-hidden
                  strokeWidth={1.5}
                  className={`mt-0.5 size-7 text-accent-soft transition-colors duration-300 md:size-8 lg:size-[1.625rem] ${
                    isActive ? "" : "lg:text-muted"
                  }`}
                />
                <div>
                  <h3 className="text-2xl leading-tight font-semibold tracking-[-0.025em] font-stretch-[110%] md:text-[1.75rem] lg:text-[1.1875rem]">
                    {isDesktop ? (
                      <button
                        type="button"
                        aria-controls="services-preview"
                        aria-current={isActive ? "true" : undefined}
                        onFocus={() => select(index)}
                        className="text-left"
                      >
                        {service.title}
                      </button>
                    ) : (
                      service.title
                    )}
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
