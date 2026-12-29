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
      "Website yang memperkenalkan usaha Anda secara profesional, menampilkan layanan, dan membangun kepercayaan calon pelanggan. Cocok untuk CV, PT, kantor hukum, atau klinik.",
    icon: Building2,
  },
  {
    id: "information-system",
    title: "Sistem Informasi",
    description:
      "Sistem untuk mengelola operasional bisnis: data karyawan, inventaris, administrasi, atau laporan. Cocok untuk sekolah, toko, dan kantor yang masih pakai spreadsheet.",
    icon: LayoutDashboard,
  },
  {
    id: "e-commerce",
    title: "Toko Online",
    description:
      "Website jualan lengkap dengan katalog produk, keranjang belanja, dan kelola pesanan. Cocok untuk UMKM, roastery, atau toko yang ingin jualan lewat website sendiri.",
    icon: ShoppingBag,
  },
  {
    id: "landing-page",
    title: "Landing Page",
    description:
      "Halaman khusus untuk mempromosikan produk, layanan, atau kampanye tertentu. Landing page dirancang supaya pengunjung langsung menghubungi atau membeli.",
    icon: PanelsTopLeft,
  },
  {
    id: "web-app",
    title: "Aplikasi Web",
    description:
      "Aplikasi berbasis web yang dibuat khusus sesuai proses kerja Anda. Cocok untuk bisnis yang butuh fitur di luar website biasa, misalnya pemesanan, penjadwalan, atau dashboard.",
    icon: AppWindow,
  },
];
