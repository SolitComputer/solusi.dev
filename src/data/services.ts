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
};

export const services: Service[] = [
  {
    id: "company-profile",
    title: "Website Profil Perusahaan",
    description:
      "Memperkenalkan usaha Anda secara profesional dan membangun kepercayaan. Cocok untuk CV, PT, kantor hukum, atau klinik.",
    icon: Building2,
  },
  {
    id: "information-system",
    title: "Sistem Informasi",
    description:
      "Mengelola data karyawan, inventaris, dan laporan. Cocok untuk sekolah, toko, dan kantor yang masih pakai spreadsheet.",
    icon: LayoutDashboard,
  },
  {
    id: "e-commerce",
    title: "Toko Online",
    description:
      "Katalog produk, keranjang belanja, dan pemesanan di satu tempat. Cocok untuk toko yang ingin jualan lewat website sendiri.",
    icon: ShoppingBag,
  },
  {
    id: "landing-page",
    title: "Landing Page",
    description:
      "Satu halaman untuk mempromosikan produk atau layanan, supaya pengunjung langsung menghubungi atau membeli.",
    icon: PanelsTopLeft,
  },
  {
    id: "web-app",
    title: "Aplikasi Web",
    description:
      "Dibuat khusus sesuai proses kerja Anda. Cocok untuk kebutuhan seperti pemesanan, penjadwalan, atau dashboard.",
    icon: AppWindow,
  },
];
