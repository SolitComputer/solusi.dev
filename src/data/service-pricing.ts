import { Building2, LayoutDashboard, PanelsTopLeft, ShoppingBag, type LucideIcon } from "lucide-react";
import { CONTACT } from "@/lib/constants";

/** Isi bagian Layanan dan Harga (#services). */

export const SERVICES_HEADING = "Layanan dan Harga.";

export const SERVICES_INTRO = "Pilih yang paling mirip dengan kebutuhan Anda, lalu lihat harganya.";

export const SERVICE_ACTIONS = {
  /** Tombol di setiap paket. */
  package: "Tanya Paket Ini",
  /** Tombol untuk layanan yang harganya ditanyakan dulu. */
  quote: "Tanya Harga",
};

export type PackagePrice = {
  /** Mis. "3 halaman". Tanpa label, harga tampil besar di bawah nama paket. */
  label?: string;
  amount: string;
};

export type ServicePackage = {
  name: string;
  prices: PackagePrice[];
  /** Keterangan paket, satu baris per item. */
  details: string[];
};

type ServiceBase = {
  id: string;
  title: string;
  /** Harga di baris layanan, tetap terlihat saat layanan ditutup. */
  priceLabel: string;
  description: string;
  icon: LucideIcon;
  /** Nama dasar file di public/services: [image]-sketsa-gelap/-sketsa-terang/-jadi.webp */
  image: string;
  /** Teks alt untuk gambar hasil jadi. */
  imageAlt: string;
};

/** Layanan dengan paket berharga pasti, atau layanan yang harganya ditanyakan dulu. */
export type ServiceOffer = ServiceBase & ({ packages: ServicePackage[] } | { quoteNote: string });

export const serviceOffers: ServiceOffer[] = [
  {
    id: "landing-page",
    title: "Landing Page",
    priceLabel: "Mulai Rp550 ribu",
    description: "Satu halaman untuk mempromosikan produk, jasa, atau acara Anda.",
    icon: PanelsTopLeft,
    image: "landing-page",
    imageAlt: "Contoh tampilan landing page promosi di laptop dan HP",
    packages: [
      {
        name: "Hemat",
        prices: [{ amount: "Rp550 ribu" }],
        details: ["Pilih dari template kami", "Subdomain, online 1 tahun", "1x revisi"],
      },
      {
        name: "Custom",
        prices: [{ amount: "Rp1,5 juta" }],
        details: ["Desain dibuat dari nol", "Domain .com, online 1 tahun", "3x revisi"],
      },
    ],
  },
  {
    id: "company-profile",
    title: "Website Profil Usaha",
    priceLabel: "Mulai Rp750 ribu",
    description: "Memperkenalkan usaha Anda. Cocok untuk CV, PT, atau klinik.",
    icon: Building2,
    image: "profil-perusahaan",
    imageAlt: "Contoh tampilan website profil usaha di laptop dan HP",
    packages: [
      {
        name: "Hemat",
        prices: [
          { label: "3 halaman", amount: "Rp750 ribu" },
          { label: "5 halaman", amount: "Rp950 ribu" },
        ],
        details: ["Template, subdomain, 1x revisi"],
      },
      {
        name: "Custom",
        prices: [
          { label: "3 halaman", amount: "Rp1,9 juta" },
          { label: "5 halaman", amount: "Rp2,3 juta" },
        ],
        details: ["Desain baru, .com, 3x revisi"],
      },
    ],
  },
  {
    id: "e-commerce",
    title: "Toko Online",
    priceLabel: "Tanya harga",
    description: "Katalog, keranjang belanja, dan pemesanan di satu tempat.",
    icon: ShoppingBag,
    image: "toko-online",
    imageAlt: "Contoh tampilan toko online di laptop dan HP",
    quoteNote: "Harga tergantung jumlah produk dan cara bayar.",
  },
  {
    id: "web-system",
    title: "Sistem dan Aplikasi Web",
    priceLabel: "Tanya harga",
    description: "Mengelola data karyawan, stok, laporan, atau pemesanan.",
    icon: LayoutDashboard,
    image: "sistem-informasi",
    imageAlt: "Contoh tampilan dashboard sistem informasi di laptop dan HP",
    quoteNote: "Harga dihitung setelah kebutuhannya jelas.",
  },
];

/** Baris kecil di bawah tombol di Beranda. Harganya ikut harga awal layanan pertama (Landing Page). */
export const HERO_NOTE = `${serviceOffers[0].priceLabel}. Nyaman dibuka di HP.`;

/** Keterangan di bawah daftar layanan. */
export const priceNotes = [
  { label: "Tambah halaman:", text: "Hemat Rp100 ribu, Custom Rp200 ribu." },
  { label: "Perpanjangan per tahun:", text: "Hemat Rp250 ribu, Custom Rp500 ribu." },
];

function whatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Contoh pesan: "Halo solusi.dev, saya ingin tanya Landing Page paket Hemat." */
export function getPackageWhatsAppUrl(service: ServiceOffer, servicePackage: ServicePackage): string {
  return whatsAppUrl(`Halo solusi.dev, saya ingin tanya ${service.title} paket ${servicePackage.name}.`);
}

/** Contoh pesan: "Halo solusi.dev, saya ingin tanya harga Toko Online." */
export function getQuoteWhatsAppUrl(service: ServiceOffer): string {
  return whatsAppUrl(`Halo solusi.dev, saya ingin tanya harga ${service.title}.`);
}
