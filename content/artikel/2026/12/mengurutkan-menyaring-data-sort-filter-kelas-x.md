---
title: "Mengurutkan dan Menyaring Data dengan Sort dan Filter (Kelas X)"
date: 2026-12-28
publishedAt: "2026-12-28T01:00:00Z"
description: "Belajar cara mengurutkan (Sort) dan menyaring (Filter) data di spreadsheet untuk menemukan informasi lebih cepat. Praktik: menyaring siswa dengan nilai di atas KKM lalu mengurutkannya."
kelas: "X"
elemen: "AD"
topik: ["analisis-data", "spreadsheet", "sort-filter"]
tags: ["informatika-sma", "kelas-x", "ad", "analisis-data", "spreadsheet", "sort", "filter", "kkm"]
seri:
  id: spreadsheet-dasar-kelas-x
  judul: "Spreadsheet Dasar Kelas X"
  bagian: 2
  total: 5
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase E (SMA Kelas X) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "rujukan resmi kurikulum/CP Informatika; elemen Analisis Data (AD) mencakup pengolahan data dengan perkakas seperti spreadsheet. Periksa versi/dokumen CP terbaru yang berlaku; akses 2026-12-28."
  - nama: "Microsoft Support - Sort data in a range or table"
    url: "https://support.microsoft.com/en-us/office/sort-data-in-a-range-or-table-62d0b95d-2a90-4610-a6ae-2e545c4a4654"
    catatan: "dokumentasi resmi fitur Sort di Excel; akses 2026-12-28."
  - nama: "Microsoft Support - Filter data in a range or table"
    url: "https://support.microsoft.com/en-us/office/filter-data-in-a-range-or-table-01832226-31b5-4568-8806-38c37dcc180e"
    catatan: "dokumentasi resmi fitur Filter di Excel; akses 2026-12-28."
  - nama: "Google Docs Editors Help - Sort & filter your data"
    url: "https://support.google.com/docs/answer/3540681"
    catatan: "dokumentasi resmi Sort & filter di Google Sheets; akses 2026-12-28."
image: "/images/artikel/mengurutkan-menyaring-data-sort-filter-kelas-x/cover.svg"
draft: false
---

Saat wali kelas meminta daftar siswa yang nilainya di atas KKM, apakah kamu akan mencari satu per satu? Kalau datanya hanya 5 orang, masih mudah. Tapi kalau ada 36 siswa dengan banyak nilai, cara manual itu lambat dan rawan salah.

Di sinilah dua fitur dasar spreadsheet sangat membantu: **Sort** (mengurutkan) dan **Filter** (menyaring). Dengan keduanya, kamu bisa menata data dan menampilkan hanya data yang kamu butuhkan dalam hitungan detik.

![Diagram Sort dan Filter: data awal disaring dengan kriteria nilai di atas 75 lalu diurutkan dari nilai tertinggi ke terendah](/images/artikel/mengurutkan-menyaring-data-sort-filter-kelas-x/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mempelajari materi ini, kamu dapat:

- Menjelaskan perbedaan antara Sort (mengurutkan) dan Filter (menyaring) data.
- Mengurutkan data berdasarkan satu kolom secara naik (A–Z / terkecil–terbesar) atau turun (Z–A / terbesar–terkecil).
- Menyaring data berdasarkan kriteria tertentu (misalnya nilai di atas KKM).
- Menggabungkan Sort dan Filter untuk menjawab pertanyaan sederhana dari sebuah tabel data.

## Konsep inti

### Apa itu Sort?

**Sort** adalah proses mengurutkan data berdasarkan nilai pada satu kolom (atau lebih). Tujuannya supaya data lebih mudah dibaca dan dibandingkan.

Contoh urutan:
- **Ascending (naik):** A ke Z, atau angka terkecil ke terbesar (mis. 60, 72, 80, 95).
- **Descending (turun):** Z ke A, atau angka terbesar ke terkecil (mis. 95, 80, 72, 60).

> Penting: saat mengurutkan tabel, pastikan **seluruh baris data ikut terurut** (bukan hanya satu kolom). Kalau hanya satu kolom yang bergeser, data nama dan nilai bisa tertukar — dan hasilnya salah.

### Apa itu Filter?

**Filter** adalah proses menampilkan hanya baris data yang memenuhi kriteria tertentu, sementara data lain disembunyikan (bukan dihapus).

Contoh kriteria:
- Nilai **lebih besar dari** 75 (di atas KKM).
- Kelas **sama dengan** "X-3".
- Status **berisi** kata "Lulus".

Filter berguna ketika kamu ingin fokus pada sebagian data tanpa menghapus data aslinya.

### Sort vs Filter

| Aspek | Sort (Urutkan) | Filter (Saring) |
|---|---|---|
| Tujuan | Menata urutan data | Menampilkan data yang sesuai kriteria |
| Data yang tidak cocok | Tetap tampil, hanya posisinya berubah | Disembunyikan sementara |
| Contoh | Urutkan nilai dari tertinggi ke terendah | Tampilkan siswa dengan nilai > 75 |
| Menghapus data? | Tidak | Tidak |

Keduanya sering dipakai bersama: **filter** dulu untuk memilih data yang relevan, lalu **sort** untuk merapikan urutannya.

## Contoh data

Bayangkan data nilai Informatika kelas X berikut. KKM ditetapkan **75**.

| No | Nama | Kelas | Nilai |
|---:|---|---|---:|
| 1 | Adit | X-1 | 82 |
| 2 | Bima | X-1 | 70 |
| 3 | Citra | X-2 | 90 |
| 4 | Dena | X-1 | 75 |
| 5 | Eka | X-2 | 68 |
| 6 | Farah | X-2 | 88 |
| 7 | Galih | X-1 | 95 |
| 8 | Hana | X-2 | 74 |

Dari tabel ini, kita ingin menjawab: *Siapa saja yang nilainya di atas KKM, dan urutkan dari nilai tertinggi?*

![Laptop menampilkan program spreadsheet di layar dengan buku catatan di sampingnya](/images/artikel/mengurutkan-menyaring-data-sort-filter-kelas-x/foto-laptop-spreadsheet-lab-notebook.jpg)
*Foto: MikeRun (Wikimedia Commons) · [Lab-notebook-spreadsheet-simulation.jpg](https://commons.wikimedia.org/wiki/File:Lab-notebook-spreadsheet-simulation.jpg) · lisensi: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · akses 2026-12-28. (diubah: di-resize ke lebar 1280px).*

## Praktik: menyaring nilai di atas KKM lalu mengurutkannya

Praktik ini bisa dilakukan di **Microsoft Excel** atau **Google Sheets**. Langkah dasarnya sama; nama menu sedikit berbeda.

### Langkah 1 — Siapkan tabel data

1. Buka aplikasi spreadsheet (Excel / Google Sheets).
2. Ketik data seperti tabel contoh di atas (kolom: No, Nama, Kelas, Nilai).
3. Pastikan baris pertama adalah **judul kolom (header)** dan tiap kolom berisi tipe data yang sama (kolom Nilai berisi angka).

**Hasil yang diharapkan:** tabel rapi dengan 4 kolom dan 8 baris data.

### Langkah 2 — Aktifkan Filter

**Di Microsoft Excel:**
1. Klik salah satu sel di dalam tabel (mis. sel `B2`).
2. Buka tab **Data** → klik **Filter**.
3. Tombol panah kecil (dropdown) akan muncul di setiap header.

**Di Google Sheets:**
1. Blok seluruh tabel (termasuk header).
2. Klik menu **Data** → **Create a filter** (atau ikon filter).
3. Ikon filter akan muncul di header.

**Hasil yang diharapkan:** setiap kolom header memiliki tombol dropdown filter.

### Langkah 3 — Saring siswa dengan nilai di atas KKM

Kriteria: nilai **lebih besar dari 75** (di atas KKM 75).

**Di Microsoft Excel:**
1. Klik dropdown pada header **Nilai**.
2. Pilih **Number Filters** → **Greater Than...**
3. Isi nilai `75` → klik **OK**.

**Di Google Sheets:**
1. Klik ikon filter pada header **Nilai**.
2. Pilih **Filter by condition** → **Greater than**.
3. Isi `75` → klik **OK**.

**Hasil yang diharapkan:** hanya siswa dengan nilai di atas 75 yang tampil (Adit 82, Citra 90, Farah 88, Galih 95). Dena (75) **tidak** tampil karena 75 tidak lebih besar dari 75 (75 sama dengan KKM, bukan di atas). Bima, Eka, Hana juga tersembunyi.

### Langkah 4 — Urutkan dari nilai tertinggi ke terendah

Masih dengan filter aktif:

**Di Microsoft Excel:**
1. Klik dropdown pada header **Nilai**.
2. Pilih **Sort Largest to Smallest** (urutkan terbesar ke terkecil).

**Di Google Sheets:**
1. Klik ikon filter pada header **Nilai**.
2. Pilih **Sort Z → A** (untuk angka, ini berarti besar ke kecil).

**Hasil yang diharapkan:** data yang tersaring tampil berurutan: Galih (95), Citra (90), Farah (88), Adit (82).

### Langkah 5 — Kembalikan data (opsional)

Untuk menampilkan semua data lagi:
- **Excel:** Data → **Clear** (pada grup Sort & Filter), atau matikan Filter.
- **Google Sheets:** Data → **Remove filter** / matikan filter.

Data asli kembali tampil utuh (tidak ada yang terhapus).

## Verifikasi hasil

Cek pekerjaanmu dengan pertanyaan ini:

- [ ] Apakah hanya siswa dengan nilai **> 75** yang tampil? (Dena yang nilainya pas 75 seharusnya **tidak** ikut.)
- [ ] Apakah urutan nilai sudah dari **tertinggi ke terendah**?
- [ ] Apakah nama dan nilai masih berpasangan benar (tidak ada kolom yang bergeser sendiri)?
- [ ] Apakah data yang disembunyikan bisa dimunculkan kembali tanpa hilang?

Jika semua jawaban "ya", praktikmu berhasil.

## Kesalahan umum

- **Mengurutkan satu kolom saja.** Akibatnya nama tidak lagi cocok dengan nilainya. Solusi: blok seluruh tabel sebelum sort, atau gunakan Sort yang mengenali range tabel.
- **Salah kriteria "di atas KKM".** "Di atas 75" berarti **> 75** (75 tidak termasuk). Jika ingin menyertakan 75, gunakan **>= 75** (lebih besar atau sama dengan).
- **Lupa mematikan filter lama.** Data terlihat "hilang", padahal hanya tersaring. Cek ikon filter dan gunakan Clear/Remove filter.
- **Header ikut terurut.** Pastikan opsi "My data has headers" (Excel) aktif, atau header tidak ikut terblok sebagai data.

## Video pembelajaran

[Penggunaan SORT dan FILTER Pada Microsoft Excel | Tutorial FAB - KURSUS KOMPUTER YP FITRI AL BAASITU](https://www.youtube.com/watch?v=gGQFeI-lKmc)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-28. Judul/kanal/ketersediaan dapat berubah. Video dipilih karena relevan dengan materi Sort dan Filter di spreadsheet; bukan pengganti penjelasan artikel ini.

## Latihan singkat

Gunakan tabel data yang sama, lalu kerjakan:

1. Tampilkan siswa kelas **X-2** saja (gunakan Filter pada kolom Kelas). Berapa orang yang muncul?
2. Urutkan **seluruh data** (tanpa filter) berdasarkan **Nama** dari A ke Z.
3. Tampilkan siswa dengan nilai **di bawah 75** (remedial). Siapa saja mereka?
4. Tantangan: tampilkan siswa kelas **X-1** yang nilainya **>= 80**, lalu urutkan nilainya dari tertinggi.

## Ringkasan

- **Sort** mengurutkan data (naik/turun) agar mudah dibaca; seluruh baris harus ikut terurut.
- **Filter** menyaring data berdasarkan kriteria tanpa menghapus data asli.
- Untuk kasus "di atas KKM 75", gunakan kriteria **Greater Than 75** (> 75), bukan >= 75.
- Sort dan Filter bisa dikombinasikan: saring dulu data yang relevan, lalu urutkan hasilnya.

