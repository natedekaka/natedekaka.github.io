---
title: "Searching dan Sorting: Strategi Algoritmik Standar Kelas X"
date: 2026-12-26
publishedAt: "2026-12-26T10:20:00Z"
description: "Panduan lengkap Kelas X tentang searching dan sorting: linear/binary search, bubble/selection/insertion sort, contoh langkah, perbandingan, dan latihan praktis."
kelas: "X"
elemen: "BK"
topik: ["algoritma", "berpikir-komputasional", "searching-sorting"]
tags: ["informatika-sma", "kelas-x", "algoritma", "searching", "sorting", "berpikir-komputasional"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase E (BK: strategi algoritmik standar)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-e/"
    catatan: "sumber resmi; CP Fase E BK mencakup strategi algoritmik standar untuk data diskrit bervolume tidak kecil; akses 2026-12-26"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; Fase E BK: algoritma standar, struktur data, solusi persoalan; akses 2026-12-26"
  - nama: "Kemendikdasmen - Panduan Mata Pelajaran Informatika Fase D-F (2025)"
    url: "https://repositori.kemendikdasmen.go.id/33634/1/32.%20Panduan%20Mata%20Pelajaran%20Informatika.pdf"
    catatan: "dokumen resmi; materi Fase E memuat pencarian sekuensial/biner dan pengurutan bubble/insertion/selection sort; akses 2026-12-26"
  - nama: "Kemendikbudristek - Buku Panduan Guru Informatika SMA Kelas X (Kurikulum Merdeka)"
    url: "https://static.buku.kemdikbud.go.id/content/pdf/bukuteks/kurikulum21/Informatika-BG-KLS-X.pdf"
    catatan: "buku resmi; Bab 2 Berpikir Komputasional: aktivitas searching (tebak angka/binary search) dan sorting (kartu; bubble/selection/insertion); akses 2026-12-26"
image: "/images/artikel/searching-sorting-strategi-algoritmik-standar-kelas-x/cover.svg"
draft: false
---

Saat mencari nama di daftar hadir, kita memindai satu per satu. Saat merapikan nilai dari terkecil ke terbesar, kita membandingkan lalu menukar posisi. Dua kegiatan itu terlihat sederhana, tetapi di informatika keduanya punya nama dan strategi yang jelas: **searching** (pencarian) dan **sorting** (pengurutan).

Di Kelas X (Fase E), kamu mulai belajar **strategi algoritmik standar**—bukan sekadar "ketemu" atau "urut", tetapi *bagaimana langkahnya*, *kapan tepat dipakai*, dan *mengapa satu cara bisa lebih efisien dari cara lain*.

![Ilustrasi searching dan sorting sebagai strategi algoritmik standar](/images/artikel/searching-sorting-strategi-algoritmik-standar-kelas-x/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mempelajari materi ini, kamu dapat:

- Menjelaskan pengertian searching dan sorting dengan bahasa sederhana.
- Membedakan linear/sequential search dan binary search beserta syaratnya.
- Menjelaskan cara kerja bubble sort, selection sort, dan insertion sort.
- Membandingkan algoritma berdasarkan kondisi data (terurut/tidak, ukuran data, kebutuhan).
- Memilih strategi algoritmik yang tepat untuk kasus sederhana.
- Mensimulasikan langkah searching/sorting secara manual dengan benar.

## 1. Konsep inti

**Algoritma** adalah langkah-langkah terurut dan jelas untuk menyelesaikan masalah. Disebut *strategi algoritmik standar* karena algoritma seperti pencarian dan pengurutan sudah umum dipakai, dipelajari, dan menjadi dasar untuk masalah yang lebih besar.

Dua masalah klasik dalam data:

- **Searching (pencarian)**: menemukan data/objek yang memenuhi kriteria tertentu dari sekumpulan data.
- **Sorting (pengurutan)**: menyusun data mengikuti aturan tertentu (misalnya naik/ascending atau turun/descending).

Keduanya saling berkaitan. Data yang sudah terurut sering membuat pencarian lebih cepat. Contoh: mencari kata di kamus (sudah urut abjad) jauh lebih mudah daripada mencari di tumpukan kertas acak.

![Diagram perbandingan strategi searching dan sorting](/images/artikel/searching-sorting-strategi-algoritmik-standar-kelas-x/diagram-searching-sorting.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## 2. Searching (pencarian)

Masalah pencarian punya tiga elemen penting:

1. **Sekumpulan data** (ruang pencarian), misalnya daftar angka atau nama.
2. **Kriteria** yang dicari, misalnya angka 9 atau nama "Rina".
3. **Pengecekan**: membandingkan data dengan kriteria sampai ketemu atau habis.

### a. Linear / Sequential Search

Cara paling sederhana: cek data **satu per satu dari awal sampai akhir**.

**Contoh:** cari angka `9` pada data `[2, 7, 4, 9, 1]`

| Langkah | Data dicek | Sama dengan 9? | Hasil |
|---|---:|---|---|
| 1 | 2 | Tidak | lanjut |
| 2 | 7 | Tidak | lanjut |
| 3 | 4 | Tidak | lanjut |
| 4 | 9 | Ya | **ketemu di posisi ke-4** |

**Kelebihan:** mudah dipahami; bisa dipakai pada data acak (tidak perlu terurut).  
**Kekurangan:** bisa lambat jika data sangat banyak (harus cek banyak elemen).

### b. Binary Search

Binary search bekerja dengan cara **membagi dua** ruang pencarian. Tapi ada syarat penting: **data harus sudah terurut**.

**Contoh:** cari angka `7` pada data terurut `[1, 3, 5, 7, 9]`

| Langkah | Data | Tengah | Bandingkan | Keputusan |
|---|---|---:|---|---|
| 1 | [1, 3, 5, 7, 9] | 5 | 7 > 5 | cari di bagian kanan [7, 9] |
| 2 | [7, 9] | 7 | 7 == 7 | **ketemu** |

**Mengapa cepat?** Setiap langkah membuang sekitar setengah data yang tidak mungkin berisi jawaban.

**Kelebihan:** efisien untuk data besar yang terurut.  
**Kekurangan:** tidak bisa langsung dipakai jika data belum terurut (harus diurutkan dulu).

> Catatan praktis: ide binary search mirip permainan "tebak angka" — tebak nilai tengah, lalu persempit ke "terlalu besar" atau "terlalu kecil".

## 3. Sorting (pengurutan)

Pengurutan menyusun data berdasarkan aturan. Contoh aturan:

- **Ascending (naik)**: 1, 2, 3, 4, 5.
- **Descending (turun)**: 5, 4, 3, 2, 1.

Dua langkah umum saat sorting: **membandingkan** dua data, lalu **menukar/menempatkan** sesuai aturan.

### a. Bubble Sort

Bubble sort membandingkan **dua data yang bersebelahan (tetangga)**. Jika urutannya salah, tukar. Proses diulang sampai tidak ada lagi yang perlu ditukar.

**Contoh (ascending):** `[5, 2, 4]`

- Putaran 1: bandingkan 5 & 2 → tukar jadi `[2, 5, 4]`; bandingkan 5 & 4 → tukar jadi `[2, 4, 5]`.
- Hasil: `[2, 4, 5]`.

**Cocok untuk:** belajar konsep sorting karena paling mudah divisualisasikan.  
**Kelemahan:** banyak perbandingan/tukaran saat data besar.

### b. Selection Sort

Selection sort mencari **nilai terkecil** (untuk ascending) dari bagian yang belum terurut, lalu menaruhnya di posisi depan. Fokusnya "memilih" elemen yang tepat.

**Contoh (ascending):** `[5, 2, 8, 1]`

| Putaran | Data sebelum | Minimum ditemukan | Hasil setelah ditaruh depan |
|---|---|---:|---|
| 1 | [5, 2, 8, 1] | 1 | [1, 2, 8, 5] |
| 2 | [1, 2, 8, 5] | 2 | [1, 2, 8, 5] |
| 3 | [1, 2, 8, 5] | 5 | [1, 2, 5, 8] |

**Cocok untuk:** memahami pemisahan bagian terurut dan belum terurut.  
**Kelemahan:** tetap harus memindai sisa data untuk mencari minimum.

### c. Insertion Sort

Insertion sort mirip cara orang **menyusun kartu di tangan**: ambil satu data, lalu sisipkan ke posisi yang benar pada bagian yang sudah terurut.

**Contoh (ascending):** `[5, 2, 4]`

- Ambil 2, sisipkan sebelum 5 → `[2, 5, 4]`.
- Ambil 4, sisipkan antara 2 dan 5 → `[2, 4, 5]`.

**Cocok untuk:** data yang hampir terurut atau jumlah data kecil.  
**Kelemahan:** bisa banyak geser jika data sangat acak dan besar.

## 4. Perbandingan cepat

### Searching

| Aspek | Linear / Sequential Search | Binary Search |
|---|---|---|
| Cara kerja | Cek satu per satu | Bagi dua ruang pencarian |
| Syarat data | Tidak harus terurut | **Harus terurut** |
| Kelebihan | Sederhana, fleksibel | Cepat untuk data besar |
| Kekurangan | Lambat pada data besar | Tidak langsung cocok untuk data acak |
| Contoh cocok | Daftar pendek, data acak | Kamus, daftar nilai/NIS yang sudah urut |

### Sorting

| Aspek | Bubble Sort | Selection Sort | Insertion Sort |
|---|---|---|---|
| Ide utama | Tukar tetangga yang salah urut | Pilih nilai minimum lalu taruh depan | Sisipkan data ke posisi benar |
| Mudah dipahami | Sangat mudah | Mudah | Mudah (seperti kartu) |
| Ciri khas | Banyak perbandingan/tukaran | Jumlah tukar cenderung sedikit | Enak untuk data hampir terurut |
| Contoh cocok | Latihan konsep dasar | Latihan memilih minimum | Menyusun kartu/nilai kecil bertahap |

> Catatan: ada algoritma sorting lain (misalnya quick sort, merge sort), tetapi untuk pengenalan strategi algoritmik standar Kelas X fokus dulu pada bubble, selection, dan insertion.

## 5. Langkah praktis memilih strategi

Gunakan ceklis sederhana ini:

1. **Tentukan masalahnya.** Kamu mau *menemukan* data (searching) atau *merapikan* data (sorting)?
2. **Cek kondisi data.** Apakah data sudah terurut?
3. **Pilih strategi:**
   - Data acak + kecil/sederhana → linear search.
   - Data sudah terurut + butuh cepat → binary search.
   - Perlu mengurutkan data kecil untuk belajar konsep → bubble/selection/insertion sort.
4. **Uji dengan contoh kecil.** Coba 5-6 angka dulu sebelum menangani data lebih banyak.
5. **Periksa hasil.** Apakah data benar-benar ketemu/terurut sesuai aturan (ascending/descending)?

### Mini aktivitas kelas (tanpa komputer)

- **Searching:** guru siapkan 10 kartu angka tertutup. Siswa coba cari angka 7 dengan linear search, lalu coba versi "tebak angka" (binary search) saat kartu sudah diurutkan.
- **Sorting:** berikan 6 kartu acak. Minta kelompok mengurutkan dengan aturan bubble sort (tukar tetangga) dan catat berapa kali tukar.

## 6. Kesalahan umum

- **Memakai binary search pada data belum terurut.** Hasilnya bisa salah karena asumsi "bagi dua" tidak berlaku.
- **Lupa menentukan aturan urut.** Ascending dan descending berbeda.
- **Salah membandingkan pasangan data.** Di bubble sort, yang dibandingkan adalah tetangga.
- **Berhenti terlalu cepat saat sorting.** Pastikan seluruh data sudah sesuai aturan, bukan hanya sebagian.
- **Mencampur indeks/posisi.** Biasakan menulis posisi atau langkah agar tidak bingung.
- **Mengira algoritma "terbaik" itu satu saja.** Pilihan terbaik tergantung kondisi data dan tujuan.

## 7. Contoh penerapan sehari-hari

- **Mencari kontak** di HP: bisa dipindai, tetapi daftar terurut alfabet membuat pencarian lebih cepat.
- **Daftar hadir kelas**: mencari NIS/nama (searching).
- **Nilai ulangan**: mengurutkan dari tertinggi ke terendah (sorting descending).
- **Antrean toko daring**: data diproses dengan aturan tertentu (berkaitan dengan struktur data antrean, topik lanjutan).

## Video pembelajaran

[Bab 2 Berpikir Komputasional | Informatika Kelas 10 Kurikulum Merdeka - Saung Edukasi Nusantara](https://www.youtube.com/watch?v=f0UXKuvLTKI)

[Algoritma dan Pemrograman 1 Sorting dan Searching - Fery Updi](https://www.youtube.com/watch?v=RPdM4yDKq_M)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-26. Judul/penyedia/ketersediaan dapat berubah. Video dipilih karena relevan dengan materi searching dan sorting (linear/binary search serta bubble/selection/insertion sort). Video kedua berformat penjelasan perkuliahan, tetapi konsepnya sesuai sebagai penguat pemahaman Kelas X; bukan pengganti penjelasan artikel.

## Latihan singkat

1. Apa perbedaan utama searching dan sorting?
2. Kapan linear search lebih masuk akal dipakai daripada binary search?
3. Mengapa binary search membutuhkan data yang sudah terurut?
4. Urutkan data `[4, 1, 3]` secara ascending menggunakan bubble sort. Tulis langkahnya.
5. Urutkan data `[7, 2, 5, 1]` secara ascending menggunakan selection sort. Tulis minimum tiap putaran.
6. Kamu punya daftar NIS yang sudah urut dari kecil ke besar dan ingin mencari NIS 1045. Algoritma pencarian mana yang lebih tepat? Jelaskan alasannya.

## Ringkasan

- **Searching** adalah strategi menemukan data yang memenuhi kriteria; **sorting** adalah strategi menyusun data sesuai aturan.
- **Linear search** mengecek satu per satu (bisa untuk data acak), sedangkan **binary search** membagi dua ruang pencarian (wajib data terurut).
- **Bubble, selection, dan insertion sort** adalah algoritma pengurutan standar untuk memahami cara membandingkan dan menempatkan data.
- Pilih algoritma berdasarkan **kondisi data, tujuan, dan efisiensi**.
- Menguji dengan contoh kecil membantu memastikan langkah algoritma sudah benar.