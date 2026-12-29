import { MessageCircle } from "lucide-react";
import { EMAIL_URL, SITE, WHATSAPP_URL } from "@/lib/constants";
import ButtonLink from "./ButtonLink";
import Reveal from "./Reveal";

export default function ContactCTA() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-accent py-16 text-on-accent md:py-28"
    >
      <div
        aria-hidden
        className="drafting-grid absolute inset-0 text-on-accent/15 [mask-image:linear-gradient(105deg,transparent_35%,black)]"
      />
      <Reveal className="shell relative">
        <h2 id="contact-heading" className="display max-w-[15ch] text-[clamp(2.25rem,6vw,5rem)]">
          Punya Ide? Yuk, Wujudkan Bersama.
        </h2>
        <p className="mt-8 max-w-[40rem] text-lg leading-relaxed text-pretty md:text-xl md:leading-relaxed">
          Mau buat website, sistem informasi, atau aplikasi web lainnya? {SITE.name} siap membantu
          mewujudkan ide Anda.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={EMAIL_URL} variant="inverse">
            Diskusikan Project Anda
          </ButtonLink>
          <ButtonLink href={WHATSAPP_URL} variant="inverse-outline">
            <MessageCircle aria-hidden className="size-5" />
            Chat lewat WhatsApp
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
