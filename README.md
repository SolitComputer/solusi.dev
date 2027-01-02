# solusi.dev landing page

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide React.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
```

Untuk produksi:

```bash
cp .env.example .env.local   # isi NEXT_PUBLIC_SITE_URL dengan domain asli
npm run build
npm start
```

Butuh Node.js 20.9 atau lebih baru.

## Yang wajib diganti sebelum online

| Apa | Di mana |
| --- | --- |
| Logo resmi | Simpan file di `public/brand/`, lalu isi `LOGO` di `src/lib/constants.ts` |
| Warna aksen | Empat nilai `--color-accent*` dan `--color-on-accent` di `src/app/globals.css` |
| Nomor WhatsApp, email, alamat | `CONTACT` di `src/lib/constants.ts` |
| Link media sosial | `SOCIAL_LINKS` di `src/lib/constants.ts` |
| Project portfolio | `src/data/projects.ts` dan gambar di `public/projects/` |
| Ikon tab browser | `src/app/icon.svg` |
| Gambar saat link dibagikan | `src/app/opengraph-image.png` (1200 x 630) |
| Domain | `NEXT_PUBLIC_SITE_URL` di `.env.local` |

## Mengganti project konsep dengan project asli

1. Simpan gambar baru di `public/projects/` dengan **nama file baru**. Next.js menyimpan cache gambar
   berdasarkan nama file, jadi menimpa file lama bisa membuat gambar lama tetap muncul.
2. Ubah datanya di `src/data/projects.ts`, termasuk `width` dan `height` gambar.
3. Set `isConcept: false`. Label konsep hilang, lalu halaman detailnya masuk sitemap dan boleh diindeks
   Google. Selama masih `true`, halamannya tetap bisa dibuka tapi `noindex, follow` dan tidak ada di sitemap.

Ukuran gambar yang pas: 2000 x 1125 (rasio 16:9).

## Struktur

```
src/
  app/                 layout, halaman utama, halaman detail project, SEO
  components/          satu file per section, ditambah komponen kecil yang dipakai ulang
  data/                isi services dan projects
  lib/constants.ts     data brand, kontak, dan navigasi
public/
  hero/                gambar wireframe dan hasil jadi (desktop dan mobile)
  projects/            gambar portfolio
```
