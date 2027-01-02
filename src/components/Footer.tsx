import { cacheLife } from "next/cache";
import Link from "next/link";
import type { ReactNode } from "react";
import { services } from "@/data/service-pricing";
import { CONTACT, EMAIL_URL, NAV_LINKS, SITE, SOCIAL_LINKS, WHATSAPP_URL } from "@/lib/constants";
import Logo from "./Logo";

const linkClass = "inline-block py-1.5 text-muted transition-colors duration-200 hover:text-ink";

/** Di-cache per hari supaya halaman tetap statis dan tahunnya ikut berganti. */
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 font-semibold">{title}</h2>
      <ul>{children}</ul>
    </div>
  );
}

export default async function Footer() {
  const year = await getCurrentYear();
  // Email lebih lebar dari kolom Kontak: boleh pindah baris setelah "@".
  const [emailUser, emailDomain] = CONTACT.email.split("@");

  return (
    <footer className="pt-16 pb-8 md:pt-20">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-[24rem] text-sm leading-relaxed text-muted">
              Membantu usaha, sekolah, dan organisasi mewujudkan ide jadi solusi digital.
            </p>
          </div>

          {/* Mobile: 2 columns (Jelajahi + Ikuti). Desktop: 4 columns */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:col-span-8">
            <FooterColumn title="Jelajahi">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            {/* Ikuti: visible on all sizes. Layanan & Kontak: hidden on mobile */}
            <FooterColumn title="Ikuti">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {social.label}
                  </a>
                </li>
              ))}
            </FooterColumn>

            <div className="hidden md:block">
              <FooterColumn title="Layanan">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link href="/#services" className={linkClass}>
                      {service.name}
                    </Link>
                  </li>
                ))}
              </FooterColumn>
            </div>

            <div className="hidden md:block">
              <FooterColumn title="Kontak">
                <li>
                  <a href={EMAIL_URL} className={`${linkClass} [overflow-wrap:anywhere]`}>
                    {emailUser}@<wbr />
                    {emailDomain}
                  </a>
                </li>
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {CONTACT.whatsappDisplay}
                  </a>
                </li>
                <li className="py-1.5 text-muted">{CONTACT.address}</li>
              </FooterColumn>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-6 pb-[env(safe-area-inset-bottom,0px)]">
          <p className="text-[0.8125rem] text-muted">
            © {year} {SITE.name} (Solution Developer)
          </p>
        </div>
      </div>
    </footer>
  );
}
