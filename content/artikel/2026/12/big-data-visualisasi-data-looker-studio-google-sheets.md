---
title: "Big Data & Visualisasi Data dengan Looker Studio / Google Sheets: Praktik Dashboard Sekolah (Kelas XII)"
date: 2026-12-24
publishedAt: "2026-12-24T02:30:00Z"
description: "Lanjutan Mengenal Big Data: menyiapkan data di Google Sheets, menghubungkannya ke Looker Studio (kini Data Studio), membangun dashboard nilai sekolah dari data dummy, membaca temuan, dan menjaga privasi data."
kelas: "XII"
elemen: "AD"
topik: ["Big Data", "Visualisasi Data"]
tags: ["informatika-sma", "big-data", "visualisasi-data", "looker-studio", "google-sheets", "dashboard", "kelas-xii", "analisis-data"]
sumber:
  - nama: "Kemendikdasmen - Buku Teks Informatika Kelas XII"
    url: "https://buku.kemdikbud.go.id/"
    catatan: "Halaman resmi buku teks Informatika SMA; verifikasi bab terkait Analisis Data di buku resmi (situs tidak dapat diakses saat penyusunan, 2026-12-24)"
  - nama: "Google Cloud Blog - Looker Studio is Data Studio"
    url: "https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio"
    catatan: "Diumumkan April 2026; nama resmi kembali menjadi Data Studio, tersedia edisi gratis dan Data Studio Pro; diakses 2026-12-24"
  - nama: "Google Cloud - Data Studio: Connect to Google Sheets"
    url: "https://docs.cloud.google.com/data-studio/connect-to-google-sheets"
    catatan: "Satu data source untuk satu worksheet, opsi header/range/hidden cells; diakses 2026-12-24"
  - nama: "Google Cloud - Data Studio: Tutorial: Create a Google Sheets data source"
    url: "https://docs.cloud.google.com/data-studio/tutorial-create-a-google-sheets-data-source"
    catatan: "Persiapan data tabular, format long, tanpa baris Total; diakses 2026-12-24"
  - nama: "Google Cloud - Data Studio: Manage data freshness"
    url: "https://docs.cloud.google.com/data-studio/manage-data-freshness"
    catatan: "Google Sheets default 15 menit; opsi 1, 4, 12 jam; refresh manual dengan jeda 1 menit; diakses 2026-12-24"
  - nama: "Google Cloud - Data Studio: How blends work"
    url: "https://docs.cloud.google.com/data-studio/how-blends-work"
    catatan: "Maksimal 5 tabel, operator join/union, blend tertanam di laporan; diakses 2026-12-24"
  - nama: "Google Cloud - Data Studio: About calculated fields"
    url: "https://docs.cloud.google.com/data-studio/about-calculated-fields"
    catatan: "Fungsi CASE dan batasan calculated field pada data blend; diakses 2026-12-24"
  - nama: "Google Cloud - Data Studio: Data credentials"
    url: "https://docs.cloud.google.com/data-studio/data-credentials"
    catatan: "Owner's, Viewer's, dan service account credentials; diakses 2026-12-24"
  - nama: "Google Cloud - Data Studio: Data Studio Pro"
    url: "https://docs.cloud.google.com/data-studio/about-pro"
    catatan: "Edisi berbayar untuk tim/organisasi, uji coba 30 hari; diakses 2026-12-24"
  - nama: "Google Workspace - Files you can store in Google Drive (batas Google Sheets)"
    url: "https://support.google.com/drive/answer/37603?hl=en"
    catatan: "Spreadsheet maksimal 20 juta sel atau 100 MB; diakses 2026-12-24"
  - nama: "Google Docs Editors Help - QUERY function"
    url: "https://support.google.com/docs/answer/3093343?hl=en"
    catatan: "QUERY memakai Google Visualization API Query Language; diakses 2026-12-24"
  - nama: "Google Cloud - BigQuery introduction"
    url: "https://cloud.google.com/bigquery/docs/introduction"
    catatan: "Data warehouse serverless, SQL dan Python, skala terabyte-petabyte, BI Engine; diakses 2026-12-24"
  - nama: "Datawrapper - A friendly guide to choosing a chart type"
    url: "https://blog.datawrapper.de/chart-types-guide/"
    catatan: "Panduan memilih jenis grafik; diakses 2026-12-24"
  - nama: "Financial Times - Visual Vocabulary"
    url: "https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary"
    catatan: "Katalog pola visualisasi berdasarkan tujuan; diakses 2026-12-24"
  - nama: "BPK - UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "Dasar hukum pelindungan data pribadi di Indonesia; diakses 2026-12-24"
image: "/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/cover.svg"
draft: false
---

Di artikel [Mengenal Big Data: Karakteristik dan Tantangannya](/artikel/2026/12/mengenal-big-data/), kita sudah melihat bahwa Big Data bukan sekadar data yang banyak. Data baru berguna setelah dibersihkan, diolah, dan *akhirnya* dibaca manusia lewat visualisasi. Di situlah Google Sheets dan Looker Studio—yang sejak April 2026 kembali memakai nama **Data Studio**—masuk.

Bayangkan seorang wali kelas memegang 960 nilai dari empat kelas. Tabelnya rapi, tetapi angka-angka itu belum bercerita. Pertanyaan seperti "kelas mana yang perlu didampingi di Matematika?" atau "apakah nilai naik dari asesmen ke asesmen?" lebih cepat dijawab dengan dashboard interaktif yang bisa difilter.

Artikel ini adalah praktik terpandu untuk Kelas XII elemen Analisis Data (AD). Kita akan menyiapkan data dummy 80 siswa di Google Sheets, menghubungkannya ke Data Studio, membangun dashboard, lalu belajar membaca temuan dan menjaga etika data. Semua angka dihitung dari berkas CSV yang bisa kamu unduh; tidak ada nama atau NISN siswa nyata.

<picture>
  <source srcset="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/cover.webp" type="image/webp">
  <img src="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/cover.svg" alt="Ilustrasi: tabel nilai dummy di Google Sheets terhubung ke dashboard Data Studio berisi scorecard 78,6; 66,9%; dan 960, grafik batang per mapel, tren empat asesmen, serta temuan XII-3 Matematika 69,3">
</picture>

*Ilustrasi orisinal: alur dari tabel Google Sheets ke dashboard Data Studio. Seluruh angka berasal dari data dummy pada artikel ini.*

## Tujuan belajar

Setelah membaca dan mempraktikkan artikel ini, siswa diharapkan dapat:

- Menjelaskan peran visualisasi data dalam alur pengolahan Big Data serta membedakan peran **Google Sheets**, **Data Studio**, dan **BigQuery**.
- Menyiapkan tabel data yang rapi di Google Sheets dengan format tabular, header satu baris, format *long*, dan tanpa baris Total.
- Menghubungkan Google Sheets sebagai *data source* di Data Studio serta memahami arti *data freshness* dan *data credentials*.
- Membangun dashboard interaktif berisi **scorecard**, **grafik batang**, **grafik garis**, **tabel**, dan **kontrol filter**.
- Membuat *calculated field* untuk menghitung status dan persentase ketuntasan.
- Membaca dashboard secara kritis: memeriksa satuan analisis, tren, korelasi, dan keterbatasan data.
- Menerapkan prinsip pelindungan data pribadi saat mengolah data sekolah.

## Konsep inti

### 1. Di mana posisi visualisasi dalam alur Big Data?

Alur pengolahan Big Data yang kita pelajari sebelumnya adalah: kumpulkan → simpan → bersihkan → proses → analisis → **visualisasi** → keputusan. Visualisasi adalah tahap terakhir yang membuat hasil analisis bisa dibaca dan dipakai mengambil keputusan. Karena itu ada prinsip penting: **alat visualisasi bukan pengganti pemrosesan Big Data**. Dashboard yang bagus tidak akan menyelamatkan data yang belum dibersihkan atau skala data yang tidak tertangani.

Tiga alat yang sering dipakai bersama punya pembagian peran yang berbeda:

| Alat | Peran | Cocok untuk | Batas yang perlu diingat |
|---|---|---|---|
| **Google Sheets** | Menyimpan dan merapikan data tabular | Ribuan baris, seperti nilai satu sekolah | Maksimal 20 juta sel atau 100 MB per spreadsheet; 1 tab = 1 data source |
| **Data Studio** | Lapisan visualisasi dan dashboard interaktif | Grafik, scorecard, filter, berbagi laporan | Bukan mesin pemrosesan Big Data; maksimal 50 grafik per halaman; blend maksimal 5 tabel |
| **BigQuery** | *Data warehouse* serverless milik Google Cloud | Data terabytes–petabytes, kueri SQL atau Python | Perlu pemahaman SQL dan pengelolaan biaya kueri; BI Engine mempercepat kueri analitik |

<picture>
  <source srcset="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/arsitektur-skala.webp" type="image/webp">
  <img src="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/arsitektur-skala.svg" alt="Diagram: tiga kolom perbandingan Google Sheets (data kecil-menengah, batas 20 juta sel atau 100 MB), Data Studio (lapisan visualisasi, blend maksimal 5 tabel, 50 grafik per halaman), dan BigQuery (skala Big Data, SQL/Python, BI Engine)">
</picture>

*Ilustrasi orisinal: memilih alat sesuai skala data. Untuk data nilai satu sekolah, Google Sheets dan Data Studio sudah memadai; data gabungan banyak sekolah atau dinas memerlukan BigQuery.*

Sejak **April 2026**, Google memakai kembali nama **Data Studio** untuk produk yang sebelumnya bernama Looker Studio. [Blog resmi Google Cloud](https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio) menyebut dua edisi: **Data Studio** yang gratis untuk analisis dan visualisasi individu, serta **Data Studio Pro** yang berbayar untuk kolaborasi tim dan kebutuhan organisasi (dengan uji coba 30 hari). Alamat situsnya kini [datastudio.google.com](https://datastudio.google.com), dan alamat lookerstudio.google.com masih diarahkan ke sana. Tutorial lama mungkin masih menyebut "Google Data Studio" atau "Looker Studio"—produknya sama. Dalam artikel ini kita memakai nama **Data Studio** setelah nama resminya diperkenalkan.

### 2. Google Sheets: fondasi data yang rapi

Kualitas dashboard sangat bergantung pada tabel sumbernya. Sebelum data dihubungkan ke Data Studio, pastikan Google Sheets-mu memenuhi aturan berikut:

- **Satu tab untuk satu tabel data.** Pisahkan tab data (`nilai`, `kehadiran`) dari tab rekap atau eksperimen rumus.
- **Header hanya satu baris** dan nama kolomnya unik. Jangan menaruh judul besar atau catatan di atas header.
- **Satu tipe data per kolom.** Tanggal ditulis lengkap (misalnya `2026-08-21`); angka `nilai` harus bertipe Number, bukan teks.
- **Jangan memakai merged cell, gambar, atau grafik** di dalam tabel data. Data harus dalam format tabular.
- **Format long lebih baik daripada wide.** Setiap baris adalah satu pengamatan; setiap jenis kategori menjadi isi kolom, bukan judul kolom baru.
- **Jangan menyertakan baris Total** di tabel sumber. Data Studio akan menjumlahkan baris Total bersama baris data sehingga angkanya bisa berlipat. Biarkan Data Studio menghitung agregasinya sendiri.

Perhatikan perbedaan format wide dan long untuk data nilai:

| Format wide (kurang cocok) | | | |
|---|---|---|---|
| **siswa_id** | **Matematika** | **Informatika** | **B. Indonesia** |
| S001 | 78 | 84 | 80 |

| Format long (disarankan) | | |
|---|---|---|
| **siswa_id** | **mapel** | **nilai** |
| S001 | Matematika | 78 |
| S001 | Informatika | 84 |
| S001 | Bahasa Indonesia | 80 |

Pada format long, `mapel` menjadi satu *dimension* yang bisa difilter dan dikelompokkan. Pada format wide, setiap mapel menjadi kolom terpisah sehingga filter "hanya Matematika" dan perbandingan antarmapel menjadi sulit—apalagi jika mapelnya berjumlah puluhan.

Konektor Google Sheets di Data Studio memiliki aturan teknis yang perlu diketahui:

- **Satu data source terhubung ke satu worksheet/tab.** Jika data ada di dua tab, buat dua data source.
- Opsi **Use first row as headers** memakai baris pertama sebagai nama field.
- Opsi **Include hidden and filtered cells** secara default *ikut menyertakan* sel yang disembunyikan atau difilter. Jangan mengandalkan filter tampilan di Sheets untuk "membuang" data kotor; rapikan tabelnya.
- **Optional Range** (misalnya `A1:Z26`) bisa dipakai jika satu tab memuat lebih dari satu blok data.
- Jika kolom di Sheets berubah setelah data source dibuat, Data Studio perlu diminta **refresh fields** agar kolom baru muncul. Perubahan nilai dan baris baru diperiksa otomatis saat query dijalankan.
- **Data freshness** untuk Google Sheets default-nya **15 menit**, dengan pilihan lain 1, 4, atau 12 jam. Data hasil query disimpan sementara di memori; refresh manual tersedia dengan jeda minimal 1 menit antarklik.

Ingat batas Google Sheets: **20 juta sel atau 100 MB per spreadsheet**. Itu cukup untuk data satu sekolah, tetapi jauh dari skala Big Data.

### 3. Istilah penting di Data Studio

| Istilah | Arti | Contoh di praktik kita |
|---|---|---|
| **Report** | Kanvas laporan | Dashboard Nilai Kelas XII |
| **Page** | Halaman di dalam report | Halaman utama (maksimal 50 grafik per halaman) |
| **Data source** | Koneksi ke data beserta definisi field, tipe, dan agregasinya | Tab `nilai` di Google Sheets |
| **Dimension** (chip hijau) | Kategori atau waktu untuk mengelompokkan data | `kelas`, `mapel`, `tanggal` |
| **Metric** (chip biru) | Angka hasil agregasi | Average `nilai`, Record Count |
| **Aggregation** | Cara metric dihitung | Average, Sum, Count, Count Distinct |
| **Calculated field** | Field baru hasil rumus | `Persentase Tuntas`, `Status Tuntas` |
| **Control** | Pengontrol interaksi pembaca | Drop-down filter mapel dan kelas |
| **Blend** | Gabungan beberapa tabel dalam satu grafik | `siswa` + `kehadiran` (opsional) |
| **Data freshness** | Batas usia cache sebelum data diambil ulang | 15 menit untuk Google Sheets |
| **Data credentials** | Izin akses data source | Owner's, Viewer's, service account |

### 4. Pilih grafik sesuai pertanyaan

Grafik adalah jawaban visual. Karena itu, mulailah dari pertanyaan, baru pilih bentuk grafiknya. Enam pertanyaan dasar yang sering muncul:

1. **Berapa angkanya?** → *scorecard* untuk satu angka kunci (rata-rata, total, persentase).
2. **Naik atau turun?** → grafik garis / *time series* untuk perubahan dari waktu ke waktu.
3. **Siapa lebih tinggi?** → grafik batang untuk membandingkan antarkategori; urutkan dari nilai terbesar.
4. **Seberapa besar bagiannya?** → pie atau donut, dibatasi 4–5 bagian agar terbaca.
5. **Apakah ada hubungan?** → *scatter*; ingat, pola hubungan belum tentu sebab-akibat.
6. **Bagaimana detailnya?** → tabel atau *pivot table* untuk angka presisi dan banyak kolom.

<picture>
  <source srcset="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/pilih-grafik.webp" type="image/webp">
  <img src="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/pilih-grafik.svg" alt="Diagram: enam kartu panduan memilih grafik sesuai pertanyaan—scorecard untuk berapa angkanya, line untuk naik atau turun, bar untuk siapa lebih tinggi, pie/donut untuk seberapa besar bagiannya, scatter untuk hubungan, dan table/pivot untuk detail">
</picture>

*Ilustrasi orisinal: panduan cepat memilih jenis grafik berdasarkan pertanyaan.*

Beberapa aturan praktis yang membedakan grafik yang jujur dari grafik yang menyesatkan:

- Grafik batang dimulai dari **nol**. Memotong sumbu agar perbedaan terlihat lebih dramatis membuat proporsi menjadi bohong.
- Sumbu waktu diurutkan secara kronologis. Di Data Studio, gunakan field `tanggal`, bukan nama asesmen yang urutannya alfabetis.
- Jangan memakai pie chart untuk membandingkan banyak kategori; batang lebih mudah dibaca.
- Beri judul yang menyatakan temuan, misalnya "Matematika terendah: 7,4 poin di bawah Informatika", bukan sekadar "Chart 1".
- Setiap grafik harus menjawab pertanyaan. Tidak perlu menumpuk semua angka hanya karena bisa.

Panduan lebih lengkap bisa dilihat di [Datawrapper: A friendly guide to choosing a chart type](https://blog.datawrapper.de/chart-types-guide/) dan katalog [Financial Times Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary).

### 5. Alur kerja enam langkah

Alur praktik di kelas mengikuti enam langkah. Ulangi langkah 1–5 setiap kali data atau pertanyaan berubah.

<picture>
  <source srcset="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/alur-kerja.webp" type="image/webp">
  <img src="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/alur-kerja.svg" alt="Diagram: enam langkah alur kerja dari pertanyaan ke dashboard—pertanyaan dulu, rapikan data, hubungkan, rancang grafik, uji dan tinjau, lalu bagikan—dengan strip prinsip mulai dari pertanyaan, bukan dari grafik yang bagus">
</picture>

*Ilustrasi orisinal: enam langkah praktik dashboard, dari pertanyaan sampai berbagi laporan.*

1. **Pertanyaan dulu** — tentukan keputusan yang ingin dibantu, misalnya "kelas mana yang perlu didampingi di Matematika?".
2. **Rapikan data** — siapkan satu tabel per tab, format long, header satu baris, tanpa baris Total.
3. **Hubungkan** — buat data source dari Google Sheets, pilih tab, aktifkan header, periksa tipe field.
4. **Rancang grafik** — pilih grafik sesuai pertanyaan dan tambahkan kontrol filter.
5. **Uji dan tinjau** — cocokkan angka dengan data asli, coba semua filter, minta teman membaca tanpa dijelaskan.
6. **Bagikan** — atur akses laporan dan pahami siapa yang bisa melihat data di baliknya.

## Praktik: dashboard nilai sekolah dari data dummy

Praktik ini memakai dua berkas CSV dummy:

- [`data-nilai-sma-dummy.csv`](/files/looker-studio/data-nilai-sma-dummy.csv) — 960 baris nilai.
- [`data-kehadiran-sma-dummy.csv`](/files/looker-studio/data-kehadiran-sma-dummy.csv) — 80 baris kehadiran (satu baris per siswa).

### Data dummy yang dipakai

**Tab `nilai` (960 baris)**

| Kolom | Isi | Contoh | Tipe |
|---|---|---|---|
| `tanggal` | Tanggal asesmen | 2026-08-21 | Date |
| `bulan` | Bulan asesmen | 2026-08 | Text |
| `kelas` | Kode kelas | XII-3 | Text |
| `mapel` | Mata pelajaran | Matematika | Text |
| `asesmen` | Nama asesmen | Sumatif Tengah | Text |
| `siswa_id` | Kode siswa anonim (bukan nama/NISN) | S042 | Text |
| `nilai` | Skor 0–100 | 81 | Number |

**Tab `kehadiran` (80 baris)**

| Kolom | Isi | Contoh | Tipe |
|---|---|---|---|
| `siswa_id` | Kode siswa anonim; sama dengan tab `nilai` | S042 | Text |
| `kelas` | Kode kelas | XII-3 | Text |
| `kehadiran_persen` | Persentase kehadiran 0–100 | 87 | Number |

**Fakta data:** 4 kelas (XII-1 sampai XII-4) × 20 siswa = 80 siswa. Setiap siswa memiliki 3 mapel × 4 asesmen = 12 nilai, sehingga totalnya 80 × 12 = 960 baris. Keempat asesmen berlangsung pada 21 Agustus, 18 September, 16 Oktober, dan 20 November 2026. Nilai berkisar 46–100 dengan rata-rata 78,62. Semua data dihasilkan secara sintetis dengan pola yang sengaja dibuat untuk pembelajaran; data ini bukan data siswa nyata.

### Langkah 1 — Impor dan rapikan data di Google Sheets

1. Buka [sheets.google.com](https://sheets.google.com), buat spreadsheet baru, dan beri nama misalnya **Dashboard Nilai XII**.
2. Impor kedua CSV sebagai dua tab terpisah: beri nama tab `nilai` dan `kehadiran`. Pastikan baris pertama menjadi header.
3. Periksa tab `nilai`: seharusnya ada 7 kolom (A–G) dan 960 baris data di baris 2–961.
4. Format kolom `tanggal` sebagai Date (Format → Number → Date) dan `nilai` sebagai Number. Pastikan `siswa_id` tetap Text (kode seperti `S042`).
5. Jangan menambahkan baris Total, merged cell, atau catatan di dalam area tabel. Jika perlu rekap, buat tab baru bernama `rekap`.

### Langkah 2 — Eksplorasi cepat dengan rumus Google Sheets

Sebelum menghubungkan data ke Data Studio, validasi dulu isi data dengan rumus. Buat tab `rekap`, lalu coba rumus berikut (contoh memakai pemisah koma dan data di `nilai!A1:G961`; sesuaikan pemisah argumen jika lokal spreadsheet-mu berbeda).

| Pertanyaan | Contoh rumus | Hasil pada data dummy |
|---|---|---|
| Berapa banyak nilai? | `=COUNT(nilai!G2:G961)` | 960 |
| Berapa rata-rata seluruh nilai? | `=AVERAGE(nilai!G2:G961)` | 78,62 |
| Berapa nilai yang ≥ 75? | `=COUNTIF(nilai!G2:G961, ">=75")` | 642 |
| Berapa proporsinya? | `=COUNTIF(nilai!G2:G961, ">=75") / COUNT(nilai!G2:G961)` | 66,875% ≈ 66,9% |
| Berapa rata-rata Matematika? | `=AVERAGEIF(nilai!D2:D961, "Matematika", nilai!G2:G961)` | 74,68 |
| Berapa rata-rata Sumatif Akhir? | `=AVERAGEIF(nilai!E2:E961, "Sumatif Akhir", nilai!G2:G961)` | 81,40 |
| Bagaimana rekap per mapel? | `=QUERY(nilai!A1:G961, "select D, avg(G) group by D order by avg(G) desc label avg(G) 'Rata-rata'", 1)` | Informatika 82,12; Bahasa Indonesia 79,07; Matematika 74,68 |

Rumus `QUERY` di Google Sheets menjalankan bahasa kueri Google Visualization API Query Language pada data. Kolom D adalah `mapel` dan kolom G adalah `nilai`; angka `1` di akhir menunjukkan satu baris header. Jika rumus menghasilkan error, periksa nama tab, rentang, dan tanda kutip.

**Dua hal yang perlu dicatat dari eksplorasi ini:**

- **Satuan analisis.** Angka 66,9% adalah proporsi **baris nilai** yang ≥ 75 (642 dari 960). Jika dihitung per siswa—rata-rata 12 nilainya ≥ 75—hasilnya **56 dari 80 siswa = 70,0%**. Keduanya benar, tetapi menjawab pertanyaan berbeda. Sebutkan selalu satuan analisisnya.
- **Rata-rata menipu jika salah agregasi.** Jika `nilai` dijumlahkan (Sum), hasilnya 75.479—angka yang tidak bermakna sebagai "nilai". Di dashboard nanti, pastikan `nilai` memakai agregasi **Average**, bukan Sum.

### Langkah 3 — Hubungkan Google Sheets sebagai data source

1. Buka [datastudio.google.com](https://datastudio.google.com) dengan akun Google sekolah atau pribadimu.
2. Klik **Create** → **Data source**, lalu pilih konektor **Google Sheets**.
3. Pilih spreadsheet **Dashboard Nilai XII** dan worksheet **`nilai`**.
4. Centang **Use first row as headers**. Biarkan **Optional Range** kosong jika satu tab hanya memuat satu tabel. Perhatikan bahwa **Include hidden and filtered cells** aktif secara default.
5. Klik **CONNECT**. Periksa panel *fields*: `tanggal` seharusnya terbaca sebagai Date, `nilai` sebagai Number (default aggregation Sum), dan `siswa_id` sebagai Text.
6. Catat pengaturan **Data credentials** (default *Owner's credentials*) dan **Data freshness** (default Google Sheets: **15 minutes**).
7. Klik **CREATE REPORT** atau **ADD TO REPORT**.

![Screenshot panel Fields pada data source Google Sheets di Data Studio: field kalkulasi, date, number, text, Record Count, Data credentials Owner, dan Data freshness 15 minutes](/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/screenshot-fields-panel.webp)

*Tangkapan layar: panel Fields pada data source Google Sheets, termasuk Data credentials dan Data freshness. Sumber: [Google Cloud – Data Studio: Connect to Google Sheets](https://docs.cloud.google.com/data-studio/connect-to-google-sheets) (gambar `data-source-fields-panel-sheets.png`), © Google, lisensi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), diakses 2026-12-24. Tampilan produk dapat berubah.*

Jika kamu membuat laporan lebih dulu (Create → Report), data ditambahkan melalui tombol **Add data** di bilah alat. Dialog yang muncul punya dua tab: **Connect to data** untuk membuat data source baru dan **My data sources** untuk memakai data source yang sudah ada.

![Screenshot dialog Add data to report di Data Studio dengan tab Connect to data dan My data sources, menampilkan daftar data source contoh Google Analytics, AdWords, YouTube, dan Rio Olympics](/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/screenshot-add-data.webp)

*Tangkapan layar: dialog "Add data to report" dengan tab My data sources. Sumber: [Google Cloud – Data Studio: Quick start guide](https://docs.cloud.google.com/data-studio/quick-start-guide) (gambar `add-data-to-report.png`), © Google, lisensi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), diakses 2026-12-24. Tampilan produk dapat berubah.*

**Tentang data credentials:** pilihan *Owner's credentials* membuat penonton laporan bisa melihat data yang dilayani data source tanpa harus punya akses ke spreadsheet-mu. Ini praktis, tetapi berarti kamu harus percaya kepada siapa pun yang kamu beri akses laporan. Alternatifnya, *Viewer's credentials* mewajibkan penonton punya akses sendiri ke dataset, atau *service account credentials* untuk akun layanan.

### Langkah 4 — Rancang halaman laporan

Buat satu halaman laporan berjudul **"Dashboard Nilai Kelas XII — data dummy"**. Tambahkan komponen minimal berikut. Di panel *Properties*, tentukan **Dimension** (kategori/waktu) dan **Metric** (angka hasil agregasi).

| Komponen | Jenis grafik | Dimension | Metric | Hasil di data dummy |
|---|---|---|---|---|
| Rata-rata nilai | Scorecard | — | Average `nilai` | 78,6 |
| Proporsi tuntas | Scorecard | — | `Persentase Tuntas` (Langkah 5) | 66,9% |
| Jumlah siswa | Scorecard | — | `COUNT_DISTINCT(siswa_id)` | 80 |
| Jumlah data nilai | Scorecard | — | Record Count | 960 |
| Rata-rata per mapel | Bar chart | `mapel` | Average `nilai` | Informatika 82,1; B. Indonesia 79,1; Matematika 74,7 |
| Tren rata-rata | Line chart | `tanggal` | Average `nilai` | 76,0 → 78,1 → 79,0 → 81,4 |
| Rekap per kelas | Table | `kelas` | Average `nilai`; `Persentase Tuntas` | XII-1 80,4 / 75,8%; XII-2 79,2 / 72,9%; XII-3 75,4 / 51,7%; XII-4 79,5 / 67,1% |
| Filter mapel | Drop-down control | Control field: `mapel` | — | Semua angka mengikuti pilihan |
| Filter kelas (opsional) | Drop-down control | Control field: `kelas` | — | Semua angka mengikuti pilihan |

**Tips membangun grafik:**

- Untuk `nilai`, ubah agregasi menjadi **Average**. Jika kamu membiarkan default Sum, scorecard "rata-rata" akan menampilkan jumlah seluruh nilai.
- Untuk metrik jumlah siswa, buat calculated field bernama **Jumlah Siswa** berisi `COUNT_DISTINCT(siswa_id)`. Fungsi ini menghitung kode siswa unik, bukan banyaknya baris.
- Grafik tren memakai `tanggal` sebagai dimension. Jika memakai `asesmen`, urutan alfabetisnya adalah Formatif 1, Formatif 2, Sumatif Akhir, Sumatif Tengah—salah secara kronologis.
- Pada grafik batang, urutkan dari terbesar ke terkecil dan mulai sumbu nilai dari 0.
- Kontrol filter (drop-down atau fixed-size list) memfilter **tampilan** yang dilihat pembaca. Jika ingin menyaring data sebelum dilihat pembaca, gunakan *filter property*, bukan kontrol.
- Data Studio membatasi **50 grafik per halaman**. Pilih grafik yang benar-benar menjawab pertanyaan; jangan menumpuk semua angka.
- Ingin menambahkan kehadiran? Buat data source kedua dari tab `kehadiran`, lalu tampilkan Average `kehadiran_persen` (83,7) sebagai scorecard tambahan.

<picture>
  <source srcset="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/anatomi-dashboard.webp" type="image/webp">
  <img src="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/anatomi-dashboard.svg" alt="Mock dashboard nilai kelas XII dengan kontrol filter, scorecard, grafik batang rata-rata per mapel, grafik garis tren empat asesmen, dan tabel rata-rata serta persentase tuntas per kelas, disertai anotasi bernomor 1–5">
</picture>

*Ilustrasi orisinal: anatomi dashboard nilai yang dibangun dari data dummy. Semua angka dihitung dari `data-nilai-sma-dummy.csv` dan `data-kehadiran-sma-dummy.csv`; tampilan ini ilustrasi, bukan tangkapan layar produk.*

### Langkah 5 — Calculated field untuk ketuntasan

Kita ingin tahu berapa banyak nilai yang mencapai batas ketuntasan 75 dan berapa proporsinya. Keduanya bisa dibuat sebagai *calculated field* di data source.

Buka data source `nilai` melalui **Resource → Manage added data sources → Edit**, lalu klik **Add a field**.

1. **Status Tuntas** — tipe teks/dimensi:

   ```text
   CASE WHEN nilai >= 75 THEN "Tuntas" ELSE "Belum tuntas" END
   ```

2. **Persentase Tuntas** — tipe angka/metrik, format persen dengan 1 desimal:

   ```text
   SUM(CASE WHEN nilai >= 75 THEN 1 ELSE 0 END) / COUNT(nilai)
   ```

Tambahkan **Persentase Tuntas** ke scorecard dan tabel. Dengan filter "Semua mapel", hasilnya harus **66,9%** (642 dari 960). Cek juga saat filter diubah: Matematika 53,1%, Informatika 79,4%, dan Bahasa Indonesia 68,1%.

Jika rumus `Persentase Tuntas` tidak diterima di akunmu, gunakan `Status Tuntas` sebagai dimension dalam tabel atau pivot bersama `Record Count`, lalu hitung proporsinya dari situ. Catat perbedaan cara dan hasilnya.

**Batas dengan data blend:** calculated field yang dibuat di data source **tidak dapat** langsung dipakai pada data hasil *blend*. Untuk data blend, buat calculated field di tingkat grafik (*chart-specific calculated field*) atau siapkan field tersebut di sumber data sebelum digabungkan.

### Langkah 6 (opsional) — Blend data nilai dan kehadiran

Untuk membandingkan kehadiran dan rata-rata nilai dalam satu grafik, kita perlu menggabungkan dua data source. Fitur **blend** di Data Studio bisa menggabungkan hingga **lima tabel** dengan operator join (inner, left outer, right outer, full outer, cross) atau union. Blend selalu tertanam di laporan, mewarisi pengaturan *data freshness* dan *credentials* dari data source asalnya, dan memakai *refresh time* paling cepat di antara sumbernya.

![Screenshot editor blend di Data Studio dengan tiga tabel (Grades, Students, Classes), kondisi merge, panel Included dimensions and metrics, dan tombol Save, dengan anotasi nomor 1–7](/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/screenshot-blend.webp)

*Tangkapan layar: editor blend dengan tiga tabel contoh (Grades, Students, Classes). Angka 1 menandai tabel, 2 kondisi merge, 3 tombol menambah tabel, 4 nama data source, 5 dimension dan metric yang disertakan, 6 tombol menambah field, dan 7 tombol Save. Sumber: [Google Cloud – Data Studio: How blends work](https://docs.cloud.google.com/data-studio/how-blends-work) (gambar `blend-ui-map.png`), © Google, lisensi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), diakses 2026-12-24. Tampilan produk dapat berubah.*

**Penting—jangan langsung menggabungkan tabel 960 baris dengan tabel 80 baris.** Jika tab `nilai` (12 baris per siswa) di-join ke `kehadiran` (1 baris per siswa) hanya dengan `siswa_id`, setiap nilai kehadiran akan berulang 12 kali. Hitungan jumlah siswa dan rata-rata bisa bias.

Langkah yang aman:

1. Di Google Sheets, buat tab bantu `siswa` berisi satu baris per siswa: `siswa_id`, `kelas`, `rata_rata`. Hitung `rata_rata` dengan `=AVERAGEIF(nilai!F2:F961, A2, nilai!G2:G961)` (kolom A tab `siswa` berisi `siswa_id`) lalu salin rumus ke 80 baris. Tambahkan `kehadiran_persen` dengan `VLOOKUP` atau `XLOOKUP` dari tab `kehadiran`.
2. Buat data source dari tab `siswa` tersebut.
3. Buat blend `siswa` (tabel kiri) dan `kehadiran` (tabel kanan) dengan kondisi merge `siswa_id` = `siswa_id` dan operator **Left outer join**.
4. Buat grafik scatter dengan dimension `siswa_id`, metric `rata_rata` dan `kehadiran_persen` (atau tampilkan ringkasannya).

Karena calculated field data source tidak bisa dipakai di data blend, hitung field tambahan di tingkat grafik bila diperlukan.

## Membaca dashboard: dari angka ke keputusan

Dashboard yang sudah jadi belum otomatis menjadi wawasan. Lihat foto berikut: layar menampilkan puluhan angka dan beberapa grafik sekaligus, tetapi nilai sebuah dashboard tetap ditentukan oleh pertanyaan yang diajukan dan cara kita membaca angkanya.

![Foto seorang pegawai memeriksa dashboard analitik e-commerce di layar laptop; bilah alamat menampilkan datastudio.google.com dan dashboard contoh berisi metrik penjualan, sumber trafik, dan iklan Google Ads](/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/foto-dashboard.webp)

*Foto: "Interpreting Ecommerce Website Analytics" oleh Zuko.io Images, sumber [Flickr](https://www.flickr.com/photos/196637446@N07/52474344349/) / [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Interpreting_Ecommerce_Website_Analytics.jpg), lisensi [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), diakses 2026-12-24. Foto menampilkan dashboard contoh komersial di Data Studio dengan tampilan versi lama; tampilan produk dapat berbeda dari versi saat ini.*

Video demo berikut menunjukkan bagaimana satu kontrol filter—pilihan mapel—mengubah scorecard dan grafik batang di seluruh halaman. Perhatikan bahwa filter hanya mengubah query yang dikirim ke data source, bukan isi Google Sheets.

<video controls muted loop playsinline preload="metadata" poster="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/demo-filter-poster.webp" style="width:100%; max-width:720px; display:block; border-radius:12px; margin:0 auto;">
  <source src="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/demo-filter.mp4" type="video/mp4">
  Browser kamu tidak mendukung pemutar video HTML5. <a href="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/demo-filter.mp4">Unduh video demo</a>.
</video>

*Video demo (animasi orisinal, tanpa suara): filter mapel mengubah rata-rata, persentase tuntas, jumlah baris, dan grafik batang per kelas. Semua angka dihitung dari `data-nilai-sma-dummy.csv`; garis putus-putus adalah batas ketuntasan 75.*

### Temuan dari data dummy

1. **Gambaran umum.** Rata-rata seluruh 960 nilai adalah **78,6**, dengan **66,9%** baris nilai ≥ 75 (642 dari 960). Jika dihitung per siswa, **56 dari 80 siswa (70,0%)** memiliki rata-rata ≥ 75. Angka 66,9% dan 70,0% mengukur hal berbeda: yang pertama adalah baris nilai, yang kedua adalah siswa.
2. **Matematika paling rendah.** Rata-rata Matematika **74,7** dengan hanya **53,1%** nilai tuntas. Sebagai pembanding, Informatika **82,1** dengan 79,4% tuntas, dan Bahasa Indonesia **79,1** dengan 68,1% tuntas. Selisih Informatika–Matematika mencapai **7,4 poin**.
3. **Sel terendah ada di XII-3 Matematika.** Rata-rata kelas itu **69,3**, dengan hanya **20 dari 80 nilai (25,0%)** mencapai ≥ 75. Padahal rata-rata XII-3 secara keseluruhan 75,4, dan kelas lain di Matematika berada di 75,2–78,3. Di ujung sebaliknya, sel tertinggi adalah **XII-4 Informatika** dengan rata-rata **83,3** (76,25% tuntas).
4. **Tren empat asesmen naik.** Rata-rata naik dari **76,0** (Formatif 1) → 78,1 (Formatif 2) → 79,0 (Sumatif Tengah) → **81,4** (Sumatif Akhir), selisih **+5,42 poin**. Ketiga mapel ikut naik: Informatika +6,25; Matematika +4,68; Bahasa Indonesia +5,35. Namun kenaikan ini belum otomatis membuktikan siswa "menjadi lebih pintar": soal Sumatif Akhir bisa lebih mudah, materi berbeda, atau ada efek latihan berulang.
5. **Kehadiran dan nilai.** Rata-rata kehadiran 80 siswa adalah **83,7%** (rentang 68–96). Korelasi Pearson antara kehadiran dan rata-rata per siswa sekitar **r = 0,63** (0,629). Jika dihitung langsung dari 960 baris nilai (setiap baris dipasangkan dengan kehadiran siswanya), korelasinya sekitar **r = 0,49** (0,494). Perbedaan ini terjadi karena rata-rata per siswa menekan variasi antarmapel/asesmen di dalam diri siswa. Pada data dummy ini hubungan tersebut memang sengaja dibangun oleh pembuat data—dan **korelasi tetap bukan sebab-akibat**.

### Dari temuan ke tindakan

| Temuan | Interpretasi | Tindak lanjut yang masuk akal | Yang belum bisa disimpulkan |
|---|---|---|---|
| Matematika 74,7; 53,1% tuntas | Matematika tertinggal 7,4 poin dari Informatika | Analisis butir soal, latihan bertahap, tutor sebaya, review formatif rutin | Apakah penyebabnya materi, cara mengajar, atau komposisi siswa |
| XII-3 Matematika 69,3; 25,0% tuntas | Satu sel kelas × mapel jauh tertinggal | Pendampingan terarah untuk XII-3 Matematika; bandingkan dengan XII-1 (78,3) | Profil siswa penyebab—data dummy tidak merepresentasikan individu |
| Tren 76,0 → 81,4 (+5,42) | Nilai meningkat dari Formatif 1 ke Sumatif Akhir | Pertahankan pembelajaran dan pantau tren berikutnya | Bukan bukti kausal pembelajaran; soal dan materi dapat berbeda |
| Kehadiran vs nilai r ≈ 0,63 | Hubungan positif pada data dummy | Gunakan sebagai pertanyaan untuk penyelidikan, bukan vonis | Sebab-akibat; faktor lain seperti motivasi dan dukungan belajar |

**Contoh rekomendasi:** fokuskan pendampingan pada Matematika, terutama XII-3, dengan tutor sebaya dan latihan bertahap; telusuri praktik pembelajaran Informatika yang hasilnya lebih baik untuk diadaptasi; jadwalkan review formatif rutin dan pantau tren setelah tindakan. Jangan memberi label permanen kepada siswa mana pun hanya dari satu dashboard.

## Kesalahan umum

| Kesalahan | Akibat | Perbaikan |
|---|---|---|
| Membiarkan agregasi `nilai` = Sum | Scorecard rata-rata menampilkan 75.479 | Ubah agregasi menjadi Average (atau ubah default di data source) |
| Memakai `asesmen` untuk sumbu tren | Urutan menjadi Formatif 1, Formatif 2, Sumatif Akhir, Sumatif Tengah | Gunakan `tanggal` sebagai dimension |
| Mengira 66,9% adalah siswa tuntas | Salah menafsirkan unit analisis | 66,9% adalah baris nilai; per siswa 56/80 = 70,0% |
| Menyertakan baris Total di tabel sumber | Angka berlipat karena Total ikut dijumlahkan | Hapus baris Total; biarkan Data Studio melakukan agregasi |
| Satu tab berisi dua tabel, header dua baris, atau merged cell | Field dan baris terbaca salah | Satu tabel per tab, header satu baris, tanpa merged cell |
| Menambah kolom di Sheets tetapi field tidak muncul | Data source belum diperbarui | Klik refresh fields pada data source |
| Mengira filter mengubah isi Google Sheets | Salah paham alur data | Filter hanya mengubah query dan tampilan; data sumber tetap |
| Menyembunyikan baris di Sheets untuk membuang data | Opsi Include hidden and filtered cells aktif secara default | Rapikan tabel sumber; pahami opsi konektor |
| Membagikan laporan dengan Owner's credentials ke publik | Siapa pun yang memiliki tautan bisa melihat data | Batasi akses; pahami data credentials |
| Sumbu batang dipotong atau pie berisi 12 bagian | Grafik menyesatkan atau sulit dibaca | Mulai sumbu dari 0, urutkan batang, batasi 4–5 bagian pie |
| Menyimpulkan sebab-akibat dari korelasi | Keputusan salah | Pertimbangkan faktor ketiga dan desain data |
| Menganggap Data Studio sebagai pengolah Big Data | Data TB–PB tidak tertangani | Olah di BigQuery (atau sistem Big Data lain), lalu tampilkan |
| Menaruh nama atau NISN siswa di dashboard praktik | Risiko privasi dan pelanggaran data pribadi | Gunakan data dummy atau agregat/anonim |

## Etika, privasi, dan keamanan data

Mengolah data sekolah berarti mungkin menyentuh **data pribadi**. Undang-Undang No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) mengatur pemrosesan data pribadi, termasuk kewajiban memakai data sesuai tujuan, membatasi pengumpulan, dan menjaga keamanannya. Beberapa prinsip praktis untuk praktik dashboard:

- **Pakai data dummy atau agregat.** Nama, NISN, nilai individu, kehadiran per tanggal, foto, dan kondisi kesehatan siswa tidak boleh dimasukkan ke dashboard latihan atau dibagikan lewat tautan publik.
- **Minimalkan data.** Ambil hanya kolom yang diperlukan untuk pertanyaan. Gunakan kode anonim (seperti `S042`) jika identitas tidak dibutuhkan.
- **Minta izin dan ikuti kebijakan sekolah.** Data nyata hanya boleh diakses pihak berwenang (guru, wali kelas, kepala sekolah) sesuai prosedur sekolah.
- **Pahami model berbagi di Data Studio.** Membagikan *report* berbeda dari membagikan *data source* yang dapat dipakai ulang (*reusable*). Data source yang dibuat di dalam laporan bersifat *embedded* dan ikut tersalin saat laporan disalin. Dengan *Owner's credentials*, penonton laporan bisa melihat data sumber tanpa akses langsung ke spreadsheet—jadi bagikan laporan hanya kepada orang yang tepercaya.
- **Hati-hati dengan link sharing.** Opsi berbagi tautan dapat membuat siapa pun yang memiliki tautan bisa melihat laporan. Untuk data nyata, batasi akses ke kelompok tertentu.
- **PDF adalah snapshot.** Melalui **Share → Download**, laporan bisa diekspor menjadi PDF untuk arsip atau dicetak. File PDF tidak interaktif dan tetap harus disimpan aman.
- **Hapus data latihan** setelah selesai dan jangan mengunggah data siswa ke layanan pihak ketiga tanpa persetujuan sekolah.

Data dalam artikel ini—960 nilai, 80 siswa, dan data kehadiran—seluruhnya **dummy dan sintetis**. Tidak ada siswa nyata yang direpresentasikan.

## Video lanjutan

Ingin melihat Data Studio langsung dari tim Google dan komunitas? Tiga video resmi berikut berbahasa Inggris, sedangkan video terakhir dari kanal komunitas berbahasa Indonesia.

[Visualize data with Looker Studio](https://www.youtube.com/watch?v=roD6IiEhA9c)

*Video resmi Google Cloud Tech (4:24, 10 Oktober 2024, bahasa Inggris) via YouTube; diakses 2026-12-24. Tampilan antarmuka dapat berbeda dari Data Studio saat ini.*

[Looker Studio in a minute](https://www.youtube.com/watch?v=ZBoFvaWr-Dk)

*Video resmi Google Cloud Tech (1:48, 5 April 2021, bahasa Inggris) via YouTube; diakses 2026-12-24. Memberi gambaran singkat alur membuat laporan.*

[Calculated Fields in Data Studio](https://www.youtube.com/watch?v=suAa8QtPBJY)

*Video kanal Google Analytics (4:49, 19 Januari 2019, bahasa Inggris) via YouTube; diakses 2026-12-24. Konsep calculated field tetap relevan, tetapi tampilan antarmuka berasal dari versi lama.*

[Tutorial: Visualisasi Data dari Google Spreadsheet ke Looker Studio (untuk pemula)](https://www.youtube.com/watch?v=zOm-I0IrfrA)

*Video kanal komunitas pihak ketiga Sahabat Pembatik DIY (12:36, 11 Mei 2026, bahasa Indonesia) via YouTube; diakses 2026-12-24. Bukan kanal resmi Google; gunakan sebagai pembanding dan cocokkan langkahnya dengan dokumentasi resmi.*

## Unduhan dan lembar kerja

Semua berkas praktik tersedia untuk diunduh:

- [data-nilai-sma-dummy.csv](/files/looker-studio/data-nilai-sma-dummy.csv) — 960 baris nilai (80 siswa × 3 mapel × 4 asesmen).
- [data-kehadiran-sma-dummy.csv](/files/looker-studio/data-kehadiran-sma-dummy.csv) — 80 baris kehadiran.
- [Lembar kerja siswa — Bahasa Indonesia](/files/looker-studio/lembar-kerja-dashboard-sekolah-id.md) — kegiatan 1–6, tabel pengamatan filter, rubrik singkat, dan daftar periksa.
- [Student worksheet — English](/files/looker-studio/school-dashboard-worksheet-en.md) — versi bahasa Inggris dari lembar kerja siswa.
- [Kunci guru — Bahasa Indonesia](/files/looker-studio/kunci-guru-dashboard-sekolah-id.md) — kunci jawaban, rencana pembelajaran 3 JP, rubrik lengkap, miskonsepsi, dan diferensiasi. Untuk guru; sebaiknya tidak dibagikan ke siswa sebelum eksplorasi selesai.

## Latihan dan refleksi

1. Jelaskan dengan bahasa sendiri perbedaan peran Google Sheets, Data Studio, dan BigQuery. Kapan masing-masing alat dipakai?
2. Ubah agregasi `nilai` dari Average ke Sum, lalu bandingkan dengan hasil Average. Mengapa Sum tidak bermakna untuk data nilai?
3. Tambahkan filter kelas. Catat rata-rata dan persentase tuntas setiap kelas. Kelas mana yang paling perlu pendampingan? Sebutkan dua angka pendukung.
4. Mengapa grafik tren harus memakai `tanggal`, bukan `asesmen`? Tuliskan urutan alfabetis yang salah dan tunjukkan urutan yang benar.
5. Buat calculated field `Status Tuntas`. Hitung banyaknya nilai "Tuntas" dan "Belum tuntas" dengan tabel/pivot. Apakah hasilnya 642 dan 318?
6. **Tantangan:** buat tab `siswa` berisi satu baris per siswa dengan rata-rata nilai dan kehadiran. Hitung `=CORREL(...)` antara keduanya, lalu bandingkan dengan korelasi dari 960 baris mentah. Mengapa hasilnya berbeda? Mengapa keduanya bukan bukti sebab-akibat?
7. **Etika:** temanmu menempelkan tautan dashboard berisi nama dan nilai siswa nyata ke grup kelas. Apa risikonya, dan langkah apa yang harus segera dilakukan?

## Ringkasan

- Visualisasi adalah tahap akhir alur Big Data yang membuat hasil analisis bisa dibaca; alat visualisasi **bukan pengganti** pemrosesan Big Data.
- Google Sheets cocok untuk data kecil–menengah (maksimal 20 juta sel atau 100 MB), Data Studio untuk lapisan visualisasi, dan BigQuery untuk skala Big Data.
- Sejak April 2026 produk yang dulu bernama Looker Studio kembali bernama **Data Studio**, dengan edisi gratis dan Data Studio Pro.
- Data yang rapi di Sheets—satu tabel per tab, header satu baris, format long, tanpa baris Total—membuat dashboard lebih cepat dibuat dan lebih sulit salah.
- Satu data source menghubungkan satu tab; data freshness default 15 menit; data credentials menentukan siapa yang bisa mengakses data.
- Pilih grafik sesuai pertanyaan, gunakan `tanggal` untuk tren, dan selalu periksa satuan analisis serta agregasi.
- Korelasi bukan sebab-akibat; dashboard membantu menemukan pertanyaan dan mengambil keputusan, bukan menggantikan penalaran manusia.
- Data siswa adalah data pribadi: gunakan data dummy atau agregat, batasi akses, dan ikuti UU PDP serta kebijakan sekolah.

> **Catatan untuk guru (Perlu verifikasi):** halaman resmi Kemendikdasmen tidak dapat diakses saat artikel ini disusun pada 2026-12-24, sehingga rincian bab dan halaman buku teks belum diverifikasi. Kaitkan praktik ini dengan elemen Analisis Data (AD) dan periksa capaian resmi pada buku Informatika SMA Kelas XII terbitan Kemendikdasmen. Lembar kerja dan kunci guru tersedia di bagian unduhan.
