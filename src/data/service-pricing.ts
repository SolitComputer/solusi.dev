import { Building2, LayoutDashboard, PanelsTopLeft, ShoppingBag, type LucideIcon } from "lucide-react";
import { CONTACT } from "@/lib/constants";

/** Isi bagian Layanan dan Harga (#services). */

export const SERVICES_HEADING = "Layanan dan Harga.";

export const SERVICES_INTRO = "Pilih yang paling mirip dengan kebutuhan Anda, lalu lihat harganya.";

export const SERVICE_ACTIONS = {
  /** Tombol di setiap pilihan paket. */
  package: "Tanya Paket Ini",
  /** Tombol untuk layanan yang harganya ditanyakan dulu. */
  quote: "Tanya Harga",
};

export type ServicePackage = {
  name: string;
  price: string;
  note: string;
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

/** Layanan dengan pilihan paket berharga pasti, atau layanan yang harganya ditanyakan dulu. */
export type ServiceOffer = ServiceBase & ({ packages: ServicePackage[] } | { quoteNote: string });

export const serviceOffers: ServiceOffer[] = [
  {
    id: "landing-page",
    title: "Landing Page",
    priceLabel: "Mulai Rp450 ribu",
    description: "Satu halaman untuk mempromosikan produk, jasa, atau acara Anda.",
    icon: PanelsTopLeft,
    image: "landing-page",
    imageAlt: "Contoh tampilan landing page promosi di laptop dan HP",
    packages: [
      { name: "1 halaman + file ZIP", price: "Rp450 ribu", note: "Belum dipasang ke internet." },
      { name: "1 halaman + subdomain", price: "Rp550 ribu", note: "Langsung online." },
    ],
  },
  {
    id: "company-profile",
    title: "Website Profil Usaha",
    priceLabel: "Mulai Rp700 ribu",
    description: "Memperkenalkan usaha Anda. Cocok untuk CV, PT, atau klinik.",
    icon: Building2,
    image: "profil-perusahaan",
    imageAlt: "Contoh tampilan website profil usaha di laptop dan HP",
    packages: [
      { name: "Sampai 3 halaman", price: "Rp700 ribu", note: "Subdomain, online 1 tahun." },
      { name: "Sampai 5 halaman", price: "Rp1,2 juta", note: ".com atau .id, online 1 tahun." },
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

/** Keterangan di bawah daftar layanan. */
export const priceNotes = [
  { label: "Tambahan:", text: "halaman Rp150 ribu, database Rp300 ribu." },
  { label: "Perpanjangan per tahun:", text: "subdomain Rp300 ribu, domain Rp500 ribu." },
];

function whatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Contoh pesan: "Halo solusi.dev, saya ingin tanya tentang Landing Page, paket 1 halaman + file ZIP (Rp450 ribu)." */
export function getPackageWhatsAppUrl(service: ServiceOffer, servicePackage: ServicePackage): string {
  return whatsAppUrl(
    `Halo solusi.dev, saya ingin tanya tentang ${service.title}, paket ${servicePackage.name} (${servicePackage.price}).`,
  );
}

/** Contoh pesan: "Halo solusi.dev, saya ingin tanya harga Toko Online." */
export function getQuoteWhatsAppUrl(service: ServiceOffer): string {
  return whatsAppUrl(`Halo solusi.dev, saya ingin tanya harga ${service.title}.`);
}
