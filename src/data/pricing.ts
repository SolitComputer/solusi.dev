import { CONTACT } from "@/lib/constants";

export type PricingPlan = {
  name: string;
  description: string;
  /**
   * Contoh alamat, hanya tampilan (bukan link atau kolom isian).
   * web: alamat web, bagian sebelum titik pertama ditulis tebal. file: website diserahkan sebagai file.
   */
  address: { kind: "web" | "file"; text: string };
  price: string;
  /** Baris di bawah harga, misalnya biaya tahun berikutnya. */
  priceNote: string;
  features: string[];
  recommended?: boolean;
};

export const PRICING_NOTE = "Fitur tambahan ada biayanya, kami beri tahu dulu.";

export const plans: PricingPlan[] = [
  {
    name: "Landing Page",
    description: "Untuk promosi produk, jasa, atau acara.",
    address: { kind: "file", text: "File website, belum online" },
    price: "Rp450 ribu",
    priceNote: "Sekali bayar",
    features: ["1 halaman, nyaman di HP", "Tombol chat WhatsApp", "File diserahkan ke Anda", "1x revisi"],
  },
  {
    name: "Website Mini",
    description: "Untuk usaha yang baru mulai online.",
    address: { kind: "web", text: "namausaha.solusi.dev" },
    price: "Rp700 ribu",
    priceNote: "Tahun berikutnya Rp300 ribu",
    features: ["Sampai 3 halaman, nyaman di HP", "Tombol WhatsApp dan peta lokasi", "Subdomain, online 1 tahun", "2x revisi"],
  },
  {
    name: "Website Profil Usaha",
    description: "Untuk usaha yang ingin tampil resmi.",
    address: { kind: "web", text: "namausaha.com" },
    price: "Rp1,2 juta",
    priceNote: "Tahun berikutnya Rp500 ribu",
    recommended: true,
    features: [
      "Sampai 5 halaman, nyaman di HP",
      "WhatsApp, peta, dan formulir kontak",
      "Domain .com atau .id, online 1 tahun",
      "3x revisi",
    ],
  },
];

/** Tampil di bawah paket: "Tambahan: halaman Rp150 ribu, database Rp300 ribu." */
export const addOns = [
  { name: "halaman", price: "Rp150 ribu" },
  { name: "database", price: "Rp300 ribu" },
];

export const customQuote = {
  question: "Butuh toko online atau sistem?",
  linkLabel: "Tanya harga",
  message: "Halo solusi.dev, saya ingin tanya harga untuk toko online atau sistem.",
};

function whatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppUrl(planName: string): string {
  return whatsAppUrl(`Halo solusi.dev, saya ingin tanya tentang paket ${planName}.`);
}

export const CUSTOM_QUOTE_URL = whatsAppUrl(customQuote.message);
