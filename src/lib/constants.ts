/**
 * Semua data brand yang perlu diganti ada di file ini.
 * Nilai bertanda PLACEHOLDER wajib diganti sebelum website dipublikasikan.
 */

type LogoConfig = {
  /** Path di folder public, contoh: "/brand/logo.svg". null = pakai teks sementara. */
  src: string | null;
  /** Ukuran asli file logo dalam piksel, supaya proporsinya tidak berubah. */
  width: number;
  height: number;
};

// PLACEHOLDER: taruh logo resmi di public/brand, lalu isi src, width, dan height.
export const LOGO: LogoConfig = {
  src: null,
  width: 220,
  height: 40,
};

export const SITE = {
  name: "Soldev",
  /** Nama lain brand, dipakai di data terstruktur untuk Google (structured-data.ts). */
  alternateNames: ["Solution Developer", "solusi.dev"],
  title: "Soldev | Jasa Pembuatan Website Depok & Sistem Digital",
  tagline: "Wujudkan Ide Anda Jadi Website dan Sistem Digital yang Profesional.",
  description:
    "Soldev, jasa pembuatan website di Depok untuk usaha, sekolah, dan organisasi. Landing page, toko online, hingga sistem informasi, dengan harga yang jelas.",
  // Isi NEXT_PUBLIC_SITE_URL di .env.local atau di server dengan domain asli.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, ""),
} as const;

/** Bagian-bagian alamat, dipakai di data terstruktur. Teks lengkapnya ada di CONTACT.address. */
export const ADDRESS = {
  street: "Kav. Adikarya No. 77, Rangkapan Jaya, Kec. Pancoran Mas",
  city: "Kota Depok",
  province: "Jawa Barat",
  postalCode: "16435",
} as const;

export const CONTACT = {
  // Format internasional tanpa tanda + dan tanpa spasi, untuk link wa.me.
  whatsappNumber: "6285286674331",
  // Teks nomor yang tampil di halaman.
  whatsappDisplay: "+62 852-8667-4331",
  email: "programmer.solit03@gmail.com",
  address: `${ADDRESS.street}, ${ADDRESS.city}, ${ADDRESS.province} ${ADDRESS.postalCode}`,
} as const;

// Akun resmi. Tambahkan baris baru di sini bila ada akun lain.
export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/solusi.dev" },
] as const;

export const NAV_LINKS = [
  { label: "Beranda", href: "/#home" },
  { label: "Layanan", href: "/#services" },
  { label: "Portofolio", href: "/#portfolio" },
  { label: "Tentang", href: "/#about" },
  { label: "Kontak", href: "/#contact" },
] as const;

const INQUIRY_MESSAGE = "Halo Soldev, saya ingin konsultasi tentang pembuatan website/sistem.";

export const WHATSAPP_URL = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(INQUIRY_MESSAGE)}`;

export const EMAIL_URL = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Konsultasi project")}`;
