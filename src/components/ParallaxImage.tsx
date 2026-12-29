"use client";

import { m, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

type ParallaxImageProps = {
  src: string;
  alt: string;
  sizes: string;
};

export default function ParallaxImage({ src, alt, sizes }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-2.5%", "2.5%"]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <m.div style={{ y }} className="absolute -inset-y-[3%] inset-x-0 motion-reduce:!transform-none">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover object-left-top transition-transform duration-700 ease-out-soft group-hover:scale-[1.025] motion-reduce:transition-none"
        />
      </m.div>
    </div>
  );
}
