---
title: "Membersihkan Data Kotor di Spreadsheet: Hapus Duplikat dan Perbaiki Salah Ketik"
date: 2026-12-28
publishedAt: "2026-12-28T00:00:00Z"
description: "Tutorial praktik Kelas X membersihkan data kotor di Google Sheets/Excel: teori data cleaning, lalu hapus duplikat, rapikan spasi/kapital, dan perbaiki salah ketik."
kelas: "X"
elemen: "AD"
topik: ["analisis-data", "spreadsheet", "literasi-digital"]
tags: ["informatika-sma", "kelas-x", "spreadsheet", "google-sheets", "excel", "data-cleaning", "analisis-data", "tutorial"]
seri:
  id: spreadsheet-dasar-kelas-x
  judul: "Spreadsheet Dasar Kelas X"
  bagian: 3
  total: 5
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase E"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-e/"
    catatan: "sumber resmi; Fase E (Kelas X) mencakup analisis data; akses 2026-12-28"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-28"
  - nama: "Google Docs Editors Help - Clean up data in Google Sheets"
    url: "https://support.google.com/docs/answer/10098582"
    catatan: "panduan resmi Google Sheets; fitur pembersihan data; akses 2026-12-28"
  - nama: "Microsoft Support - Find and remove duplicates"
    url: "https://support.microsoft.com/en-us/office/find-and-remove-duplicates-00e35bea-b46a-4d5d-b28e-66a552dc138d"
    catatan: "panduan resmi Microsoft Excel; menghapus duplikat; akses 2026-12-28"
image: "/images/artikel/membersihkan-data-kotor-di-spreadsheet-hapus-duplikat-kelas-x/cover.svg"
draft: false
---

Data yang "kotor" bikin hasil hitung jadi salah: nama dobel ikut terhitung, salah ketik bikin data terpisah, spasi berlebih bikin pencarian gagal. Sebelum analisis, datanya perlu **dibersihkan** dulu.

Tutorial ini praktik merapikan daftar nama siswa yang berantakan di Google Sheets / Excel: rapikan teks, perbaiki salah ketik, lalu hapus duplikat.

![Ilustrasi data kotor menjadi data bersih](/images/artikel/membersihkan-data-kotor-di-spreadsheet-hapus-duplikat-kelas-x/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Menjelaskan apa itu data kotor dan contohnya.
- Merapikan spasi dan kapitalisasi teks di spreadsheet.
- Memperbaiki salah ketik sederhana.
- Menghapus data duplikat dengan aman.
- Mengecek ulang data setelah dibersihkan.

## Prasyarat

- Bisa memakai Google Sheets atau Microsoft Excel dasar.
- Paham baris/kolom sederhana.

## Alat & bahan

- Laptop/PC.
- Google Sheets (browser) atau Microsoft Excel.
- Data contoh daftar nama siswa (boleh dibuat sendiri).

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 30–40 menit.
- Tingkat: pemula (Kelas X).

## Konsep/teori dasar

**Data kotor (dirty data)** adalah data yang tidak rapi/tidak konsisten sehingga sulit dipakai atau menyesatkan hasil analisis.

Contoh masalah umum:

| Masalah | Contoh | Dampak |
|---|---|---|
| **Spasi ganda/tersembunyi** | `  Andi  Saputra  ` | sulit dicocokkan/diurutkan |
| **Kapitalisasi tidak konsisten** | `aNDi saputra` | terlihat tidak rapi, bisa terpisah saat analisis |
| **Salah ketik** | `Budi Santsoo` | nama jadi kategori berbeda |
| **Duplikat** | nama sama muncul 2x | jumlah siswa jadi salah |
| **Format tidak konsisten** | `X1`, `X-1`, `10-1` | sulit dikelompokkan |

**Prinsip aman data cleaning:**
- Selalu **buat salinan** data asli sebelum dibersihkan.
- Bersihkan bertahap, lalu cek hasil.
- Jangan menghapus data yang belum yakin.

![Alur membersihkan data kotor](/images/artikel/membersihkan-data-kotor-di-spreadsheet-hapus-duplikat-kelas-x/diagram-data-kotor-ke-bersih.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

![Foto siswa menggunakan laptop](/images/artikel/membersihkan-data-kotor-di-spreadsheet-hapus-duplikat-kelas-x/foto-siswa-laptop.jpg)

*Foto: siswa menggunakan laptop (ilustrasi aktivitas kerja data/digital). Sumber: techsrc2371 (Flickr)/Wikimedia Commons, [Student_using_Laptop.jpg](https://commons.wikimedia.org/wiki/File:Student_using_Laptop.jpg), lisensi [CC BY 2.0](https://creativecommons.org/licenses/by/2.0), akses 2026-12-28.*

## Langkah-langkah

### Langkah 1 — Siapkan data berantakan

**Lakukan:**
1. Buat sheet baru bernama `Data Siswa`.
2. Buat kolom: `No`, `Nama Siswa`, `Kelas`.
3. Isi data contoh yang sengaja "kotor" (ada spasi, kapital acak, duplikat, salah ketik).
4. Duplikat sheet/tab sebagai cadangan (`Data Asli`).

Contoh data:

| No | Nama Siswa | Kelas |
|---:|---|---|
| 1 | `  aNDi  Saputra ` | X-1 |
| 2 | Siti Nurhaliza | X-1 |
| 3 | `Budi  Santoso` | X-1 |
| 4 | Siti Nurhaliza | X-1 |
| 5 | `Andi Saputra` | X-1 |
| 6 | `Rina  Putri` | X-1 |
| 7 | `Budi Santsoo` | X-1 |

**Hasil yang diharapkan:** Ada data latihan dan cadangan data asli.

### Langkah 2 — Rapikan spasi dan kapitalisasi

**Lakukan (pilih sesuai alat):**

**Google Sheets / Excel (rumus):**
- Hapus spasi berlebih: `=TRIM(A2)`
- Rapikan kapitalisasi nama: `=PROPER(TRIM(A2))`

Contoh: `=PROPER(TRIM(B2))` pada kolom bantu, lalu salin hasilnya (Paste values) ke kolom utama.

**Google Sheets (menu):**
- *Data > Data cleanup > Trim whitespace* (untuk spasi).

**Hasil yang diharapkan:** Spasi ganda hilang, huruf nama konsisten.

### Langkah 3 — Perbaiki salah ketik

**Lakukan:**
1. Gunakan **Find and Replace** (Ctrl+H / Cmd+H).
2. Contoh: cari `Santsoo` ganti jadi `Santoso`.
3. Cek juga variasi penulisan kelas (`X1` → `X-1`) jika ada.
4. Untuk data besar, gunakan filter/sort agar salah ketik terlihat.

**Hasil yang diharapkan:** Kesalahan ketik umum terkoreksi.

### Langkah 4 — Hapus duplikat

**Lakukan:**
- **Google Sheets:** pilih data → *Data > Data cleanup > Remove duplicates* → pilih kolom yang dicek → Remove duplicates.
- **Excel:** pilih data → *Data > Remove Duplicates* → pilih kolom → OK.

Tips: untuk daftar nama siswa, cek kolom `Nama Siswa` (dan `Kelas` bila perlu).

**Hasil yang diharapkan:** Baris duplikat hilang, data unik tersisa.

### Langkah 5 — Cek ulang hasil

**Lakukan:**
1. Urutkan (Sort) nama A–Z.
2. Gunakan Filter untuk melihat variasi nilai.
3. Hitung jumlah baris sebelum dan sesudah.
4. Pastikan tidak ada nama yang terhapus salah.

**Hasil yang diharapkan:** Data bersih, unik, dan siap dipakai.

![Contoh data sebelum dan sesudah dibersihkan](/images/artikel/membersihkan-data-kotor-di-spreadsheet-hapus-duplikat-kelas-x/screenshot-data-sebelum-sesudah.png)

*Gambar: tangkapan layar contoh data sebelum/sesudah dibersihkan (karya sendiri, diambil 2026-12-28). Tampilan Google Sheets/Excel dapat berbeda.*

## Verifikasi hasil

- [ ] Ada salinan data asli.
- [ ] Spasi berlebih sudah dirapikan.
- [ ] Kapitalisasi nama konsisten.
- [ ] Salah ketik utama sudah diperbaiki.
- [ ] Duplikat sudah dihapus.
- [ ] Jumlah data akhir masuk akal.

## Troubleshooting / kesalahan umum

- **Gejala:** Duplikat tetap ada. → **Penyebab:** ada spasi/kapitalisasi berbeda. → **Solusi:** TRIM/rapikan dulu, baru Remove duplicates.
- **Gejala:** Nama jadi salah setelah Replace. → **Penyebab:** replace terlalu luas. → **Solusi:** gunakan "Match case"/cek satu per satu, atau undo.
- **Gejala:** Data penting hilang. → **Penyebab:** salah pilih kolom saat remove duplicates. → **Solusi:** pakai salinan data asli, ulangi dengan kolom tepat.
- **Gejala:** Rumus tidak berubah. → **Penyebab:** masih rumus, bukan nilai. → **Solusi:** Copy → Paste values.

## Tantangan lanjutan

1. Tambahkan kolom `NIS` dan bersihkan duplikat berdasarkan NIS.
2. Gunakan Data Validation untuk membatasi kelas hanya `X-1` sampai `X-6`.
3. Buat tabel ringkas jumlah siswa per kelas setelah data bersih.
4. Coba fitur "Cleanup suggestions" (Google Sheets) dan nilai sarannya.

## Video pembelajaran

[How to Remove Duplicates in Google Sheets (Coupler.io Academy)](https://www.youtube.com/watch?v=_tpSUAJnlV0)

[How to Remove Duplicates in Excel (Kevin Stratvert)](https://www.youtube.com/watch?v=7hJstN44pTE)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-28. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris sebagai pelengkap praktik.

## Cek hasil

- [ ] Data duplikat/kosong/format sudah diperbaiki.
- [ ] Aku bekerja di salinan (data asli aman).
- [ ] Tabel jadi rapi dan siap dipakai untuk hitung/grafik.

## Ringkasan

- Data kotor (duplikat, salah ketik, spasi, format tidak konsisten) bisa merusak hasil analisis.
- Bersihkan bertahap: rapikan teks → perbaiki salah ketik → hapus duplikat → cek ulang.
- Selalu simpan salinan data asli sebelum data cleaning.
- Google Sheets dan Excel punya fitur bawaan untuk membersihkan data dengan cepat.
