---
title: "Otomasi Spreadsheet Lanjutan: IF Bertingkat, IFS, IFERROR, dan XLOOKUP Fleksibel (Kelas XI)"
date: 2026-12-25
publishedAt: "2026-12-25T04:31:00Z"
description: "Panduan praktis Informatika Kelas XI (TIK): menyusun IF bertingkat, merapikan banyak kondisi dengan IFS, menangani error memakai IFERROR dan IFNA, serta memanfaatkan if_not_found, match_mode, search_mode, dan hasil multi-kolom pada XLOOKUP di Google Sheets dan Microsoft Excel. Dilengkapi studi kasus data dummy dan jebakan umum."
kelas: "XI"
elemen: "TIK"
topik: ["aplikasi-perkantoran", "google-sheets", "otomasi"]
tags: ["informatika-sma", "kelas-xi", "tik", "otomasi", "spreadsheet", "google-sheets", "microsoft-excel", "if-bertingkat", "ifs", "iferror", "ifna", "xlookup"]
sumber:
  - nama: "Kemendikdasmen - Buku Teks Informatika Kelas XI"
    url: "https://buku.kemdikbud.go.id/"
    catatan: "sumber materi utama kurikulum Informatika SMA; situs tidak dapat diakses saat penyusunan (2026-12-25), verifikasi bab di buku resmi"
  - nama: "Google Docs Editors Help - IFS function"
    url: "https://support.google.com/docs/answer/7014145"
    catatan: "sintaks IFS, kondisi pertama yang TRUE dipakai, hasil #N/A bila semua kondisi FALSE; akses 2026-12-25"
  - nama: "Google Docs Editors Help - IFERROR"
    url: "https://support.google.com/docs/answer/3093304"
    catatan: "sintaks IFERROR, argumen kedua opsional, kesetaraan dengan IF(NOT(ISERROR(...))); akses 2026-12-25"
  - nama: "Google Docs Editors Help - IFNA function"
    url: "https://support.google.com/docs/answer/9365944"
    catatan: "IFNA hanya menangani error #N/A; akses 2026-12-25"
  - nama: "Google Docs Editors Help - XLOOKUP function"
    url: "https://support.google.com/docs/answer/12405947"
    catatan: "sintaks, missing_value, match_mode (0, 1, -1, 2 wildcard), search_mode (1, -1, 2, -2), hasil multi-baris/kolom; akses 2026-12-25"
  - nama: "Microsoft Support - IF function"
    url: "https://support.microsoft.com/en-us/excel/functions/if-function"
    catatan: "sintaks IF dan IF bertingkat; akses 2026-12-25"
  - nama: "Microsoft Support - IFS function"
    url: "https://support.microsoft.com/en-us/excel/functions/ifs-function"
    catatan: "ketersediaan Excel 2019/365, hingga 127 kondisi, #N/A bila tidak ada TRUE, #VALUE! bila kondisi bukan TRUE/FALSE, TRUE sebagai default; akses 2026-12-25"
  - nama: "Microsoft Support - IFERROR function"
    url: "https://support.microsoft.com/en-us/excel/functions/iferror-function"
    catatan: "argumen value_if_error wajib, daftar error yang ditangani; akses 2026-12-25"
  - nama: "Microsoft Support - IFNA function"
    url: "https://support.microsoft.com/en-us/excel/functions/ifna-function"
    catatan: "IFNA hanya menangani #N/A; akses 2026-12-25"
  - nama: "Microsoft Support - XLOOKUP function"
    url: "https://support.microsoft.com/en-us/excel/functions/xlookup-function"
    catatan: "sintaks, if_not_found, match_mode, search_mode, ketersediaan versi (tidak di Excel 2016/2019); akses 2026-12-25"
  - nama: "Microsoft Support - Using IF with AND, OR, and NOT functions in Excel"
    url: "https://support.microsoft.com/en-us/excel/using-if-with-and-or-and-not-functions-in-excel"
    catatan: "kombinasi kondisi logika dengan IF; akses 2026-12-25"
  - nama: "BPK JDIH - UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "dasar hukum pelindungan data pribadi di Indonesia; akses 2026-12-25"
image: "/images/artikel/otomasi-spreadsheet-lanjutan-if-ifs-iferror-xlookup-kelas-xi/cover.svg"
draft: false
---

Di Kelas X kita memakai IF untuk dua pilihan dan XLOOKUP untuk pencocokan persis. Kenyataannya, data sekolah jarang sesederhana itu: predikat punya empat atau lima tingkat, sebagian sel berisi data kotor, dan pencarian kadang harus mengambil entri terbaru atau mencocokkan sebagian nama.

Artikel ini melanjutkan dasar tersebut dengan empat alat: **IF bertingkat**, **IFS**, **IFERROR/IFNA**, dan **XLOOKUP fleksibel** (`if_not_found`, `match_mode`, `search_mode`, serta hasil multi-kolom). Semua contoh berlaku di **Google Sheets** dan **Microsoft Excel**, dengan catatan versi di bagian akhir.

![Empat fitur lanjutan: IF bertingkat untuk logika bercabang, IFS yang lebih datar, IFERROR untuk menangani error, dan XLOOKUP dengan missing value, match mode, serta search mode](/images/artikel/otomasi-spreadsheet-lanjutan-if-ifs-iferror-xlookup-kelas-xi/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah membaca dan mencoba artikel ini, kamu dapat:

- Menyusun **IF bertingkat** dengan urutan ambang yang benar dan mengenali kapan sebaiknya beralih ke IFS.
- Memakai **IFS** untuk banyak kondisi, termasuk memberi nilai default dan menjelaskan asal `#N/A`.
- Menangani error secara tepat dengan **IFERROR** dan **IFNA**, serta membedakan kapan keduanya menolong dan kapan menyesatkan.
- Memanfaatkan argumen lanjutan **XLOOKUP**: `missing_value`/`if_not_found`, `match_mode`, `search_mode`, dan hasil multi-kolom.
- Menjaga kejujuran data dan privasi saat merapikan data nilai.

## 1. Dari IF tunggal ke logika bercabang

Ingat kembali rumus dasar dari [artikel Kelas X tentang IF, XLOOKUP, dan conditional formatting](/artikel/2026/12/otomasi-spreadsheet-dasar-if-xlookup-conditional-formatting-kelas-x/):

```text
=IF(C2>=75, "Lulus", "Remedial")
```

Rumus itu hanya punya dua kemungkinan hasil. Begitu kebutuhan bertambah, kita perlu memilih alat yang tepat:

| Kebutuhan | Alat yang cocok | Alasan |
|---|---|---|
| Dua hasil (lulus/remedial) | **IF** | Paling sederhana dan mudah dibaca |
| Beberapa hasil berurutan (predikat A–D) | **IFS** atau IF bertingkat | IFS lebih datar; IF bertingkat berguna bila tiap cabang punya logika sendiri |
| Menggabungkan beberapa syarat | IF + **AND/OR/NOT** | Menghindari IF bertingkat yang tidak perlu |
| Error atau data tidak ditemukan | **IFERROR**, **IFNA**, atau `missing_value` XLOOKUP | Menampilkan pesan yang jelas, bukan kode error |
| Pencarian dengan mode khusus | **XLOOKUP** dengan `match_mode`/`search_mode` | Wildcard, rentang nilai, atau entri terbaru |

## 2. IF bertingkat

### 2.1 Sintaks dan contoh

**IF bertingkat** (*nested IF*) adalah IF yang diletakkan di dalam argumen nilai milik IF lain. Contoh untuk predikat A–D:

```text
=IF(C2>=90, "A", IF(C2>=80, "B", IF(C2>=70, "C", "D")))
```

Cara membacanya:

1. Jika `C2>=90` benar → `"A"`. Jika tidak, lanjut ke IF kedua.
2. Jika `C2>=80` benar → `"B"`. Jika tidak, lanjut ke IF ketiga.
3. Jika `C2>=70` benar → `"C"`. Jika tidak → `"D"`.

Untuk nilai 88: kondisi pertama FALSE, kondisi kedua TRUE → **B**. Untuk nilai 64: ketiga kondisi FALSE → **D**.

### 2.2 Urutan ambang harus dari tertinggi

IF bertingkat berhenti pada kondisi pertama yang TRUE. Karena itu, urutkan ambang dari **tertinggi ke terendah**. Bandingkan:

| Urutan | Rumus (dipotong) | Hasil untuk nilai 95 |
|---|---|---|
| Benar (tertinggi dulu) | `IF(C2>=90,"A", IF(C2>=80,"B", …))` | **A** |
| Salah (terendah dulu) | `IF(C2>=70,"C", IF(C2>=80,"B", …))` | **C** — karena `95>=70` sudah TRUE lebih dulu |

Kesalahan urutan tidak memunculkan pesan error; hasilnya hanya *salah diam-diam*. Karena itu selalu uji dengan beberapa nilai, termasuk nilai di batas ambang (70, 80, 90).

### 2.3 Menggabungkan kondisi dengan AND, OR, dan NOT

Kadang satu keputusan bergantung pada dua kolom sekaligus, misalnya nilai dan jumlah alpa. Daripada menumpuk IF, gabungkan kondisi:

```text
=IF(AND(C2>=75, D2=0), "Tuntas & tanpa alpa", "Perlu dicek")
```

- `AND(kondisi1, kondisi2, …)` → TRUE hanya jika **semua** kondisi TRUE.
- `OR(kondisi1, kondisi2, …)` → TRUE jika **salah satu** kondisi TRUE.
- `NOT(kondisi)` → membalik TRUE menjadi FALSE dan sebaliknya.

### 2.4 Kapan berhenti menumpuk

IF bertingkat mudah dibaca untuk dua sampai tiga tingkat. Setelah itu, tanda kurung menumpuk, baris makin panjang, dan sulit diperiksa. Tanda-tandanya:

- Ada lebih dari tiga sampai empat cabang dengan pola berurutan → pertimbangkan **IFS**.
- Tiap cabang punya rumus berbeda yang panjang → mungkin lebih rapi dipecah ke kolom bantu.
- Kamu kesulitan menemukan pasangan kurung → jangan tambah tingkat lagi; rapikan dulu.

### 2.5 Jebakan IF bertingkat

| Jebakan | Akibat | Solusi |
|---|---|---|
| Ambang diurutkan dari terendah | Hasil salah tanpa error | Urutkan dari ambang tertinggi |
| Kurang tanda kurung tutup | Error saat Enter | Setiap IF butuh satu kurung tutup; hitung jumlahnya |
| Batas ambang tumpang tindih | Ada nilai yang masuk dua cabang | Tentukan aturan dengan jelas, misalnya `>=` dan `<` yang konsisten |
| Membandingkan teks tanpa memperhatikan kapitalisasi/spasi | Kondisi tidak pernah TRUE | Samakan penulisan data; pertimbangkan `TRIM`/`UPPER` |
| Menyalin rumus tanpa mengunci rujukan | Rujukan bergeser | Gunakan `$` bila perlu |

## 3. IFS: banyak kondisi dalam satu fungsi

### 3.1 Sintaks

Di Google Sheets:

```text
IFS(condition1, value1, [condition2, value2, …])
```

Di Microsoft Excel:

```text
IFS(logical_test1, value_if_true1, [logical_test2, value_if_true2], …)
```

IFS mengevaluasi pasangan kondisi–nilai dari kiri ke kanan dan mengembalikan nilai dari **kondisi pertama yang TRUE**. Tidak perlu menulis IF di dalam IF.

### 3.2 Contoh predikat

```text
=IFS(C2>=90, "A", C2>=80, "B", C2>=70, "C", TRUE, "D")
```

Perhatikan pasangan terakhir `TRUE, "D"`: kondisi `TRUE` selalu benar, sehingga berfungsi sebagai **nilai default** untuk semua nilai di bawah 70.

### 3.3 `#N/A` dan nilai default

Bila **tidak ada** kondisi yang TRUE, IFS mengembalikan `#N/A`—baik di Google Sheets maupun Excel. Karena itu, biasakan menutup IFS dengan `TRUE, "nilai default"` atau pastikan seluruh kemungkinan sudah tercakup.

Catatan khusus Microsoft Excel:

- IFS tersedia di Excel 2019 dan Microsoft 365 (termasuk Excel 2024); tidak di versi yang lebih lama.
- Maksimal **127 kondisi**.
- Bila ada kondisi yang bukan TRUE/FALSE (misalnya teks biasa), hasilnya `#VALUE!`.

### 3.4 IFS vs IF bertingkat

| Aspek | IF bertingkat | IFS |
|---|---|---|
| Struktur | Bersarang; makin dalam makin sulit dibaca | Datar; semua kondisi sejajar |
| Kondisi pertama TRUE | Langsung menentukan hasil | Langsung menentukan hasil |
| Tanpa kondisi TRUE | Ditentukan nilai `value_if_false` terakhir | Mengembalikan `#N/A` |
| Nilai default | Tulis di cabang terakhir | Tambahkan `TRUE, "default"` di akhir |
| Cocok untuk | Sedikit cabang, atau tiap cabang punya logika khusus | Banyak cabang berurutan dengan pola sama |
| Ketersediaan | Semua versi | Google Sheets; Excel 2019/365 ke atas |

### 3.5 Jebakan IFS

| Jebakan | Akibat | Solusi |
|---|---|---|
| Tidak ada kondisi TRUE | `#N/A` muncul di sel | Tambahkan `TRUE, "default"` di akhir |
| Urutan kondisi terbalik | Hasil salah karena kondisi longgar menang lebih dulu | Urutkan dari ambang tertinggi |
| Jumlah argumen ganjil | Error | Setiap kondisi harus berpasangan dengan satu nilai |
| Kondisi bukan TRUE/FALSE (Excel) | `#VALUE!` | Gunakan perbandingan yang menghasilkan TRUE/FALSE |
| Memakai IFS di Excel 2016/2019 | Fungsi tidak dikenali (`#NAME?`) | Gunakan IF bertingkat |

## 4. IFERROR dan IFNA: menangani error dengan rapi

### 4.1 IFERROR

Di Google Sheets:

```text
IFERROR(value, [value_if_error])
```

Di Microsoft Excel:

```text
IFERROR(value, value_if_error)
```

Jika `value` menghasilkan error, IFERROR mengembalikan `value_if_error`; jika tidak, hasil `value` dikembalikan apa adanya.

Perbedaan penting:

- Di **Google Sheets**, argumen kedua opsional; bila dihilangkan, hasilnya kosong. Google Sheets mendokumentasikan IFERROR setara dengan `IF(NOT(ISERROR(exp1)),exp1,exp2)`.
- Di **Excel**, argumen kedua **wajib** diisi. IFERROR menangani `#N/A`, `#VALUE!`, `#REF!`, `#DIV/0!`, `#NUM!`, `#NAME?`, dan `#NULL!`.

Contoh:

```text
=IFERROR((B2+C2)/2, "Cek komponen nilai")
```

Bila salah satu sel berisi teks (misalnya "belum"), penjumlahan menghasilkan `#VALUE!`, lalu IFERROR menampilkan pesan "Cek komponen nilai".

### 4.2 IFNA

Di Google Sheets dan Excel:

```text
IFNA(value, value_if_na)
```

IFNA hanya menangani satu jenis error: **`#N/A`**. Error lain seperti `#DIV/0!` atau `#VALUE!` dibiarkan muncul.

```text
=IFNA(XLOOKUP("X009", Referensi!$A$2:$A$7, Referensi!$B$2:$B$7), "NIS tidak terdaftar")
```

### 4.3 Kapan menolong, kapan menyesatkan

IFERROR dan IFNA berguna untuk pengguna akhir: laporan menampilkan pesan yang bisa dipahami, bukan kode error. Namun, keduanya bisa **menutupi masalah**. Bila rumusmu salah ketik nama fungsi atau rentangnya rusak, IFERROR akan menyembunyikan error itu di balik "Cek komponen nilai", sehingga masalah aslinya tidak pernah ditemukan.

Pedoman praktis:

- Gunakan **IFNA** bila yang kamu antisipasi hanya data yang tidak ditemukan (`#N/A`).
- Gunakan **`missing_value`/`if_not_found` bawaan XLOOKUP** untuk data yang tidak ditemukan—lebih ringkas dan eksplisit daripada membungkus XLOOKUP dengan IFERROR.
- Gunakan **IFERROR** untuk error perhitungan yang memang mungkin terjadi, misalnya pembagian dengan sel kosong atau konversi teks menjadi angka.
- Jangan menutupi error saat menguji rumus; lihat dulu error aslinya, perbaiki, baru tambahkan penanganan.

### 4.4 Jebakan IFERROR dan IFNA

| Jebakan | Akibat | Solusi |
|---|---|---|
| Membungkus semua rumus dengan IFERROR | Kesalahan rumus tersembunyi | Uji tanpa IFERROR dulu; tambahkan setelah rumus benar |
| IFERROR di Excel tanpa argumen kedua | Error | Isi `value_if_error` |
| Mengharapkan IFNA menangkap `#VALUE!` | Error tetap muncul | Gunakan IFERROR untuk error selain `#N/A` |
| Pesan error terlalu umum | Pengguna tidak tahu harus berbuat apa | Tulis pesan spesifik, misalnya "Nilai Praktik berisi teks" |
| IFERROR menghasilkan sel kosong | Data terlihat lengkap padahal hilang | Beri pesan teks atau tandai sel |

## 5. XLOOKUP fleksibel

### 5.1 Sintaks lengkap

Di Google Sheets:

```text
XLOOKUP(search_key, lookup_range, result_range, missing_value, match_mode, search_mode)
```

Di Microsoft Excel:

```text
XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])
```

Argumen 1–3 sama seperti di Kelas X: nilai yang dicari, rentang pencarian (satu kolom atau satu baris), dan rentang hasil yang ukurannya sama. Argumen 4–6 membuat XLOOKUP jauh lebih fleksibel.

### 5.2 `missing_value` / `if_not_found`

Argumen keempat menggantikan `#N/A` ketika data tidak ditemukan:

```text
=XLOOKUP(A2, Referensi!$A$2:$A$7, Referensi!$B$2:$B$7, "NIS tidak ditemukan")
```

Di Google Sheets namanya `missing_value`; di Excel namanya `if_not_found`. Bila dikosongkan, hasilnya `#N/A`.

### 5.3 `match_mode`: cara mencocokkan

| Nilai | Arti di Google Sheets | Arti di Excel |
|---|---|---|
| `0` | Cocok persis (bawaan) | Cocok persis (bawaan) |
| `1` | Cocok persis, atau nilai berikutnya yang **lebih besar** | Cocok persis, atau nilai berikutnya yang **lebih besar** |
| `-1` | Cocok persis, atau nilai berikutnya yang **lebih kecil** | Cocok persis, atau nilai berikutnya yang **lebih kecil** |
| `2` | Cocok dengan **wildcard** | Cocok dengan **wildcard** |

**Wildcard** (`match_mode 2`): `*` mewakili banyak karakter, `?` mewakili satu karakter, dan `~` meng-escape karakter wildcard agar dicari apa adanya.

```text
=XLOOKUP("Siswa C*", Referensi!$B$2:$B$7, Referensi!$C$2:$C$7, "Tidak ada", 2)
```

Rumus ini mencari nama yang diawali "Siswa C" dan mengembalikan kelasnya.

**Rentang nilai** (`match_mode -1`): cocok untuk tabel ambang seperti predikat. Misalkan sheet `Konversi` berisi:

| Nilai Minimum | Predikat |
|---|---|
| 0 | D |
| 70 | C |
| 80 | B |
| 90 | A |

Maka:

```text
=XLOOKUP(C2, Konversi!$A$2:$A$5, Konversi!$B$2:$B$5, "Di luar ambang", -1)
```

Untuk nilai 88, XLOOKUP tidak menemukan 88 persis, lalu memilih nilai terdekat yang lebih kecil atau sama dengan 88, yaitu **80 → B**. Untuk nilai 64 → **0 → D**.

### 5.4 `search_mode`: arah dan metode pencarian

| Nilai | Arti | Kapan dipakai |
|---|---|---|
| `1` | Cari dari data pertama ke terakhir (bawaan) | Umum |
| `-1` | Cari dari data terakhir ke pertama | Mengambil entri terbaru saat ada duplikat |
| `2` | Binary search pada data terurut **menaik** | Data besar yang sudah terurut |
| `-2` | Binary search pada data terurut **menurun** | Data besar yang sudah terurut menurun |

Contoh entri terbaru: sheet `Nilai_Masuk` mencatat dua nilai untuk NIS yang sama:

| NIS | Nilai |
|---|---|
| X005 | 79 |
| X005 | 83 |

- `=XLOOKUP("X005", Nilai_Masuk!$A$2:$A$3, Nilai_Masuk!$B$2:$B$3, "Tidak ada", 0, 1)` → **79** (entri pertama).
- `=XLOOKUP("X005", Nilai_Masuk!$A$2:$A$3, Nilai_Masuk!$B$2:$B$3, "Tidak ada", 0, -1)` → **83** (entri terakhir).

> **Penting:** binary search (`search_mode` `2` atau `-2`) mengandaikan data sudah terurut. Bila data tidak terurut, hasilnya bisa salah tanpa pesan error. Untuk data kecil atau belum terurut, gunakan mode `1` atau `-1`.

### 5.5 Hasil multi-kolom

Bila `result_range` lebih dari satu kolom (atau baris), XLOOKUP mengembalikan seluruh baris (atau kolom) tersebut. Contoh, di sheet terpisah:

```text
=XLOOKUP("X003", Referensi!$A$2:$A$7, Referensi!$B$2:$C$7, "Tidak ditemukan")
```

Hasilnya menumpah (*spill*) ke dua sel berdampingan: Nama di sel rumus dan Kelas di sel sebelahnya. Pastikan sel di kanan (atau di bawah, untuk hasil vertikal) kosong; bila terhalang, muncul error `#REF!`. Di Excel, fitur ini membutuhkan versi yang mendukung XLOOKUP dan array dinamis (Microsoft 365, Excel 2021/2024).

### 5.6 Ketersediaan versi

- **Google Sheets** menyediakan seluruh argumen XLOOKUP di atas.
- **Microsoft Excel** menyediakan XLOOKUP di Microsoft 365, Excel 2021, Excel 2024, dan Excel for the web; **tidak tersedia** di Excel 2016 dan Excel 2019.
- Bila sekolah memakai Excel 2016/2019, gunakan IF bertingkat sebagai pengganti IFS, dan `INDEX`/`MATCH` atau `VLOOKUP` sebagai pengganti XLOOKUP.

### 5.7 Jebakan XLOOKUP lanjutan

| Jebakan | Akibat | Solusi |
|---|---|---|
| Wildcard dipakai tanpa `match_mode 2` | `*` dicari sebagai karakter biasa | Tambahkan argumen `2` |
| Ingin mencari `*` atau `?` apa adanya | Dianggap wildcard | Escape dengan `~`, misalnya `~*` |
| `search_mode -1` dipakai tanpa sadar ada duplikat | Entri terakhir yang diambil, bukan pertama | Pahami urutan data; gunakan mode `1` bila ingin entri pertama |
| Binary search pada data tidak terurut | Hasil salah tanpa error | Urutkan data dulu, atau pakai mode `1`/`-1` |
| `result_range` multi-kolom tetapi sel sebelah terisi | `#REF!` | Kosongkan area spill |
| Rentang pencarian dan hasil tidak sama ukuran | Error atau hasil bergeser | Samakan panjang/lebar kedua rentang |
| Nilai teks vs angka pada kunci | Data tidak cocok | Samakan tipe data; bersihkan spasi dengan `TRIM` |

## 6. Studi kasus: rapor mini dengan data dummy

Semua data di bagian ini adalah **data dummy**. Kita memakai tiga sheet: `Referensi`, `Konversi`, dan `Data_Nilai`, ditambah dua sheet kecil untuk latihan `search_mode` dan IFERROR.

### 6.1 Sheet Referensi dan Konversi

Sheet `Referensi` (sama seperti Kelas X):

| | A (NIS) | B (Nama) | C (Kelas) |
|---|---|---|---|
| **1** | NIS | Nama | Kelas |
| **2** | X001 | Siswa A | X-A |
| **3** | X002 | Siswa B | X-A |
| **4** | X003 | Siswa C | X-B |
| **5** | X004 | Siswa D | X-B |
| **6** | X005 | Siswa E | X-A |
| **7** | X006 | Siswa F | X-B |

Sheet `Konversi`:

| | A (Nilai Minimum) | B (Predikat) |
|---|---|---|
| **1** | Nilai Minimum | Predikat |
| **2** | 0 | D |
| **3** | 70 | C |
| **4** | 80 | B |
| **5** | 90 | A |

### 6.2 Data_Nilai: dua cara memberi predikat

Isi `Data_Nilai` dengan kolom A (NIS), C (Nilai), lalu biarkan B, D, dan E diisi rumus:

| | A (NIS) | B (Nama) | C (Nilai) | D (Predikat IFS) | E (Predikat XLOOKUP) |
|---|---|---|---|---|---|
| **1** | NIS | Nama | Nilai | Predikat IFS | Predikat XLOOKUP |
| **2** | X001 | *rumus* | 88 | *rumus* | *rumus* |
| **3** | X002 | *rumus* | 72 | *rumus* | *rumus* |
| **4** | X003 | *rumus* | 95 | *rumus* | *rumus* |
| **5** | X004 | *rumus* | 64 | *rumus* | *rumus* |
| **6** | X005 | *rumus* | 79 | *rumus* | *rumus* |
| **7** | X006 | *rumus* | 81 | *rumus* | *rumus* |

Rumus di baris 2:

- **B2** — Nama dengan XLOOKUP:
  ```text
  =XLOOKUP(A2, Referensi!$A$2:$A$7, Referensi!$B$2:$B$7, "NIS tidak ditemukan")
  ```
- **D2** — Predikat dengan IFS:
  ```text
  =IFS(C2>=90, "A", C2>=80, "B", C2>=70, "C", TRUE, "D")
  ```
- **E2** — Predikat dengan XLOOKUP `match_mode -1`:
  ```text
  =XLOOKUP(C2, Konversi!$A$2:$A$5, Konversi!$B$2:$B$5, "Di luar ambang", -1)
  ```

Salin ketiga rumus ke baris 3–7. Hasil yang diharapkan:

| NIS | Nama | Nilai | Predikat IFS | Predikat XLOOKUP |
|---|---|---|---|---|
| X001 | Siswa A | 88 | B | B |
| X002 | Siswa B | 72 | C | C |
| X003 | Siswa C | 95 | A | A |
| X004 | Siswa D | 64 | D | D |
| X005 | Siswa E | 79 | C | C |
| X006 | Siswa F | 81 | B | B |

Kedua kolom predikat harus memberi hasil yang sama. Bila berbeda, periksa urutan ambang di `Konversi` dan urutan kondisi di IFS. Sebagai pembanding, rumus IF bertingkat yang setara adalah:

```text
=IF(C2>=90, "A", IF(C2>=80, "B", IF(C2>=70, "C", "D")))
```

### 6.3 Wildcard, entri terbaru, dan multi-kolom

Coba di area kosong atau sheet latihan:

1. **Wildcard** — cari kelas siswa yang namanya diawali "Siswa C":
   ```text
   =XLOOKUP("Siswa C*", Referensi!$B$2:$B$7, Referensi!$C$2:$C$7, "Tidak ada", 2)
   ```
   Hasil: `X-B`.
2. **Entri terbaru** — buat sheet `Nilai_Masuk` berisi `NIS | Nilai` dengan dua baris X005 (79 lalu 83), lalu bandingkan `search_mode` `1` (hasil 79) dan `-1` (hasil 83).
3. **Multi-kolom** — di sheet `Cek_Siswa`, isi A2 dengan `X003`, lalu di B2 tulis:
   ```text
   =XLOOKUP(A2, Referensi!$A$2:$A$7, Referensi!$B$2:$C$7, "Tidak ditemukan")
   ```
   Hasilnya: B2 = `Siswa C` dan C2 = `X-B`. Pastikan C2 kosong sebelum rumus dimasukkan.

### 6.4 IFERROR dan IFNA pada data kotor

Buat sheet `Komponen` untuk menghitung rata-rata dua komponen nilai:

| | A (NIS) | B (Tugas) | C (Praktik) | D (Rata-rata) |
|---|---|---|---|---|
| **1** | NIS | Tugas | Praktik | Rata-rata |
| **2** | X001 | 85 | 90 | 87.5 |
| **3** | X002 | 70 | 75 | 72.5 |
| **4** | X003 | 95 | 90 | 92.5 |
| **5** | X004 | 64 | belum | Cek komponen nilai |

Rumus di D2:

```text
=IFERROR((B2+C2)/2, "Cek komponen nilai")
```

Pada baris X004, sel C5 berisi teks "belum", sehingga penjumlahan error `#VALUE!` dan IFERROR menampilkan pesan **"Cek komponen nilai"**. Perbaiki isi C5 menjadi angka, dan rata-rata langsung muncul.

Bandingkan dengan IFNA di area kosong:

```text
=IFNA(XLOOKUP("X009", Referensi!$A$2:$A$7, Referensi!$B$2:$B$7), "NIS tidak terdaftar")
```

Hasilnya "NIS tidak terdaftar" karena XLOOKUP tanpa argumen keempat menghasilkan `#N/A`. Namun, IFNA **tidak** menangkap `#VALUE!` atau `#DIV/0!`; untuk error tersebut gunakan IFERROR.

### 6.5 Uji perubahan

Ubah nilai X004 di `Data_Nilai` dari 64 menjadi 74. Kolom Predikat IFS dan Predikat XLOOKUP sama-sama berubah dari D menjadi C. Lalu ubah NIS X006 menjadi `X999`: kolom Nama menampilkan "NIS tidak ditemukan", sedangkan predikat tetap dihitung dari nilai. Kembalikan data setelah selesai menguji.

![Peta keputusan memilih alat: logika bercabang memakai IF untuk dua hasil dan IFS untuk tiga hasil atau lebih; pencarian data memakai XLOOKUP dengan match_mode dan search_mode; penanganan error memakai IFERROR atau IFNA](/images/artikel/otomasi-spreadsheet-lanjutan-if-ifs-iferror-xlookup-kelas-xi/alur-keputusan.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## 7. Perbandingan Google Sheets vs Microsoft Excel

| Fitur | Google Sheets | Microsoft Excel |
|---|---|---|
| IF bertingkat | Ya | Ya |
| IFS | Ya | Ya, di Excel 2019/365 ke atas; maksimal 127 kondisi |
| IFS tanpa kondisi TRUE | `#N/A` | `#N/A` |
| IFERROR | Ya; argumen kedua opsional (blank) | Ya; argumen kedua wajib |
| IFNA | Ya | Ya |
| XLOOKUP | Ya, dengan seluruh argumen | Ya di Microsoft 365, Excel 2021/2024, dan web; **tidak** di Excel 2016/2019 |
| `match_mode` 1 dan -1 | Nilai lebih besar / lebih kecil berikutnya | Nilai lebih besar / lebih kecil berikutnya |
| `search_mode` -1 | Cari dari entri terakhir | Cari dari entri terakhir |
| Binary search (`±2`) | Perlu data terurut | Perlu data terurut |
| Hasil multi-kolom | Menumpah ke sel sebelah | Menumpah (array dinamis) di versi yang mendukung |

## 8. Jebakan umum

| Jebakan | Gejala | Solusi |
|---|---|---|
| Urutan kondisi IF/IFS terbalik | Predikat salah tanpa error | Urutkan ambang dari tertinggi |
| IFS tanpa default | `#N/A` untuk nilai di luar dugaan | Tambahkan `TRUE, "default"` |
| IFERROR menelan semua error | Masalah data tidak terlihat | Uji rumus dulu; gunakan pesan spesifik dan IFNA bila hanya `#N/A` |
| Wildcard XLOOKUP lupa `match_mode 2` | `*` tidak berfungsi | Tambahkan argumen `2` |
| Binary search pada data acak | Hasil salah | Urutkan data atau pakai mode `1`/`-1` |
| Area spill terhalang | `#REF!` | Kosongkan sel di kanan/bawah hasil |
| Rumus disalin tanpa `$` | Rentang bergeser | Kunci rentang tabel |
| Fungsi baru di Excel lama | `#NAME?` | Cek versi; gunakan IF bertingkat atau INDEX/MATCH |

## 9. Etika & privasi data

- Gunakan **data dummy** untuk semua latihan. Jangan memakai nama, NIS, atau nilai siswa asli tanpa izin.
- UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi menegaskan bahwa data pribadi harus dilindungi. Di sekolah, ikuti juga kebijakan guru dan admin.
- Terapkan minimalisasi data: ambil hanya kolom yang diperlukan untuk laporan.
- Jangan menyembunyikan masalah data dengan IFERROR lalu membagikan hasilnya seolah-olah lengkap. Beri tanda yang jelas dan tindak lanjuti.
- Jangan membagikan file nilai ke publik; atur izin berbagi hanya untuk pihak yang berwenang.

## 10. Ceklist praktis

- [ ] Ambang pada IF bertingkat dan IFS diurutkan dari tertinggi.
- [ ] IFS memiliki nilai default (`TRUE, "…"`) atau seluruh kemungkinan sudah tercakup.
- [ ] IFERROR/IFNA hanya dipakai setelah rumus utama diuji dan pesannya spesifik.
- [ ] XLOOKUP memakai `missing_value`/`if_not_found` yang jelas.
- [ ] `match_mode` dan `search_mode` dipilih sesuai kebutuhan; data binary search sudah terurut.
- [ ] Rentang pencarian dan hasil sama ukuran; area spill kosong.
- [ ] Versi Excel yang dipakai mendukung fungsi yang ditulis (IFS dan XLOOKUP butuh Excel 2019/365 atau lebih baru).
- [ ] Semua data latihan adalah data dummy.

## 11. Latihan

1. Buat predikat A–E (ambang 90, 80, 70, 60) dengan IF bertingkat, lalu tulis ulang memakai IFS dengan default `TRUE, "E"`. Bandingkan keterbacaan keduanya.
2. Tambahkan sheet `Konversi` dengan ambang 0 E, 60 D, 70 C, 80 B, 90 A, lalu ganti kolom Predikat XLOOKUP agar memakai tabel itu dengan `match_mode -1`. Pastikan hasilnya sama dengan IFS.
3. Buat sheet `Nilai_Masuk` berisi tiga entri untuk NIS yang sama, lalu tulis dua rumus XLOOKUP: satu mengambil entri pertama, satu mengambil entri terbaru.
4. Tambahkan kolom **Kelas** dan **Nama** sekaligus dengan satu rumus XLOOKUP multi-kolom di sheet terpisah.
5. Buat satu sel berisi teks di kolom nilai, lalu bandingkan hasil `IFERROR` dan `IFNA` saat dipakai membungkus rumus rata-rata. Tuliskan kesimpulan kapan masing-masing sebaiknya dipakai.
6. (Opsional) Gabungkan IF dengan `AND`: tandai siswa "Perlu pendampingan" bila nilai di bawah 75 **dan** alpa lebih dari 1.


## Video pendukung

[How to Use IF and IFS Functions in Google Sheets Fast!](https://www.youtube.com/watch?v=CletssiiZ2w)

*Catatan akses: Video ini berfokus pada fungsi IF/IFS/IFERROR di Google Sheets (sebagian besar fungsi inti artikel). Untuk XLOOKUP, ikuti contoh langkah di artikel. Video berbahasa Inggris. Video diperiksa 2026-12-29, dapat diputar lewat pemutar YouTube (domain privasi `youtube-nocookie`). Judul/kanal bisa berubah.*

## Ringkasan

Logika bercabang tidak harus ditulis sebagai IF bertingkat yang panjang. **IF bertingkat** tetap berguna untuk sedikit cabang dan selalu harus diurutkan dari ambang tertinggi; untuk banyak kondisi berurutan, **IFS** lebih datar, dengan catatan ia mengembalikan `#N/A` bila tidak ada kondisi TRUE sehingga perlu nilai default `TRUE`. **IFERROR** menangani semua jenis error—di Google Sheets argumen keduanya opsional, di Excel wajib—sedangkan **IFNA** hanya menangani `#N/A`; gunakan keduanya secara sadar agar tidak menutupi masalah data. **XLOOKUP** makin fleksibel lewat `missing_value`/`if_not_found`, `match_mode` (wildcard dan rentang nilai), `search_mode` (entri terbaru dan binary search pada data terurut), serta hasil multi-kolom. Lanjutkan ke [proyek dashboard sekolah Kelas XII](/artikel/2026/12/proyek-otomasi-spreadsheet-dashboard-sekolah-kelas-xii/) untuk memakai semuanya dalam satu proyek utuh.
