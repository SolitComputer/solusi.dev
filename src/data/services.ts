import {
  AppWindow,
  Building2,
  LayoutDashboard,
  PanelsTopLeft,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

export type ServiceId = "company-profile" | "information-system" | "e-commerce" | "landing-page" | "web-app";

export type Service = {
  id: ServiceId;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Nama dasar file di public/services: [image]-sketsa-gelap/-sketsa-terang/-jadi.webp */
  image: string;
  /** Teks alt untuk gambar hasil jadi. */
  imageAlt: string;
};

export const services: Service[] = [
  {
    id: "company-profile",
    title: "Website Profil Perusahaan",
    description:
      "Memperkenalkan usaha Anda secara profesional dan membangun kepercayaan. Cocok untuk CV, PT, kantor hukum, atau klinik.",
    icon: Building2,
    image: "profil-perusahaan",
    imageAlt: "Contoh tampilan website profil perusahaan di laptop dan HP",
  },
  {
    id: "information-system",
    title: "Sistem Informasi",
    description:
      "Mengelola data karyawan, inventaris, dan laporan. Cocok untuk sekolah, toko, dan kantor yang masih pakai spreadsheet.",
    icon: LayoutDashboard,
    image: "sistem-informasi",
    imageAlt: "Contoh tampilan dashboard sistem informasi di laptop dan HP",
  },
  {
    id: "e-commerce",
    title: "Toko Online",
    description:
      "Katalog produk, keranjang belanja, dan pemesanan di satu tempat. Cocok untuk toko yang ingin jualan lewat website sendiri.",
    icon: ShoppingBag,
    image: "toko-online",
    imageAlt: "Contoh tampilan toko online di laptop dan HP",
  },
  {
    id: "landing-page",
    title: "Landing Page",
    description:
      "Satu halaman untuk mempromosikan produk atau layanan, supaya pengunjung langsung menghubungi atau membeli.",
    icon: PanelsTopLeft,
    image: "landing-page",
    imageAlt: "Contoh tampilan landing page promosi di laptop dan HP",
  },
  {
    id: "web-app",
    title: "Aplikasi Web",
    description:
      "Dibuat khusus sesuai proses kerja Anda. Cocok untuk kebutuhan seperti pemesanan, penjadwalan, atau dashboard.",
    icon: AppWindow,
    image: "aplikasi-web",
    imageAlt: "Contoh tampilan aplikasi web penjadwalan di laptop dan HP",
  },
];
