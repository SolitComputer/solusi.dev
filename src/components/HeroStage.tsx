"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import CompareStage, { type CompareStageHandle } from "./CompareStage";

type HeroStageProps = {
  wireframe: ReactNode;
  finished: ReactNode;
};

const START = 88;
const REST = 36;

export default function HeroStage({ wireframe, finished }: HeroStageProps) {
  const stageRef = useRef<CompareStageHandle>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (reduceMotion) {
      stage.set(REST);
      return;
    }
    stage.play({ from: START, to: REST, duration: 1.9, delay: 0.5 });
    return () => stage.stop();
  }, [reduceMotion]);

  return (
    <div className="relative -mr-5 md:mr-0">
      <CompareStage
        ref={stageRef}
        sketch={wireframe}
        finished={finished}
        label="Bandingkan sketsa dengan tampilan jadi"
        initial={START}
        className="relative aspect-[39/49] w-full md:aspect-[200/156]"
        lineClassName="-inset-y-5"
        handleClassName="size-10 md:size-12"
        iconClassName="size-4 md:size-5"
      />
      <p className="mt-4 text-sm text-muted lg:sr-only">
        Geser garis untuk membandingkan sketsa dan tampilan jadi. Antarmuka konsep dengan data contoh.
      </p>
    </div>
  );
}
