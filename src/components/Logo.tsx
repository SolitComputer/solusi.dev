import Image from "next/image";
import { LOGO, SITE } from "@/lib/constants";

/** Menampilkan logo resmi bila LOGO.src sudah diisi. Sebelum itu, memakai teks nama brand. */
export default function Logo() {
  if (LOGO.src) {
    return (
      <Image
        src={LOGO.src}
        alt={SITE.name}
        width={LOGO.width}
        height={LOGO.height}
        loading="eager"
        unoptimized={LOGO.src.endsWith(".svg")}
        className="h-9 w-auto"
      />
    );
  }

  return (
    <span className="text-lg leading-none font-bold tracking-[-0.02em] font-stretch-[118%] text-ink">
      SOLIT <span className="font-normal">COMPUTER</span>
    </span>
  );
}
