/**
 * Semua project di bawah adalah project KONSEP, bukan pekerjaan klien.
 * Untuk mengganti dengan project asli: ubah teksnya, ganti gambar di
 * public/projects, lalu set isConcept ke false.
 */

export type Project = {
  slug: string;
  name: string;
  category: "Profil Perusahaan" | "Sistem Informasi" | "Toko Online" | "Aplikasi Web";
  summary: string;
  overview: string;
  features: string[];
  image: { src: string; alt: string; width: number; height: number };
  /** Lebar kartu di desktop. Pasangkan satu "wide" dan satu "narrow" per baris. */
  size: "wide" | "narrow";
  isConcept: boolean;
  /** Opsional: alamat website yang sudah online. */
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "rangka",
    name: "Rangka",
    category: "Profil Perusahaan",
    summary: "Website untuk kontraktor baja yang mengedepankan hasil karyanya.",
    overview:
      "Rangka menunjukkan bagaimana perusahaan konstruksi bisa tampil profesional di internet tanpa banyak teks. Satu kalimat utama dan satu gambar sudah cukup mewakili, dan tombol minta penawaran selalu terlihat di setiap halaman.",
    features: ["Galeri proyek", "Halaman layanan", "Formulir minta penawaran", "Informasi perusahaan dan keselamatan kerja"],
    image: {
      src: "/projects/rangka-id.webp",
      alt: "Halaman utama Rangka dengan judul besar di atas gambar sketsa jembatan rangka baja",
      width: 2000,
      height: 1400,
    },
    size: "wide",
    isConcept: true,
  },
  {
    slug: "stockroom",
    name: "Stockroom",
    category: "Sistem Informasi",
    summary: "Kelola stok berdasarkan nomor seri, dari barang masuk sampai terjual.",
    overview:
      "Stockroom menggambarkan sistem inventaris untuk toko yang menjual barang satuan. Setiap unit punya nomor seri, kondisi, dan status sendiri, jadi staf bisa langsung tahu mana yang siap jual dan mana yang masih diservis.",
    features: ["Pelacakan unit per nomor seri", "Penilaian kondisi barang", "Status servis", "Stok opname"],
    image: {
      src: "/projects/stockroom-id.webp",
      alt: "Tabel Stockroom menampilkan daftar laptop dengan nomor seri, kondisi, dan status",
      width: 1500,
      height: 1488,
    },
    size: "narrow",
    isConcept: true,
  },
  {
    slug: "lereng",
    name: "Lereng",
    category: "Toko Online",
    summary: "Toko kopi online yang didesain untuk dibuka di HP lebih dulu.",
    overview:
      "Lereng menggambarkan toko online untuk roastery kecil. Katalognya terlihat seperti rak pajangan, dan memilih jenis gilingan lalu memasukkan ke keranjang cuma butuh dua ketukan.",
    features: ["Katalog produk", "Pilihan jenis gilingan", "Keranjang belanja dan checkout", "Kelola pesanan"],
    image: {
      src: "/projects/lereng-id.webp",
      alt: "Dua layar HP menampilkan katalog kopi Lereng dan halaman detail produk",
      width: 1500,
      height: 1488,
    },
    size: "narrow",
    isConcept: true,
  },
  {
    slug: "kelas",
    name: "Kelas",
    category: "Aplikasi Web",
    summary: "Jadwal pelajaran mingguan yang bisa langsung dipahami sekolah.",
    overview:
      "Kelas menggambarkan administrasi sekolah dalam satu tempat. Jadwal mingguan jadi halaman utama, karena itu pertanyaan yang paling sering ditanyakan guru dan siswa.",
    features: ["Jadwal mingguan", "Absensi", "Tugas", "Rapor"],
    image: {
      src: "/projects/kelas-id.webp",
      alt: "Jadwal mingguan Kelas dengan pelajaran ditampilkan sebagai blok warna dari Senin sampai Jumat",
      width: 2000,
      height: 1400,
    },
    size: "wide",
    isConcept: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
