import { ChevronRight, MessageCircle } from "lucide-react";
import { CONTACT, EMAIL_URL, SITE, WHATSAPP_URL } from "@/lib/constants";
import ButtonLink from "./ButtonLink";
import Reveal from "./Reveal";

export default function ContactCTA() {
  // Email lebih lebar dari kartu di HP 360px: boleh pindah baris setelah "@".
  const [emailUser, emailDomain] = CONTACT.email.split("@");

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden py-16 md:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,var(--color-accent)/0.08,transparent)]"
      />
      <Reveal className="shell relative grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2 id="contact-heading" className="display text-[2.0625rem] md:text-[clamp(2rem,5vw,3.5rem)]">
            Punya Ide? Yuk, Wujudkan Bersama.
          </h2>
          <p className="mt-6 max-w-[36rem] leading-relaxed text-muted md:text-lg md:leading-relaxed">
            Mau buat website, sistem informasi, atau aplikasi web lainnya? {SITE.name} siap membantu
            mewujudkan ide Anda.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={WHATSAPP_URL} className="w-full sm:w-auto">
              <MessageCircle aria-hidden className="size-5" />
              Chat lewat WhatsApp
            </ButtonLink>
            <ButtonLink href={EMAIL_URL} variant="secondary" className="w-full sm:w-auto">
              Diskusikan Project Anda
            </ButtonLink>
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-line bg-card/50">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border-b border-line p-6 transition-colors active:bg-overlay-soft md:p-8 md:pb-6"
          >
            <div>
              <p className="text-sm text-muted">WhatsApp</p>
              <p className="mt-1 text-lg font-semibold">{CONTACT.whatsappDisplay}</p>
            </div>
            <ChevronRight aria-hidden className="size-5 shrink-0 text-muted" />
          </a>
          <a
            href={EMAIL_URL}
            className="flex items-center justify-between border-b border-line p-6 transition-colors active:bg-overlay-soft md:px-8 md:py-6"
          >
            <div className="min-w-0">
              <p className="text-sm text-muted">Email</p>
              <p className="mt-1 text-lg font-semibold [overflow-wrap:anywhere]">
                {emailUser}@<wbr />
                {emailDomain}
              </p>
            </div>
            <ChevronRight aria-hidden className="size-5 shrink-0 text-muted" />
          </a>
          <div className="p-6 md:px-8 md:pt-6">
            <p className="text-sm text-muted">Alamat</p>
            <p className="mt-1 text-lg font-semibold">{CONTACT.address}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
