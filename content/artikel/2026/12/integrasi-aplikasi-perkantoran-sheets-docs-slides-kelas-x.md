---
title: "Integrasi Aplikasi Perkantoran: Data dari Sheets Jadi Laporan di Docs dan Slides (Kelas X)"
date: 2026-12-25
publishedAt: "2026-12-25T04:05:04Z"
description: "Panduan praktis Informatika Kelas X (TIK): merapikan data di Google Sheets, menautkannya ke laporan Google Docs dan presentasi Google Slides, lalu memperbarui objek tertaut saat data berubah. Dilengkapi langkah, studi kasus data dummy, dan jebakan umum."
kelas: "X"
elemen: "TIK"
topik: ["aplikasi-perkantoran", "integrasi-aplikasi", "google-workspace"]
tags: ["informatika-sma", "kelas-x", "tik", "aplikasi-perkantoran", "google-sheets", "google-docs", "google-slides"]
sumber:
  - nama: "Kemendikdasmen - Kurikulum Informatika SMA Kelas X"
    url: "https://kurikulum.kemdikdasmen.go.id/informatika-x"
    catatan: "rujukan resmi elemen TIK; situs tidak dapat diakses saat penyusunan (2026-12-25), verifikasi capaian resmi di dokumen kurikulum terbaru"
  - nama: "Google Docs Editors Help - Link a chart, table, or slides to Google Docs or Slides"
    url: "https://support.google.com/docs/answer/7009814"
    catatan: "langkah menautkan, memperbarui, dan melepas objek; batas tabel tertaut 400 sel; catatan akses & edit tertimpa; akses 2026-12-25"
  - nama: "Google Docs Editors Help - Add & edit a chart or graph"
    url: "https://support.google.com/docs/answer/63824"
    catatan: "membuat dan mengubah grafik di Google Sheets; akses 2026-12-25"
  - nama: "Google Docs Editors Help - Name a range of cells"
    url: "https://support.google.com/docs/answer/63175"
    catatan: "named range dan aturan penamaannya; akses 2026-12-25"
  - nama: "Google Docs Editors Help - Protect, hide & edit sheets"
    url: "https://support.google.com/docs/answer/1705254"
    catatan: "melindungi sheet/range dan memberi peringatan saat diedit; akses 2026-12-25"
  - nama: "Google Docs Editors Help - Google Sheets function list"
    url: "https://support.google.com/docs/table/25273"
    catatan: "daftar fungsi resmi Google Sheets; akses 2026-12-25"
  - nama: "Google Workspace Learning Center - Tips to analyze data"
    url: "https://support.google.com/a/users/answer/9283139"
    catatan: "alur grafik dari Sheets ke Docs/Slides dan tautan ke rentang sel; akses 2026-12-25"
  - nama: "BPK JDIH - UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "dasar hukum pelindungan data pribadi di Indonesia; akses 2026-12-25"
image: "/images/artikel/integrasi-aplikasi-perkantoran-sheets-docs-slides-kelas-x/cover.svg"
draft: false
---

Bayangkan kelasmu baru selesai mengadakan Pekan Literasi Digital. Panitia sudah merekap nilai dan kehadiran di Google Sheets. Sekarang kamu diminta membuat laporan di Google Docs dan presentasi di Google Slides. Cara lama: salin tabel, tempel ke Docs, lalu buat grafik baru di Slides. Tiga hari kemudian ada satu nilai yang salah input. Kamu harus mengulang semuanya di dua file berbeda — dan berisiko ada angka yang tertinggal.

Integrasi aplikasi perkantoran memutus siklus itu. Data tetap tinggal di satu sumber (Google Sheets), sementara Google Docs dan Google Slides menampilkan **objek tertaut** (*linked objects*) yang bisa diperbarui dengan sekali klik. Artikel ini menunjukkan alurnya untuk siswa Kelas X, lengkap dengan contoh data dummy dan jebakan yang sering terjadi.

![Diagram alur integrasi: Google Sheets sebagai sumber data terhubung ke Google Docs untuk laporan dan Google Slides untuk presentasi, dengan tombol Update all di tengahnya](/images/artikel/integrasi-aplikasi-perkantoran-sheets-docs-slides-kelas-x/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah membaca dan mencoba artikel ini, kamu dapat:

- Menjelaskan konsep integrasi aplikasi perkantoran dan manfaatnya dibandingkan copy-paste manual.
- Merapikan tabel data di Google Sheets: header, named range, fungsi ringkas, dan grafik.
- Menautkan tabel dan grafik Sheets ke Google Docs dan Google Slides.
- Memperbarui objek tertaut dengan **Update** / **Update all** dan melepas tautan dengan **Unlink**.
- Menjaga etika serta privasi data dengan data dummy atau agregat.

## 1. Kenapa data perlu "terhubung"?

Copy-paste terasa cepat untuk satu kali kerja. Masalah muncul saat data berubah berkali-kali, seperti saat panitia merevisi nilai, menambah peserta, atau membetulkan salah ketik. Setiap file tujuan harus diperbaiki manual, dan tidak ada jaminan angkanya tetap sama.

| Aspek | Copy-paste biasa | Objek tertaut |
|---|---|---|
| Sumber perubahan | Edit ulang di tiap file | Cukup edit di Google Sheets |
| Risiko | Angka berbeda antar file | Semua memakai sumber yang sama |
| Memperbarui | Manual satu per satu | **Update** atau **Update all** |
| Cocok untuk | Dokumen final sekali kirim | Laporan dan presentasi yang sering berubah |

> **Inti integrasi:** satu sumber data, banyak tampilan. Perubahan cukup dilakukan sekali di sumber, lalu objek tertaut diperbarui.

## 2. Alur besar: satu sumber, dua output

Dalam alur ini, ketiga aplikasi punya peran yang berbeda:

- **Google Sheets** = sumber data dan grafik. Di sinilah angka diolah dan dirapikan.
- **Google Docs** = laporan tertulis. Tabel dan grafik dari Sheets ditempel sebagai objek tertaut.
- **Google Slides** = presentasi. Grafik dan tabel tertaut tampil di slide dan ikut diperbarui.

![Empat langkah integrasi aplikasi perkantoran: rapikan data di Sheets, buat rumus dan grafik, tautkan ke Docs/Slides, lalu Update all](/images/artikel/integrasi-aplikasi-perkantoran-sheets-docs-slides-kelas-x/alur-integrasi.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

Tiga prinsip yang perlu dipegang:

1. **Edit di sumber.** Perbaikan angka selalu di Google Sheets, bukan di Docs atau Slides.
2. **Beri nama rentang.** Rentang yang bernama membuat rumus dan tabel lebih mudah dibaca.
3. **Klik Update sebelum mengirim.** Pastikan laporan dan presentasi memakai data terbaru.

## 3. Langkah 1 — Rapikan data di Google Sheets

### 3.1 Satu tabel, satu header

Data yang rapi adalah syarat integrasi yang lancar. Aturan praktisnya:

- Satu tabel per tab; baris pertama berisi **header** (nama kolom).
- Hindari sel gabungan (*merge*) dan baris "Total" di tengah data.
- Gunakan **format long**: satu baris = satu siswa, satu kolom = satu variabel.
- Untuk latihan dan publikasi, gunakan **data dummy** (nama samaran dan angka rekaan).

Contoh data dummy yang dipakai di artikel ini:

| Nama | Kelompok | Tugas 1 | Tugas 2 | Tugas 3 | Rata-rata |
|---|---|---|---|---|---|
| Siswa A | A | 78 | 82 | 80 | 80 |
| Siswa B | A | 76 | 84 | 80 | 80 |
| Siswa C | A | 82 | 78 | 80 | 80 |
| Siswa D | B | 90 | 88 | 92 | 90 |
| Siswa E | B | 88 | 90 | 92 | 90 |
| Siswa F | B | 92 | 92 | 86 | 90 |

Kolom **Rata-rata** dihitung dengan `=AVERAGE(C2:E2)` di sel F2, lalu rumus ditarik ke bawah sampai F7.

### 3.2 Beri nama rentang (named range)

Daripada menulis `A1:F7` di banyak rumus, beri nama rentang yang jelas:

1. Blok rentang sel, misalnya `A1:F7`.
2. Buka **Data > Named ranges**.
3. Ketik nama, misalnya `Data_Nilai`, lalu klik **Done**.

Nama rentang hanya boleh berisi huruf, angka, dan garis bawah; tidak boleh diawali angka atau kata `true`/`false`, tidak boleh mengandung spasi atau tanda baca, dan panjangnya 1–250 karakter. Hindari nama yang mirip alamat sel seperti `A1B2`.

### 3.3 Fungsi ringkas untuk merangkum

Fungsi berikut cukup untuk membuat ringkasan laporan dari data di atas:

| Kebutuhan | Fungsi | Contoh | Hasil |
|---|---|---|---|
| Menjumlahkan satu kolom | `SUM` | `=SUM(C2:C7)` | 506 |
| Rata-rata satu kolom | `AVERAGE` | `=AVERAGE(C2:C7)` | 84,33 |
| Menghitung anggota kelompok | `COUNTIF` | `=COUNTIF(B2:B7,"A")` | 3 |
| Menjumlahkan bersyarat | `SUMIF` | `=SUMIF(B2:B7,"A",C2:C7)` | 236 |
| Rata-rata bersyarat | `AVERAGEIF` | `=AVERAGEIF(B2:B7,"A",F2:F7)` | 80 |
| Tabel ringkas otomatis | `QUERY` | `=QUERY(A1:F7,"select B, avg(F) group by B label avg(F) 'Rata-rata'",1)` | A: 80; B: 90 |

> **Pemisah argumen** di Google Sheets mengikuti locale spreadsheet: bisa koma (`,`) atau titik koma (`;`). Kalau rumus error, periksa pemisah argumen dan tanda kutipnya.

### 3.4 Buat grafik di Google Sheets

Grafik untuk integrasi sebaiknya dibuat di **Sheets**, bukan di Docs atau Slides. Contohnya:

1. Buat tabel ringkas di tab `Rekap` dengan `QUERY` atau `AVERAGEIF` (misalnya kolom Kelompok dan Rata-rata).
2. Blok tabel ringkas itu, lalu pilih **Insert > Chart**.
3. Pilih tipe grafik, misalnya **Column chart** untuk membandingkan dua kelompok.
4. Beri judul grafik dan label sumbu yang jelas.

Grafik inilah yang nanti ditautkan ke Docs dan Slides. Perlu diingat: **Insert > Chart** di Docs/Slides langsung membuat spreadsheet baru untuk data grafik; kalau data sudah ada di Sheets, gunakan **Insert > Chart > From Sheets**.

### 3.5 Kunci rumus (opsional)

Kalau spreadsheet dibagikan ke teman satu kelompok, lindungi area rumus agar tidak berubah tanpa sengaja:

- Buka **Data > Protect sheets and ranges**.
- Pilih **Range** (misalnya kolom Rata-rata) atau **Sheet**.
- Pilih **Show a warning when editing this range** atau batasi siapa yang boleh mengedit.

## 4. Langkah 2 — Tautkan data ke Google Docs

Gunakan komputer/laptop dengan browser desktop agar semua opsi tautan tersedia.

### 4.1 Grafik dari Sheets

1. Buka dokumen di **Google Docs**.
2. Klik **Insert > Chart > From Sheets**.
3. Pilih spreadsheet, klik **Select**, lalu pilih grafik yang diinginkan.
4. Pastikan **Link to spreadsheet** tercentang, lalu klik **Import**.

### 4.2 Tabel dari Sheets

1. Di **Google Sheets**, blok rentang sel yang ingin ditampilkan, misalnya `Data_Nilai`.
2. Klik **Edit > Copy**.
3. Di **Google Docs**, klik posisi tujuan, lalu **Edit > Paste**.
4. Pilih **Link to spreadsheet**, lalu klik **Paste**. Pilihan **Paste unlinked** hanya untuk salinan statis.

> **Batas 400 sel:** tabel dengan lebih dari 400 sel akan ditempel tanpa tautan, dan tabel yang sudah tertaut tidak bisa diperluas melewati 400 sel. Untuk tabel besar, ringkas dulu di Sheets (misalnya dengan `QUERY`) atau bagi menjadi beberapa tabel.

### 4.3 Perbarui dan lepas tautan

- **Satu objek:** klik objek tersebut, lalu klik **Update** di pojok kanan atas.
- **Banyak objek:** pilih **Tools > Linked objects**, lalu klik **Update all** di bagian bawah sidebar (atau **Update** pada objek tertentu).
- **Melepas tautan:** pilih objek, klik **Link options**, lalu **Unlink**.

> **Hati-hati:** saat objek diperbarui, perubahan pada file sumber di Sheets **menimpa** editan yang kamu buat pada objek tertaut di Docs. Sebaliknya, editan di Docs **tidak** dikirim balik ke Sheets. Jadi, edit angka di sumber, bukan di laporan.

### 4.4 Catatan akses

> Siapa pun yang punya akses ke dokumen atau presentasi bisa melihat semua objek tertaut, meskipun ia tidak punya akses ke spreadsheet sumbernya. Jangan menautkan data pribadi ke file yang dibagikan luas.

## 5. Langkah 3 — Tautkan ke Google Slides

Caranya hampir sama dengan Docs:

### 5.1 Grafik

1. Buka presentasi di **Google Slides**.
2. Klik **Insert > Chart > From Sheets**.
3. Pilih spreadsheet dan grafik, pastikan **Link to spreadsheet** tercentang, lalu **Import**.

### 5.2 Tabel

1. Di **Google Sheets**, blok rentang sel dan tekan **Edit > Copy**.
2. Di **Google Slides**, klik **Edit > Paste**.
3. Pilih **Link to spreadsheet**, lalu klik **Paste**.

### 5.3 Perbarui dan berbagi objek

- Perbarui dengan tombol **Update** di pojok kanan objek, atau **Tools > Linked objects > Update all**.
- Satu objek tertaut bisa dipakai di banyak dokumen atau presentasi. Kalau grafik yang sama dipakai di beberapa slide, cukup perbarui sekali di sumber lalu jalankan **Update all**.

### 5.4 Tips desain slide

- Satu grafik utama per slide, dengan judul slide yang langsung menyampaikan kesimpulan.
- Jangan menautkan tabel lebih dari 400 sel ke slide; tampilkan tabel ringkas dan grafik.
- Jalankan **Update** sebelum presentasi dimulai.

## 6. Studi kasus: Laporan kegiatan kelas dari data dummy

Misalkan kelas X melaporkan hasil **Pekan Literasi Digital**. Semua data di bawah ini dummy.

1. **Sheets:** buat spreadsheet `Laporan-Kegiatan-Kelas-X` dengan tab `Data` berisi tabel dummy di atas (`A1:F7`). Tambahkan tab `Rekap` berisi `=QUERY(Data!A1:F7,"select B, avg(F) group by B label avg(F) 'Rata-rata'",1)`.
2. **Grafik:** blok tabel ringkas di `Rekap`, pilih **Insert > Chart > Column chart**, beri judul "Rata-rata Nilai per Kelompok".
3. **Docs:** buat `Laporan-Kegiatan-Kelas-X`. Isi judul, latar belakang, dan tujuan. Tautkan grafik dengan **Insert > Chart > From Sheets**, lalu tautkan tabel `Data!A1:F7` (42 sel) dengan **Copy > Paste > Link to spreadsheet**. Tulis dua paragraf analisis dan kesimpulan.
4. **Slides:** buat `Presentasi-Kegiatan-Kelas-X`. Slide 1 judul, slide 2 tujuan, slide 3 tabel ringkas `Rekap!A1:B3` (6 sel) yang ditautkan, slide 4 grafik tertaut, slide 5 kesimpulan.
5. **Uji update:** ubah Tugas 1 milik Siswa A dari 78 menjadi 88 di tab `Data`. Di Docs klik **Update**; di Slides buka **Tools > Linked objects > Update all**. Periksa apakah rata-rata, tabel, dan grafik ikut berubah.

## 7. Jebakan umum & tips

| Jebakan | Akibat | Solusi |
|---|---|---|
| Mengedit angka di tabel Docs/Slides | Perubahan tertimpa saat Update dan tidak kembali ke Sheets | Edit di Sheets, lalu klik Update |
| Tabel lebih dari 400 sel | Ditempel tanpa tautan | Ringkas dengan `QUERY` atau bagi tabel |
| Membagikan file berisi data sensitif | Penerima bisa melihat objek tertaut meski tanpa akses ke Sheets | Gunakan data dummy/agregat dan atur izin berbagi |
| Lupa klik Update sebelum mengirim | Laporan masih memakai angka lama | Cek tombol Update atau **Tools > Linked objects** |
| Mengubah format di Docs/Slides | Hilang saat Update | Format di sumber, atau Unlink setelah final |
| Rumus error setelah copy-paste | Pemisah argumen tidak sesuai locale | Sesuaikan koma/titik koma |
| Menghapus baris/kolom sumber | Rentang tertaut bisa bergeser | Periksa ulang tabel setelah Update; jaga struktur rentang |

## 8. Etika & privasi data

- Gunakan **data dummy** (nama samaran, angka rekaan) atau **data agregat** tanpa identitas untuk latihan dan publikasi.
- Jangan menautkan spreadsheet berisi nama, NISN, nilai asli, atau data pribadi lain ke laporan/presentasi yang dibagikan luas. Ingat, objek tertaut bisa dilihat siapa pun yang punya akses ke file tujuan.
- Terapkan prinsip minimalisasi: tampilkan hanya data yang benar-benar dibutuhkan laporan.
- UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi menegaskan bahwa data pribadi harus dilindungi. Di sekolah, ikuti juga kebijakan guru dan admin.
- Atur izin berbagi file dan lindungi range rumus agar tidak berubah tanpa sengaja.

## 9. Ceklist praktis

- [ ] Satu sumber data di Sheets dengan header satu baris.
- [ ] Nama rentang jelas (misalnya `Data_Nilai`).
- [ ] Rumus ringkasan dan grafik dibuat di Sheets.
- [ ] Tabel/grafik ditautkan dengan opsi **Link to spreadsheet**.
- [ ] Tabel tertaut tidak melebihi 400 sel.
- [ ] **Update** atau **Update all** dijalankan sebelum mengirim laporan/presentasi.
- [ ] Data yang ditautkan adalah data dummy/agregat, bukan data pribadi siswa.
- [ ] **Unlink** dilakukan sebelum file dijadikan versi final, jika diperlukan.

## 10. Latihan

1. Buat spreadsheet dengan 6 baris data dummy seperti contoh; beri named range `Data_Nilai` pada `A1:F7`.
2. Hitung rata-rata per kelompok dengan `AVERAGEIF` atau `QUERY`; bandingkan hasilnya.
3. Buat grafik batang "Rata-rata Nilai per Kelompok" di Sheets.
4. Buat Google Docs laporan satu halaman: tautkan tabel `Data_Nilai` dan grafik, lalu tulis dua paragraf analisis.
5. Buat Google Slides 4 slide: judul, tabel ringkas tertaut, grafik tertaut, dan kesimpulan.
6. Ubah satu nilai di Sheets, lalu jalankan **Update** di Docs dan **Update all** di Slides. Catat apa yang berubah, dan tulis kapan objek sebaiknya di-Unlink.


## Video pendukung

[Link Google Sheets to Google Slides](https://www.youtube.com/watch?v=-BqYgo4MNmA)

*Catatan akses: Video contoh menghubungkan data/grafik Google Sheets ke Google Slides (relevan dengan konsep integrasi antar aplikasi). Video berbahasa Inggris. Video diperiksa 2026-12-29, dapat diputar lewat pemutar YouTube (domain privasi `youtube-nocookie`). Judul/kanal bisa berubah.*

## Cek hasil

- [ ] Aku bisa memindahkan data/grafik antar aplikasi dengan benar.
- [ ] Format tidak berantakan setelah dipindah.
- [ ] Aku paham kapan pakai Docs/Sheets/Slides untuk tugas yang berbeda.

## Ringkasan

Integrasi aplikasi perkantoran bukan fitur rumit. Kuncinya adalah **satu sumber data di Google Sheets**, lalu **objek tertaut** di Google Docs dan Google Slides. Rapikan tabel, beri nama rentang, buat grafik di sumber, tautkan dengan **Link to spreadsheet**, dan biasakan klik **Update** atau **Update all** sebelum mengirim. Ingat batas 400 sel untuk tabel tertaut serta aturan akses dan privasi data. Dengan alur ini, laporan dan presentasi selalu memakai angka yang sama—tanpa copy-paste berulang.
