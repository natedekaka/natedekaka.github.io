---
title: "Proyek Otomasi Bilangan Biner: Konversi DEC2BIN/BIN2DEC di Spreadsheet"
date: 2026-12-25
publishedAt: "2026-12-25T04:38:00Z"
description: "Proyek Informatika Kelas XII (TIK): membangun lembar konversi biner otomatis di Google Sheets/Microsoft Excel dengan DEC2BIN, BIN2DEC, IF, COUNTIF, validasi input, dan cek balik—menggunakan data dummy."
kelas: "XII"
elemen: "TIK"
topik: ["bilangan-biner"]
tags: ["informatika-sma", "kelas-xii", "bilangan-biner", "proyek", "dec2bin", "bin2dec", "google-sheets", "microsoft-excel"]
sumber:
  - nama: "Wikipedia - Binary number"
    url: "https://en.wikipedia.org/wiki/Binary_number"
    catatan: "konsep bilangan biner (basis 2); akses 2026-12-25"
  - nama: "Google Docs Editors Help - Google Sheets function list"
    url: "https://support.google.com/docs/table/25273"
    catatan: "daftar fungsi Google Sheets, termasuk DEC2BIN, BIN2DEC, IF, COUNTIF; akses 2026-12-25"
  - nama: "Microsoft Support - DEC2BIN function"
    url: "https://support.microsoft.com/en-us/excel/functions/dec2bin-function"
    catatan: "sintaks DEC2BIN(number, [places]), rentang -512..511; akses 2026-12-25"
  - nama: "Microsoft Support - BIN2DEC function"
    url: "https://support.microsoft.com/en-us/excel/functions/bin2dec-function"
    catatan: "sintaks BIN2DEC(number), maks. 10 karakter (10 bit); akses 2026-12-25"
image: "/images/artikel/proyek-otomasi-bilangan-biner-konversi-dec2bin-bin2dec-kelas-xii/cover.svg"
draft: false
---

Setelah memahami dasar biner di [Kelas X](/artikel/2026/12/bilangan-biner-dasar-bit-pengenalan-kelas-x/) dan pendalaman `DEC2BIN`/`BIN2DEC` di [Kelas XI](/artikel/2026/12/bilangan-biner-lanjutan-dec2bin-bin2dec-kelas-xi/), kini saatnya merakitnya menjadi proyek kecil: **lembar konversi biner otomatis**.

Proyek ini sederhana tapi nyata: kamu memasukkan angka desimal, spreadsheet menghasilkan biner 8-bit, mengonversi balik untuk cek, lalu merangkum berapa konversi yang cocok. Semua bisa dikerjakan di **Google Sheets** atau **Microsoft Excel**.

![Proyek otomasi bilangan biner: input desimal, DEC2BIN, cek BIN2DEC, dan ringkasan](/images/artikel/proyek-otomasi-bilangan-biner-konversi-dec2bin-bin2dec-kelas-xii/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah menyelesaikan proyek ini, kamu dapat:

- Merancang lembar konversi biner dengan pemisahan area input, proses, dan ringkasan.
- Menggunakan `DEC2BIN` (dengan `places`) dan `BIN2DEC` untuk konversi bolak-balik.
- Menambahkan cek otomatis dengan `IF` dan ringkasan dengan `COUNTIF`.
- Menerapkan validasi input dan menangani error secara sadar.

## 1. Gambaran proyek

Kita akan membuat satu file spreadsheet dengan 2 sheet:

| Sheet | Fungsi |
|---|---|
| `Konversi` | Input desimal, hasil biner, cek balik, status |
| `Ringkasan` | Rekap jumlah data, jumlah cocok, jumlah perlu cek |

**Alur kerja:**

1. Pengguna memasukkan angka desimal (data dummy).
2. Rumus menghasilkan biner 8-bit (`DEC2BIN`).
3. Rumus mengonversi balik (`BIN2DEC`) untuk verifikasi.
4. `IF` menandai "Cocok" atau "Cek lagi".
5. `Ringkasan` menghitung hasilnya.

![Alur proyek konversi biner: input, DEC2BIN, BIN2DEC, cek IF, ringkasan COUNTIF](/images/artikel/proyek-otomasi-bilangan-biner-konversi-dec2bin-bin2dec-kelas-xii/alur-proyek.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## 2. Siapkan sheet `Konversi`

Buat header di baris 1:

| | A | B | C | D | E |
|---|---|---|---|---|---|
| **1** | No | Desimal | Biner (8-bit) | Cek Desimal | Status |

Masukkan data dummy (kolom A dan B saja):

| No | Desimal |
|---|---|
| 1 | 5 |
| 2 | 13 |
| 3 | 42 |
| 4 | 100 |
| 5 | 255 |
| 6 | 0 |
| 7 | 73 |

## 3. Rumus inti

Isi baris 2, lalu salin ke bawah (baris 2-8):

- **C2 — Biner (8-bit)**:
  ```text
  =DEC2BIN(B2, 8)
  ```
- **D2 — Cek Desimal**:
  ```text
  =BIN2DEC(C2)
  ```
- **E2 — Status**:
  ```text
  =IF(B2=D2, "Cocok", "Cek lagi")
  ```

Hasil yang diharapkan:

| No | Desimal | Biner (8-bit) | Cek Desimal | Status |
|---|---|---|---|---|
| 1 | 5 | 00000101 | 5 | Cocok |
| 2 | 13 | 00001101 | 13 | Cocok |
| 3 | 42 | 00101010 | 42 | Cocok |
| 4 | 100 | 01100100 | 100 | Cocok |
| 5 | 255 | 11111111 | 255 | Cocok |
| 6 | 0 | 00000000 | 0 | Cocok |
| 7 | 73 | 01001001 | 73 | Cocok |

## 4. Tangani input di luar rentang

`DEC2BIN` menerima -512 sampai 511 (per dokumentasi Microsoft). Jika pengguna memasukkan 512, kolom C akan menjadi `#NUM!` dan kolom D/E ikut bermasalah.

Dua pilihan perbaikan:

**Pilihan A — batasi input (disarankan):** gunakan validasi data pada kolom B (bilangan bulat, minimum 0, maksimum 255 untuk proyek 8-bit). Di Google Sheets: Data > Data validation. Di Excel: Data > Data Validation.

**Pilihan B — tangkap error di rumus:** bungkus dengan `IFERROR`.

```text
=IFERROR(DEC2BIN(B2, 8), "Di luar rentang")
```

Dan untuk status:

```text
=IF(C2="Di luar rentang", "Input tidak valid", IF(B2=D2, "Cocok", "Cek lagi"))
```

Pilih salah satu pendekatan dan jelaskan alasanmu. Untuk pembelajaran, Pilihan A + B bersama-sama paling aman: validasi mencegah, `IFERROR` berjaga-jaga.

## 5. Sheet `Ringkasan`

Buat sheet `Ringkasan`:

| | A | B |
|---|---|---|
| **1** | Metrik | Nilai |
| **2** | Jumlah data | *rumus* |
| **3** | Cocok | *rumus* |
| **4** | Perlu cek | *rumus* |
| **5** | Persentase cocok | *rumus* |

Rumus:

- **B2**: `=COUNTA(Konversi!B2:B8)`
- **B3**: `=COUNTIF(Konversi!E2:E8, "Cocok")`
- **B4**: `=COUNTIF(Konversi!E2:E8, "Cek lagi")`
- **B5**: `=IFERROR(B3/B2, 0)` (format persen)

Hasil yang diharapkan: Jumlah data 7, Cocok 7, Perlu cek 0, Persentase cocok 100%.

## 6. Uji proyek

Lakukan uji cepat:

1. Ubah B3 menjadi `200` → Biner harus jadi `11001000`, Status tetap "Cocok".
2. Ubah B4 menjadi `300` (masih dalam -512..511 tapi butuh 9 bit) → `DEC2BIN(300,8)` menghasilkan `#NUM!` karena 300 butuh 9 bit sementara `places` 8. Ini contoh penting: rentang desimal lolos, tetapi lebar bit tidak cukup.
3. Kembalikan data dummy seperti semula.

Dari uji #2, kamu belajar bahwa **rentang nilai** dan **lebar bit (`places`)** adalah dua batas berbeda.

## 7. Jebakan umum

| Jebakan | Akibat | Solusi |
|---|---|---|
| `places` terlalu kecil untuk nilainya | `#NUM!` meski angka dalam rentang DEC2BIN | Sesuaikan `places` (mis. 9 untuk 300) atau batasi input |
| Validasi tidak dipasang | Pengguna memasukkan 999 atau teks | Pasang data validation |
| Cek balik tidak dibuat | Konversi salah tidak terdeteksi | Selalu sediakan kolom `BIN2DEC` + `IF` |
| Rumus disalin tanpa cek rentang baris | Ringkasan melewatkan data | Pastikan rentang `B2:B8`/`E2:E8` sesuai |
| Mencampur angka teks dan angka | Perbandingan `IF` bisa gagal | Pastikan kolom Desimal bertipe angka |

## 8. Etika & privasi data

Proyek ini memakai **data dummy** (angka acak). Jika kamu mengembangkan proyek serupa dengan data nyata (misalnya kode/nomor identitas), jangan publikasikan data pribadi. Gunakan prinsip minimalisasi data: simpan hanya kolom yang diperlukan.

## 9. Ceklist

- [ ] Ada sheet `Konversi` dan `Ringkasan`.
- [ ] Kolom Biner memakai `DEC2BIN` dengan `places` yang jelas.
- [ ] Ada kolom cek balik `BIN2DEC`.
- [ ] Ada kolom `Status` dengan `IF`.
- [ ] Validasi input dipasang (atau ada `IFERROR`).
- [ ] Ringkasan memakai `COUNTIF`/`COUNTA`.
- [ ] Uji batas sudah dilakukan (mis. 300 dengan places 8).

## 10. Pengembangan (opsional)

- Tambahkan kolom `Biner (4-bit)` dengan `=DEC2BIN(B2,4)` dan lihat angka mana yang gagal.
- Buat dropdown `Lebar bit` (4/8) lalu gunakan nilai itu di argumen `places`.
- Tambahkan conditional formatting: hijau untuk "Cocok", merah untuk "Cek lagi"/error.
- Buat versi untuk konversi negatif (-1 s.d. -8) dan amati hasil 10-bit.


## Video pendukung

[Cara Mudah Konversi Bilangan Biner, Oktal dan Desimal](https://www.youtube.com/watch?v=6EGYnFxG0as)

*Catatan akses: Video konsep konversi biner/desimal (relevan sebagai pengantar). Fokus proyek ini tetap pada fungsi DEC2BIN/BIN2DEC dan validasi di spreadsheet. Video diperiksa 2026-12-29, dapat diputar lewat pemutar YouTube (domain privasi `youtube-nocookie`). Judul/kanal bisa berubah.*

## Ringkasan

Proyek ini merakit `DEC2BIN`, `BIN2DEC`, `IF`, dan `COUNTIF` menjadi satu alur: input → konversi → cek balik → ringkasan. Pelajaran pentingnya: otomatisasi yang baik bukan hanya "rumusnya jalan", tapi juga punya validasi, cek balik, dan penanganan batas (rentang nilai dan lebar bit).
