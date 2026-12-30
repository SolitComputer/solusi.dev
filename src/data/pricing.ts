import { CONTACT } from "@/lib/constants";

export type PricingPlan = {
  name: string;
  description: string;
  price: string;
  /** Isi paket. Kosong sampai data jumlah halaman, hosting, dan perpanjangan tersedia. */
  features: string[];
  recommended?: boolean;
};

export type PricingAddOn = {
  name: string;
  price: string;
};

export const PRICING_NOTE = "Harga bisa bertambah kalau ada fitur tambahan. Kami beri tahu dulu sebelum mulai.";

export const plans: PricingPlan[] = [
  {
    name: "Website Saja",
    description: "Untuk Anda yang sudah punya domain sendiri.",
    price: "Rp450 ribu",
    features: [],
  },
  {
    name: "Website + Subdomain",
    description: "Sudah dapat alamat web, tanpa perlu beli domain.",
    price: "Rp700 ribu",
    features: [],
  },
  {
    name: "Website + Domain Sendiri",
    description: "Pakai nama usaha Anda sendiri, .com atau .id.",
    price: "Rp1,2 juta",
    recommended: true,
    features: [],
  },
];

/** Tambahan yang tampil di bawah paket. */
export const addOns: PricingAddOn[] = [{ name: "Database", price: "Rp300 ribu" }];

export function getWhatsAppUrl(planName: string): string {
  const message = `Halo solusi.dev, saya ingin tanya tentang paket ${planName}.`;
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
