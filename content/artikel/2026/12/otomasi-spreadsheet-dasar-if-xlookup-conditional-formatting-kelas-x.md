---
title: "Otomasi Spreadsheet Dasar: Rumus IF, XLOOKUP, dan Conditional Formatting (Kelas X)"
date: 2026-12-25
publishedAt: "2026-12-25T04:30:00Z"
description: "Panduan praktis Informatika Kelas X (TIK): memakai rumus IF untuk keputusan dua pilihan, XLOOKUP untuk mengambil data dari tabel lain, dan conditional formatting untuk mewarnai sel otomatis di Google Sheets dan Microsoft Excel. Dilengkapi studi kasus data dummy dan jebakan umum."
kelas: "X"
elemen: "TIK"
topik: ["aplikasi-perkantoran", "google-sheets", "otomasi"]
tags: ["informatika-sma", "kelas-x", "tik", "otomasi", "spreadsheet", "google-sheets", "microsoft-excel", "rumus-if", "xlookup", "conditional-formatting"]
seri:
  id: spreadsheet-dasar-kelas-x
  judul: "Spreadsheet Dasar Kelas X"
  bagian: 4
  total: 4
sumber:
  - nama: "Kemendikdasmen - Kurikulum Informatika SMA Kelas X"
    url: "https://kurikulum.kemdikdasmen.go.id/informatika-x"
    catatan: "rujukan resmi elemen TIK; situs tidak dapat diakses saat penyusunan (2026-12-25), verifikasi capaian resmi di dokumen kurikulum terbaru"
  - nama: "Google Docs Editors Help - IF function"
    url: "https://support.google.com/docs/answer/3093364"
    catatan: "sintaks IF, argumen value_if_false opsional, kesalahan umum urutan argumen; akses 2026-12-25"
  - nama: "Google Docs Editors Help - XLOOKUP function"
    url: "https://support.google.com/docs/answer/12405947"
    catatan: "sintaks, missing_value, match_mode, search_mode, syarat lookup_range satu baris/kolom; akses 2026-12-25"
  - nama: "Google Docs Editors Help - Use conditional formatting rules in Google Sheets"
    url: "https://support.google.com/docs/answer/78413"
    catatan: "single color, color scale, custom formula, urutan evaluasi aturan, wildcard, referensi relatif/absolut; akses 2026-12-25"
  - nama: "Google Docs Editors Help - Google Sheets function list"
    url: "https://support.google.com/docs/table/25273"
    catatan: "daftar fungsi Google Sheets; akses 2026-12-25"
  - nama: "Microsoft Support - IF function"
    url: "https://support.microsoft.com/en-us/excel/functions/if-function"
    catatan: "sintaks IF dan argumen opsional; akses 2026-12-25"
  - nama: "Microsoft Support - XLOOKUP function"
    url: "https://support.microsoft.com/en-us/excel/functions/xlookup-function"
    catatan: "sintaks, if_not_found, match_mode, search_mode, ketersediaan versi (tidak di Excel 2016/2019); akses 2026-12-25"
  - nama: "Microsoft Support - Use conditional formatting to highlight information in Excel"
    url: "https://support.microsoft.com/en-us/excel/use-conditional-formatting-to-highlight-information-in-excel"
    catatan: "urutan dan prioritas aturan, Stop If True, formula rule, batasan referensi; akses 2026-12-25"
  - nama: "BPK JDIH - UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "dasar hukum pelindungan data pribadi di Indonesia; akses 2026-12-25"
image: "/images/artikel/otomasi-spreadsheet-dasar-if-xlookup-conditional-formatting-kelas-x/cover.svg"
draft: false
---

Bayangkan kamu punya daftar nilai satu kelas di spreadsheet. Setiap siswa yang nilainya di bawah 75 harus diberi status "Remedial", dan namanya harus dicocokkan dengan daftar siswa di sheet lain. Kalau dikerjakan manual, kamu mengetik status satu per satu, menyalin nama dengan hati-hati, lalu mewarnai sel yang kurang—dan mengulang semuanya setiap kali ada nilai yang diperbarui.

Tiga fitur dasar spreadsheet menyelesaikan pekerjaan itu: **rumus IF** untuk mengambil keputusan, **XLOOKUP** untuk mengambil data dari tabel lain, dan **conditional formatting** untuk memberi warna otomatis berdasarkan syarat. Artikel ini membahas ketiganya di **Google Sheets** dan **Microsoft Excel**, lengkap dengan studi kasus data dummy dan jebakan yang sering terjadi.

![Tiga fitur dasar otomasi spreadsheet: rumus IF untuk keputusan Lulus atau Remedial, XLOOKUP untuk mengambil Nama dari NIS, dan conditional formatting untuk menyorot nilai](/images/artikel/otomasi-spreadsheet-dasar-if-xlookup-conditional-formatting-kelas-x/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah membaca dan mencoba artikel ini, kamu dapat:

- Menjelaskan manfaat otomasi spreadsheet dibandingkan pengolahan manual.
- Menulis rumus **IF** untuk keputusan dua pilihan beserta urutan argumen yang benar.
- Memakai **XLOOKUP** untuk mengambil data dari tabel lain dengan pencocokan persis (*exact match*).
- Menerapkan **conditional formatting**—aturan warna, color scale, dan custom formula—di Google Sheets maupun Microsoft Excel.
- Menjaga kerapian data dan privasi saat bekerja dengan data nilai.

## 1. Kenapa perlu otomasi spreadsheet?

Spreadsheet bukan sekadar tempat mengetik angka. Kekuatannya ada pada **rumus**: sekali ditulis, rumus bisa disalin ke ratusan baris dan hasilnya ikut berubah saat data diperbarui.

| Pekerjaan | Cara manual | Dengan otomasi |
|---|---|---|
| Menentukan status siswa | Mengetik "Lulus" atau "Remedial" satu per satu | Rumus **IF** diisi satu kali lalu disalin ke bawah |
| Mencocokkan NIS dengan nama | Mencari dengan Ctrl+F lalu menyalin nama | **XLOOKUP** mengambil nama otomatis |
| Menandai nilai di bawah 75 | Mewarnai sel dengan tangan | **Conditional formatting** mewarnai sendiri |
| Data berubah | Semua dikoreksi ulang | Status dan warna ikut berubah otomatis |

Otomasi tetap membutuhkan **data yang rapi**. Rumus dan warna hanya bekerja baik jika tabel tersusun konsisten: satu baris untuk satu siswa, satu baris judul kolom, dan tidak ada sel kosong atau sel gabungan di tengah data.

## 2. Konsep dasar sebelum menulis rumus

Sebelum mulai, pahami lima hal kecil ini karena hampir semua error pemula berasal darinya.

1. **Sel dan rentang.** Sel ditulis dengan kolom lalu baris, misalnya `C2`. Rentang ditulis `C2:C7` (dari C2 sampai C7).
2. **Referensi relatif dan absolut.** `C2` akan bergeser saat rumus disalin ke bawah. `$C$2` terkunci pada kolom C dan baris 2. Tanda `$` dipakai untuk mengunci rentang tabel agar tidak bergeser.
3. **Teks vs angka.** Teks dalam rumus ditulis di antara tanda kutip ganda, misalnya `"Lulus"`. Angka ditulis tanpa tanda kutip, misalnya `75`.
4. **Nilai logika TRUE/FALSE.** Perbandingan seperti `C2>=75` menghasilkan `TRUE` atau `FALSE`. Rumus IF memakai nilai itu untuk memilih hasil.
5. **Pemisah argumen.** Di banyak pengaturan, argumen dipisahkan koma (`,`). Pada sebagian pengaturan bahasa/lokal, pemisahnya titik koma (`;`). Ikuti pemisah yang muncul saat kamu mengetik rumus.

> **Tips:** nama sheet ditulis diikuti tanda seru, misalnya `Referensi!A2:A7`. Bila nama sheet mengandung spasi, bungkus dengan tanda kutip tunggal: `'Data Nilai'!A2:A7`.

## 3. Rumus IF: keputusan dua pilihan

### 3.1 Sintaks

Di Google Sheets:

```text
IF(logical_expression, value_if_true, value_if_false)
```

Di Microsoft Excel:

```text
IF(logical_test, value_if_true, [value_if_false])
```

Artinya: *jika kondisi ini benar, pakai nilai pertama; jika salah, pakai nilai kedua.* Nama argumennya sedikit berbeda, tetapi cara pakainya sama.

- `logical_expression` / `logical_test` berisi perbandingan, misalnya `C2>=75`.
- `value_if_true` adalah hasil saat kondisi benar.
- `value_if_false` adalah hasil saat kondisi salah. Argumen ini opsional: di Google Sheets bila dihilangkan hasilnya kosong, sedangkan di Excel hasilnya `FALSE`. Untuk kejelasan, selalu tulis nilai keduanya.

### 3.2 Contoh: status ketuntasan

Misalkan kolom C berisi nilai dan ambang ketuntasan adalah 75. Di sel D2 tulis:

```text
=IF(C2>=75, "Lulus", "Remedial")
```

- Nilai 88 → `C2>=75` bernilai TRUE → **Lulus**.
- Nilai 72 → `C2>=75` bernilai FALSE → **Remedial**.
- Nilai tepat 75 → TRUE → **Lulus**.

Setelah D2 benar, salin rumus ke D3 sampai D7. Referensi `C2` akan menyesuaikan menjadi `C3`, `C4`, dan seterusnya.

### 3.3 Jebakan IF

| Jebakan | Akibat | Solusi |
|---|---|---|
| Urutan argumen tertukar | Status "Lulus" muncul untuk nilai rendah | Ingat urutannya: kondisi → nilai jika TRUE → nilai jika FALSE |
| Lupa tanda kutip pada teks | Muncul `#NAME?` atau error | Tulis `"Lulus"`, bukan `Lulus` |
| Memakai `==` sebagai pembandingan | Error saat Enter | Di spreadsheet, perbandingan cukup satu `=`, misalnya `B2="X-A"`; pastikan kapitalisasi dan spasi sama |
| Argumen ketiga dihilangkan | Hasil kosong atau `FALSE` saat kondisi salah | Selalu isi `value_if_false` |
| Angka tersimpan sebagai teks | `C2>=75` bisa memberi hasil yang membingungkan | Pastikan kolom nilai berformat angka, bukan teks |
| Salah satu tanda kurung tutup | Muncul error saat menekan Enter | Hitung pasangan kurung; gunakan bantuan warna kurung di editor rumus |

> **IF bertingkat:** IF bisa diletakkan di dalam IF untuk lebih dari dua hasil. Itu dibahas di [artikel Kelas XI tentang IF bertingkat, IFS, dan IFERROR](/artikel/2026/12/otomasi-spreadsheet-lanjutan-if-ifs-iferror-xlookup-kelas-xi/). Untuk dua pilihan, cukup pakai satu IF.

## 4. XLOOKUP: mengambil data dari tabel lain

### 4.1 Sintaks dan argumen

Di Google Sheets:

```text
XLOOKUP(search_key, lookup_range, result_range, missing_value, match_mode, search_mode)
```

Di Microsoft Excel:

```text
XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])
```

Untuk penggunaan dasar, cukup tiga argumen pertama:

1. `search_key` / `lookup_value` — nilai yang dicari, misalnya NIS di `A2`.
2. `lookup_range` / `lookup_array` — rentang tempat nilai dicari, misalnya daftar NIS di sheet `Referensi`.
3. `result_range` / `return_array` — rentang yang isinya ingin diambil, misalnya daftar Nama.

Dua syarat penting:

- `lookup_range` harus **satu kolom atau satu baris** (bukan blok dua dimensi).
- `lookup_range` dan `result_range` harus **berukuran sama** panjangnya, misalnya sama-sama 6 baris.

Argumen keempat adalah nilai pengganti bila data tidak ditemukan: `missing_value` di Google Sheets atau `if_not_found` di Excel. Bila tidak diisi, hasilnya `#N/A`.

### 4.2 Exact match: NIS → Nama

Di sel B2 tulis:

```text
=XLOOKUP(A2, Referensi!$A$2:$A$7, Referensi!$B$2:$B$7, "Tidak ditemukan")
```

Rumus ini mencari isi `A2` (NIS) di kolom A sheet `Referensi`, lalu mengambil nama dari kolom B di baris yang sama. Pencocokan persis (*exact match*) adalah mode bawaan XLOOKUP. Tanda `$` mengunci rentang `Referensi!$A$2:$A$7` dan `$B$2:$B$7` agar tidak bergeser saat rumus disalin ke bawah.

Bila NIS tidak ada di `Referensi`, hasilnya bukan `#N/A`, melainkan teks **"Tidak ditemukan"**—jauh lebih mudah dipahami pembaca laporan.

### 4.3 Keunggulan dibanding VLOOKUP

| Aspek | VLOOKUP | XLOOKUP |
|---|---|---|
| Pencarian ke kiri | Tidak bisa (kolom kunci harus paling kiri) | Bisa, karena rentang hasil ditulis langsung |
| Nomor kolom | Harus menghitung indeks kolom | Tidak perlu; cukup tulis rentang hasil |
| Menyisipkan kolom | Indeks bisa bergeser dan merusak hasil | Rentang ikut menyesuaikan |
| Mode bawaan | Pendekatan (*approximate*) | Pencocokan persis (*exact*) |
| Nilai bila tidak ditemukan | `#N/A` | Bisa diatur lewat `missing_value` / `if_not_found` |

### 4.4 Ketersediaan versi

- **Google Sheets** menyediakan XLOOKUP.
- **Microsoft Excel** menyediakan XLOOKUP di Microsoft 365, Excel 2021, Excel 2024, dan Excel for the web. XLOOKUP **tidak tersedia** di Excel 2016 dan Excel 2019.
- Kalau sekolah masih memakai Excel 2016/2019, gunakan `INDEX` dan `MATCH` atau `VLOOKUP` dengan hati-hati—tetapi konsep pencariannya sama.

### 4.5 Jebakan XLOOKUP

| Jebakan | Akibat | Solusi |
|---|---|---|
| NIS di satu tabel teks, di tabel lain angka | Data dianggap tidak cocok | Samakan tipe data; gunakan format teks untuk NIS seperti `X001` |
| Spasi tak terlihat di awal/akhir NIS | `#N/A` atau "Tidak ditemukan" | Bersihkan dengan `TRIM`, lalu salin ulang sebagai nilai |
| Panjang rentang tidak sama | Error atau hasil bergeser | Pastikan `lookup_range` dan `result_range` sama panjang |
| `lookup_range` berupa blok dua kolom | Error | Pakai satu kolom atau satu baris saja |
| Lupa tanda `$` pada rentang | Rentang bergeser saat rumus disalin | Kunci dengan `$`, misalnya `$A$2:$A$7` |
| Baris judul ikut masuk rentang | Data judul terbaca sebagai isi | Mulai rentang dari baris data pertama (baris 2) |

## 5. Conditional formatting: warna otomatis sesuai syarat

### 5.1 Konsep

**Conditional formatting** memberi format (warna latar, warna teks, tebal) secara otomatis pada sel yang memenuhi syarat. Aturannya melekat pada **rentang**, bukan pada sel satu per satu, sehingga tetap bekerja saat nilai berubah atau baris bertambah.

### 5.2 Google Sheets

1. Blok rentang, misalnya `C2:C7`.
2. Klik **Format > Conditional formatting**. Panel aturan terbuka di kanan.
3. Pilih jenis aturan:
   - **Single color** — tentukan syarat di bagian *Format cells if…* (misalnya *Less than* 75), lalu pilih warna format.
   - **Color scale** — tentukan warna untuk nilai minimum, maksimum, dan opsional titik tengah. Cocok untuk melihat sebaran nilai sekilas.
4. Untuk aturan berbasis rumus, pilih **Custom formula is**, lalu tulis rumus yang dimulai dengan `=`. Rumus harus mengembalikan TRUE atau FALSE.

Beberapa ketentuan penting:

- Custom formula **hanya bisa merujuk sheet yang sama** dengan notasi standar. Untuk merujuk sheet lain, gunakan `INDIRECT`.
- Referensi relatif dan absolut berlaku seperti biasa. Rumus dievaluasi dari sel kiri atas rentang.
- Bila ada beberapa aturan pada rentang yang sama, aturan dievaluasi **berurutan dari atas**; aturan pertama yang bernilai TRUE menentukan format.
- Wildcard `?` (satu karakter), `*` (banyak karakter), dan `~` (escape) bisa dipakai pada pencocokan teks.

Contoh custom formula:

- `=$B1="Yes"` — menyorot baris bila kolom B berisi "Yes". Kolom dikunci dengan `$`, baris dibiarkan relatif.
- `=COUNTIF($A$1:$A$100, A1)>1` — menyorot NIS yang muncul lebih dari sekali (duplikat).

### 5.3 Microsoft Excel

1. Blok rentang, lalu klik **Home > Conditional Formatting**.
2. Pilih jenis cepat seperti *Highlight Cells Rules* atau *Color Scales*, atau klik **New Rule**.
3. Untuk aturan berbasis rumus, pilih **Use a formula to determine which cells to format**, lalu tulis rumus yang dimulai `=`. Rumus harus menghasilkan TRUE atau FALSE; referensi relatif menyesuaikan untuk setiap sel dalam rentang.
4. Kelola semua aturan lewat **Conditional Formatting > Manage Rules**.

Ketentuan yang perlu diketahui:

- Aturan diurutkan dari atas ke bawah; bila dua aturan berlaku, **aturan yang lebih atas** yang menang.
- **Stop If True** menghentikan evaluasi aturan di bawahnya—tetapi tidak tersedia untuk data bar, color scale, dan icon set.
- Format conditional **mengalahkan format manual** pada sel yang sama.
- Bila rumus aturan menghasilkan error, format **tidak diterapkan**. Bungkus dengan `IFERROR` atau uji dengan `IS`.
- Aturan Excel tidak bisa merujuk workbook eksternal.

### 5.4 Aksesibilitas warna

Warna membantu mata, tetapi jangan dijadikan satu-satunya penanda. Siswa atau guru yang butuh pembaca layar atau memiliki buta warna tetap harus bisa memahami data. Karena itu:

- Sediakan **kolom teks** yang menyatakan hal yang sama, misalnya kolom Status "Lulus"/"Remedial".
- Pilih pasangan warna dengan kontras cukup dan tidak hanya mengandalkan merah–hijau.
- Batasi jumlah warna agar maknanya tidak kabur.

### 5.5 Jebakan conditional formatting

| Jebakan | Akibat | Solusi |
|---|---|---|
| Rentang aturan tidak cocok dengan rumus | Warna muncul di baris yang salah | Pastikan rumus merujuk sel kiri atas rentang, misalnya rentang `D2:D7` memakai `=$D2="Remedial"` |
| Lupa tanda `$` pada kolom acuan | Kolom acuan bergeser saat aturan disalin | Kunci kolom yang dirujuk (`$D`), biarkan nomor baris relatif |
| Rumus merujuk sheet lain di Google Sheets | Aturan tidak bisa disimpan/dijalankan | Gunakan `INDIRECT` atau pindahkan data acuan ke sheet yang sama |
| Menumpuk banyak aturan tanpa urutan jelas | Warna saling menimpa | Sederhanakan aturan; cek urutan di panel aturan / Manage Rules |
| Rumus aturan error | Excel tidak menerapkan format | Perbaiki rumus, atau bungkus dengan `IFERROR`/`IS` |
| Warna jadi satu-satunya penanda | Tidak aksesibel | Tambahkan kolom status bertuliskan teks |

## 6. Studi kasus: tabel nilai dengan data dummy

Kita akan membuat dua sheet: `Referensi` (data siswa) dan `Data_Nilai` (nilai dan hasil otomatis). Semua nama dan nilai di sini adalah **data dummy**.

### 6.1 Sheet Referensi

| | A (NIS) | B (Nama) | C (Kelas) |
|---|---|---|---|
| **1** | NIS | Nama | Kelas |
| **2** | X001 | Siswa A | X-A |
| **3** | X002 | Siswa B | X-A |
| **4** | X003 | Siswa C | X-B |
| **5** | X004 | Siswa D | X-B |
| **6** | X005 | Siswa E | X-A |
| **7** | X006 | Siswa F | X-B |

### 6.2 Sheet Data_Nilai dan rumusnya

| | A (NIS) | B (Nama) | C (Nilai) | D (Status) |
|---|---|---|---|---|
| **1** | NIS | Nama | Nilai | Status |
| **2** | X001 | *rumus XLOOKUP* | 88 | *rumus IF* |
| **3** | X002 | *rumus XLOOKUP* | 72 | *rumus IF* |
| **4** | X003 | *rumus XLOOKUP* | 95 | *rumus IF* |
| **5** | X004 | *rumus XLOOKUP* | 64 | *rumus IF* |
| **6** | X005 | *rumus XLOOKUP* | 79 | *rumus IF* |
| **7** | X006 | *rumus XLOOKUP* | 81 | *rumus IF* |

Langkah-langkah:

1. Buat spreadsheet baru, lalu beri nama dua sheet: `Referensi` dan `Data_Nilai`. Isi `Referensi` seperti tabel 6.1.
2. Di `Data_Nilai`, isi baris judul A1:D1 dan isi NIS di A2:A7 serta Nilai di C2:C7. Biarkan kolom Nama dan Status kosong untuk rumus.
3. Di **B2**, tulis rumus XLOOKUP:
   ```text
   =XLOOKUP(A2, Referensi!$A$2:$A$7, Referensi!$B$2:$B$7, "Tidak ditemukan")
   ```
   Lalu salin B2 ke B3:B7.
4. Di **D2**, tulis rumus IF:
   ```text
   =IF(C2>=75, "Lulus", "Remedial")
   ```
   Lalu salin D2 ke D3:D7.
5. Terapkan conditional formatting:
   - Blok `C2:C7` → **Format > Conditional formatting** (Google Sheets) atau **Home > Conditional Formatting** (Excel) → aturan nilai **kurang dari 75** → latar merah muda.
   - Tambahkan aturan kedua pada `C2:C7` → nilai **lebih besar dari atau sama dengan 75** → latar hijau muda.
   - Blok `D2:D7` → **Custom formula is** → `=$D2="Remedial"` → latar merah muda.
   - Sebagai variasi, hapus dua aturan single color pada `C2:C7` lalu terapkan **Color scale** (minimum merah, maksimum hijau) dan bandingkan tampilannya.

Hasil yang diharapkan:

| NIS | Nama (XLOOKUP) | Nilai | Status (IF) | Warna nilai |
|---|---|---|---|---|
| X001 | Siswa A | 88 | Lulus | hijau |
| X002 | Siswa B | 72 | Remedial | merah |
| X003 | Siswa C | 95 | Lulus | hijau |
| X004 | Siswa D | 64 | Remedial | merah |
| X005 | Siswa E | 79 | Lulus | hijau |
| X006 | Siswa F | 81 | Lulus | hijau |

![Contoh tabel Data_Nilai: NIS, Nama hasil XLOOKUP dari sheet Referensi, Nilai yang disorot merah bila di bawah 75, dan Status Lulus atau Remedial dari rumus IF](/images/artikel/otomasi-spreadsheet-dasar-if-xlookup-conditional-formatting-kelas-x/contoh-tabel.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

### 6.3 Uji perubahan

Coba ubah nilai X002 di sel C3 dari 72 menjadi 80. Status di D3 otomatis berubah dari "Remedial" menjadi "Lulus", dan warna sel C3 berubah dari merah menjadi hijau—tanpa mengetik ulang apa pun. Lalu coba ganti NIS di A2 menjadi `X999`: kolom Nama menampilkan "Tidak ditemukan". Setelah selesai menguji, kembalikan data semula.

## 7. Perbandingan Google Sheets vs Microsoft Excel

| Fitur | Google Sheets | Microsoft Excel |
|---|---|---|
| Rumus IF | `IF(logical_expression, value_if_true, value_if_false)` | `IF(logical_test, value_if_true, [value_if_false])` |
| XLOOKUP | Tersedia | Tersedia di Microsoft 365, Excel 2021/2024, dan web; **tidak** di Excel 2016/2019 |
| Menu conditional formatting | **Format > Conditional formatting** | **Home > Conditional Formatting** |
| Single color | Ya | Ya |
| Color scale | Ya | Ya |
| Custom formula | Ya; hanya sheet yang sama (sheet lain via `INDIRECT`) | Ya; tidak bisa merujuk workbook eksternal |
| Urutan aturan | Dievaluasi berurutan dari atas; aturan pertama yang TRUE menentukan format | Aturan lebih atas menang; ada **Stop If True** |
| Error pada rumus aturan | Tidak memberi format | Tidak menerapkan format |

## 8. Jebakan umum

| Jebakan | Gejala | Solusi |
|---|---|---|
| Rumus tampil sebagai teks | Sel menampilkan `=IF(...)` apa adanya | Ubah format sel ke otomatis/angka, hapus apostrof di awal, atau ketik ulang rumus |
| Angka berformat teks | IF dan XLOOKUP memberi hasil aneh | Pastikan kolom nilai berformat angka dan NIS konsisten |
| Rentang tidak dikunci `$` | Hasil bergeser saat disalin | Kunci rentang tabel dengan `$` |
| Pemisah argumen salah | Muncul error saat Enter | Ikuti pemisah lokal (`,` atau `;`) |
| Warna tanpa teks | Data sulit dibaca sebagian orang | Sediakan kolom Status bertuliskan teks |
| Data asli siswa dipakai latihan | Melanggar privasi | Gunakan data dummy seperti di artikel ini |

## 9. Etika & privasi data

- Latih rumus dan conditional formatting memakai **data dummy**. Jangan memakai nama, NIS, atau nilai siswa asli tanpa izin.
- UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi menegaskan bahwa data pribadi harus dilindungi. Di sekolah, ikuti kebijakan guru dan admin.
- Terapkan minimalisasi data: ambil dan tampilkan hanya kolom yang benar-benar diperlukan.
- Jangan membagikan file nilai ke publik. Atur izin berbagi hanya untuk guru atau pihak yang berkepentingan.
- Periksa kembali rumus dan warna sebelum laporan dibagikan—kesalahan otomasi bisa menyebar ke semua baris.

## 10. Ceklist praktis

- [ ] Tabel punya satu baris judul kolom dan satu baris untuk satu siswa.
- [ ] NIS berformat konsisten (teks/angka) dan tidak ada spasi berlebih.
- [ ] Rumus IF memakai urutan argumen yang benar dan selalu mengisi nilai untuk kondisi salah.
- [ ] XLOOKUP memakai rentang satu kolom yang sama panjang dan nilai `missing_value`/`if_not_found` yang jelas.
- [ ] Rentang rujukan dikunci dengan `$` sebelum rumus disalin.
- [ ] Conditional formatting memakai rentang yang tepat dan rumus custom yang merujuk sel kiri atas.
- [ ] Warna tidak menjadi satu-satunya penanda; ada kolom teks yang setara.
- [ ] Semua data latihan adalah data dummy.

## 11. Latihan

1. Buat sheet `Referensi` dan `Data_Nilai` seperti studi kasus, lalu tulis rumus XLOOKUP dan IF dari awal tanpa menyalin dari artikel.
2. Tambahkan kolom **Kelas** di `Data_Nilai` yang diambil dari `Referensi` dengan XLOOKUP.
3. Ubah ambang ketuntasan menjadi 70, lalu perbarui rumus IF dan aturan conditional formatting. Periksa siswa mana yang statusnya berubah.
4. Tambahkan aturan conditional formatting untuk menyorot NIS yang duplikat di `A2:A7` dengan custom formula `=COUNTIF($A$2:$A$7, A2)>1`.
5. Ganti dua aturan single color pada kolom Nilai dengan **Color scale**, lalu tuliskan satu kelebihan dan satu kekurangan tampilannya dibanding aturan warna tunggal.


## Video pendukung

[How to Use IF and IFS Functions in Google Sheets Fast!](https://www.youtube.com/watch?v=CletssiiZ2w)

*Catatan akses: Video ini berfokus pada fungsi IF/IFS di Google Sheets (bagian inti artikel). Untuk XLOOKUP dan conditional formatting, ikuti contoh langkah di artikel. Video berbahasa Inggris. Video diperiksa 2026-12-29, dapat diputar lewat pemutar YouTube (domain privasi `youtube-nocookie`). Judul/kanal bisa berubah.*

## Ringkasan

Otomasi spreadsheet dimulai dari data yang rapi dan tiga alat dasar. **IF** mengambil keputusan dua pilihan dengan urutan *kondisi → nilai jika benar → nilai jika salah*. **XLOOKUP** mengambil data dari tabel lain dengan pencocokan persis, tanpa perlu menghitung nomor kolom, dan bisa mencari ke kiri; ingat bahwa XLOOKUP tidak tersedia di Excel 2016/2019. **Conditional formatting** mewarnai sel otomatis berdasarkan aturan atau custom formula—dengan urutan evaluasi yang menentukan bila ada beberapa aturan. Setelah dasar ini dikuasai, lanjutkan ke [IF bertingkat, IFS, IFERROR, dan XLOOKUP fleksibel untuk Kelas XI](/artikel/2026/12/otomasi-spreadsheet-lanjutan-if-ifs-iferror-xlookup-kelas-xi/), lalu ke [proyek dashboard sekolah Kelas XII](/artikel/2026/12/proyek-otomasi-spreadsheet-dashboard-sekolah-kelas-xii/).
