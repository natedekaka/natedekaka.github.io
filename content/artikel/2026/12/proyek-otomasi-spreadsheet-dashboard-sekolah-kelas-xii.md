---
title: "Proyek Otomasi Spreadsheet: Dashboard dan Laporan Sekolah dengan IF, XLOOKUP, dan Conditional Formatting (Kelas XII)"
date: 2026-12-25
publishedAt: "2026-12-25T04:32:00Z"
description: "Panduan proyek Informatika Kelas XII (TIK): membangun dashboard ketuntasan dan kehadiran sekolah dari data dummy memakai Google Sheets atau Microsoft Excel—mulai dari merancang lima sheet, rumus IF, IFS, IFERROR, XLOOKUP, COUNTIF/COUNTIFS, conditional formatting, chart, hingga proteksi dan etika data pribadi."
kelas: "XII"
elemen: "TIK"
topik: ["aplikasi-perkantoran", "google-sheets", "otomasi"]
tags: ["informatika-sma", "kelas-xii", "tik", "proyek", "otomasi", "spreadsheet", "google-sheets", "microsoft-excel", "dashboard", "xlookup", "conditional-formatting", "countifs"]
sumber:
  - nama: "Kemendikdasmen - Buku Teks Informatika Kelas XII"
    url: "https://buku.kemdikbud.go.id/"
    catatan: "sumber materi utama kurikulum Informatika SMA; situs tidak dapat diakses saat penyusunan (2026-12-25), verifikasi bab proyek di buku resmi"
  - nama: "Google Docs Editors Help - COUNTIF"
    url: "https://support.google.com/docs/answer/3093480"
    catatan: "sintaks dan contoh COUNTIF; akses 2026-12-25"
  - nama: "Google Docs Editors Help - COUNTIFS"
    url: "https://support.google.com/docs/answer/3256550"
    catatan: "COUNTIFS untuk beberapa kriteria; akses 2026-12-25"
  - nama: "Google Docs Editors Help - XLOOKUP function"
    url: "https://support.google.com/docs/answer/12405947"
    catatan: "sintaks, missing_value, match_mode, search_mode; akses 2026-12-25"
  - nama: "Google Docs Editors Help - Use conditional formatting rules in Google Sheets"
    url: "https://support.google.com/docs/answer/78413"
    catatan: "single color, color scale, custom formula, urutan aturan; akses 2026-12-25"
  - nama: "Google Docs Editors Help - Protect, hide & edit sheets"
    url: "https://support.google.com/docs/answer/1218656"
    catatan: "melindungi sheet dan rentang, mengatur izin edit; akses 2026-12-25"
  - nama: "Google Docs Editors Help - Name a range of cells"
    url: "https://support.google.com/docs/answer/63175"
    catatan: "named range untuk membuat rumus lebih mudah dibaca; akses 2026-12-25"
  - nama: "Microsoft Support - Use the COUNTIF function in Microsoft Excel"
    url: "https://support.microsoft.com/en-us/office/e0de10c6-f885-4e71-abb4-1f464816df34"
    catatan: "sintaks dan contoh COUNTIF di Excel; akses 2026-12-25"
  - nama: "Microsoft Support - COUNTIFS function"
    url: "https://support.microsoft.com/en-us/excel/functions/countifs-function"
    catatan: "COUNTIFS untuk beberapa kriteria di Excel; akses 2026-12-25"
  - nama: "Microsoft Support - Protect a worksheet"
    url: "https://support.microsoft.com/en-us/office/protect-a-worksheet-3179efdb-1285-4d49-a9c3-f4ca36276de6"
    catatan: "proteksi worksheet dan opsi yang dapat diizinkan; akses 2026-12-25"
  - nama: "Microsoft Support - Use conditional formatting to highlight information in Excel"
    url: "https://support.microsoft.com/en-us/excel/use-conditional-formatting-to-highlight-information-in-excel"
    catatan: "urutan dan prioritas aturan, Stop If True, formula rule, batasan referensi; akses 2026-12-25"
  - nama: "Microsoft Support - XLOOKUP function"
    url: "https://support.microsoft.com/en-us/excel/functions/xlookup-function"
    catatan: "sintaks, if_not_found, match_mode, ketersediaan versi (tidak di Excel 2016/2019); akses 2026-12-25"
  - nama: "BPK JDIH - UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "dasar hukum pelindungan data pribadi di Indonesia; akses 2026-12-25"
image: "/images/artikel/proyek-otomasi-spreadsheet-dashboard-sekolah-kelas-xii/cover.svg"
draft: false
---

Di dua artikel sebelumnya kita mempelajari alat-alatnya satu per satu: IF dan XLOOKUP di [Kelas X](/artikel/2026/12/otomasi-spreadsheet-dasar-if-xlookup-conditional-formatting-kelas-x/), lalu IF bertingkat, IFS, IFERROR, dan XLOOKUP fleksibel di [Kelas XI](/artikel/2026/12/otomasi-spreadsheet-lanjutan-if-ifs-iferror-xlookup-kelas-xi/). Sekarang saatnya merakit semuanya menjadi satu proyek yang benar-benar berguna: **dashboard ketuntasan dan kehadiran kelas** yang diperbarui otomatis saat data berubah.

Proyek ini dirancang untuk dikerjakan di **Google Sheets** atau **Microsoft Excel**, memakai **data dummy** sepuluh siswa, dan bisa menjadi portofolio tugas Informatika Kelas XII. Fokusnya bukan sekadar membuat rumus, melainkan **merancang alur data**, **menjaga kerapian**, dan **memikirkan siapa yang boleh melihat data**.

![Dashboard ketuntasan dan kehadiran dari data dummy: 10 siswa, 7 tuntas (70 persen), 3 belum tuntas, 5 siswa dengan kehadiran baik, dan grafik persentase tuntas per kelas X-A 60 persen serta X-B 80 persen](/images/artikel/proyek-otomasi-spreadsheet-dashboard-sekolah-kelas-xii/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah menyelesaikan proyek ini, kamu dapat:

- Merancang struktur sheet yang memisahkan data mentah, referensi, lapisan olah, ringkasan, dan tampilan.
- Mengotomasi kolom turunan dengan **IF**, **IFS**, **IFERROR**, dan **XLOOKUP**.
- Menyusun ringkasan dengan **COUNTIF** dan **COUNTIFS**, termasuk penanganan pembagian nol.
- Menerapkan **conditional formatting** untuk menyorot baris, nilai, dan persentase dengan aturan yang benar.
- Membangun kartu ringkasan dan chart di **Dashboard** yang merujuk ke sheet ringkasan.
- Melindungi sheet, memvalidasi input, mendokumentasikan rumus, serta menjaga privasi data pribadi.

## 1. Gambaran proyek

Sekolah membutuhkan gambaran cepat: berapa siswa yang sudah tuntas, siapa yang belum, dan bagaimana kehadirannya. Setiap kali guru memperbarui nilai atau jumlah alpa, dashboard harus ikut berubah tanpa perlu mengetik ulang angka ringkasan.

**Kebutuhan proyek:**

- Data sepuluh siswa dummy di dua kelas: X-A (5 siswa) dan X-B (5 siswa).
- Setiap siswa punya **Nilai Akhir** dan jumlah **Alpa**.
- Ketuntasan memakai ambang **KKM 75**: nilai ≥ 75 → "Tuntas", di bawahnya → "Belum Tuntas".
- Predikat memakai lima tingkat: 0 E, 60 D, 70 C, 80 B, 90 A.
- Kehadiran dikelompokkan dari jumlah alpa: 0 → "Baik", 1 → "Waspada", 2 atau lebih → "Tindak lanjut".
- Dashboard menampilkan kartu ringkasan, persentase tuntas per kelas, dan chart.

**Kriteria selesai:** semua kolom turunan terisi otomatis, angka ringkasan cocok dengan hitungan manual, warna muncul tanpa diatur ulang, dan sheet input terlindungi.

## 2. Rancang sebelum rumus

Kesalahan proyek spreadsheet paling sering bukan di rumus, melainkan di **struktur**. Kalau data mentah tercampur dengan rumus, ringkasan, dan tampilan, proyek cepat rusak saat diperbarui.

### 2.1 Alur data

Rancang alurnya dari hulu ke hilir:

![Alur proyek lima tahap: Data Mentah, Validasi dan Referensi, Lapisan Olah dengan IF IFS XLOOKUP IFERROR, Ringkasan dengan COUNTIF COUNTIFS, dan Dashboard dengan conditional formatting serta chart](/images/artikel/proyek-otomasi-spreadsheet-dashboard-sekolah-kelas-xii/alur-dashboard.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

Data mengalir satu arah: **input → olah → ringkasan → tampilan**. Dashboard tidak menghitung ulang dari data mentah dan tidak mengubah data; ia hanya menampilkan hasil.

### 2.2 Struktur lima sheet

| Sheet | Isi | Diisi oleh | Aturan |
|---|---|---|---|
| **Data_Siswa** | NIS, Nama, Kelas | Manual | Satu baris satu siswa; NIS unik |
| **Data_Nilai** | NIS, Nilai Akhir, Alpa (input); Nama, Kelas, Predikat, Status, Kehadiran (rumus) | Manual + rumus | Jangan mengetik di kolom rumus |
| **Referensi** | Tabel ambang predikat dan sel KKM | Manual | Satu tempat untuk mengubah ambang |
| **Ringkasan** | Rekap per kelas: jumlah, tuntas, belum, persentase, kehadiran baik | Rumus | Tidak ada angka yang diketik manual |
| **Dashboard** | Kartu ringkasan, chart, catatan | Rumus + chart | Hanya menampilkan; tidak mengubah data |

### 2.3 Prinsip tabel bersih

- **Satu baris judul** di baris 1, tanpa baris kosong di tengah data.
- **Satu baris satu siswa**; jangan ada baris total di tengah tabel input.
- **Tanpa sel gabungan** (*merge*) di area data—sel gabungan mengganggu rumus dan pengurutan.
- **Satu kolom satu jenis data**: NIS berformat teks konsisten (`X001`), nilai dan alpa berformat angka.
- **Pisahkan input dan rumus**; beri warna latar berbeda untuk sel input dan sel rumus.

## 3. Data dummy dan lapisan olah

Semua data berikut adalah **data dummy**.

### 3.1 Sheet Data_Siswa

| | A (NIS) | B (Nama) | C (Kelas) |
|---|---|---|---|
| **1** | NIS | Nama | Kelas |
| **2** | X001 | Siswa A | X-A |
| **3** | X002 | Siswa B | X-A |
| **4** | X003 | Siswa C | X-A |
| **5** | X004 | Siswa D | X-A |
| **6** | X005 | Siswa E | X-A |
| **7** | X006 | Siswa F | X-B |
| **8** | X007 | Siswa G | X-B |
| **9** | X008 | Siswa H | X-B |
| **10** | X009 | Siswa I | X-B |
| **11** | X010 | Siswa J | X-B |

### 3.2 Sheet Referensi

| | A (Nilai Minimum) | B (Predikat) | C | D |
|---|---|---|---|---|
| **1** | Nilai Minimum | Predikat | | KKM |
| **2** | 0 | E | | 75 |
| **3** | 60 | D | | |
| **4** | 70 | C | | |
| **5** | 80 | B | | |
| **6** | 90 | A | | |

Tabel ambang di `A2:B6` diurutkan menaik agar bisa dipakai XLOOKUP dengan `match_mode -1`. Sel `D2` menyimpan KKM 75 sehingga ambang ketuntasan cukup diubah di satu tempat.

### 3.3 Sheet Data_Nilai: input dan rumus

Isi kolom **A (NIS)**, **D (Nilai Akhir)**, dan **E (Alpa)** secara manual. Kolom **B, C, F, G, H** diisi rumus.

| | A (NIS) | B (Nama) | C (Kelas) | D (Nilai Akhir) | E (Alpa) | F (Predikat) | G (Status) | H (Kehadiran) |
|---|---|---|---|---|---|---|---|---|
| **1** | NIS | Nama | Kelas | Nilai Akhir | Alpa | Predikat | Status | Kehadiran |
| **2** | X001 | *rumus* | *rumus* | 88 | 0 | *rumus* | *rumus* | *rumus* |
| **3** | X002 | *rumus* | *rumus* | 69 | 1 | *rumus* | *rumus* | *rumus* |
| **4** | X003 | *rumus* | *rumus* | 93 | 0 | *rumus* | *rumus* | *rumus* |
| **5** | X004 | *rumus* | *rumus* | 80 | 1 | *rumus* | *rumus* | *rumus* |
| **6** | X005 | *rumus* | *rumus* | 58 | 2 | *rumus* | *rumus* | *rumus* |
| **7** | X006 | *rumus* | *rumus* | 76 | 0 | *rumus* | *rumus* | *rumus* |
| **8** | X007 | *rumus* | *rumus* | 84 | 1 | *rumus* | *rumus* | *rumus* |
| **9** | X008 | *rumus* | *rumus* | 71 | 0 | *rumus* | *rumus* | *rumus* |
| **10** | X009 | *rumus* | *rumus* | 90 | 2 | *rumus* | *rumus* | *rumus* |
| **11** | X010 | *rumus* | *rumus* | 78 | 0 | *rumus* | *rumus* | *rumus* |

Rumus di baris 2, lalu salin ke baris 3–11:

- **B2 — Nama** (XLOOKUP):
  ```text
  =XLOOKUP($A2, Data_Siswa!$A$2:$A$11, Data_Siswa!$B$2:$B$11, "NIS tidak ada")
  ```
- **C2 — Kelas** (XLOOKUP):
  ```text
  =XLOOKUP($A2, Data_Siswa!$A$2:$A$11, Data_Siswa!$C$2:$C$11, "Kelas tidak ada")
  ```
- **F2 — Predikat** (XLOOKUP rentang nilai):
  ```text
  =XLOOKUP($D2, Referensi!$A$2:$A$6, Referensi!$B$2:$B$6, "Cek nilai", -1)
  ```
- **G2 — Status** (IF):
  ```text
  =IF($D2>=Referensi!$D$2, "Tuntas", "Belum Tuntas")
  ```
- **H2 — Kehadiran** (IFS):
  ```text
  =IFS($E2=0, "Baik", $E2=1, "Waspada", TRUE, "Tindak lanjut")
  ```

> **Tips:** kalau rumus terasa panjang, beri nama rentang lewat **Data > Named ranges** (Google Sheets) atau **Formulas > Define Name** (Excel), misalnya `Daftar_NIS` untuk `Data_Siswa!$A$2:$A$11`. Rumus bisa ditulis `=XLOOKUP($A2, Daftar_NIS, Daftar_Nama, "NIS tidak ada")` dan lebih mudah dibaca.

### 3.4 Sheet Ringkasan: COUNTIF, COUNTIFS, dan IFERROR

Susun sheet `Ringkasan` seperti ini:

| | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| **1** | Ringkasan Ketuntasan dan Kehadiran | | | | | |
| **2** | Kelas | Jumlah Siswa | Tuntas | Belum Tuntas | Persentase Tuntas | Kehadiran Baik |
| **3** | X-A | *rumus* | *rumus* | *rumus* | *rumus* | *rumus* |
| **4** | X-B | *rumus* | *rumus* | *rumus* | *rumus* | *rumus* |
| **5** | Total | *rumus* | *rumus* | *rumus* | *rumus* | *rumus* |

Rumus untuk baris 3 (kelas X-A), lalu salin ke baris 4 (X-B):

- **B3 — Jumlah Siswa** (COUNTIF):
  ```text
  =COUNTIF(Data_Siswa!$C$2:$C$11, $A3)
  ```
- **C3 — Tuntas** (COUNTIFS):
  ```text
  =COUNTIFS(Data_Nilai!$C$2:$C$11, $A3, Data_Nilai!$G$2:$G$11, "Tuntas")
  ```
- **D3 — Belum Tuntas** (COUNTIFS):
  ```text
  =COUNTIFS(Data_Nilai!$C$2:$C$11, $A3, Data_Nilai!$G$2:$G$11, "Belum Tuntas")
  ```
- **E3 — Persentase Tuntas** (IFERROR):
  ```text
  =IFERROR(C3/B3, 0)
  ```
  Format sel sebagai persen (misalnya 0% atau 0,0%).
- **F3 — Kehadiran Baik** (COUNTIFS):
  ```text
  =COUNTIFS(Data_Nilai!$C$2:$C$11, $A3, Data_Nilai!$H$2:$H$11, "Baik")
  ```

Rumus baris total (baris 5):

- **B5**: `=SUM(B3:B4)`
- **C5**: `=SUM(C3:C4)`
- **D5**: `=SUM(D3:D4)`
- **E5**: `=IFERROR(C5/B5, 0)` — format persen
- **F5**: `=SUM(F3:F4)`

Tambahan sel uji silang di **A7** dan **B7**:

```text
A7: Uji silang Tuntas + Belum = Total
B7: =C5+D5=B5
```

B7 harus bernilai `TRUE`. Bila `FALSE`, ada data yang tidak terhitung—biasanya NIS tidak cocok atau status kosong.

**Mengapa IFERROR penting di sini?** Bila jumlah siswa masih 0 (misalnya data belum diisi), `C3/B3` akan menghasilkan `#DIV/0!`. IFERROR mengubahnya menjadi 0 sehingga dashboard tetap rapi.

## 4. Conditional formatting untuk dashboard

### 4.1 Sorot baris "Belum Tuntas"

Di sheet `Data_Nilai`, blok rentang **A2:H11**, lalu buat aturan custom formula:

```text
=$G2="Belum Tuntas"
```

- Di **Google Sheets**: **Format > Conditional formatting > Custom formula is**.
- Di **Excel**: **Home > Conditional Formatting > New Rule > Use a formula to determine which cells to format**.

Kolom `$G` dikunci agar warna selalu melihat kolom Status, sedangkan nomor baris `2` relatif agar setiap baris diperiksa sendiri. Hasilnya, seluruh baris siswa yang belum tuntas ikut disorot—bukan hanya satu sel.

> **Catatan Google Sheets:** custom formula conditional formatting hanya bisa merujuk sheet yang sama. Karena itu aturan ini dipasang di `Data_Nilai`, bukan di `Dashboard`. Untuk merujuk sheet lain, gunakan `INDIRECT`.

### 4.2 Color scale pada Nilai Akhir

Blok **D2:D11** di `Data_Nilai`, lalu terapkan **Color scale**: minimum merah, titik tengah kuning (opsional), maksimum hijau. Color scale membantu melihat sebaran nilai sekilas, tetapi tetap sediakan kolom Predikat dan Status sebagai penanda teks.

### 4.3 Warna pada persentase di Ringkasan

Di `Ringkasan`, blok **E3:E5**, lalu buat dua aturan custom formula:

```text
=$E3<0.75    → latar merah muda
=$E3>=0.75   → latar hijau muda
```

Karena nilai persentase disimpan sebagai pecahan (60% = 0,6), ambangnya ditulis `0.75`. Aturan ini membuat kelas dengan ketuntasan di bawah 75% langsung terlihat.

### 4.4 Prioritas aturan dan Stop If True

- Di **Google Sheets**, aturan pada rentang yang sama dievaluasi berurutan dari atas; aturan pertama yang TRUE menentukan format.
- Di **Excel**, aturan yang lebih atas menang bila terjadi konflik, dan opsi **Stop If True** menghentikan evaluasi aturan di bawahnya. Opsi ini tidak tersedia untuk data bar, color scale, dan icon set.
- Format conditional mengalahkan format manual pada sel yang sama.
- Bila rumus aturan menghasilkan error, format tidak diterapkan—di Excel, bungkus dengan `IFERROR` atau uji dengan `IS`.

### 4.5 Jebakan conditional formatting

| Jebakan | Akibat | Solusi |
|---|---|---|
| Rentang aturan dimulai dari baris yang salah | Baris bergeser | Rentang `A2:H11` memakai rumus yang merujuk baris 2 |
| Lupa `$` pada kolom acuan | Warna melihat kolom yang salah | Kunci kolom (`$G`), biarkan baris relatif |
| Memasang aturan lintas-sheet di Google Sheets | Aturan tidak berfungsi | Pasang di sheet yang sama atau gunakan `INDIRECT` |
| Aturan saling menimpa tanpa urutan | Warna tidak sesuai harapan | Sederhanakan aturan; cek urutan di panel aturan / Manage Rules |
| Warna jadi satu-satunya penanda | Tidak aksesibel | Sediakan kolom Status/Predikat bertuliskan teks |
| Terlalu banyak warna | Dashboard ramai dan sulit dibaca | Batasi: merah untuk belum tuntas, hijau untuk baik |

## 5. Dashboard: kartu ringkasan dan chart

Sheet `Dashboard` hanya menampilkan; semua angkanya merujuk ke `Ringkasan`.

### 5.1 Kartu ringkasan

Buat tabel kartu sederhana, lalu beri format tebal dan latar berbeda:

| | A | B |
|---|---|---|
| **1** | Dashboard Ketuntasan & Kehadiran | |
| **2** | Data dummy · diperbarui otomatis dari sheet Ringkasan | |
| **4** | Total Siswa | `=Ringkasan!B5` |
| **5** | Tuntas | `=Ringkasan!C5` |
| **6** | Belum Tuntas | `=Ringkasan!D5` |
| **7** | Persentase Tuntas | `=Ringkasan!E5` |
| **8** | Kehadiran Baik | `=Ringkasan!F5` |

Format sel **B7** sebagai persen. Jangan mengetik angka di kolom B; semuanya rumus rujukan.

### 5.2 Chart per kelas

1. Blok `Ringkasan!A2:A5` (Kelas) sambil menahan Ctrl, lalu blok `Ringkasan!C2:D5` (Tuntas dan Belum Tuntas).
2. Pilih **Insert > Chart** (Google Sheets) atau **Insert > Chart** (Excel).
3. Pilih jenis **column chart** bertumpuk atau berkelompok, lalu beri judul "Tuntas vs Belum Tuntas per Kelas".
4. Karena chart terhubung ke `Ringkasan`, grafik ikut berubah saat data diperbarui.

### 5.3 Uji perubahan

Ubah nilai Siswa B (baris 3 `Data_Nilai`) dari 69 menjadi 78. Status berubah dari "Belum Tuntas" menjadi "Tuntas", predikat dari D menjadi C, sorotan baris hilang, Ringkasan X-A naik dari 60% menjadi 80%, dan chart ikut berubah. Setelah selesai menguji, kembalikan datanya.

## 6. Tata kelola: validasi, proteksi, dokumentasi

### 6.1 Validasi data

Batasi input agar data kotor tidak masuk:

- **Nilai Akhir**: angka antara 0 dan 100.
- **Alpa**: bilangan bulat ≥ 0.
- **Kelas** di `Data_Siswa`: daftar pilihan `X-A`, `X-B`.

Di Google Sheets gunakan **Data > Data validation**; di Excel gunakan **Data > Data Validation**.

### 6.2 Proteksi sheet dan rentang

- **Google Sheets**: **Data > Protect sheets and ranges**. Lindungi sheet `Ringkasan`, `Referensi`, dan `Dashboard`, serta kolom rumus di `Data_Nilai`; izinkan edit hanya pada sel input.
- **Excel**: **Review > Protect Sheet** (atau **Allow Edit Ranges** untuk area input tertentu). Atur opsi agar pengguna masih bisa memilih sel, tetapi tidak mengubah rumus.

> **Penting:** proteksi sheet bukan jaminan keamanan mutlak—pemilik file tetap bisa membuka proteksi. Lindungi data terutama lewat **izin berbagi** yang benar.

### 6.3 Izin berbagi

- Bagikan hanya ke guru atau pihak berwenang, dengan peran **Viewer** atau **Commenter** bila mereka tidak perlu mengedit.
- Jangan mengaktifkan akses "siapa saja yang memiliki link" untuk data nilai asli.
- Untuk portofolio publik, gunakan **data dummy** seperti proyek ini.

### 6.4 Dokumentasi rumus

Buat sheet `Catatan` berisi: daftar rumus penting, fungsinya, siapa yang boleh mengubah, dan tanggal pembaruan terakhir. Dokumentasi singkat seperti ini sangat membantu saat file diwariskan ke pengurus atau guru lain.

## 7. Privasi dan etika data

- Gunakan **data dummy** untuk belajar, memamerkan portofolio, dan mengunggah tangkapan layar. Jangan pernah mempublikasikan nama, NIS, nilai, atau jumlah alpa siswa asli.
- UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi menegaskan bahwa data pribadi harus dilindungi. Di sekolah, ikuti juga kebijakan guru dan admin.
- Terapkan **minimalisasi data**: dashboard hanya menampilkan agregat (jumlah, persentase) dan hanya kolom yang diperlukan.
- Batasi akses: berbagi hanya ke pihak berwenang, tanpa tautan publik.
- Dashboard adalah alat bantu keputusan, bukan vonis. Siswa "Belum Tuntas" atau "Tindak lanjut" perlu ditindaklanjuti dengan pendampingan, bukan dilabeli permanen.

## 8. Hasil yang diharapkan dan uji silang

Setelah semua rumus disalin, `Data_Nilai` seharusnya tampak seperti ini:

| NIS | Nama | Kelas | Nilai Akhir | Alpa | Predikat | Status | Kehadiran |
|---|---|---|---|---|---|---|---|
| X001 | Siswa A | X-A | 88 | 0 | B | Tuntas | Baik |
| X002 | Siswa B | X-A | 69 | 1 | D | Belum Tuntas | Waspada |
| X003 | Siswa C | X-A | 93 | 0 | A | Tuntas | Baik |
| X004 | Siswa D | X-A | 80 | 1 | B | Tuntas | Waspada |
| X005 | Siswa E | X-A | 58 | 2 | E | Belum Tuntas | Tindak lanjut |
| X006 | Siswa F | X-B | 76 | 0 | C | Tuntas | Baik |
| X007 | Siswa G | X-B | 84 | 1 | B | Tuntas | Waspada |
| X008 | Siswa H | X-B | 71 | 0 | C | Belum Tuntas | Baik |
| X009 | Siswa I | X-B | 90 | 2 | A | Tuntas | Tindak lanjut |
| X010 | Siswa J | X-B | 78 | 0 | C | Tuntas | Baik |

`Ringkasan` seharusnya menghasilkan:

| Kelas | Jumlah Siswa | Tuntas | Belum Tuntas | Persentase Tuntas | Kehadiran Baik |
|---|---|---|---|---|---|
| X-A | 5 | 3 | 2 | 60% | 2 |
| X-B | 5 | 4 | 1 | 80% | 3 |
| Total | 10 | 7 | 3 | 70% | 5 |

Angka inilah yang muncul di kartu dan chart dashboard: **10 siswa, 7 tuntas (70%), 3 belum tuntas, 5 kehadiran baik**. Bila ada angka yang berbeda, telusuri berurutan: cek NIS di `Data_Nilai` ada di `Data_Siswa`, cek kolom Status berisi persis "Tuntas"/"Belum Tuntas", lalu cek rentang COUNTIFS.

## 9. Jebakan proyek

| Jebakan | Gejala | Solusi |
|---|---|---|
| Data mentah dicampur rumus | Sulit diperbarui, rumus tertimpa | Pisahkan sheet input, olah, ringkasan, tampilan |
| Ambang ditulis di banyak tempat | Perubahan tidak konsisten | Simpan KKM dan ambang di `Referensi` |
| Rentang COUNTIFS tidak dikunci `$` | Ringkasan salah saat disalin | Kunci rentang dengan `$` |
| NIS tidak cocok (teks vs angka, spasi) | Nama "NIS tidak ada", hitungan kurang | Samakan format, bersihkan dengan `TRIM` |
| Persentase error saat data kosong | `#DIV/0!` di dashboard | Bungkus dengan `IFERROR(..., 0)` |
| Baris total ikut terhitung di rentang | Angka ganda | Rentang data berhenti di baris terakhir data (11) |
| Sheet rumus tidak dilindungi | Rumus terhapus tidak sengaja | Lindungi sheet/rentang, izinkan hanya area input |
| Data asli dipakai untuk portofolio | Pelanggaran privasi | Gunakan data dummy; anonimkan |

## 10. Ceklist proyek

- [ ] Lima sheet tersusun: `Data_Siswa`, `Data_Nilai`, `Referensi`, `Ringkasan`, `Dashboard`.
- [ ] Tabel bersih: satu baris judul, satu baris satu siswa, tanpa sel gabungan.
- [ ] Kolom Nama, Kelas, Predikat, Status, dan Kehadiran terisi rumus semua.
- [ ] Ambang KKM dan predikat tersimpan di `Referensi`, bukan tersebar.
- [ ] Ringkasan memakai COUNTIF/COUNTIFS dan IFERROR untuk persentase.
- [ ] Uji silang `Tuntas + Belum = Total` bernilai `TRUE`.
- [ ] Conditional formatting menyorot baris "Belum Tuntas", nilai, dan persentase dengan benar.
- [ ] Dashboard memakai kartu rujukan dan chart dari `Ringkasan`.
- [ ] Validasi data dan proteksi sheet aktif.
- [ ] Semua data adalah data dummy; izin berbagi sudah diatur.

## 11. Pengembangan dan latihan

1. **Tambah kelas**: tambahkan lima siswa dummy kelas X-C, lalu periksa apakah rumus Ringkasan cukup disalin ke baris baru dan apakah total berubah otomatis.
2. **Ganti KKM**: ubah `Referensi!D2` dari 75 menjadi 70. Amati siswa mana yang statusnya berubah dan bagaimana persentase ikut menyesuaikan.
3. **Tampilkan daftar tindak lanjut**: buat filter view di `Data_Nilai` untuk Status "Belum Tuntas", lalu salin tampilannya ke area Dashboard.
4. **Kartu dengan ambang warna**: terapkan conditional formatting pada kartu Persentase Tuntas di Dashboard (`< 75%` merah, `≥ 75%` hijau).
5. **Dokumentasi**: lengkapi sheet `Catatan` dengan daftar rumus, pemilik, dan tanggal pembaruan.
6. **Lanjut ke visualisasi**: setelah dashboard spreadsheet selesai, hubungkan data ke Looker Studio seperti di [praktik dashboard sekolah dengan Looker Studio dan Google Sheets](/artikel/2026/12/big-data-visualisasi-data-looker-studio-google-sheets/).


## Video pendukung

[🚀 Mau belajar bikin dashboard profesional di Google Sheets? Lihat caranya di video ini!](https://www.youtube.com/watch?v=B5r1NOlIb5U)

*Catatan akses: Video contoh pembuatan dashboard di Google Sheets (relevan dengan konsep proyek dashboard). Sesuaikan struktur data/rubrik dengan kebutuhan kelas Anda. Video diperiksa 2026-12-29, dapat diputar lewat pemutar YouTube (domain privasi `youtube-nocookie`). Judul/kanal bisa berubah.*

## Ringkasan

Proyek dashboard mengubah rumus-rumus terpisah menjadi sistem kecil yang utuh. Kuncinya adalah **memisahkan lapisan**: `Data_Siswa` dan input di `Data_Nilai` sebagai data mentah; `Referensi` sebagai sumber ambang; kolom turunan memakai **IF**, **IFS**, **XLOOKUP**, dan **IFERROR**; `Ringkasan` memakai **COUNTIF** dan **COUNTIFS**; lalu **conditional formatting** dan chart di `Dashboard` membuat hasilnya mudah dibaca. Setelah fungsional, lindungi sheet, validasi input, dokumentasikan rumus, dan yang terpenting—**lindungi data pribadi** dengan memakai data dummy dan mengatur izin berbagi.
