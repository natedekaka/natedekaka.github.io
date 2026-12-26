---
title: "Representasi Data: Teks, Gambar, dan Suara Jadi Bit"
date: 2026-12-26
publishedAt: "2026-12-26T10:40:00Z"
description: "Panduan lengkap Kelas XI tentang representasi data: cara teks, gambar, dan suara diubah menjadi bit, dengan contoh ASCII/RGB/sampling, tabel perbandingan, dan latihan."
kelas: "XI"
elemen: "TIK"
topik: ["representasi-data", "bilangan-biner", "data-digital"]
tags: ["informatika-sma", "kelas-xi", "representasi-data", "biner", "teks", "gambar", "audio"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; acuan CP Informatika Fase F (Kelas XI-XII); akses 2026-12-26"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-26"
  - nama: "University of Canterbury - CS Field Guide: Data Representation"
    url: "https://www.csfieldguide.org.nz/en/chapters/data-representation/"
    catatan: "sumber edukasi kredibel; konsep representasi teks/gambar/suara; akses 2026-12-26"
  - nama: "BBC Bitesize - Representing text"
    url: "https://www.bbc.co.uk/bitesize/guides/zpfdwmn/revision/2"
    catatan: "sumber edukasi kredibel; ASCII/Unicode dan representasi teks; akses 2026-12-26"
  - nama: "BBC Bitesize - Representing images"
    url: "https://www.bbc.co.uk/bitesize/guides/zpfdwmn/revision/3"
    catatan: "sumber edukasi kredibel; piksel, warna, metadata gambar; akses 2026-12-26"
  - nama: "BBC Bitesize - Representing sound"
    url: "https://www.bbc.co.uk/bitesize/guides/zpfdwmn/revision/4"
    catatan: "sumber edukasi kredibel; sampling, sample rate, bit depth; akses 2026-12-26"
image: "/images/artikel/representasi-data-teks-gambar-suara-jadi-bit-kelas-xi/cover.svg"
draft: false
---

Saat kamu mengetik pesan, mengirim foto, atau memutar lagu, komputer tidak "melihat" huruf, warna, atau gelombang suara seperti manusia. Komputer hanya memahami dua keadaan: **0 dan 1**. Supaya semua jenis data bisa disimpan dan diproses, data harus diubah menjadi pola bit. Proses inilah yang disebut **representasi data**.

![Ilustrasi representasi data teks, gambar, dan suara menjadi bit](/images/artikel/representasi-data-teks-gambar-suara-jadi-bit-kelas-xi/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mempelajari materi ini, kamu dapat:

- Menjelaskan mengapa komputer menyimpan data dalam bentuk bit/biner.
- Menjelaskan cara teks direpresentasikan dengan kode karakter (ASCII/Unicode).
- Menjelaskan cara gambar direpresentasikan dengan piksel dan nilai warna (RGB).
- Menjelaskan cara suara direpresentasikan dengan sampling (sample rate dan bit depth).
- Membandingkan dampak kualitas/ukuran pada teks, gambar, dan audio.
- Memberi contoh representasi data sederhana dari kehidupan sehari-hari.

## 1. Konsep inti: semuanya jadi bit

**Bit** (binary digit) adalah satuan data terkecil: nilainya `0` atau `1`. Delapan bit membentuk **1 byte**. Dari kombinasi bit, komputer bisa merepresentasikan angka, huruf, gambar, sampai suara.

Kenapa biner? Karena perangkat elektronik mudah membedakan dua kondisi (misalnya mati/nyala, tegangan rendah/tinggi). Dengan aturan pengkodean yang disepakati, kombinasi 0/1 bisa mewakili informasi apa pun.

Penting juga membedakan:

- **Data analog**: kontinu (misalnya gelombang suara asli di udara).
- **Data digital**: diskrit/berupa angka-angka (misalnya hasil sampel suara yang disimpan sebagai bit).

![Diagram representasi teks, gambar, dan suara menjadi bit](/images/artikel/representasi-data-teks-gambar-suara-jadi-bit-kelas-xi/diagram-representasi-data.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## 2. Representasi teks

Teks terdiri dari karakter: huruf, angka, tanda baca, spasi, sampai emoji. Komputer tidak menyimpan bentuk huruf "A" secara langsung, tetapi menyimpan **kode angkanya**, lalu kode itu disimpan dalam biner.

### ASCII

**ASCII** (American Standard Code for Information Interchange) adalah standar pengkodean karakter yang umum dipelajari. Contoh:

| Karakter | Kode desimal (ASCII) | Biner (8 bit) |
|---|---:|---|
| A | 65 | 01000001 |
| B | 66 | 01000010 |
| a | 97 | 01100001 |
| 0 | 48 | 00110000 |
| spasi | 32 | 00100000 |

Jadi kata `Hi` bisa direpresentasikan sebagai:

- `H` = 72 = `01001000`
- `i` = 105 = `01101001`
- `Hi` = `01001000 01101001`

### Unicode

ASCII dasar tidak cukup untuk semua bahasa dan simbol dunia. Karena itu ada **Unicode** (misalnya UTF-8/UTF-16) yang mencakup jauh lebih banyak karakter: huruf berbagai bahasa, simbol matematika, sampai emoji.

> Catatan praktis: jangan menyimpulkan "1 karakter selalu 1 byte" untuk semua kasus. Tergantung skema pengkodean (ASCII/UTF-8/UTF-16) dan karakternya.

## 3. Representasi gambar

Gambar digital tersusun dari titik-titik kecil bernama **piksel** (picture element). Setiap piksel punya nilai warna.

### Piksel dan resolusi

- **Resolusi** menggambarkan jumlah piksel (misalnya 1920 × 1080).
- Semakin banyak piksel, gambar bisa lebih detail, tetapi data yang disimpan juga lebih besar.

### Warna RGB

Model warna umum adalah **RGB** (Red, Green, Blue). Satu warna dibuat dari campuran tiga komponen warna.

Pada format 24-bit (true color), tiap komponen memakai 8 bit:

- Red: 0–255
- Green: 0–255
- Blue: 0–255

Total 24 bit per piksel (3 channel × 8 bit).

**Contoh:** warna oranye tertentu bisa disimpan sebagai `R=255, G=100, B=50` → masing-masing diubah ke biner.

### Contoh sederhana hitam-putih

Untuk gambar hitam-putih 1 bit per piksel:

- `0` = putih
- `1` = hitam

Deretan bit bisa membentuk pola gambar sederhana (bitmap kecil).

## 4. Representasi suara

Suara asli adalah gelombang analog (kontinu). Agar bisa disimpan di komputer, gelombang itu diubah ke digital melalui proses **sampling**.

### Sampling

Komputer mengambil "cuplikan" amplitudo gelombang suara pada interval waktu tertentu.

- **Sample rate**: berapa kali sampel diambil per detik (Hz). Contoh umum audio CD: **44.100 Hz** (44.100 sampel/detik).
- **Bit depth**: berapa bit untuk menyimpan tiap sampel (misalnya 16-bit). Semakin besar bit depth, detail amplitudo lebih halus.

Hasilnya adalah deretan angka (sampel) yang lalu disimpan sebagai bit.

### Trade-off kualitas dan ukuran

- Sample rate lebih tinggi → suara lebih detail, file lebih besar.
- Bit depth lebih tinggi → rentang/ketelitian amplitudo lebih baik, file lebih besar.

## 5. Perbandingan cepat

| Jenis data | Unit dasar | Cara direpresentasikan | Faktor utama ukuran/kualitas |
|---|---|---|---|
| Teks | Karakter | Kode karakter (ASCII/Unicode) → biner | Jumlah karakter, skema encoding |
| Gambar | Piksel | Nilai warna per piksel (mis. RGB) → biner | Resolusi, kedalaman warna, kompresi |
| Suara | Sampel | Amplitudo gelombang disampel → biner | Sample rate, bit depth, kanal, durasi, kompresi |

## 6. Langkah praktis memahami representasi data

1. **Tentukan jenis datanya**: teks, gambar, atau suara?
2. **Cari unit dasarnya**: karakter, piksel, atau sampel.
3. **Identifikasi aturan pengkodean**: ASCII/Unicode, RGB/bit depth, sample rate/bit depth.
4. **Ubah ke angka lalu biner** (untuk contoh kecil).
5. **Evaluasi trade-off**: mau kualitas lebih tinggi atau ukuran file lebih kecil?

### Contoh mini

- Teks `OK` → `O(79) K(75)` → biner.
- Gambar 2×2 hitam-putih → 4 piksel = 4 bit.
- Audio 1 detik, 44.100 sampel, 16-bit mono → 44.100 × 16 bit = 705.600 bit (sekitar 88.200 byte, belum kompresi/metadata).

## 7. Kesalahan umum

- **Mengira komputer menyimpan "huruf A" sebagai gambar huruf.** Yang disimpan adalah kode numerik.
- **Mengira semua gambar digital sama saja.** Resolusi dan kedalaman warna memengaruhi detail dan ukuran.
- **Tertukar sample rate dan bit depth.** Sample rate = seberapa sering sampel diambil; bit depth = seberapa detail tiap sampel.
- **Mengabaikan kompresi.** Ukuran file nyata bisa berbeda karena format kompresi (misalnya PNG/JPG/MP3), tetapi prinsip representasinya tetap berbasis data digital.
- **Menganggap "lebih besar selalu buruk".** Kadang kualitas memang butuh data lebih banyak; pilih sesuai kebutuhan.

## Video pembelajaran

[How Computers Understand Binary | Bits, Bytes, ASCII, Images and Sound Explained - EC Academy](https://www.youtube.com/watch?v=HixhEUNWOTo)

[How Images and Sound are Represented in a Computer - Timothy Wee](https://www.youtube.com/watch?v=pmY7pOQCOr8)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-26. Judul/penyedia/ketersediaan dapat berubah. Kedua video berbahasa Inggris dan dipilih karena langsung relevan dengan representasi teks/gambar/suara sebagai bit; bukan pengganti penjelasan artikel.

## Latihan singkat

1. Mengapa komputer menggunakan bit (0 dan 1) untuk menyimpan data?
2. Ubah karakter `C` (ASCII 67) ke biner 8 bit.
3. Apa perbedaan piksel dan resolusi pada gambar digital?
4. Jelaskan perbedaan sample rate dan bit depth pada audio digital.
5. Sebuah gambar hitam-putih 4×4 piksel memakai 1 bit per piksel. Berapa bit total data gambarnya (tanpa kompresi)?
6. Mengapa file foto atau audio berkualitas tinggi biasanya berukuran lebih besar?

## Ringkasan

- Semua data digital—teks, gambar, suara—direpresentasikan sebagai kombinasi **bit (0/1)**.
- **Teks** dikodekan lewat tabel karakter seperti ASCII/Unicode.
- **Gambar** disimpan sebagai piksel dengan nilai warna (misalnya RGB) dan dipengaruhi resolusi/kedalaman warna.
- **Suara** diubah dari gelombang analog menjadi sampel digital yang dipengaruhi sample rate dan bit depth.
- Kualitas yang lebih tinggi biasanya butuh lebih banyak data, jadi ada trade-off antara **kualitas dan ukuran file**.