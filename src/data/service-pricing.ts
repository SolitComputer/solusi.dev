import { LayoutDashboard, Newspaper, PanelsTopLeft, ShoppingBag, type LucideIcon } from "lucide-react";
import { CONTACT } from "@/lib/constants";

/**
 * Semua harga layanan, dipakai bersama oleh bagian Layanan dan Harga di halaman utama dan oleh
 * halaman rincian /layanan/[slug]. Sumbernya pricelist per 31 Des 2026. Kalau harga berubah,
 * cukup ubah file ini: setiap harga hanya ditulis satu kali.
 */

export const SERVICES_HEADING = "Layanan dan Harga.";

export const SERVICES_INTRO = "Pilih jenis website, lalu bandingkan paketnya.";

/** Kolom tabel perbandingan, berurutan: Hemat, lalu Custom. */
export const PACKAGES = ["Hemat", "Custom"] as const;

export type PackageName = (typeof PACKAGES)[number];

/** Satu nilai untuk tiap paket, sesuai urutan PACKAGES. */
export type PackageValues = readonly [hemat: string, custom: string];

export type CompareRow = { label: string; values: PackageValues };

export type TermKey =
  | "template"
  | "domain"
  | "subdomain"
  | "hosting"
  | "ssl"
  | "garansiBug"
  | "rsvp"
  | "dashboard"
  | "halamanTetap"
  | "slotIklan"
  | "jadwalTerbit"
  | "schId"
  | "qris"
  | "va"
  | "eWallet"
  | "ongkirOtomatis"
  | "midtrans"
  | "modul"
  | "hakAkses"
  | "database"
  | "backup"
  | "exportExcel"
  | "sourceCode";

export type Service = {
  /** Alamat halaman rincian: /layanan/[slug]. */
  slug: string;
  name: string;
  icon: LucideIcon;
  /** Satu kalimat di bawah gambar, di halaman utama. */
  summary: string;
  /** Paragraf pembuka halaman rincian. */
  intro: string;
  /** Judul dan deskripsi di hasil pencarian. Harga paket ditambahkan otomatis di belakang deskripsi. */
  seo: { title: string; description: string };
  /** Nama dasar file di public/services: [image]-sketsa-gelap/-sketsa-terang/-jadi.webp */
  image: string;
  /** Teks alt untuk gambar hasil jadi. */
  imageAlt: string;
  /** Harga paket. Harga Custom selalu tampil dengan kata "mulai". */
  price: PackageValues;
  /** Yang sudah termasuk dalam harga di atas, tampil di halaman rincian. */
  priceBasis: string;
  /** Keterangan pendek di kepala tabel. */
  tagline: PackageValues;
  /** Lima baris tabel di halaman utama. */
  highlights: CompareRow[];
  /** Tabel lengkap di halaman rincian. */
  details: CompareRow[];
  /** Biaya di luar harga paket, di halaman rincian. */
  extras: CompareRow[];
  /** Penjelasan biaya yang tidak berbentuk tabel, mis. biaya Midtrans. */
  extraNote?: { title: string; text: string };
  /** Catatan di bawah tabel lengkap. */
  notes: string[];
  /** Yang perlu disiapkan klien. */
  requirements: string[];
  /** Istilah yang dijelaskan di halaman rincian. */
  terms: TermKey[];
};

export const REVISIONS: PackageValues = ["1 kali", "3 kali"];
const BUG_30_DAYS: PackageValues = ["30 hari", "30 hari"];
const BUG_30_DAYS_3_MONTHS: PackageValues = ["30 hari", "3 bulan"];
const YES: PackageValues = ["Ya", "Ya"];
const NO_YES: PackageValues = ["Tidak", "Ya"];
const TAGLINE_DESIGN: PackageValues = ["Pakai template", "Didesain dari nol"];

export const EXTRA_REVISION_PRICE = "mulai Rp30 ribu per revisi";

/** Biaya yang sama untuk semua layanan (ketentuan umum nomor 5 dan 6). */
const GENERAL_EXTRAS: CompareRow[] = [
  { label: "Revisi setelah jatah gratis habis", values: [EXTRA_REVISION_PRICE, EXTRA_REVISION_PRICE] },
  { label: "Fitur atau bagian baru", values: ["Dihitung terpisah", "Dihitung terpisah"] },
];

/* ---------- Harga per layanan ---------- */

const LANDING = {
  price: ["Rp550 ribu", "Rp1,5 juta"],
  fileOnly: ["Rp450 ribu", "Rp1,25 juta"],
  addPage: ["Rp100 ribu", "Rp200 ribu"],
  renewal: ["Rp250 ribu", "Rp500 ribu"],
} as const satisfies Record<string, PackageValues>;

const NEWS = {
  price: ["Rp1,3 juta", "Rp3 juta"],
  addPage: ["Rp100 ribu", "Rp200 ribu"],
  renewal: ["Rp600 ribu", "Rp750 ribu"],
} as const satisfies Record<string, PackageValues>;

const SHOP = {
  price: ["Rp2 juta", "Rp6 juta"],
  autoPayment: ["+Rp1,5 juta", "Termasuk"],
  renewal: ["Rp900 ribu", "Rp1,5 juta"],
} as const satisfies Record<string, PackageValues>;

const SYSTEM = {
  price: ["Rp2,5 juta", "Rp8 juta"],
  addModule: ["Tidak tersedia", "mulai Rp1 juta"],
  renewal: ["Rp1,2 juta", "Rp2,4 juta"],
} as const satisfies Record<string, PackageValues>;

export const services: Service[] = [
  {
    slug: "landing-page",
    name: "Landing Page, Company Profile",
    icon: PanelsTopLeft,
    summary: "Halaman promosi, profil usaha, atau portofolio.",
    intro: "Untuk halaman promosi, profil usaha, portofolio, dan bio-link.",
    seo: {
      title: "Jasa Pembuatan Landing Page & Company Profile",
      description: "Jasa pembuatan landing page dan company profile di Depok untuk promosi, profil usaha, dan portofolio.",
    },
    image: "landing-page",
    imageAlt: "Contoh tampilan landing page promosi di laptop dan HP",
    price: LANDING.price,
    priceBasis: "1 halaman, online 1 tahun",
    tagline: TAGLINE_DESIGN,
    highlights: [
      { label: "Alamat web", values: ["Subdomain", "Domain .com"] },
      { label: "Jumlah halaman", values: ["1 halaman", "1 halaman"] },
      { label: "Tambah halaman", values: LANDING.addPage },
      { label: "Revisi gratis", values: REVISIONS },
      { label: "Tahun berikutnya", values: LANDING.renewal },
    ],
    details: [
      { label: "File saja, tanpa hosting", values: LANDING.fileOnly },
      { label: "Desain", values: ["Pilih template, ganti warna, teks, foto", "Dibuat dari nol"] },
      { label: "Alamat web", values: ["namaweb.soldev.co.id", "Domain sendiri (.com)"] },
      { label: "Hosting dan SSL", values: YES },
      { label: "Tampilan rapi di HP", values: YES },
      { label: "Tombol WhatsApp, Maps, sosmed", values: YES },
      { label: "Revisi gratis", values: REVISIONS },
      { label: "Garansi bug", values: BUG_30_DAYS },
    ],
    extras: [
      { label: "Tambah halaman", values: LANDING.addPage },
      { label: "Perpanjangan per tahun", values: LANDING.renewal },
      ...GENERAL_EXTRAS,
    ],
    notes: [],
    requirements: [
      "Logo, teks, dan foto",
      "Nomor WhatsApp, alamat, dan link sosmed",
      "Khusus Custom: 2–3 contoh website yang disukai dan 2–3 pilihan nama domain",
      "Khusus undangan: nama mempelai, waktu dan lokasi acara, foto, serta daftar tamu",
    ],
    terms: ["template", "subdomain", "domain", "hosting", "ssl", "garansiBug", "rsvp"],
  },
  {
    slug: "berita-blog",
    name: "Berita, Blog, dan Sekolah",
    icon: Newspaper,
    summary: "Untuk yang rutin memuat kabar terbaru dan mengisinya sendiri.",
    intro: "Untuk portal berita, blog, dan website sekolah atau instansi yang rutin memuat kabar terbaru.",
    seo: {
      title: "Jasa Pembuatan Website Berita, Blog & Sekolah",
      description: "Jasa pembuatan website sekolah, portal berita, dan blog di Depok. Isi kabar terbaru sendiri lewat dashboard.",
    },
    image: "profil-perusahaan",
    imageAlt: "Contoh tampilan website profil di laptop dan HP",
    price: NEWS.price,
    priceBasis: "online 1 tahun",
    tagline: TAGLINE_DESIGN,
    highlights: [
      { label: "Halaman tetap", values: ["5 halaman", "10 halaman"] },
      { label: "Akun pengelola", values: ["1 admin", "Admin, editor, penulis"] },
      { label: "Slot iklan, jadwal terbit", values: NO_YES },
      { label: "Revisi gratis", values: REVISIONS },
      { label: "Tahun berikutnya", values: NEWS.renewal },
    ],
    details: [
      { label: "Desain", values: ["Pilih template, ganti logo dan warna", "Dibuat dari nol"] },
      { label: "Domain .com, hosting, SSL", values: YES },
      { label: "Dashboard untuk posting sendiri", values: YES },
      { label: "Artikel dan kategori", values: ["Tanpa batas", "Tanpa batas"] },
      { label: "Pencarian, tombol share, rapi di HP", values: YES },
      { label: "Halaman tetap (Tentang, Redaksi, Kontak, dll.)", values: ["5 halaman", "10 halaman"] },
      { label: "Akun pengelola", values: ["1 admin", "Admin, editor, penulis"] },
      { label: "Berita populer, slot iklan, jadwal terbit", values: NO_YES },
      { label: "Penyimpanan foto", values: ["5 GB", "15 GB"] },
      { label: "Panduan dashboard (PDF/video)", values: YES },
      { label: "Pelatihan online", values: ["Tidak", "1 kali (±1 jam)"] },
      { label: "Revisi gratis", values: REVISIONS },
      { label: "Garansi bug", values: BUG_30_DAYS },
    ],
    extras: [
      { label: "Tambah halaman tetap", values: NEWS.addPage },
      { label: "Perpanjangan per tahun", values: NEWS.renewal },
      ...GENERAL_EXTRAS,
    ],
    notes: ["Penulisan dan pengisian berita dikerjakan klien lewat dashboard."],
    requirements: [
      "Logo, warna, dan 2–3 pilihan nama domain",
      "Daftar kategori berita",
      "Isi halaman tetap: Tentang, Redaksi, Kontak, dan lainnya",
      "Nomor WhatsApp, email, alamat, dan link sosmed",
      "Nama dan email pengelola",
      "Khusus domain .sch.id: dokumen resmi sekolah",
      "Khusus Custom: contoh website yang disukai, daftar fitur, daftar tim (admin, editor, penulis), dan satu orang yang menyetujui desain",
    ],
    terms: ["template", "domain", "schId", "hosting", "ssl", "dashboard", "halamanTetap", "slotIklan", "jadwalTerbit", "garansiBug"],
  },
  {
    slug: "toko-online",
    name: "Toko Online dan Booking",
    icon: ShoppingBag,
    summary: "Jualan lewat website sendiri, atau pemesanan jadwal.",
    intro: "Untuk jualan langsung lewat website sendiri, atau pemesanan jadwal salon, lapangan, dan penginapan.",
    seo: {
      title: "Jasa Pembuatan Toko Online & Website Booking",
      description: "Jasa pembuatan toko online dan website booking di Depok, lengkap dengan katalog, keranjang, dan stok.",
    },
    image: "toko-online",
    imageAlt: "Contoh tampilan toko online di laptop dan HP",
    price: SHOP.price,
    priceBasis: "online 1 tahun",
    tagline: TAGLINE_DESIGN,
    highlights: [
      { label: "Jumlah produk", values: ["Sampai 100", "Bebas"] },
      { label: "Cara bayar", values: ["WhatsApp, transfer", "QRIS, VA, e-wallet"] },
      { label: "Ongkir otomatis", values: NO_YES },
      { label: "Revisi gratis", values: REVISIONS },
      { label: "Tahun berikutnya", values: SHOP.renewal },
    ],
    details: [
      { label: "Desain", values: ["Pilih template", "Dibuat dari nol"] },
      { label: "Domain .com, hosting, SSL", values: YES },
      { label: "Katalog, keranjang, stok, dashboard", values: YES },
      { label: "Cara bayar", values: ["Pesan lewat WhatsApp, transfer manual", "Otomatis: QRIS, virtual account, e-wallet"] },
      { label: "Ongkir otomatis", values: NO_YES },
      { label: "Akun pembeli, voucher, laporan penjualan", values: NO_YES },
      { label: "Jumlah produk", values: ["100", "Bebas (foto maks. 15 GB)"] },
      { label: "Bantuan upload produk", values: ["10 produk", "30 produk"] },
      { label: "Panduan (PDF/video)", values: YES },
      { label: "Pelatihan online", values: ["Tidak", "1 kali"] },
      { label: "Revisi gratis", values: REVISIONS },
      { label: "Garansi bug", values: BUG_30_DAYS_3_MONTHS },
    ],
    extras: [
      { label: "Tambah bayar dan ongkir otomatis", values: SHOP.autoPayment },
      { label: "Perpanjangan per tahun", values: SHOP.renewal },
      ...GENERAL_EXTRAS,
    ],
    extraNote: {
      title: "Biaya pembayaran otomatis",
      text: "Pembayaran otomatis memakai Midtrans atas nama klien, dan uang pembeli masuk langsung ke akun klien. Biaya transaksi dipotong langsung oleh Midtrans dan ditanggung klien, di luar harga paket.",
    },
    notes: [
      "Harga versi booking sama. Produk diganti layanan atau kamar, stok diganti jadwal atau kuota, dan ongkir tidak dipakai.",
    ],
    requirements: [
      "Logo, warna, dan 2–3 pilihan nama domain",
      "Nomor WhatsApp, alamat, dan link sosmed",
      "Toko online: foto, nama, harga, stok, berat, dan varian produk, serta aturan pengiriman, retur, dan refund",
      "Booking: daftar layanan, harga, durasi, jam buka, hari libur, kuota, serta aturan DP dan pembatalan",
      "Pembayaran otomatis: akun Midtrans atas nama klien, KTP, rekening, dan dokumen usaha sesuai syarat Midtrans",
    ],
    terms: ["template", "domain", "hosting", "ssl", "dashboard", "qris", "va", "eWallet", "midtrans", "ongkirOtomatis", "garansiBug"],
  },
  {
    slug: "sistem-informasi",
    name: "Sistem Informasi",
    icon: LayoutDashboard,
    summary: "Kasir, stok gudang, ujian sekolah, dan data karyawan.",
    intro:
      "Untuk kasir, stok gudang, ujian sekolah, dan data karyawan. Harga Custom dihitung per modul. Satu modul adalah satu urusan, misalnya kasir, stok, atau laporan.",
    seo: {
      title: "Jasa Pembuatan Sistem Informasi, Kasir & Stok",
      description: "Jasa pembuatan sistem informasi di Depok untuk kasir, stok gudang, ujian sekolah, dan data karyawan.",
    },
    image: "sistem-informasi",
    imageAlt: "Contoh tampilan dashboard sistem informasi di laptop dan HP",
    price: SYSTEM.price,
    priceBasis: "online 1 tahun",
    tagline: ["Sistem sudah jadi", "Sesuai alur kerja Anda"],
    highlights: [
      { label: "Modul", values: ["Yang tersedia", "Sampai 5 modul"] },
      { label: "Hak akses", values: ["Admin dan staf", "3 jenis"] },
      { label: "Source code", values: ["Tidak", "Ya, setelah lunas"] },
      { label: "Revisi gratis", values: REVISIONS },
      { label: "Tahun berikutnya", values: SYSTEM.renewal },
    ],
    details: [
      { label: "Sistem", values: ["Sudah jadi, ganti logo dan data", "Dibuat sesuai alur kerja klien"] },
      { label: "Modul", values: ["Sesuai yang tersedia", "Sampai 5"] },
      { label: "Hak akses", values: ["2 jenis (admin, staf)", "3 jenis (misalnya pemilik, admin, kasir)"] },
      { label: "Alamat web", values: ["Subdomain soldev.co.id", "Domain sendiri"] },
      { label: "Hosting, database, SSL, backup harian", values: YES },
      { label: "Laporan dan export Excel", values: YES },
      { label: "Penyimpanan", values: ["10 GB", "20 GB"] },
      { label: "Panduan (PDF/video)", values: YES },
      { label: "Pelatihan online", values: ["1 kali", "2 kali"] },
      { label: "Revisi gratis", values: REVISIONS },
      { label: "Garansi bug", values: BUG_30_DAYS_3_MONTHS },
      { label: "Source code", values: ["Tidak", "Ya, setelah lunas"] },
    ],
    extras: [
      { label: "Tambah modul", values: SYSTEM.addModule },
      { label: "Perpanjangan per tahun", values: SYSTEM.renewal },
      ...GENERAL_EXTRAS,
    ],
    notes: ["Perangkat seperti printer kasir dan scanner tidak termasuk."],
    requirements: [
      "Logo, nama usaha, alamat, dan kontak",
      "Data awal dalam Excel, misalnya barang, siswa, atau karyawan",
      "Daftar pengguna dan hak aksesnya",
      "Satu penanggung jawab",
      "Khusus Custom: penjelasan alur kerja, daftar fitur wajib dan tambahan, serta contoh nota, formulir, atau laporan yang dipakai sekarang",
    ],
    terms: ["modul", "hakAkses", "subdomain", "domain", "hosting", "database", "ssl", "backup", "exportExcel", "sourceCode", "garansiBug"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

/** Harga awal di tombol pilihan layanan, mis. "Mulai Rp550 ribu". */
export function getStartingPrice(service: Service): string {
  return `Mulai ${service.price[0]}`;
}

/** Baris kecil di bawah tombol di Beranda. Harganya ikut harga awal layanan pertama (Landing Page). */
export const HERO_NOTE = `${getStartingPrice(services[0])}. Nyaman dibuka di HP.`;

/** Keterangan di bawah kotak perbandingan di halaman utama. */
export const SERVICES_FOOTNOTE =
  "Semua paket di atas termasuk hosting dan SSL 1 tahun, serta garansi bug minimal 30 hari.";

/* ---------- Undangan pernikahan digital (di halaman Landing Page) ---------- */

export const weddingInvitation = {
  /** Halaman dan bagian tempat rinciannya: /layanan/landing-page#undangan. */
  serviceSlug: "landing-page",
  anchor: "undangan",
  name: "Undangan pernikahan digital",
  activePeriod: "Aktif 6 bulan.",
  options: [
    { name: "Template", label: "Template: info acara, galeri, peta, musik, nama tamu", price: "Rp150 ribu" },
    { name: "Template + RSVP + ucapan tamu", label: "Template + RSVP + ucapan tamu", price: "Rp250 ribu" },
    { name: "Desain custom + RSVP + ucapan tamu", label: "Desain custom + RSVP + ucapan tamu", price: "Rp700 ribu" },
  ],
} as const;

export const WEDDING_TEASER = `${weddingInvitation.name} mulai ${weddingInvitation.options[0].price}`;

export const WEDDING_URL = `/layanan/${weddingInvitation.serviceSlug}#${weddingInvitation.anchor}`;

/* ---------- Ketentuan umum (sama untuk semua layanan) ---------- */

export const generalTerms = [
  { title: "Pembayaran Hemat", text: "lunas di awal." },
  {
    title: "Pembayaran Custom",
    text: "50% di awal, 30% setelah desain disetujui (Sistem Informasi: saat uji coba), dan 20% sebelum online atau serah terima.",
  },
  { title: "Mulai pengerjaan", text: "setelah pembayaran awal diterima dan bahan dari klien lengkap." },
  { title: "Persetujuan", text: "desain dan daftar fitur Custom disetujui tertulis sebelum koding dimulai." },
  { title: "Revisi gratis", text: `berlaku untuk teks, foto, dan warna. Setelah jatah habis, ${EXTRA_REVISION_PRICE}.` },
  { title: "Fitur atau bagian baru", text: "dihitung terpisah." },
  { title: "Garansi bug", text: "berlaku untuk error dari sistem, bukan perubahan isi atau penambahan fitur." },
  {
    title: "Perpanjangan",
    text: "dibayar setiap tahun mulai tahun ke-2. Website dinonaktifkan kalau masa aktif habis dan tidak diperpanjang.",
  },
];

/* ---------- Arti istilah ---------- */

export const TERMS: Record<TermKey, { term: string; meaning: string }> = {
  template: { term: "Template", meaning: "Desain siap pakai. Warna, teks, dan fotonya diganti sesuai usaha Anda." },
  domain: { term: "Domain", meaning: "Alamat website milik Anda sendiri, misalnya namausaha.com." },
  subdomain: {
    term: "Subdomain",
    meaning: "Alamat yang menumpang pada domain lain, misalnya namaweb.soldev.co.id. Tidak perlu membeli domain.",
  },
  hosting: { term: "Hosting", meaning: "Tempat website disimpan di internet, supaya bisa dibuka pengunjung." },
  ssl: { term: "SSL", meaning: "Pengaman koneksi. Alamat website diawali https dan ada ikon gembok di browser." },
  garansiBug: {
    term: "Garansi bug",
    meaning: "Perbaikan tanpa biaya untuk error dari sistem selama masa garansi. Tidak termasuk perubahan isi atau fitur baru.",
  },
  rsvp: { term: "RSVP", meaning: "Konfirmasi kehadiran dari tamu undangan." },
  dashboard: { term: "Dashboard", meaning: "Halaman khusus pengelola untuk mengisi dan mengubah isi website sendiri." },
  halamanTetap: { term: "Halaman tetap", meaning: "Halaman yang isinya jarang berubah, seperti Tentang, Redaksi, dan Kontak." },
  slotIklan: { term: "Slot iklan", meaning: "Tempat untuk memasang banner iklan di website." },
  jadwalTerbit: { term: "Jadwal terbit", meaning: "Berita disiapkan lebih dulu, lalu tayang sendiri pada waktu yang dipilih." },
  schId: { term: "Domain .sch.id", meaning: "Domain khusus sekolah di Indonesia. Pendaftarannya memerlukan dokumen resmi sekolah." },
  qris: { term: "QRIS", meaning: "Kode QR untuk membayar lewat aplikasi bank atau e-wallet." },
  va: { term: "VA (virtual account)", meaning: "Nomor rekening khusus untuk satu pesanan, jadi pembayaran tercatat otomatis." },
  eWallet: { term: "E-wallet", meaning: "Dompet digital di HP untuk membayar tanpa uang tunai." },
  ongkirOtomatis: { term: "Ongkir otomatis", meaning: "Ongkos kirim dihitung sendiri oleh website dari alamat tujuan dan berat barang." },
  midtrans: {
    term: "Midtrans",
    meaning: "Layanan pembayaran online yang memproses QRIS, virtual account, dan e-wallet. Akunnya atas nama Anda.",
  },
  modul: { term: "Modul", meaning: "Satu urusan di dalam sistem, misalnya kasir, stok, atau laporan." },
  hakAkses: { term: "Hak akses", meaning: "Pengaturan menu yang boleh dibuka tiap pengguna, misalnya pemilik, admin, dan kasir." },
  database: { term: "Database", meaning: "Tempat semua data sistem disimpan, seperti barang, transaksi, dan pengguna." },
  backup: { term: "Backup harian", meaning: "Salinan data dibuat setiap hari, supaya bisa dipulihkan kalau terjadi masalah." },
  exportExcel: { term: "Export Excel", meaning: "Data dan laporan bisa diunduh sebagai file Excel." },
  sourceCode: { term: "Source code", meaning: "Kode program sistem. Dengan source code, sistem bisa dilanjutkan developer lain." },
};

/* ---------- WhatsApp ---------- */

function whatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Contoh pesan: "Halo Soldev, saya tertarik dengan paket Hemat untuk Toko Online dan Booking." */
export function getPackageWhatsAppUrl(service: Service, packageName: PackageName): string {
  return whatsAppUrl(`Halo Soldev, saya tertarik dengan paket ${packageName} untuk ${service.name}.`);
}

/** Contoh pesan: "Halo Soldev, saya tertarik dengan Undangan pernikahan digital pilihan Template." */
export function getWeddingWhatsAppUrl(optionName: string): string {
  return whatsAppUrl(`Halo Soldev, saya tertarik dengan ${weddingInvitation.name} pilihan ${optionName}.`);
}
