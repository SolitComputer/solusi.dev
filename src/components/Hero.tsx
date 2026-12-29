import { getImageProps } from "next/image";
import { SITE } from "@/lib/constants";
import ButtonLink from "./ButtonLink";
import HeroStage from "./HeroStage";

type HeroImageProps = {
  variant: "wireframe" | "finished";
  alt: string;
};

function HeroImage({ variant, alt }: HeroImageProps) {
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    src: `/hero/desktop-${variant}.webp`,
    alt,
    width: 2880,
    height: 1600,
    sizes: "(min-width: 82rem) 77rem, 94vw",
  });
  const {
    props: { srcSet: mobileSrcSet, ...imageProps },
  } = getImageProps({
    src: `/hero/mobile-${variant}.webp`,
    alt,
    width: 1560,
    height: 1960,
    sizes: "96vw",
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <picture>
      <source media="(min-width: 48rem)" srcSet={desktopSrcSet} sizes="(min-width: 82rem) 77rem, 94vw" />
      <img {...imageProps} alt={alt} srcSet={mobileSrcSet} className="h-full w-full select-none" draggable={false} />
    </picture>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-22 pb-12 md:pt-28 md:pb-16">
      <div
        aria-hidden
        className="absolute inset-x-0 top-[14rem] h-[36rem] bg-[radial-gradient(50%_50%_at_62%_50%,color-mix(in_oklab,var(--color-accent)_34%,transparent),transparent)]"
      />
      <div
        aria-hidden
        className="drafting-grid absolute inset-0 text-grid-line [mask-image:linear-gradient(to_bottom,transparent_18%,black_55%,transparent)]"
      />

      <div className="shell relative">
        <h1 className="display text-[clamp(2rem,4.2vw,3.5rem)]">{SITE.tagline}</h1>

        <div className="mt-5 flex flex-col gap-6 md:mt-7 lg:flex-row lg:items-end lg:justify-between">
          <p className="lead max-w-[36rem]">
            Dari website yang menarik sampai sistem digital yang andal, kami membantu usaha Anda tampil
            profesional dan bekerja lebih efisien.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#contact">Mulai Project</ButtonLink>
            <ButtonLink href="/#portfolio" variant="secondary">
              Lihat Contoh Karya
            </ButtonLink>
          </div>
        </div>
      </div>

      <HeroStage
        wireframe={<HeroImage variant="wireframe" alt="" />}
        finished={
          <HeroImage
            variant="finished"
            alt="Antarmuka konsep: dashboard pesanan untuk roastery kopi dan tampilan toko online di HP"
          />
        }
      />
    </section>
  );
}
