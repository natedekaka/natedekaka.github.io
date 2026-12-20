# Catatan AI dan Informatika Nate

Website statis pribadi milik **Daniarsyah (Nate)**, Guru Informatika.

- Situs: https://natedekaka.github.io/informatika.github.io/
- Nama situs: **Catatan AI dan Informatika Nate**
- Fokus: artikel Informatika SMA (Kelas X, XI, XII), materi AI (SMA + Umum), dan catatan kegiatan mengajar/personal.

## Stack

- Astro (static site generation)
- Tailwind CSS v4
- Konten Markdown di folder `content/`
- Deploy: GitHub Actions → GitHub Pages

## Menjalankan lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

## Menambah konten

### Artikel
Buat file baru:

```text
content/artikel/YYYY/MM/slug.md
```

Gunakan frontmatter:

```yaml
---
title: "Judul materi"
date: 2026-12-20
description: "Ringkasan singkat."
kelas: "X" # X | XI | XII | Umum
elemen: "BK"
topik: ["ai"]
tags: ["informatika-sma", "ai"]
sumber:
  - nama: "Nama sumber"
    url: "https://..."
    catatan: "resmi/akses 2026-12-20"
draft: false
---
```

### Kegiatan
Buat file baru:

```text
content/kegiatan/YYYY/MM/slug.md
```

Frontmatter:

```yaml
---
title: "Judul kegiatan"
date: 2026-12-20
description: "Ringkasan singkat."
jenis: "kegiatan" # kegiatan | mengajar | refleksi | dokumentasi | personal
tags: ["kegiatan-guru"]
draft: false
---
```

## Catatan sumber

- Materi kurikulum SMA: prioritaskan sumber resmi Kemendikdasmen/Kemendikbudristek.
- Materi AI/teknologi cepat berubah: cantumkan sumber kredibel/primer dan tanggal akses/versi.
- Jangan publish klaim yang belum diverifikasi.

## Deploy

Workflow GitHub Actions ada di `.github/workflows/pages.yml`.

- Push ke `main` akan menjalankan build dan deploy ke GitHub Pages (setelah Pages diaktifkan dengan source GitHub Actions).
- PR hanya menjalankan build/check.

## Lisensi konten

Konten milik pemilik situs kecuali dinyatakan lain. Cek lisensi/atribusi untuk aset pihak ketiga.
