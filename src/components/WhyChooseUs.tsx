import { SITE } from "@/lib/constants";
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
    description: "Terstruktur dan bisa dilanjutkan developer lain kalau dibutuhkan.",
  },
  {
    title: "Nyaman Dibuka di Semua Perangkat",
    description: "Dirancang dan diuji terpisah untuk HP, tablet, dan desktop.",
  },
  {
    title: "Bisa Dikembangkan",
    description: "Mulai dari yang dibutuhkan sekarang, lalu tambahkan fitur seiring usaha berkembang.",
  },
  {
    title: "Komunikasi yang Jelas",
    description: "Lingkup kerja disepakati di awal, perkembangan dilaporkan rutin, dan bahasanya mudah dipahami.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-line py-16 md:py-20">
      <div className="shell">
        <Reveal className="max-w-[58rem]">
          <h2 id="about-heading" className="display display-section">
            Lebih dari Sekadar Membuat Website.
          </h2>
          <p className="lead mt-6 max-w-[40rem]">
            {SITE.name}, singkatan dari Solution Developer, membantu usaha, sekolah, dan organisasi membangun
            website dan sistem digital. Solusi digital yang berfungsi baik, mudah dipakai, dan mendukung tujuan jangka panjang usaha
            Anda.
          </p>
        </Reveal>

        <Reveal className="mt-8 md:mt-14 lg:ml-[16.666%]">
          <dl className="divide-y divide-line md:grid md:grid-cols-2 md:gap-x-16 md:gap-y-14 md:divide-y-0">
            {reasons.map((reason) => (
              <div key={reason.title} className="py-6 first:pt-0 last:pb-0 md:py-0 md:text-[1.375rem]">
                <dt className="text-[1.1875rem] font-semibold leading-tight tracking-[-0.02em] font-stretch-[110%] text-ink md:inline md:text-[1.375rem] md:leading-[1.45] md:tracking-[-0.012em]">
                  {reason.title}
                  <span className="hidden md:inline">. </span>
                </dt>
                <dd className="mt-2 leading-relaxed text-muted md:mt-0 md:inline md:leading-[1.45]">{reason.description}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
