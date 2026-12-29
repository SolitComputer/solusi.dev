import Reveal from "./Reveal";

const reasons = [
  {
    title: "Dibuat Khusus",
    description: "Dibangun sesuai cara kerja Anda, bukan sebaliknya.",
  },
  {
    title: "Desain yang Memikirkan Pengguna",
    description: "Orang yang akan menggunakannya setiap hari ikut menentukan bagaimana tampilannya.",
  },
  {
    title: "Kode yang Rapi dan Modern",
    description: "Kode yang terstruktur dan bisa dilanjutkan oleh developer lain kalau dibutuhkan.",
  },
  {
    title: "Nyaman Dibuka di Semua Perangkat",
    description: "Dirancang terpisah untuk HP, tablet, dan desktop, lalu diuji di masing-masing.",
  },
  {
    title: "Bisa Dikembangkan",
    description: "Mulai dari yang dibutuhkan sekarang, lalu tambahkan fitur seiring usaha berkembang.",
  },
  {
    title: "Komunikasi yang Jelas",
    description: "Lingkup pekerjaan disepakati di awal, perkembangan dilaporkan rutin, dan kami bicara dengan bahasa yang mudah dipahami.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-line py-16 md:py-24">
      <div className="shell">
        <Reveal className="max-w-[58rem]">
          <h2 id="about-heading" className="display display-section">
            Lebih dari Sekadar Membuat Website.
          </h2>
          <p className="lead mt-6 max-w-[40rem]">
            Kami fokus membuat solusi digital yang berfungsi baik, mudah dipakai, dan mendukung tujuan
            jangka panjang usaha Anda.
          </p>
        </Reveal>

        <Reveal className="mt-10 md:mt-16 lg:ml-[16.666%]">
          <dl className="grid gap-x-16 gap-y-9 md:grid-cols-2 md:gap-y-14">
            {reasons.map((reason) => (
              <div key={reason.title} className="text-xl leading-[1.45] tracking-[-0.012em] md:text-[1.375rem]">
                <dt className="inline font-semibold text-ink">{reason.title}. </dt>
                <dd className="inline text-muted">{reason.description}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
