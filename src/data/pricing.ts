import { CONTACT } from "@/lib/constants";

export type PricingPlan = {
  name: string;
  description: string;
  /** Contoh alamat web, hanya tampilan (bukan link). Bagian sebelum titik pertama ditulis tebal. */
  exampleAddress: string;
  price: string;
  features: string[];
  recommended?: boolean;
};

export const PRICING_NOTE = "Harga bisa bertambah kalau ada fitur tambahan. Kami beri tahu dulu sebelum mulai.";

export const plans: PricingPlan[] = [
  {
    name: "Website Saja",
    description: "Anda sudah punya domain sendiri.",
    exampleAddress: "domain-anda.com",
    price: "Rp450 ribu",
    features: ["Dipasang ke domain Anda", "Nyaman dibuka di HP", "Tombol chat WhatsApp"],
  },
  {
    name: "Website + Subdomain",
    description: "Alamat web langsung dari kami.",
    exampleAddress: "namausaha.solusi.dev",
    price: "Rp700 ribu",
    features: ["Subdomain kami siapkan", "Nyaman dibuka di HP", "Tombol chat WhatsApp"],
  },
  {
    name: "Website + Domain",
    description: "Alamat web atas nama usaha Anda.",
    exampleAddress: "namausaha.com",
    price: "Rp1,2 juta",
    recommended: true,
    features: ["Domain .com atau .id kami daftarkan", "Nyaman dibuka di HP", "Tombol chat WhatsApp"],
  },
];

/** Keterangan di bawah paket. */
export const databaseAddOn = {
  title: "Tambah database",
  price: "Rp300 ribu",
  description: "Untuk menyimpan data, misalnya pesanan atau daftar produk.",
};

export const customQuote = {
  title: "Butuh toko online atau sistem?",
  description: "Harganya menyesuaikan kebutuhan.",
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
