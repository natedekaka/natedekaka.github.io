---
title: "AI Praktik: Membuat Rencana Pembelajaran dari Tujuan Belajar"
date: 2026-12-29
publishedAt: "2026-12-29T18:00:00Z"
description: "Praktik memakai AI untuk mengubah satu tujuan belajar menjadi draf rencana pembelajaran: alur kegiatan, asesmen, dan diferensiasi yang siap ditinjau guru."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "pendidikan"]
tags: ["ai", "literasi-digital", "guru", "rencana-pembelajaran", "asesmen"]
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "praktik menulis prompt yang jelas (instruksi, konteks, contoh, batasan); akses 2026-12-29. Praktik/fitur dapat berubah."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "strategi desain prompt (konteks, instruksi, format/contoh); akses 2026-12-29. Panduan dapat berubah."
  - nama: "UNESCO - Guidance for generative AI in education and research (2023)"
    url: "https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research"
    catatan: "panduan penggunaan AI generatif di pendidikan/riset; menekankan penggunaan yang manusiawi, etis, dan sesuai konteks. Akses 2026-12-29."
image: "/images/artikel/rencana-pembelajaran-dari-tujuan-belajar-ai/cover.svg"
draft: false
---

Menyusun rencana pembelajaran sering memakan waktu: mulai dari merumuskan alur kegiatan, menentukan asesmen, sampai menyiapkan diferensiasi untuk kebutuhan siswa yang beragam. Padahal, titik awalnya sering hanya satu hal: **tujuan belajar**.

AI bisa membantu mengubah satu tujuan belajar menjadi **draf** rencana pembelajaran. Kata kuncinya: *draf*. AI membantu mempercepat, tetapi guru tetap yang paling paham konteks kelas, karakter siswa, dan kurikulum yang dipakai.

Di praktik ini, kamu akan mengubah **1 tujuan belajar** menjadi rencana yang berisi **alur kegiatan, asesmen, dan diferensiasi**.

![Diagram alur satu tujuan belajar diubah AI menjadi alur kegiatan, asesmen, dan diferensiasi lalu ditinjau guru](/images/artikel/rencana-pembelajaran-dari-tujuan-belajar-ai/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mengikuti praktik ini, kamu dapat:

- Menulis tujuan belajar yang cukup jelas sebagai bahan prompt.
- Memakai AI untuk membuat draf alur kegiatan, asesmen, dan diferensiasi.
- Meninjau dan menyesuaikan hasil AI agar sesuai konteks kelas.
- Menghindari kesalahan umum saat memakai AI untuk perencanaan pembelajaran.

## Konsep inti

### Kenapa mulai dari tujuan belajar?

Tujuan belajar adalah kompas. Kalau tujuannya belum jelas, kegiatan bisa ramai tetapi tidak mengarah. Kalau tujuannya jelas, AI lebih mudah membuat draf yang relevan.

Contoh tujuan belajar yang cukup jelas:

```text
Siswa kelas X dapat menjelaskan pengertian kecerdasan artifisial (AI) dan menyebutkan 2 contoh penggunaannya dalam kehidupan sehari-hari.
```

Tujuan ini sudah menyebutkan: **siapa** (siswa kelas X), **kemampuan** (menjelaskan dan menyebutkan), dan **materi** (AI + contoh).

### Peran AI dan peran guru

| AI membantu | Guru tetap menentukan |
|---|---|
| Membuat draf cepat | Kesesuaian dengan kurikulum/CP/ATP sekolah |
| Memberi alternatif kegiatan | Konteks kelas, waktu nyata, fasilitas |
| Menyusun contoh asesmen | Penilaian yang adil dan relevan |
| Memberi ide diferensiasi | Kebutuhan nyata siswa |

> **Penting:** jangan masukkan data pribadi siswa (nama lengkap, nilai, kondisi sensitif) ke AI.

![Suasana kelas saat kegiatan belajar](/images/artikel/rencana-pembelajaran-dari-tujuan-belajar-ai/foto-classroom-wikimedia.jpg)
*Foto: Vgrigas (Victor Grigas), "Class in Sinenjongo High School, Joe Slovo Park, Cape Town, South Africa" (Wikimedia Commons, 2013) · https://commons.wikimedia.org/wiki/File:Class_in_Sinenjongo_High_School,_Joe_Slovo_Park,_Cape_Town,_South_Africa-3341.jpg · CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0) · akses 2026-12-29. Diubah: diubah ukurannya (resized) ke lebar 1280px.*

## Praktik: 1 tujuan belajar jadi rencana pembelajaran

### Langkah 1 — Tulis tujuan belajar

**Lakukan:** tulis tujuan belajar dalam 1 kalimat yang jelas.

```text
Tujuan belajar:
Siswa kelas X dapat menjelaskan pengertian kecerdasan artifisial (AI) dan menyebutkan 2 contoh penggunaannya dalam kehidupan sehari-hari.
```

**Hasil yang diharapkan:** tujuan spesifik, bisa diamati, dan sesuai level siswa.

### Langkah 2 — Minta AI membuat alur kegiatan

Gunakan prompt yang jelas:

```text
Peran: Kamu adalah asisten guru Informatika SMA.
Tugas: Buatkan draf alur kegiatan pembelajaran dari tujuan belajar berikut.
Tujuan belajar: "Siswa kelas X dapat menjelaskan pengertian kecerdasan artifisial (AI) dan menyebutkan 2 contoh penggunaannya dalam kehidupan sehari-hari."
Batasan:
- Durasi 1 pertemuan (45 menit).
- Format: Pembuka (5 menit), Inti (35 menit), Penutup (5 menit).
- Aktivitas sederhana, bisa dilakukan di kelas biasa.
- Bahasa Indonesia jelas dan praktis.
- Jangan menambah data/kurikulum yang tidak saya berikan. Jika ada asumsi, tulis "asumsi".
Contoh format:
Pembuka: ...
Inti: langkah 1..., langkah 2...
Penutup: ...
```

**Hasil yang diharapkan:** draf alur kegiatan yang terstruktur dan bisa langsung diedit.

### Langkah 3 — Minta asesmen

Lanjutkan di percakapan yang sama:

```text
Tugas: Buatkan asesmen untuk tujuan belajar yang sama.
Batasan:
- 1 asesmen diagnostik singkat (awal).
- 1 asesmen formatif (selama/akhir kegiatan).
- Sertakan kriteria cek sederhana (rubrik singkat 3 level: belum, cukup, baik).
- Asesmen harus selaras dengan tujuan belajar.
Format: tabel.
```

**Hasil yang diharapkan:** asesmen yang tidak terpisah dari tujuan belajar.

### Langkah 4 — Minta diferensiasi

```text
Tugas: Tambahkan diferensiasi pembelajaran untuk rencana ini.
Batasan:
- Berikan 2 strategi untuk siswa yang butuh dukungan.
- Berikan 2 strategi untuk siswa yang siap tantangan lanjutan.
- Tetap pada tujuan belajar yang sama.
- Praktis, bisa diterapkan di kelas dengan fasilitas terbatas.
Format: tabel (kelompok kebutuhan, strategi, contoh kegiatan).
```

**Hasil yang diharapkan:** rencana lebih inklusif dan realistis.

## Contoh hasil draf (ringkas)

Berikut gambaran hasil yang bisa kamu harapkan (ringkas):

### Alur kegiatan (45 menit)

| Bagian | Waktu | Kegiatan |
|---|---:|---|
| Pembuka | 5 menit | Guru menanyakan: "Aplikasi apa yang pernah memberi rekomendasi video/musik?" Siswa menjawab singkat. Guru menyampaikan tujuan belajar. |
| Inti | 35 menit | (1) Guru menjelaskan konsep AI dengan bahasa sederhana. (2) Siswa berpasangan mencari 2 contoh AI di kehidupan sehari-hari. (3) Tiap pasangan menuliskan: nama contoh, fungsi, mengapa termasuk AI. (4) Beberapa pasangan berbagi hasil. |
| Penutup | 5 menit | Siswa menulis 1 kalimat definisi AI + 2 contoh. Guru memberi umpan balik singkat. |

### Asesmen (contoh)

| Jenis | Waktu | Pertanyaan/tugas | Kriteria cek |
|---|---|---|---|
| Diagnostik | Awal | "Menurutmu, apa itu AI? Sebutkan 1 contoh." | Belum: belum tepat. Cukup: ada ide dasar. Baik: definisi sederhana tepat. |
| Formatif | Penutup | Tulis definisi AI + 2 contoh penggunaannya. | Belum: <1 contoh benar. Cukup: definisi umum + 1 contoh. Baik: definisi jelas + 2 contoh relevan. |

### Diferensiasi (contoh)

| Kelompok kebutuhan | Strategi | Contoh |
|---|---|---|
| Butuh dukungan | Beri contoh pilihan | Sediakan daftar contoh (Google Maps, rekomendasi YouTube, filter spam), siswa memilih dan menjelaskan. |
| Butuh dukungan | Template kalimat | "AI adalah ____. Contohnya ____ karena ____." |
| Tantangan lanjutan | Analisis lebih dalam | Siswa menjelaskan data apa yang mungkin dipakai contoh AI tersebut. |
| Tantangan lanjutan | Bandingkan | Bandingkan program biasa vs AI dari satu contoh. |

> **Catatan:** ini draf contoh. Guru perlu menyesuaikan dengan kurikulum, karakter kelas, waktu, dan fasilitas sekolah.

## Checklist review guru (wajib)

Sebelum dipakai, cek draf AI dengan daftar ini:

- [ ] Tujuan belajar sesuai kurikulum/CP-ATP sekolah.
- [ ] Alur kegiatan realistis untuk waktu dan fasilitas kelas.
- [ ] Bahasa instruksi jelas untuk siswa.
- [ ] Asesmen benar-benar mengukur tujuan belajar.
- [ ] Diferensiasi masuk akal (bukan sekadar hiasan).
- [ ] Tidak ada data pribadi siswa yang dimasukkan ke AI.
- [ ] Fakta/contoh/istilah sudah dicek (AI bisa salah).
- [ ] Tidak ada bias, stereotip, atau konten tidak pantas.

## Kesalahan umum

- **Tujuan terlalu umum:** "Belajar AI" terlalu luas; buat spesifik.
- **Langsung pakai tanpa review:** draf AI bisa tidak sesuai kurikulum atau konteks kelas.
- **Asesmen tidak nyambung:** kegiatan seru, tapi tidak mengukur tujuan.
- **Diferensiasi palsu:** hanya menambah soal lebih banyak, bukan dukungan yang tepat.
- **Terlalu percaya AI:** istilah, contoh, atau kebijakan bisa keliru.

## Video pembelajaran

[Membuat Modul Ajar Lebih Cepat dan Cerdas dengan Teknologi AI (Artificial Intelligence) — Guru Pembelajar Indonesia](https://www.youtube.com/watch?v=q3VJJDKvPRs)

*Catatan akses: video diperiksa 2026-12-29 (Bahasa Indonesia, kanal Guru Pembelajar Indonesia). Video membahas pembuatan modul ajar dengan bantuan AI; relevan dengan praktik menyusun rencana pembelajaran berbantuan AI. Video diputar lewat domain privasi `youtube-nocookie` oleh situs; konten dapat berubah/tersedia sewaktu-waktu.*

## Ringkasan

- Mulai dari **1 tujuan belajar** yang jelas.
- Gunakan AI untuk membuat draf **alur kegiatan, asesmen, dan diferensiasi**.
- Perlakukan hasil AI sebagai draf: guru wajib review, sesuaikan konteks, dan cek akurasi.
- AI mempercepat perencanaan, tetapi keputusan pembelajaran tetap ada di tangan guru.
