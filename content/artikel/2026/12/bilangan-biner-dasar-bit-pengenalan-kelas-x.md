---
title: "Bilangan Biner: Dasar Bit dan Konversi"
date: 2026-12-25
publishedAt: "2026-12-25T04:36:00Z"
description: "Panduan praktis Informatika Kelas X (TIK): memahami bilangan biner sebagai basis 2, membaca nilai 2^i, dan mengonversi bilangan desimal ke biner serta sebaliknya dengan DEC2BIN dan BIN2DEC di Google Sheets dan Microsoft Excel. Dilengkapi contoh dan jebakan."
kelas: "X"
elemen: "TIK"
topik: ["bilangan-biner"]
tags: ["informatika-sma", "kelas-x", "bilangan-biner"]
sumber:
  - nama: "Wikipedia - Binary number"
    url: "https://en.wikipedia.org/wiki/Binary_number"
    catatan: "penjelasan bilangan biner sebagai basis 2; akses 2026-12-25"
  - nama: "Google Docs Editors Help - Google Sheets function list"
    url: "https://support.google.com/docs/table/25273"
    catatan: "daftar fungsi Google Sheets, termasuk DEC2BIN dan BIN2DEC; akses 2026-12-25"
  - nama: "Microsoft Support - DEC2BIN function"
    url: "https://support.microsoft.com/en-us/excel/functions/dec2bin-function"
    catatan: "konversi desimal ke biner; akses 2026-12-25"
  - nama: "Microsoft Support - BIN2DEC function"
    url: "https://support.microsoft.com/en-us/excel/functions/bin2dec-function"
    catatan: "konversi biner ke desimal; akses 2026-12-25"
image: "/images/artikel/bilangan-biner-dasar-bit-pengenalan-kelas-x/cover.svg"
draft: false
---

Bayangkan kamu melihat angka **5** dan memetakan setiap digit menjadi dua digit biner (0 atau 1). Hasilnya **101**. Angka **13** menjadi **1101**. Binar tidak digunakan karena angka berbasis 10; biner adalah cara lain menuliskan angka dengan hanya dua simbol: **0** dan **1**.

Artikel ini menjelaskan dasar biner, cara membaca nilai tiap bit, dan cara mengonversi antara desimal dan biner dengan fungsi DEC2BIN dan BIN2DEC di Google Sheets maupun Microsoft Excel.

![Bilangan Biner: dasar bit dan konversi desimal ke biner](/images/artikel/bilangan-biner-dasar-bit-pengenalan-kelas-x/cover.svg)

*Gambar: diagram orisial Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah membaca dan mencoba artikel ini, kamu dapat:

- Menjelaskan bilangan biner sebagai sistem bilangan basis 2.
- Membaca nilai tiap digit biner (2^i).
- Mengonversi bilangan desimal ke biner dan sebaliknya.
- Menggunakan fungsi DEC2BIN dan BIN2DEC di Google Sheets dan Microsoft Excel.

## Konsep inti

### 1. Binar: basis 2

Bilangan biner adalah penulisan angka dengan hanya dua digit: **0** dan **1**. Setiap posisi dihitung sebagai pangkat 2:

| Digit | Nilai |
|---|---|
| 2^0 | 1 |
| 2^1 | 2 |
| 2^2 | 4 |
| 2^3 | 8 |
| 2^4 | 16 |

Contoh: angka **13** = 8 + 4 + 1 = 2^3 + 2^2 + 2^0 → tulis sebagai **1101**.

### 2. Contoh konversi manual

| Desimal | Biner | Cara |
|---|---|---|
| 5 | 101 | 4 + 1 |
| 6 | 110 | 4 + 2 |
| 9 | 1001 | 8 + 1 |
| 10 | 1010 | 8 + 2 |

| Binar | Desimal | Cara |
|---|---|---|
| 101 | 5 | 4 + 1 |
| 110 | 6 | 4 + 2 |
| 1001 | 9 | 8 + 1 |
| 1010 | 10 | 8 + 2 |

![Contoh konversi bilangan biner: tabel desimal ke biner dan contoh fungsi DEC2BIN serta BIN2DEC](/images/artikel/bilangan-biner-dasar-bit-pengenalan-kelas-x/contoh-konversi.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

### 3. Fungsi konversi di spreadsheet

Di Google Sheets dan Microsoft Excel ada fungsi khusus:

- **DEC2BIN(number, [places])** — mengubah desimal menjadi biner.
- **BIN2DEC(number)** — mengubah biner (seperti `1010`) menjadi desimal.

Contoh:

| Formula | Hasil |
|---|---|
| `=DEC2BIN(9)` | `1001` |
| `=BIN2DEC("1010")` | `10` |

## 4. Jebakan umum

| Jebakan | Akibat | Solusi |
|---|---|---|
| Memasukkan angka selain 0/1 | Hasil biner tidak benar / error | Pastikan hanya 0 dan 1 |
| Bilangan di luar rentang | DEC2BIN mengembalikan `#NUM!` | Gunakan nilai dalam rentang yang didukung |
| Membalikkan argumen DEC2BIN | Hasil salah | Sintaks: `DEC2BIN(number, [places])` |

## 5. Latihan

1. Konversi 7 ke biner secara manual, lalu cocokkan dengan hasil DEC2BIN.
2. Konversi biner `1111` ke desimal, lalu cocokkan dengan hasil BIN2DEC.
3. Gunakan DEC2BIN pada dua angka berbeda dan perhatikan apakah digit sama.


## Video pendukung

[Konversi Bilangan Biner](https://www.youtube.com/watch?v=zHPwFkeK9VA)

*Catatan akses: Video pembelajaran Informatika tentang konversi bilangan biner (materi pengantar yang relevan untuk Kelas X). Video diperiksa 2026-12-29, dapat diputar lewat pemutar YouTube (domain privasi `youtube-nocookie`). Judul/kanal bisa berubah.*

## Ringkasan

Bilangan biner adalah penulisan angka dengan dua digit, 0 dan 1, di mana setiap digit mewakili pangkat 2^i. Konversi desimal↔biner bisa dilakukan manual atau otomatis dengan DEC2BIN dan BIN2DEC di Google Sheets dan Microsoft Excel.
