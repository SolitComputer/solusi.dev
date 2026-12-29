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
  name: "SOLIT COMPUTER",
  title: "SOLIT COMPUTER | Jasa Pembuatan Website & Sistem Digital",
  tagline: "Wujudkan Ide Anda Jadi Website dan Sistem Digital yang Profesional.",
  description:
    "SOLIT COMPUTER membantu pelaku usaha, sekolah, dan organisasi membuat website, sistem informasi, dan aplikasi web yang sesuai kebutuhan.",
  // Isi NEXT_PUBLIC_SITE_URL di .env.local atau di server dengan domain asli.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const CONTACT = {
  // PLACEHOLDER: format internasional tanpa tanda + dan tanpa spasi.
  whatsappNumber: "6280000000000",
  // PLACEHOLDER: teks nomor yang tampil di footer.
  whatsappDisplay: "+62 800 0000 0000",
  // PLACEHOLDER
  email: "hello@example.com",
  // PLACEHOLDER
  address: "Your office address",
} as const;

// PLACEHOLDER: ganti dengan URL akun resmi.
export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "TikTok", href: "https://www.tiktok.com/" },
] as const;

export const PAGES = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  { label: "Portofolio", href: "/portofolio" },
  { label: "Tentang", href: "/tentang" },
  { label: "Kontak", href: "/kontak" },
] as const;

export type PagePath = (typeof PAGES)[number]["href"];

const INQUIRY_MESSAGE = "Halo SOLIT COMPUTER, saya ingin konsultasi tentang pembuatan website/sistem.";

export const WHATSAPP_URL = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(INQUIRY_MESSAGE)}`;

export const EMAIL_URL = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Konsultasi project")}`;
