---
title: "Bilangan Biner Lanjutan: DEC2BIN, BIN2DEC, dan Padding Bit"
date: 2026-12-25
publishedAt: "2026-12-25T04:37:00Z"
description: "Panduan praktis Informatika Kelas XI (TIK): memakai DEC2BIN dan BIN2DEC lebih dalam di Google Sheets dan Microsoft Excel—argumen places (padding), rentang -512 sampai 511, batas 10 bit, serta cara membaca hasil biner negatif (two's complement) dengan data dummy."
kelas: "XI"
elemen: "TIK"
topik: ["bilangan-biner"]
tags: ["informatika-sma", "kelas-xi", "bilangan-biner", "dec2bin", "bin2dec", "google-sheets", "microsoft-excel"]
sumber:
  - nama: "Wikipedia - Binary number"
    url: "https://en.wikipedia.org/wiki/Binary_number"
    catatan: "konsep biner dan representasi nilai; akses 2026-12-25"
  - nama: "Google Docs Editors Help - Google Sheets function list"
    url: "https://support.google.com/docs/table/25273"
    catatan: "daftar fungsi Google Sheets, termasuk DEC2BIN dan BIN2DEC; akses 2026-12-25"
  - nama: "Microsoft Support - DEC2BIN function"
    url: "https://support.microsoft.com/en-us/excel/functions/dec2bin-function"
    catatan: "sintaks DEC2BIN(number, [places]), rentang -512..511, 10 karakter untuk negatif, #NUM!/#VALUE!; akses 2026-12-25"
  - nama: "Microsoft Support - BIN2DEC function"
    url: "https://support.microsoft.com/en-us/excel/functions/bin2dec-function"
    catatan: "sintaks BIN2DEC(number), maksimal 10 karakter (10 bit), bit paling kiri sebagai bit tanda, two's complement; akses 2026-12-25"
image: "/images/artikel/bilangan-biner-lanjutan-dec2bin-bin2dec-kelas-xi/cover.svg"
draft: false
---

Di [Kelas X](/artikel/2026/12/bilangan-biner-dasar-bit-pengenalan-kelas-x/) kita sudah mengenal biner sebagai basis 2 dan memakai `DEC2BIN`/`BIN2DEC` untuk konversi sederhana. Di praktik nyata, ada dua hal yang sering muncul: kita ingin lebar bitnya rapi (misalnya selalu 8 bit), dan kita perlu tahu batas angka yang masih bisa dikonversi.

Artikel ini membahas `DEC2BIN` dan `BIN2DEC` lebih dalam: argumen `places` (padding nol di depan), rentang nilai yang didukung, serta cara membaca hasil biner negatif. Contoh memakai **Google Sheets** dan **Microsoft Excel** dengan data dummy.

![Bilangan biner lanjutan: DEC2BIN dengan padding, rentang nilai, dan BIN2DEC](/images/artikel/bilangan-biner-lanjutan-dec2bin-bin2dec-kelas-xi/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah membaca dan mencoba artikel ini, kamu dapat:

- Memakai `DEC2BIN` dengan argumen `places` untuk merapikan lebar bit (padding nol).
- Menjelaskan rentang nilai `DEC2BIN` (-512 sampai 511) dan arti error `#NUM!`/`#VALUE!`.
- Memakai `BIN2DEC` dan memahami batas 10 karakter (10 bit).
- Mengenali bahwa bilangan negatif direpresentasikan dalam bentuk 10-bit two's complement.

## 1. DEC2BIN lebih dalam

### 1.1 Sintaks

```text
DEC2BIN(number, [places])
```

- **number** (wajib): bilangan desimal bulat yang akan dikonversi. Jika `number` negatif, `places` diabaikan dan hasilnya selalu 10 karakter (10 bit).
- **places** (opsional): jumlah karakter hasil. Jika diisi, hasil diberi nol di depan (padding) agar panjangnya sesuai. Jika dihilangkan, `DEC2BIN` memakai jumlah karakter minimum.

### 1.2 Padding dengan `places`

Padding berguna saat kamu ingin tampilan biner seragam, misalnya 8 bit:

| Formula | Hasil | Keterangan |
|---|---|---|
| `=DEC2BIN(5)` | `101` | panjang minimum |
| `=DEC2BIN(5, 4)` | `0101` | 4 bit |
| `=DEC2BIN(5, 8)` | `00000101` | 8 bit |
| `=DEC2BIN(13, 8)` | `00001101` | 8 bit |

Aturan penting dari dokumentasi: jika `places` lebih kecil dari jumlah karakter yang dibutuhkan, `DEC2BIN` mengembalikan `#NUM!`.

```text
=DEC2BIN(13, 2)   → #NUM! (karena 13 butuh 4 bit: 1101)
```

### 1.3 Rentang dan error

Menurut dokumentasi Microsoft, `DEC2BIN` menerima `number` dari **-512 sampai 511**.

| Kasus | Contoh | Hasil |
|---|---|---|
| Dalam rentang | `=DEC2BIN(511)` | `111111111` (9 bit magnitudo) |
| Di luar rentang | `=DEC2BIN(512)` | `#NUM!` |
| Di luar rentang | `=DEC2BIN(-513)` | `#NUM!` |
| Bukan angka | `=DEC2BIN("teks")` | `#VALUE!` |
| `places` bukan angka | `=DEC2BIN(5, "a")` | `#VALUE!` |
| `places` negatif | `=DEC2BIN(5, -1)` | `#NUM!` |

### 1.4 Bilangan negatif (10-bit two's complement)

Untuk angka negatif, `DEC2BIN` mengabaikan `places` dan mengembalikan **10 karakter**. Bit paling kiri adalah bit tanda; 9 bit sisanya adalah bit magnitudo. Representasi negatif memakai **two's complement**.

| Formula | Hasil |
|---|---|
| `=DEC2BIN(-1)` | `1111111111` |
| `=DEC2BIN(-2)` | `1111111110` |
| `=DEC2BIN(-512)` | `1000000000` |

Catatan: kamu tidak perlu menghitung two's complement manual di tahap ini. Yang penting: kenali bahwa biner 10 karakter dengan bit pertama `1` bisa berarti angka negatif.

![Contoh DEC2BIN dengan padding 8 bit dan contoh BIN2DEC](/images/artikel/bilangan-biner-lanjutan-dec2bin-bin2dec-kelas-xi/contoh-dec2bin.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## 2. BIN2DEC lebih dalam

### 2.1 Sintaks

```text
BIN2DEC(number)
```

- **number** (wajib): bilangan biner yang akan dikonversi. Maksimal **10 karakter** (10 bit). Bit paling signifikan adalah bit tanda; 9 bit sisanya adalah magnitudo. Nilai negatif direpresentasikan dengan two's complement.
- Jika `number` bukan biner valid, atau lebih dari 10 karakter, `BIN2DEC` mengembalikan `#NUM!`.

### 2.2 Contoh

| Formula | Hasil | Keterangan |
|---|---|---|
| `=BIN2DEC("101")` | `5` | biner positif |
| `=BIN2DEC("00001101")` | `13` | nol di depan tidak mengubah nilai |
| `=BIN2DEC("1111111111")` | `-1` | 10 bit, two's complement |
| `=BIN2DEC("1000000000")` | `-512` | batas bawah |

Karena `BIN2DEC` membaca maksimal 10 bit, biner positif terbesar yang bisa ditulis sebagai 9 bit magnitudo adalah `111111111` = 511.

## 3. Studi kasus: tabel konversi rapi (data dummy)

Buat sheet bernama `Konversi` dengan data dummy berikut:

| | A (Desimal) | B (Biner 8-bit) | C (Cek Desimal) | D (Keterangan) |
|---|---|---|---|---|
| **1** | Desimal | Biner 8-bit | Cek Desimal | Keterangan |
| **2** | 5 | *rumus* | *rumus* | *rumus* |
| **3** | 13 | *rumus* | *rumus* | *rumus* |
| **4** | 42 | *rumus* | *rumus* | *rumus* |
| **5** | 255 | *rumus* | *rumus* | *rumus* |
| **6** | 0 | *rumus* | *rumus* | *rumus* |

Rumus di baris 2 (salin ke bawah):

- **B2** — biner 8 bit:
  ```text
  =DEC2BIN(A2, 8)
  ```
- **C2** — cek balik ke desimal:
  ```text
  =BIN2DEC(B2)
  ```
- **D2** — status cocok:
  ```text
  =IF(A2=C2, "Cocok", "Cek lagi")
  ```

Hasil yang diharapkan:

| Desimal | Biner 8-bit | Cek Desimal | Keterangan |
|---|---|---|---|
| 5 | 00000101 | 5 | Cocok |
| 13 | 00001101 | 13 | Cocok |
| 42 | 00101010 | 42 | Cocok |
| 255 | 11111111 | 255 | Cocok |
| 0 | 00000000 | 0 | Cocok |

Uji batas: ubah A5 menjadi `512`. Kolom B akan menampilkan `#NUM!` karena 512 di luar rentang `DEC2BIN`. Ini contoh kenapa validasi input penting.

## 4. Perbandingan Google Sheets vs Microsoft Excel

| Aspek | Google Sheets | Microsoft Excel |
|---|---|---|
| `DEC2BIN` | Tersedia | Tersedia |
| `BIN2DEC` | Tersedia | Tersedia |
| Sintaks | `DEC2BIN(number, [places])`, `BIN2DEC(number)` | Sama |
| Rentang `DEC2BIN` | Mengikuti perilaku fungsi (uji di filemu) | -512 sampai 511 (dokumentasi Microsoft) |
| Negatif `DEC2BIN` | Hasil 10 bit two's complement | Hasil 10 bit two's complement |
| Batas `BIN2DEC` | Maks. 10 karakter | Maks. 10 karakter (10 bit) |

Catatan: dokumentasi Microsoft menyebut detail error/rentang secara eksplisit. Untuk Google Sheets, perilaku umumnya sama; tetap uji di file yang kamu pakai.

## 5. Jebakan umum

| Jebakan | Akibat | Solusi |
|---|---|---|
| `places` lebih kecil dari bit yang dibutuhkan | `#NUM!` | Naikkan `places` atau hitung dulu lebar bit |
| Input di luar -512..511 | `#NUM!` | Batasi input dengan validasi data |
| Mengira biner negatif sama dengan tanda minus di depan | Salah baca | Untuk negatif, `DEC2BIN` memberi 10-bit two's complement |
| `BIN2DEC` diberi lebih dari 10 karakter | `#NUM!` | Potong/pisahkan per blok 10 bit atau batasi input |
| Teks biner berisi spasi/karakter lain | `#NUM!` | Bersihkan input (mis. `TRIM`) |

## 6. Ceklist

- [ ] `DEC2BIN` dipakai dengan `places` saat butuh lebar bit tetap.
- [ ] Input desimal berada di rentang -512 sampai 511 (atau divalidasi).
- [ ] `BIN2DEC` menerima biner maksimal 10 karakter.
- [ ] Ada kolom cek balik (`BIN2DEC` dari hasil `DEC2BIN`) untuk memastikan konversi.
- [ ] Error (`#NUM!`, `#VALUE!`) dipahami, bukan disembunyikan tanpa alasan.

## 7. Latihan

1. Ubah semua hasil `DEC2BIN` di tabel menjadi 8 bit dengan `places = 8`.
2. Coba `=DEC2BIN(300, 8)` dan jelaskan kenapa hasilnya bukan 8 karakter biasa.
3. Masukkan `-1`, `-2`, dan `-512` ke `DEC2BIN`, lalu konversi balik dengan `BIN2DEC`. Catat polanya.
4. Buat validasi data agar kolom Desimal hanya menerima bilangan bulat -512 sampai 511.
5. (Lanjutan) Pecah angka 700 menjadi dua bagian (mis. 512 + 188) dan jelaskan kenapa satu sel `DEC2BIN` tidak cukup.


## Video pendukung

[Cara Mudah Konversi Bilangan Biner, Oktal dan Desimal](https://www.youtube.com/watch?v=6EGYnFxG0as)

*Catatan akses: Video konsep konversi biner/desimal (relevan sebagai pengantar). Fokus artikel ini tetap pada fungsi DEC2BIN/BIN2DEC di spreadsheet. Video diperiksa 2026-12-29, dapat diputar lewat pemutar YouTube (domain privasi `youtube-nocookie`). Judul/kanal bisa berubah.*

## Ringkasan

`DEC2BIN` dan `BIN2DEC` adalah pasangan konversi biner yang praktis di Google Sheets dan Excel. Kunci pemakaiannya: pahami `places` untuk padding, batas rentang -512..511, serta fakta bahwa negatif direpresentasikan sebagai 10-bit two's complement. Selalu sediakan cek balik (`BIN2DEC(DEC2BIN(x))`) agar hasil konversi bisa dipercaya.

Lanjut ke [Proyek Otomasi Bilangan Biner (Kelas XII)](/artikel/2026/12/proyek-otomasi-bilangan-biner-konversi-dec2bin-bin2dec-kelas-xii/) untuk merakit konversi ini menjadi mini-proyek spreadsheet.
