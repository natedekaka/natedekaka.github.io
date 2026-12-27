---
title: "Pivot Table Pertama: Merangkum 100 Baris Data Jadi Satu Tabel (Kelas XI)"
date: 2026-12-28
publishedAt: "2026-12-28T04:00:00Z"
description: "Belajar Pivot Table dari nol untuk merangkum data penjualan dalam hitungan detik. Praktik: merangkum penjualan kantin per menu dan per hari di Google Sheets atau Excel."
kelas: "XI"
elemen: "AD"
topik: ["analisis-data", "spreadsheet", "pivot-table"]
tags: ["informatika-sma", "kelas-xi", "ad", "analisis-data", "spreadsheet", "pivot-table", "google-sheets", "excel"]
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "rujukan resmi kurikulum/CP Informatika; elemen Analisis Data (AD) mencakup pengolahan dan analisis data. Periksa versi/dokumen CP terbaru yang berlaku; akses 2026-12-28."
  - nama: "Microsoft Support - Create a PivotTable to analyze worksheet data"
    url: "https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576"
    catatan: "dokumentasi resmi membuat PivotTable di Excel; akses 2026-12-28."
  - nama: "Google Docs Editors Help - Create & use pivot tables"
    url: "https://support.google.com/docs/answer/1272900"
    catatan: "dokumentasi resmi membuat dan menggunakan pivot table di Google Sheets; akses 2026-12-28."
image: "/images/artikel/pivot-table-pertama-rangkum-penjualan-kantin-kelas-xi/cover.svg"
draft: false
---

Bayangkan kamu punya catatan penjualan kantin selama seminggu. Ada 100 baris transaksi: tanggal, nama menu, jumlah, harga. Lalu guru bertanya, "Menu apa yang paling laku? Berapa total penjualan per hari?"

Kalau dihitung manual, kamu harus menyaring, menjumlahkan, lalu menyalin hasilnya satu per satu. Lama dan rawan salah. **Pivot Table** menyelesaikan masalah ini dalam beberapa klik: data mentah yang panjang dirangkum jadi tabel ringkas.

![Diagram Pivot Table merangkum data mentah penjualan kantin menjadi ringkasan per menu dan per hari](/images/artikel/pivot-table-pertama-rangkum-penjualan-kantin-kelas-xi/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mempelajari materi ini, kamu dapat:

- Menjelaskan apa itu Pivot Table dan kapan menggunakannya.
- Mengenali bagian utama Pivot Table: Rows, Columns, Values, dan Filters.
- Menyiapkan data mentah yang rapi agar bisa dipivot.
- Membuat Pivot Table untuk merangkum penjualan kantin per menu dan per hari di Google Sheets atau Excel.
- Membaca hasil ringkasan dan menarik kesimpulan sederhana.

## Konsep inti

### Apa itu Pivot Table?

**Pivot Table** adalah fitur spreadsheet untuk merangkum, mengelompokkan, dan menghitung data dari tabel besar secara otomatis. "Pivot" (memutar) maksudnya: kita bisa mengubah sudut pandang ringkasan dengan menyeret kolom ke posisi berbeda.

Contoh: data 100 baris transaksi bisa langsung diringkas menjadi:
- total penjualan per menu,
- total penjualan per hari,
- atau kombinasi keduanya (menu × hari).

### Kapan Pivot Table berguna?

Gunakan Pivot Table saat:
- datamu banyak (puluhan sampai ribuan baris);
- kamu butuh ringkasan cepat (total, jumlah, rata-rata);
- kamu ingin melihat data dari beberapa sudut pandang tanpa mengubah data asli.

Jangan pakai Pivot Table kalau datanya hanya 5 baris dan bisa dihitung langsung — itu berlebihan.

### Bagian utama Pivot Table

Saat membuat Pivot Table, kamu akan melihat area berikut:

| Bagian | Fungsi | Contoh (penjualan kantin) |
|---|---|---|
| **Rows (Baris)** | Mengelompokkan data ke bawah | Menu (Nasi Goreng, Es Teh, ...) |
| **Columns (Kolom)** | Mengelompokkan data ke samping | Hari/Tanggal |
| **Values (Nilai)** | Angka yang dihitung | Jumlah terjual (SUM) |
| **Filters (Filter)** | Menyaring data yang ikut diringkas | Hanya hari Senin, atau hanya minuman |

Intinya: **Rows/Columns** menentukan pengelompokan, **Values** menentukan apa yang dihitung.

### Syarat data mentah yang baik

Sebelum membuat Pivot Table, pastikan data:

1. **Punya header** di baris pertama (Tanggal, Menu, Jumlah, Harga).
2. **Tidak ada baris kosong** di tengah data.
3. **Satu kolom = satu jenis data** (kolom Jumlah berisi angka, bukan campur teks).
4. **Format konsisten** (nama menu sama persis: "Es Teh" jangan kadang "es teh" kadang "Es teh ").

Data yang rapi = Pivot Table yang benar.

## Contoh data mentah penjualan kantin

Berikut contoh data transaksi (sampel 12 baris). Dalam praktik nyata, data seperti ini bisa mencapai 100 baris atau lebih — cara Pivot Table-nya tetap sama.

| Tanggal | Hari | Menu | Jumlah | Harga |
|---|---|---|---:|---:|
| 2026-07-01 | Senin | Nasi Goreng | 3 | 15000 |
| 2026-07-01 | Senin | Es Teh | 5 | 5000 |
| 2026-07-01 | Senin | Mie Ayam | 2 | 12000 |
| 2026-07-01 | Senin | Roti Bakar | 1 | 10000 |
| 2026-07-02 | Selasa | Nasi Goreng | 4 | 15000 |
| 2026-07-02 | Selasa | Es Teh | 6 | 5000 |
| 2026-07-02 | Selasa | Mie Ayam | 3 | 12000 |
| 2026-07-02 | Selasa | Roti Bakar | 2 | 10000 |
| 2026-07-03 | Rabu | Nasi Goreng | 5 | 15000 |
| 2026-07-03 | Rabu | Es Teh | 4 | 5000 |
| 2026-07-03 | Rabu | Mie Ayam | 3 | 12000 |
| 2026-07-03 | Rabu | Roti Bakar | 2 | 10000 |

Pertanyaan yang ingin dijawab:
- Berapa total jumlah terjual per menu?
- Berapa total per hari?
- Menu apa yang paling laku?

![Komputer di kelas IT yang digunakan untuk praktik pengolahan data](/images/artikel/pivot-table-pertama-rangkum-penjualan-kantin-kelas-xi/foto-komputer-kelas-it.jpg)
*Foto: Santeri Viinamäki (Wikimedia Commons) · [Computer in IT class.jpg](https://commons.wikimedia.org/wiki/File:Computer_in_IT_class.jpg) · lisensi: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · akses 2026-12-28. (diubah: di-resize ke lebar 1280px).*

## Praktik: merangkum penjualan kantin per menu dan per hari

Praktik ini bisa dilakukan di **Google Sheets** atau **Microsoft Excel**. Konsepnya sama; letak menu sedikit berbeda.

### Langkah 1 — Siapkan data mentah

1. Buka Google Sheets / Excel.
2. Masukkan data seperti tabel di atas (bisa diperbanyak sampai 100 baris dengan menambah tanggal/menu).
3. Pastikan ada header: `Tanggal`, `Hari`, `Menu`, `Jumlah`, `Harga`.
4. Pastikan tidak ada baris kosong di tengah data.

**Hasil yang diharapkan:** tabel data mentah rapi, siap dipivot.

### Langkah 2 — Buat Pivot Table

**Di Google Sheets:**
1. Klik salah satu sel di dalam tabel data.
2. Klik menu **Insert** → **Pivot table**.
3. Pilih **New sheet** (disarankan) → klik **Create**.

**Di Microsoft Excel:**
1. Klik salah satu sel di dalam tabel data.
2. Klik tab **Insert** → **PivotTable**.
3. Pilih **New Worksheet** → klik **OK**.

**Hasil yang diharapkan:** muncul sheet baru dengan area Pivot Table kosong dan panel pengaturan (Pivot table editor / PivotTable Fields).

### Langkah 3 — Ringkas total per menu (Rows + Values)

1. Di panel Pivot, tambahkan **Menu** ke area **Rows**.
2. Tambahkan **Jumlah** ke area **Values**.
3. Pastikan fungsi Values adalah **SUM** (jumlah). Jika bukan, ubah ke SUM.

**Hasil yang diharapkan:**

| Menu | SUM of Jumlah |
|---|---:|
| Es Teh | 15 |
| Mie Ayam | 8 |
| Nasi Goreng | 12 |
| Roti Bakar | 5 |
| Grand Total | 40 |

Sekarang kamu langsung tahu: Es Teh paling banyak terjual (15 porsi).

### Langkah 4 — Tambah per hari (Columns)

1. Tambahkan **Hari** (atau Tanggal) ke area **Columns**.
2. Biarkan **Menu** tetap di Rows dan **Jumlah** (SUM) di Values.

**Hasil yang diharapkan:** tabel silang menu × hari, misalnya:

| Menu | Senin | Selasa | Rabu | Grand Total |
|---|---:|---:|---:|---:|
| Es Teh | 5 | 6 | 4 | 15 |
| Mie Ayam | 2 | 3 | 3 | 8 |
| Nasi Goreng | 3 | 4 | 5 | 12 |
| Roti Bakar | 1 | 2 | 2 | 5 |
| Grand Total | 11 | 15 | 14 | 40 |

Ini inti kekuatan Pivot Table: 100 baris data mentah jadi satu tabel ringkas yang bisa dibaca dalam 10 detik.

### Langkah 5 — Coba sudut pandang lain (opsional tapi penting)

Pivot Table bisa "diputar":
- Tarik **Hari** ke Rows dan **Menu** ke Columns → tampilan berubah, data sama.
- Ganti Values dari **SUM Jumlah** ke **SUM Harga*Jumlah**? (Jika butuh total rupiah, buat kolom `Total = Jumlah*Harga` di data mentah dulu, lalu pivot kolom Total.)
- Tambahkan **Menu** ke Filters untuk melihat hanya satu menu tertentu.

**Hasil yang diharapkan:** kamu paham bahwa Pivot Table fleksibel tanpa mengubah data asli.

### Langkah 6 — Refresh jika data berubah

Jika kamu menambah transaksi baru di data mentah:
- **Google Sheets:** pivot table biasanya memperbarui otomatis (tergantung pengaturan range).
- **Excel:** klik PivotTable → **Refresh** (atau klik kanan → Refresh).

**Hasil yang diharapkan:** ringkasan ikut berubah sesuai data terbaru.

## Verifikasi hasil

- [ ] Apakah Grand Total jumlah (40 pada contoh) sama dengan total hitung manual dari data mentah?
- [ ] Apakah setiap menu muncul sekali (tidak ganda karena penulisan berbeda)?
- [ ] Apakah fungsi Values sudah **SUM** (bukan COUNT), kecuali memang ingin menghitung banyak transaksi?
- [ ] Apakah range data Pivot mencakup semua baris (termasuk baris baru jika ada)?

## Kesalahan umum

- **Ada baris kosong di data mentah.** Pivot bisa berhenti membaca atau hasilnya tidak lengkap.
- **Nama kategori tidak konsisten.** "Es Teh", "es teh", dan "Es teh " akan dianggap 3 menu berbeda. Rapikan dulu datanya.
- **Values memakai COUNT bukan SUM.** COUNT menghitung banyak baris, bukan menjumlahkan angka. Untuk total terjual, pakai SUM.
- **Lupa refresh (Excel).** Data mentah sudah berubah tapi Pivot masih menampilkan angka lama.
- **Range Pivot tidak mencakup data baru.** Solusi: gunakan format Table di Excel (`Ctrl+T`) atau pastikan range cukup luas.

## Pengayaan (opsional)

- **Urutkan menu terlaris:** sort Values dari terbesar ke terkecil.
- **Tampilkan persentase:** di Excel, ubah "Show Values As" ke % of Grand Total.
- **Tambah filter hari:** seret Hari ke Filters untuk melihat satu hari saja.
- **Buat Pivot Chart:** dari Pivot Table, sisipkan grafik batang untuk presentasi.

## Video pembelajaran

[Cara Membuat Pivot Table Excel (Latihan Laporan Penjualan) - Belajar Pivot Table Part 1 - Gelar Gunadi Putra](https://www.youtube.com/watch?v=X9v7-2zX3V4)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-28. Judul/kanal/ketersediaan dapat berubah. Video dipilih karena relevan dengan pembuatan Pivot Table untuk merangkum data penjualan (konteks mirip dengan praktik kantin); bukan pengganti penjelasan artikel ini.

## Latihan singkat

1. Buat data penjualan kantin minimal 30 baris (boleh sampai 100 baris) dengan kolom: Tanggal, Hari, Menu, Jumlah, Harga.
2. Buat Pivot Table: total **Jumlah** terjual per **Menu**.
3. Tambahkan **Hari** ke Columns agar terlihat per hari.
4. Jawab: menu apa yang paling laku? Hari apa yang penjualannya paling tinggi?
5. Tantangan: buat kolom `Total = Jumlah*Harga`, lalu buat Pivot Table total pendapatan (rupiah) per menu.

## Ringkasan

- **Pivot Table** merangkum data besar (termasuk 100+ baris) menjadi tabel ringkas tanpa mengubah data asli.
- Empat bagian penting: **Rows**, **Columns**, **Values**, **Filters**.
- Kunci Pivot yang benar: data mentah rapi (header jelas, tidak ada baris kosong, kategori konsisten).
- Untuk penjualan kantin, Pivot Table bisa langsung menjawab "menu terlaris" dan "penjualan per hari" dalam beberapa klik.
