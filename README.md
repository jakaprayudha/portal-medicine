# Portal Medicine Enterprise

Website profil SIMRS Medicine Enterprise, dibangun dengan [Astro](https://astro.build): HTML statis, nyaris tanpa JavaScript, SEO per halaman.

## Perintah

```sh
npm install          # sekali saja
npm run dev          # server pengembangan: http://localhost:4321
npm run build        # hasil siap upload di folder dist/
npm run preview      # cek hasil build secara lokal
```

Build dengan domain (canonical, og:url, `sitemap-index.xml`, `robots.txt` lengkap):

```sh
SITE_URL=https://domain-anda.com npm run build
```

Tanpa `SITE_URL`, canonical dan sitemap sengaja tidak dibuat agar tidak menunjuk domain yang salah.

## Yang biasa diubah

| Apa | File |
| --- | --- |
| Nomor WhatsApp, nama brand | `src/data/site.ts` |
| Isi 35 modul (fitur, alur, integrasi, mockup) | `src/data/modules.ts` |
| Teks beranda (FAQ, paket, integrasi) | `src/pages/index.astro` |
| Tampilan | `src/styles/global.css` |
| Angka Wrapped 2026 | `src/data/wrapped.ts` |
| Status SATUSEHAT, BPJS, PACS, LIS | `src/data/compliance.ts` |
| Daftar & logo rumah sakit pengguna | `src/data/clients.ts`, `public/klien/` |
| Gambar preview share link (1200×630) | `src/pages/og/[slug].png.ts`, `src/lib/og.ts` |

Halaman modul (`/modul/<slug>/`) dibangkitkan otomatis dari `src/data/modules.ts` oleh `src/pages/modul/[slug].astro`. Menambah modul cukup dengan menambah satu objek di data.

## Deploy

Folder `dist/` berisi situs statis. Bisa di-upload ke hosting apa pun (cPanel, Nginx, Netlify, Vercel, Cloudflare Pages, GitHub Pages).

## Deploy ke medicine.sehatdigital.id

Website ini dilayani di **https://medicine.sehatdigital.id** (hosting Hostinger, folder `domains/sehatdigital.id/public_html/medicine`).

```sh
npm run deploy       # build dengan SITE_URL=https://medicine.sehatdigital.id lalu rsync ke server
```

- Butuh kunci SSH `~/.ssh/imzack_hostinger` yang terdaftar di hPanel → SSH Access.
- `rsync --delete`: isi folder subdomain disamakan persis dengan `dist/`.
- `public/.htaccess` ikut ter-upload (HTTPS, halaman 404, cache aset).
