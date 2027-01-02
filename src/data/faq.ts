import { SITE } from "@/lib/constants";
import { EXTRA_REVISION_PRICE, getStartingPrice, REVISIONS, services } from "./service-pricing";

/**
 * Isi bagian FAQ di halaman utama. Harga dan jatah revisi diambil dari service-pricing.ts. Kalau
 * ketentuan domain, hosting, atau garansi di sana berubah, sesuaikan juga jawabannya di sini.
 */

export type FaqItem = { question: string; answer: string };

const priceList = services
  .map((service) => `${service.name} ${getStartingPrice(service).toLowerCase().replace("rp", "Rp")}`)
  .join("; ");

export const faqItems: FaqItem[] = [
  {
    question: "Berapa harga pembuatan website?",
    answer: `Tergantung jenisnya. ${priceList}. Itu harga paket Hemat yang memakai template atau sistem siap pakai. Paket Custom dibuat khusus, dan harganya bisa dibandingkan di bagian Layanan.`,
  },
  {
    question: "Kapan website saya mulai dikerjakan?",
    answer:
      "Pengerjaan dimulai setelah pembayaran awal diterima dan bahan dari Anda lengkap, seperti logo, teks, dan foto. Untuk paket Custom, desain dan daftar fitur disetujui tertulis dulu sebelum koding dimulai.",
  },
  {
    question: "Apakah harganya sudah termasuk hosting?",
    answer:
      "Ya, semua paket Hemat dan Custom termasuk hosting dan SSL selama 1 tahun. Mulai tahun ke-2 ada biaya perpanjangan per tahun. Website dinonaktifkan kalau masa aktifnya habis dan tidak diperpanjang.",
  },
  {
    question: "Apakah saya mendapat domain sendiri?",
    answer:
      "Semua paket Custom memakai domain sendiri. Di paket Hemat, website berita, blog, sekolah, toko online, dan booking juga sudah termasuk domain .com, sedangkan landing page, company profile, dan sistem informasi memakai subdomain, misalnya namaweb.soldev.co.id.",
  },
  {
    question: "Apakah ada garansi?",
    answer:
      "Ada. Garansi bug berlaku 30 hari, atau 3 bulan untuk paket Custom Toko Online dan Sistem Informasi. Yang ditanggung adalah error dari sistem, bukan perubahan isi atau penambahan fitur.",
  },
  {
    question: "Berapa kali saya bisa minta revisi?",
    answer: `Revisi gratis ${REVISIONS[0]} untuk paket Hemat dan ${REVISIONS[1]} untuk paket Custom, berlaku untuk teks, foto, dan warna. Setelah jatahnya habis, biayanya ${EXTRA_REVISION_PRICE}.`,
  },
  {
    question: `Apa arti ${SITE.name}?`,
    answer: `${SITE.name} adalah singkatan dari Solution Developer. Kami berlokasi di Depok dan membantu usaha, sekolah, dan organisasi membangun website dan sistem digital.`,
  },
];
