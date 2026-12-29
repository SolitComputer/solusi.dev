import ButtonLink from "@/components/ButtonLink";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <section className="shell flex min-h-[80svh] flex-col items-start justify-center gap-6 pt-24">
        <h1 className="display display-section">Halaman tidak ditemukan.</h1>
        <p className="lead max-w-xl">Alamatnya mungkin sudah berubah. Anda bisa kembali ke halaman utama.</p>
        <ButtonLink href="/">Ke Halaman Utama</ButtonLink>
      </section>
      <Footer />
    </>
  );
}
