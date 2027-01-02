---
title: "Menghitung Rata-Rata, Nilai Tertinggi, dan Terendah dengan AVERAGE, MAX, MIN (Kelas X)"
date: 2026-12-28
publishedAt: "2026-12-28T03:00:00Z"
description: "Pelajari fungsi AVERAGE, MAX, dan MIN untuk mengolah data nilai ulangan di spreadsheet. Praktik lengkap: menghitung rata-rata kelas, nilai tertinggi, nilai terendah, dan ringkasan nilai."
kelas: "X"
elemen: "AD"
topik: ["analisis-data", "spreadsheet", "fungsi-spreadsheet"]
tags: ["informatika-sma", "kelas-x", "ad", "spreadsheet", "average", "max", "min", "rumus", "nilai-ulangan"]
seri:
  id: spreadsheet-dasar-kelas-x
  judul: "Spreadsheet Dasar Kelas X"
  bagian: 1
  total: 5
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase E (SMA Kelas X) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "rujukan resmi kurikulum/CP Informatika; elemen Analisis Data (AD) mencakup pengolahan data dengan perkakas TIK seperti spreadsheet. Periksa versi/dokumen CP terbaru yang berlaku; akses 2026-12-28."
  - nama: "Microsoft Support - AVERAGE function"
    url: "https://support.microsoft.com/en-us/office/average-function-047bac88-d466-426c-a32b-8f33eb960cf6"
    catatan: "dokumentasi resmi sintaks dan perilaku fungsi AVERAGE di Excel; akses 2026-12-28."
  - nama: "Microsoft Support - MAX function"
    url: "https://support.microsoft.com/en-us/office/max-function-e0012414-9ac8-4b34-9a47-73e662c08098"
    catatan: "dokumentasi resmi fungsi MAX di Excel; akses 2026-12-28."
  - nama: "Microsoft Support - MIN function"
    url: "https://support.microsoft.com/en-us/office/min-function-61635d12-920f-4ce2-a70f-96f202dcc152"
    catatan: "dokumentasi resmi fungsi MIN di Excel; akses 2026-12-28."
  - nama: "Google Docs Editors Help - AVERAGE"
    url: "https://support.google.com/docs/answer/3093615"
    catatan: "dokumentasi resmi fungsi AVERAGE di Google Sheets; akses 2026-12-28."
  - nama: "Google Docs Editors Help - MAX / MIN"
    url: "https://support.google.com/docs/answer/3093379"
    catatan: "dokumentasi resmi fungsi MAX di Google Sheets; fungsi MIN serupa (lihat https://support.google.com/docs/answer/3093378); akses 2026-12-28."
image: "/images/artikel/fungsi-average-max-min-nilai-ulangan-kelas-x/cover.svg"
draft: false
---

Setelah ulangan selesai, guru biasanya butuh tiga angka cepat: **rata-rata kelas**, **nilai tertinggi**, dan **nilai terendah**. Kalau datanya hanya 5 siswa, kalkulator cukup. Tapi kalau ada 36 siswa, bahkan beberapa kali ulangan, menghitung manual jadi lambat dan mudah salah.

Spreadsheet punya fungsi siap pakai untuk ini: **AVERAGE**, **MAX**, dan **MIN**. Tiga fungsi ini sederhana, tapi sangat sering dipakai untuk mengolah nilai, rekap data, sampai membuat laporan. Ini langkah 1 jalur [Spreadsheet Dasar di Mulai di Sini](/mulai/); lanjut ke [Mengurutkan & Menyaring Data (Sort & Filter)](/artikel/2026/12/mengurutkan-menyaring-data-sort-filter-kelas-x/).

![Diagram fungsi AVERAGE, MAX, dan MIN pada data nilai ulangan](/images/artikel/fungsi-average-max-min-nilai-ulangan-kelas-x/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mempelajari materi ini, kamu dapat:

- Menjelaskan fungsi AVERAGE, MAX, dan MIN serta kapan menggunakannya.
- Menulis rumus dengan sintaks yang benar (nama fungsi, tanda kurung, dan rentang sel).
- Menghitung rata-rata, nilai tertinggi, dan nilai terendah dari data nilai ulangan satu kelas.
- Membaca hasil perhitungan untuk membuat ringkasan sederhana (mis. siapa di atas/bawah rata-rata).

## Konsep inti

### Apa itu fungsi di spreadsheet?

**Fungsi** adalah rumus bawaan yang sudah disediakan spreadsheet untuk mengerjakan perhitungan tertentu. Kita tinggal memanggil nama fungsinya dan memberi data yang akan dihitung.

Struktur umum fungsi:

```text
=NAMA_FUNGSI(argumen)
```

Contoh:

```text
=AVERAGE(B2:B9)
```

Artinya: hitung rata-rata dari sel `B2` sampai `B9`.

### Apa itu rentang sel (range)?

**Rentang sel** adalah kumpulan sel yang bersebelahan, ditulis dengan format `sel_awal:sel_akhir`.

- `B2:B9` = dari B2 sampai B9 (satu kolom, 8 sel).
- `B2:D2` = dari B2 sampai D2 (satu baris).
- `B2:D9` = blok persegi dari B2 sampai D9.

Range penting agar rumus singkat dan tidak perlu menulis sel satu per satu.

### 1) AVERAGE — menghitung rata-rata

**AVERAGE** menghitung nilai rata-rata (mean) dari sekumpulan angka.

Sintaks:

```text
=AVERAGE(nilai1; nilai2; ...)
=AVERAGE(B2:B9)
```

Cara kerja: menjumlahkan semua angka lalu membaginya dengan banyaknya angka.

Contoh: nilai `82, 70, 90, 75, 68, 88, 95, 74`
- Jumlah = 642
- Banyak data = 8
- Rata-rata = 642 / 8 = **80,25**

> Catatan: sel kosong biasanya diabaikan oleh AVERAGE, tetapi angka `0` tetap dihitung. Jadi jangan kosongkan nilai yang seharusnya 0.

### 2) MAX — mencari nilai tertinggi

**MAX** mengembalikan nilai terbesar dari sekumpulan angka.

Sintaks:

```text
=MAX(B2:B9)
```

Dari contoh di atas, nilai tertinggi adalah **95**.

Kegunaan: mencari nilai terbaik, skor tertinggi, atau angka maksimum dalam data.

### 3) MIN — mencari nilai terendah

**MIN** mengembalikan nilai terkecil dari sekumpulan angka.

Sintaks:

```text
=MIN(B2:B9)
```

Dari contoh di atas, nilai terendah adalah **68**.

Kegunaan: mencari nilai yang perlu diperbaiki, skor terendah, atau batas minimum.

## Ringkasan fungsi

| Fungsi | Kegunaan | Contoh rumus | Hasil (data contoh) |
|---|---|---|---:|
| `AVERAGE` | Rata-rata | `=AVERAGE(B2:B9)` | 80,25 |
| `MAX` | Nilai tertinggi | `=MAX(B2:B9)` | 95 |
| `MIN` | Nilai terendah | `=MIN(B2:B9)` | 68 |

## Prasyarat

- Bisa membuka Google Sheets atau Microsoft Excel dan mengisi data ke tabel.
- Mengenal penulisan rumus dasar (diawali `=`).

## Alat & bahan

- Google Sheets atau Microsoft Excel.
- Data nilai contoh (bisa pakai tabel di bawah).

## Contoh data: nilai ulangan satu kelas

Bayangkan nilai ulangan Informatika kelas X berikut:

| No | Nama | Nilai |
|---:|---|---:|
| 1 | Adit | 82 |
| 2 | Bima | 70 |
| 3 | Citra | 90 |
| 4 | Dena | 75 |
| 5 | Eka | 68 |
| 6 | Farah | 88 |
| 7 | Galih | 95 |
| 8 | Hana | 74 |
| 9 | Indra | 83 |
| 10 | Joko | 79 |

Kita akan mengolah data ini menjadi ringkasan yang berguna.

![Siswa menggunakan komputer di kelas](/images/artikel/fungsi-average-max-min-nilai-ulangan-kelas-x/foto-siswa-komputer-kelas.jpg)
*Foto: Courtcourtwest (Wikimedia Commons) · [Student with computer.JPG](https://commons.wikimedia.org/wiki/File:Student_with_computer.JPG) · lisensi: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · akses 2026-12-28. (diubah: di-resize ke lebar 1280px).*

## Praktik: mengolah nilai ulangan satu kelas

Praktik ini bisa dilakukan di **Microsoft Excel** atau **Google Sheets**. Rumus fungsinya sama.

### Langkah 1 — Siapkan tabel data

1. Buka Excel / Google Sheets.
2. Buat kolom: `No`, `Nama`, `Nilai`.
3. Masukkan 10 data siswa seperti tabel di atas.
4. Pastikan nilai berada di kolom yang sama (mis. kolom `C`, baris 2 sampai 11).

**Hasil yang diharapkan:** tabel nilai rapi, kolom Nilai berisi angka (bukan teks).

### Langkah 2 — Sediakan area ringkasan

Di bawah atau di samping tabel, buat label:

| Ringkasan | Hasil |
|---|---|
| Rata-rata kelas | (rumus) |
| Nilai tertinggi | (rumus) |
| Nilai terendah | (rumus) |

Ini membuat laporan mudah dibaca.

### Langkah 3 — Hitung rata-rata dengan AVERAGE

Klik sel hasil rata-rata (mis. `C13`), lalu ketik:

```text
=AVERAGE(C2:C11)
```

Tekan Enter.

**Hasil yang diharapkan:** `80,4` (karena total 804 / 10 siswa = 80,4).

### Langkah 4 — Hitung nilai tertinggi dengan MAX

Klik sel hasil nilai tertinggi (mis. `C14`), lalu ketik:

```text
=MAX(C2:C11)
```

**Hasil yang diharapkan:** `95` (nilai Galih).

### Langkah 5 — Hitung nilai terendah dengan MIN

Klik sel hasil nilai terendah (mis. `C15`), lalu ketik:

```text
=MIN(C2:C11)
```

**Hasil yang diharapkan:** `68` (nilai Eka).

### Langkah 6 — Baca hasilnya (analisis sederhana)

Dari hasil:
- Rata-rata = **80,4**
- Tertinggi = **95**
- Terendah = **68**
- Rentang (selisih max-min) = 95 - 68 = **27**

Kamu bisa menyimpulkan: rata-rata kelas sudah cukup baik (80,4), tetapi ada jarak nilai yang cukup lebar (27 poin). Siswa dengan nilai di bawah rata-rata perlu perhatian tambahan.

## Verifikasi hasil

- [ ] Apakah range rumus sudah benar (`C2:C11`, bukan termasuk header)?
- [ ] Apakah rata-rata masuk akal? (harus di antara nilai terendah dan tertinggi).
- [ ] Apakah MAX lebih besar atau sama dengan semua nilai?
- [ ] Apakah MIN lebih kecil atau sama dengan semua nilai?
- [ ] Coba hitung manual 2-3 nilai untuk memastikan rumus tidak salah ketik range.

Tips cepat: jika rata-rata lebih besar dari nilai tertinggi, pasti ada yang salah (biasanya range salah).

## Kesalahan umum

- **Range salah.** Misalnya `C2:C10` padahal datanya sampai `C11`, sehingga satu siswa tidak ikut terhitung.
- **Header ikut dihitung.** `C1:C11` memasukkan teks "Nilai"; ini bisa bikin hasil tidak sesuai harapan.
- **Angka tersimpan sebagai teks.** Jika angka diketik dengan format salah, fungsi bisa mengabaikannya. Pastikan tipe data angka.
- **Pakai koma/titik argumen yang tidak sesuai.** Di Excel/Sheets Indonesia, pemisah argumen bisa `;` (tergantung pengaturan regional). Jika rumus error, cek pemisahnya.
- **Mengira AVERAGE = nilai tengah.** AVERAGE adalah rata-rata (mean), bukan median (nilai tengah urutan).

## Pengayaan (opsional)

Kalau sudah lancar, coba lanjutkan:

1. **Hitung jumlah siswa:** `=COUNT(C2:C11)`
2. **Hitung jumlah siswa lulus KKM 75:** `=COUNTIF(C2:C11;">=75")`
3. **Hitung jumlah siswa di bawah rata-rata:** `=COUNTIF(C2:C11;"<"&C13)` (mengacu ke sel rata-rata)
4. **Tampilkan keterangan Lulus/Remedial:** `=IF(C2>=75;"Lulus";"Remedial")` lalu salin ke bawah.

Fungsi-fungsi ini melengkapi AVERAGE/MAX/MIN untuk analisis nilai yang lebih lengkap.

## Video pembelajaran

[Cara Menggunakan Rumus SUM, AVERAGE, MAX, MIN, dan COUNT di Excel | Belajar Excel Untuk Pemula - Hadinata Academy](https://www.youtube.com/watch?v=86hNCwd2-hM)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-28. Judul/kanal/ketersediaan dapat berubah. Video dipilih karena relevan dengan fungsi AVERAGE, MAX, MIN (juga mencakup SUM dan COUNT sebagai materi tambahan); bukan pengganti penjelasan artikel ini.

## Latihan singkat

1. Tambahkan 2 siswa baru ke tabel (total 12 siswa), lalu pastikan range rumus ikut diperbarui.
2. Cari rata-rata, nilai tertinggi, dan nilai terendah dari 12 siswa tersebut.
3. Siapa saja yang nilainya di bawah rata-rata? (Sebutkan nama dan nilainya.)
4. Jika KKM 75, berapa siswa yang remedial? Gunakan `COUNTIF`.
5. Tantangan: buat rumus yang menampilkan selisih nilai tertinggi dan terendah (`=MAX(...)-MIN(...)`).

## Cek hasil

- [ ] Aku bisa memakai AVERAGE, MAX, dan MIN dengan rentang yang benar.
- [ ] Hasil rumus masuk akal saat dicek manual.
- [ ] Aku paham kapan pakai masing-masing fungsi.

## Ringkasan

- **AVERAGE** menghitung rata-rata dari sekumpulan angka.
- **MAX** mencari nilai tertinggi; **MIN** mencari nilai terendah.
- Kunci penggunaan fungsi: tulis nama fungsi dengan benar, gunakan tanda kurung, dan pastikan **range sel** tepat.
- Untuk data nilai ulangan, tiga fungsi ini membantu membuat ringkasan kelas dengan cepat, akurat, dan mudah diperbarui.
