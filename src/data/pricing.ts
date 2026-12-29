import { CONTACT } from "@/lib/constants";

export type PricingPlan = {
  name: string;
  description: string;
  priceFrom: string;
  priceTo: string;
  features: string[];
  recommended?: boolean;
};

export const plans: PricingPlan[] = [
  {
    name: "Landing Page",
    description: "Satu halaman untuk promosi produk, jasa, atau acara.",
    priceFrom: "Rp1,5 juta",
    priceTo: "Rp5 juta",
    features: [
      "1 halaman promosi",
      "Nyaman dibuka di HP",
      "Tombol chat WhatsApp",
    ],
  },
  {
    name: "Company Profile",
    description: "Website lengkap untuk memperkenalkan usaha Anda.",
    priceFrom: "Rp3 juta",
    priceTo: "Rp10 juta",
    recommended: true,
    features: [
      "Halaman profil, layanan, dan kontak",
      "Galeri foto atau contoh pekerjaan",
      "Formulir pesan dari pengunjung",
    ],
  },
  {
    name: "Aplikasi Web",
    description: "Sistem khusus untuk mengelola pekerjaan sehari-hari.",
    priceFrom: "Rp10 juta",
    priceTo: "Rp40 juta",
    features: [
      "Login untuk admin dan karyawan",
      "Kelola data, stok, dan laporan",
      "Fitur dibuat sesuai kebutuhan",
    ],
  },
];

export function getWhatsAppUrl(planName: string): string {
  const message = `Halo SOLIT COMPUTER, saya ingin tanya tentang paket ${planName}.`;
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
