---
title: "AI Praktik: Membuat Rubrik Penilaian Proyek dalam 10 Menit"
date: 2026-12-31
publishedAt: "2026-12-31T07:00:00Z"
description: "Praktik cepat membuat rubrik penilaian proyek dengan AI: tentukan konteks, hasilkan draf kriteria-level-deskriptor, lalu tinjau agar adil, jelas, dan siap dipakai."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "asesmen", "rubrik", "guru", "belajar"]
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "sumber resmi; praktik instruksi jelas, konteks, format output, dan iterasi; akses 2026-12-31. Panduan dapat berubah."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "sumber resmi; strategi prompt (instruksi jelas, format/struktur output, iterasi); akses 2026-12-31. Panduan dapat berubah."
  - nama: "CTL at UofA (YouTube) - Creating Effective Rubrics"
    url: "https://www.youtube.com/watch?v=z2VkENHqSGg"
    catatan: "sumber edukasi kredibel (Centre for Teaching and Learning, University of Alberta); konsep rubrik efektif, jenis, dan pertimbangan pembuatan; diperiksa 2026-12-31 (oEmbed judul/kanal tersedia); konten dapat berubah."
image: "/images/artikel/ai-praktik-membuat-rubrik-penilaian-proyek-dalam-10-menit/cover.svg"
draft: false
---

Membuat rubrik penilaian proyek sering memakan waktu. Guru tahu apa yang ingin dinilai, tapi menuliskannya jadi kriteria, level capaian, dan deskriptor yang jelas itu butuh energi. Akibatnya, penilaian jadi terasa subjektif: "bagus", "kurang rapi", atau "sudah cukup".

Di praktik ini, kamu akan memakai AI untuk membuat **draf rubrik penilaian proyek dalam 10 menit**. AI membantu menyusun struktur awal; kamu tetap meninjau agar rubrik sesuai konteks kelas.

![Diagram membuat rubrik penilaian proyek dengan AI](/images/artikel/ai-praktik-membuat-rubrik-penilaian-proyek-dalam-10-menit/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah praktik ini, kamu dapat:

- Menjelaskan komponen rubrik: kriteria, level capaian, dan deskriptor.
- Menulis prompt yang menghasilkan draf rubrik proyek yang rapi.
- Memperbaiki deskriptor agar spesifik dan mudah diamati.
- Meninjau rubrik sebelum dipakai ke siswa.

## Apa itu rubrik?

Rubrik adalah alat penilaian yang menjelaskan **apa yang dinilai** dan **seberapa baik capaian itu**.

Komponen utamanya:

- **Kriteria** — aspek yang dinilai (mis. isi, desain, kerja sama).
- **Level capaian** — tingkatan (mis. 4 Sangat baik sampai 1 Perlu bimbingan).
- **Deskriptor** — penjelasan konkret untuk tiap level.

![Diagram komponen rubrik penilaian proyek](/images/artikel/ai-praktik-membuat-rubrik-penilaian-proyek-dalam-10-menit/diagram-komponen-rubrik.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

Rubrik yang baik membantu guru menilai lebih konsisten, dan membantu siswa memahami target kualitas sejak awal.

## Kapan rubrik proyek dibutuhkan?

Contoh:

- Proyek poster kampanye digital.
- Video penjelasan materi.
- Presentasi kelompok.
- Produk/artefak Informatika (mis. program sederhana, website, infografis).
- Laporan proyek atau portofolio.

## Langkah-langkah (10 menit)

### Langkah 1 (2 menit) — Tulis konteks proyek

Sebelum minta AI, siapkan konteks singkat. Ini bagian paling penting.

**Isi konteks:**

```text
Mata pelajaran/topik: Informatika - kampanye digital aman
Tugas proyek: membuat poster digital tentang keamanan akun
Kelas/usia: SMA kelas X
Waktu pengerjaan: 1 minggu
Produk yang dikumpulkan: poster (gambar) + penjelasan singkat
Tujuan penilaian: menilai isi, desain, dan tanggung jawab pengerjaan
```

### Langkah 2 (2 menit) — Minta draf rubrik

Gunakan prompt yang meminta format tabel.

**Prompt:**

```text
Buatkan draf rubrik penilaian proyek dalam bentuk tabel.

Konteks:
- Mata pelajaran: Informatika
- Proyek: poster digital tentang keamanan akun
- Kelas: SMA kelas X
- Produk: poster + penjelasan singkat

Format tabel:
Kriteria | 4 (Sangat baik) | 3 (Baik) | 2 (Cukup) | 1 (Perlu bimbingan)

Buat 4-5 kriteria yang relevan.
Deskriptor harus spesifik, bisa diamati, dan menggunakan bahasa yang mudah dipahami siswa.
Jangan gunakan kata kabur seperti "bagus" tanpa indikator.
```

**Hasil yang diharapkan:** tabel rubrik awal yang sudah terstruktur.

### Langkah 3 (3 menit) — Perbaiki deskriptor

Draf AI sering masih umum. Minta perbaikan.

**Prompt lanjutan:**

```text
Perbaiki rubrik di atas.
Untuk setiap deskriptor, buat lebih konkret dan bisa diamati.
Contoh perbaikan: bukan "desain bagus", tapi "teks terbaca, tata letak rapi, warna kontras".
Pertahankan 4 level, tapi bedakan setiap level dengan jelas.
```

Ini langkah yang membuat rubrik benar-benar bisa dipakai.

### Langkah 4 (2 menit) — Sesuaikan bobot dan konteks kelas

Minta AI menyesuaikan, lalu kamu tentukan keputusan akhir.

**Prompt lanjutan:**

```text
Tambahkan kolom "Bobot" (persentase) dengan total 100%.
Sesuaikan untuk proyek siswa SMA kelas X.
Berikan versi final yang ringkas.
```

Kamu bisa ubah bobot sesuai prioritas pembelajaran (mis. isi 40%, desain 25%, kreativitas 20%, proses 15%).

### Langkah 5 (1 menit) — Cek cepat sebelum dipakai

Sebelum dibagikan ke siswa, cek:

- Apakah siswa bisa memahami tiap deskriptor?
- Apakah perbedaan level 4, 3, 2, 1 jelas?
- Apakah semua kriteria memang diajarkan/ditugaskan?
- Apakah rubrik bisa dipakai dua guru dengan hasil yang relatif konsisten?

Jika ada yang kurang cocok, minta AI merevisi bagian tertentu saja.

## Contoh draf rubrik (ringkas)

| Kriteria | 4 (Sangat baik) | 3 (Baik) | 2 (Cukup) | 1 (Perlu bimbingan) |
|---|---|---:|---:|---|
| Isi/konten | Pesan keamanan akun akurat, lengkap, dan relevan. | Pesan akurat, ada 1 bagian kurang lengkap. | Sebagian pesan kurang tepat/kurang lengkap. | Pesan tidak sesuai tujuan. |
| Kerapian desain | Tata letak rapi, teks mudah dibaca, visual mendukung pesan. | Cukup rapi dan terbaca. | Kurang rapi atau sebagian sulit dibaca. | Sulit dibaca/tidak teratur. |
| Kreativitas | Ide visual asli dan menarik tanpa mengurangi kejelasan pesan. | Ada ide menarik, masih bisa diperkuat. | Ide masih umum. | Belum ada usaha pengembangan ide. |
| Proses/tanggung jawab | Mengumpulkan tepat waktu dan mengikuti semua instruksi. | Tepat waktu, ada 1 instruksi terlewat. | Terlambat atau beberapa instruksi terlewat. | Tidak mengikuti instruksi utama. |

*Catatan: ini contoh draf. Sesuaikan kriteria dan bobot dengan tujuan pembelajaran, kurikulum, dan kesepakatan kelas.*

## Template prompt siap pakai

```text
Buatkan rubrik penilaian proyek dalam tabel.

Konteks:
- Mapel/topik: [ ... ]
- Proyek/tugas: [ ... ]
- Kelas/level: [ ... ]
- Produk yang dikumpulkan: [ ... ]
- Tujuan penilaian: [ ... ]

Format:
Kriteria | 4 (Sangat baik) | 3 (Baik) | 2 (Cukup) | 1 (Perlu bimbingan) | Bobot

Aturan:
- 4-6 kriteria saja.
- Deskriptor spesifik, bisa diamati, bahasa sederhana.
- Bedakan tiap level dengan jelas.
- Jangan pakai kata kabur tanpa indikator.
- Total bobot 100%.
```

## Kesalahan umum

- **Deskriptor kabur.** "Sangat kreatif" tanpa indikator sulit dinilai konsisten.
- **Terlalu banyak kriteria.** Rubrik jadi lelah dipakai. Mulai dari 4-6 kriteria.
- **Level tidak berbeda jelas.** Level 3 dan 4 terasa mirip.
- **Tidak sesuai tugas.** Kriteria menilai hal yang tidak pernah diajarkan.
- **Langsung percaya draf AI.** AI membantu struktur, tapi guru perlu menyesuaikan konteks kelas.

## Foto contoh (konteks nyata)

![Siswa mengerjakan proyek bersama di kelas](/images/artikel/ai-praktik-membuat-rubrik-penilaian-proyek-dalam-10-menit/foto-siswa-mengerjakan-proyek-bersama.jpg)
*Foto: Aaron Truth (karya sendiri) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Students_doing_project_work_together.jpg) · lisensi: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) · akses 2026-12-31. (diubah: resize ke lebar 1280px, kompresi JPG). Contoh konteks nyata kerja proyek siswa yang dapat dinilai dengan rubrik.*

## Video pembelajaran

[Creating Effective Rubrics (CTL at UofA)](https://www.youtube.com/watch?v=z2VkENHqSGg)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-31. Judul/kanal: "Creating Effective Rubrics" - CTL at UofA (Centre for Teaching and Learning, University of Alberta), terverifikasi lewat oEmbed. Video relevan untuk memahami konsep rubrik efektif dan pertimbangan pembuatannya. Judul/penyedia/ketersediaan dapat berubah.

## Cek hasil

- [ ] Kriteria rubrik sesuai tujuan tugas.
- [ ] Deskriptor tiap level jelas dan bisa dibedakan.
- [ ] Rubrik sudah dibaca ulang dan disesuaikan sebelum dipakai menilai siswa.

## Ringkasan

- Rubrik membuat penilaian proyek lebih jelas, adil, dan mudah dipahami.
- AI bisa membantu membuat draf rubrik cepat: kriteria, level, dan deskriptor.
- Kunci kualitas rubrik ada pada konteks tugas dan deskriptor yang spesifik.
- Guru tetap perlu meninjau dan menyesuaikan rubrik sebelum dipakai di kelas.
