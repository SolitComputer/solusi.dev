import { getImageProps } from "next/image";
import { HERO_NOTE } from "@/data/service-pricing";
import { SITE } from "@/lib/constants";
import HeroActions from "./HeroActions";
import HeroStage from "./HeroStage";

const DESKTOP_SIZES = "(min-width: 82rem) 44rem, (min-width: 64rem) 55vw, 94vw";
const MOBILE_SIZES = "96vw";

function HeroWireframe() {
  const { props: { srcSet: darkDeskSrc } } = getImageProps({
    src: "/hero/desktop-sketsa-gelap.webp",
    alt: "",
    width: 2000,
    height: 1560,
    sizes: DESKTOP_SIZES,
  });
  const { props: { srcSet: lightDeskSrc } } = getImageProps({
    src: "/hero/desktop-sketsa-terang.webp",
    alt: "",
    width: 2000,
    height: 1560,
    sizes: DESKTOP_SIZES,
  });
  const { props: { srcSet: darkMobSrc, ...darkMobRest } } = getImageProps({
    src: "/hero/mobile-sketsa-gelap.webp",
    alt: "",
    width: 1560,
    height: 1960,
    sizes: MOBILE_SIZES,
    loading: "eager",
    fetchPriority: "high",
  });
  const { props: { srcSet: lightMobSrc, ...lightMobRest } } = getImageProps({
    src: "/hero/mobile-sketsa-terang.webp",
    alt: "",
    width: 1560,
    height: 1960,
    sizes: MOBILE_SIZES,
    loading: "lazy",
  });

  return (
    <>
      <picture className="wireframe-dark">
        <source media="(min-width: 48rem)" srcSet={darkDeskSrc} sizes={DESKTOP_SIZES} />
        <img {...darkMobRest} alt="" srcSet={darkMobSrc} className="h-full w-full select-none" draggable={false} />
      </picture>
      <picture className="wireframe-light">
        <source media="(min-width: 48rem)" srcSet={lightDeskSrc} sizes={DESKTOP_SIZES} />
        <img {...lightMobRest} alt="" srcSet={lightMobSrc} className="h-full w-full select-none" draggable={false} />
      </picture>
    </>
  );
}

function HeroFinished() {
  const { props: { srcSet: deskSrc } } = getImageProps({
    src: "/hero/desktop-jadi.webp",
    alt: "Antarmuka konsep: dashboard pesanan untuk roastery kopi dan tampilan toko online di HP",
    width: 2000,
    height: 1560,
    sizes: DESKTOP_SIZES,
  });
  const { props: { srcSet: mobSrc, ...mobRest } } = getImageProps({
    src: "/hero/mobile-jadi.webp",
    alt: "Antarmuka konsep: dashboard pesanan untuk roastery kopi dan tampilan toko online di HP",
    width: 1560,
    height: 1960,
    sizes: MOBILE_SIZES,
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <picture>
      <source media="(min-width: 48rem)" srcSet={deskSrc} sizes={DESKTOP_SIZES} />
      <img
        {...mobRest}
        alt="Antarmuka konsep: dashboard pesanan untuk roastery kopi dan tampilan toko online di HP"
        srcSet={mobSrc}
        className="h-full w-full select-none"
        draggable={false}
      />
    </picture>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(60%_45%_at_55%_50%,color-mix(in_oklab,var(--color-accent)_18%,transparent),transparent)]"
      />
      <div
        aria-hidden
        className="drafting-grid absolute inset-0 text-grid-line [mask-image:linear-gradient(to_bottom,transparent_10%,black_50%,transparent_95%)]"
      />

      {/* Mode Scroll: navbar melayang di atas hero, jadi jarak atas = tinggi navbar + ruang kosong. Di
          layar pendek hero memanjang ke bawah dan isinya tidak naik ke belakang navbar. Mode Geser
          tidak perlu, karena layarnya sudah mulai di bawah navbar. lg: garis geser menjulur 1,25rem
          di atas gambar, jadi ruangnya lebih besar. */}
      <div className="shell relative grid min-h-[calc(100dvh-var(--navbar-height))] items-center gap-6 py-8 in-[.home-panels:not(.slide)]:pt-[calc(var(--navbar-height)+1.5rem)] md:in-[.home-panels:not(.slide)]:pt-[calc(var(--navbar-height)+2rem)] lg:grid-cols-[1fr_1.2fr] lg:gap-10 lg:py-11 lg:in-[.home-panels:not(.slide)]:pt-[calc(var(--navbar-height)+2.75rem)]">
        <div>
          <p className="mb-3 text-sm font-semibold text-accent-soft">Jasa Pembuatan Website di Depok</p>
          <h1 className="display text-[2.0625rem] md:text-[clamp(2.25rem,3.5vw,3.25rem)]">{SITE.tagline}</h1>
          <p className="lead mt-4 max-w-[30rem] lg:mt-5">
            Dari website sampai sistem digital, kami membantu usaha Anda tampil profesional dan bekerja
            lebih efisien.
          </p>
          <HeroActions />
          <p className="mt-4 text-sm text-muted">{HERO_NOTE}</p>
        </div>

        <HeroStage wireframe={<HeroWireframe />} finished={<HeroFinished />} />
      </div>
    </section>
  );
}
