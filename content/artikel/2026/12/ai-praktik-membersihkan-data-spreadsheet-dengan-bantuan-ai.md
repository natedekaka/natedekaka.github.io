---
title: "AI Praktik: Membersihkan Data Spreadsheet dengan Bantuan AI"
date: 2026-12-31
publishedAt: "2026-12-31T10:00:00Z"
description: "Praktik membersihkan data spreadsheet dengan bantuan AI: rapikan nama, format tanggal, dan hapus duplikat pakai rumus/fitur yang tepat lalu verifikasi hasilnya."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "spreadsheet", "excel", "google-sheets", "data"]
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "sumber resmi; praktik instruksi jelas, konteks, format output, dan iterasi; akses 2026-12-31. Panduan dapat berubah."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "sumber resmi; strategi prompt (instruksi jelas, format/struktur output, iterasi); akses 2026-12-31. Panduan dapat berubah."
  - nama: "Microsoft Support - Top ten ways to clean your data"
    url: "https://support.microsoft.com/en-us/office/top-ten-ways-to-clean-your-data-2844b620-677c-47a7-ac3e-c2e157d1db19"
    catatan: "sumber resmi; panduan pembersihan data di Excel (mis. TRIM, format, duplikat); akses 2026-12-31. Fitur/tampilan dapat berbeda versi."
  - nama: "Google Docs Editors Help - Clean up data in Google Sheets"
    url: "https://support.google.com/docs/answer/10098582"
    catatan: "sumber resmi; fitur data cleanup di Google Sheets (mis. remove duplicates/trim whitespace); akses 2026-12-31. Fitur dapat berubah."
  - nama: "Simon Sez IT (YouTube) - Excel Crash Course: Data Cleaning in Excel"
    url: "https://www.youtube.com/watch?v=EwmuaqnoaKs"
    catatan: "sumber video edukasi (bukan kanal resmi Microsoft); relevan untuk contoh pembersihan data Excel; diperiksa 2026-12-31 (oEmbed judul/kanal tersedia); konten dapat berubah."
image: "/images/artikel/ai-praktik-membersihkan-data-spreadsheet-dengan-bantuan-ai/cover.svg"
draft: false
---

Data spreadsheet sering berantakan: nama ditulis "  ani   SARI ", tanggal campur format, dan ada baris duplikat. Kalau dibersihkan manual satu per satu, lama dan mudah salah.

Di praktik ini, kamu akan memakai AI sebagai asisten rumus. Kamu jelaskan masalah datanya, AI menuliskan rumus/ langkah pembersihan, lalu kamu **cek hasilnya** sebelum menimpa data asli.

![Diagram membersihkan data spreadsheet dengan bantuan AI](/images/artikel/ai-praktik-membersihkan-data-spreadsheet-dengan-bantuan-ai/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah praktik ini, kamu dapat:

- Menjelaskan masalah data dengan jelas saat meminta bantuan AI.
- Memakai AI untuk membuat rumus pembersihan nama, tanggal, dan duplikat.
- Memilih rumus/fitur yang sesuai (Excel atau Google Sheets).
- Memverifikasi hasil agar data tidak rusak.

## Sebelum mulai: aturan aman

- **Backup dulu.** Duplikat sheet/file sebelum membersihkan data.
- **Jangan timpa data asli langsung.** Pakai kolom bantu dulu (mis. kolom "Nama Bersih").
- **Jangan kirim data sensitif ke AI.** Samarkan nama, NIK, nomor HP, alamat, atau data pribadi.
- **Cek beberapa baris.** Rumus AI bisa salah atau tidak cocok dengan versi/locale spreadsheet kamu.

## Contoh masalah data

![Contoh sebelum dan sesudah pembersihan data spreadsheet](/images/artikel/ai-praktik-membersihkan-data-spreadsheet-dengan-bantuan-ai/diagram-alur-bersihkan-data.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate (contoh).*

Contoh data berantakan:

| Nama | Tanggal | Kelas |
|---|---|---|
|   ani   SARI  | 31/12/2026 | x-1 |
| BUDI  pratama | 2026-12-31 | X-1 |
| Ani Sari | 31/12/2026 | X-1 |
|   budi pratama | 31-12-2026 | x- 1 |

Masalahnya: spasi ganda, kapitalisasi tidak konsisten, format tanggal campur, dan duplikat.

## Langkah-langkah

### Langkah 1 — Jelaskan konteks ke AI

Prompt yang baik menyebutkan aplikasi dan struktur data.

**Prompt:**

```text
Saya pakai Google Sheets (atau Excel).
Saya punya data di kolom:
A = Nama, B = Tanggal, C = Kelas.
Masalah: nama ada spasi ganda dan huruf besar/kecil tidak konsisten,
tanggal formatnya campur, dan ada baris duplikat.

Tolong beri rumus/ langkah untuk membersihkan data.
Jangan ubah data asli langsung; pakai kolom bantu.
Jelaskan rumusnya singkat.
```

### Langkah 2 — Rapikan nama (spasi + kapitalisasi)

Minta rumus spesifik.

**Prompt lanjutan:**

```text
Buat rumus untuk membersihkan kolom Nama di A2.
Saya ingin spasi berlebih hilang dan huruf depan tiap kata kapital.
```

**Contoh rumus (umum):**

```text
=TRIM(PROPER(A2))
```

- `TRIM` membantu menghapus spasi berlebih.
- `PROPER` mengubah kapitalisasi jadi "Ani Sari".
- Jika ada karakter non-cetak, kadang perlu `CLEAN`: `=TRIM(CLEAN(PROPER(A2)))`.

**Catatan:** `PROPER` tidak selalu cocok untuk semua nama (mis. nama dengan aturan kapitalisasi khusus). Cek hasilnya.

### Langkah 3 — Rapikan tanggal

Tanggal paling sering bermasalah karena format/lokal berbeda (DD/MM/YYYY vs MM/DD/YYYY).

**Prompt lanjutan:**

```text
Kolom B berisi tanggal dengan format campur (31/12/2026, 2026-12-31, 31-12-2026).
Saya pakai Google Sheets dengan format tanggal lokal Indonesia.
Bagaimana cara menormalkan jadi format YYYY-MM-DD?
Kalau ada risiko salah tafsir tanggal, beri peringatan.
```

**Pendekatan aman:**

- Pastikan kolom tanggal dikenali sebagai tanggal (bukan teks).
- Di Google Sheets, cek lewat *Format > Number > Date*.
- Di Excel, cek *Number Format* dan gunakan *Text to Columns* / Power Query bila data kompleks.
- Jika format campur parah, minta AI membuat rumus berdasarkan pola data kamu, lalu uji beberapa baris dulu.

> Catatan: pembersihan tanggal bisa berbeda antar Excel/Google Sheets dan pengaturan locale. Jangan langsung percaya hasil tanpa cek.

### Langkah 4 — Hapus duplikat

Minta dua cara: fitur menu dan rumus.

**Prompt lanjutan:**

```text
Bagaimana cara menghapus duplikat berdasarkan Nama, Tanggal, dan Kelas?
Berikan 2 cara: pakai fitur menu dan pakai rumus.
Sebutkan untuk Excel dan Google Sheets.
```

**Contoh jawaban yang diharapkan:**

- **Google Sheets (menu):** pilih range data → *Data* → *Data cleanup* → *Remove duplicates*.
- **Excel (menu):** pilih range data → *Data* → *Remove Duplicates*.
- **Rumus (daftar unik):** `=UNIQUE(A2:C100)` (tersedia di Google Sheets dan Excel versi yang mendukung).

**Penting:** sebelum hapus duplikat, pastikan kolom mana yang jadi acuan duplikat.

### Langkah 5 — Verifikasi hasil

Jangan langsung pakai hasil akhir.

Checklist cepat:

- Cek 5-10 baris secara manual.
- Bandingkan jumlah baris sebelum/sesudah hapus duplikat.
- Pastikan tanggal tidak tertukar hari/bulan.
- Simpan data asli di sheet terpisah.

Jika ada yang salah, kirim balik ke AI:

```text
Rumus ini salah untuk baris 5 (hasilnya ... padahal seharusnya ...).
Perbaiki rumusnya. Saya pakai Google Sheets locale Indonesia.
```

## Template prompt siap pakai

```text
Saya pakai [Excel/Google Sheets].
Data saya ada di kolom: [jelaskan kolom].
Masalah data: [spasi ganda/kapitalisasi/tanggal campur/duplikat/dll].

Tolong bantu:
1. Rumus untuk membersihkan [kolom].
2. Cara menangani [masalah tanggal/duplikat].
3. Langkah verifikasi hasil.

Aturan:
- Jangan ubah data asli langsung, pakai kolom bantu.
- Jelaskan rumus singkat.
- Jika ada risiko salah (mis. format tanggal/locale), beri peringatan.
```

## Kesalahan umum

- **Langsung menimpa data asli.** Selalu pakai kolom bantu/backup.
- **Tidak menyebut aplikasi.** Rumus Excel dan Google Sheets bisa berbeda.
- **Tanggal salah tafsir.** 01/02 bisa berarti 1 Feb atau 2 Jan tergantung locale.
- **Duplikat dihapus tanpa cek kriteria.** Pastikan kolom pembandingnya benar.
- **Percaya rumus tanpa uji.** AI bisa memberi rumus yang tidak cocok dengan struktur datamu.

## Latihan singkat

1. Buat tabel kecil (10 baris) dengan nama berantakan, tanggal campur, dan 2 duplikat.
2. Minta AI rumus untuk rapikan nama.
3. Minta AI cara normalisasi tanggal sesuai aplikasi yang kamu pakai.
4. Hapus duplikat dengan fitur menu atau rumus.
5. Cek 3 baris manual sebelum pakai hasilnya.

## Foto contoh (konteks nyata)

![Closeup spreadsheet Excel di layar](/images/artikel/ai-praktik-membersihkan-data-spreadsheet-dengan-bantuan-ai/foto-closeup-spreadsheet-excel.jpg)
*Foto: Texas State Library and Archives Commission (Flickr) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Closeup_of_Excel_Spreadsheet_template_to_track_printouts_(29911005444).jpg) · lisensi: [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) · akses 2026-12-31. (diubah: resize ke lebar 1280px, kompresi JPG). Contoh konteks nyata tampilan spreadsheet untuk latihan pembersihan data.*

## Video pembelajaran

[Excel Crash Course - Data Cleaning in Excel - Microsoft Excel Tutorial (Simon Sez IT)](https://www.youtube.com/watch?v=EwmuaqnoaKs)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-31. Judul/kanal: "Excel Crash Course - Data Cleaning in Excel - Microsoft Excel Tutorial" - Simon Sez IT (terverifikasi lewat oEmbed). Video relevan sebagai contoh pembersihan data di Excel (bukan kanal resmi Microsoft). Judul/penyedia/ketersediaan dapat berubah.

## Cek hasil

- [ ] Data duplikat/kosong/format sudah diperbaiki sesuai aturan.
- [ ] Perubahan dicek di file salinan (data asli aman).
- [ ] Rumus/langkah pembersihan bisa dipakai ulang.

## Ringkasan

- AI sangat membantu menulis rumus pembersihan data, terutama jika kamu jelaskan konteksnya dengan jelas.
- Masalah umum: nama berantakan, tanggal campur format, dan duplikat.
- Selalu pakai kolom bantu/backup, lalu verifikasi hasilnya.
- Rumus bisa berbeda antara Excel dan Google Sheets, jadi sebutkan aplikasi dan locale.
