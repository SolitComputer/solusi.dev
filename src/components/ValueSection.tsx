import Reveal from "./Reveal";

const values = [
  {
    title: "Desain Sesuai Tujuan",
    description: "Setiap halaman dan fitur dimulai dari apa yang dibutuhkan usaha Anda.",
  },
  {
    title: "Teknologi Terkini",
    description: "Memakai teknologi yang terus diperbarui, supaya website Anda cepat dan mudah dikembangkan.",
  },
  {
    title: "Solusi yang Bisa Diandalkan",
    description: "Sistem yang praktis, diuji sebelum diluncurkan, dan bisa dipakai tim Anda setiap hari.",
  },
];

export default function ValueSection() {
  return (
    <section aria-labelledby="value-heading" className="border-t border-line py-16 md:py-20">
      <div className="shell">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="value-heading" className="display display-section lg:col-span-7">
            Teknologi yang Bekerja untuk Usaha Anda.
          </h2>
          <p className="lead lg:col-span-4 lg:col-start-9">
            Desain yang matang, teknologi terkini, dan solusi praktis untuk membantu usaha Anda berkembang.
          </p>
        </Reveal>

        <Reveal className="mt-8 md:mt-14">
          <ul className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {values.map((value) => (
              <li
                key={value.title}
                className="py-7 first:pt-0 last:pb-0 md:px-8 md:py-2 md:first:pt-2 md:first:pl-0 md:last:pb-2 lg:px-10"
              >
                <h3 className="text-[1.375rem] leading-tight font-semibold tracking-[-0.02em] font-stretch-[110%] lg:text-2xl">
                  {value.title}
                </h3>
                <p className="mt-3 max-w-[22rem] leading-relaxed text-muted">{value.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
