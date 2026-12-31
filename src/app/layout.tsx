import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import ChatButton from "@/components/ChatButton";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import { SITE } from "@/lib/constants";
import "./globals.css";

const monaSans = localFont({
  src: "./fonts/MonaSans-Variable.woff2",
  variable: "--font-mona",
  weight: "200 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    url: "/",
    locale: "id_ID",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080d18" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
  colorScheme: "dark light",
  viewportFit: "cover",
};

// Hanya tema yang diingat. Mode Geser tidak: website selalu dibuka di Mode Scroll.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"){document.documentElement.classList.add("light");var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#f8fafc")}}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" data-scroll-behavior="smooth" suppressHydrationWarning className={`${monaSans.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body suppressHydrationWarning>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-lg bg-ink px-4 py-3 font-medium text-canvas focus:translate-y-0"
        >
          Langsung ke isi
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main">{children}</main>
          <ChatButton />
        </MotionProvider>
      </body>
    </html>
  );
}
