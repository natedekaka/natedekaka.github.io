# Kunci Guru: Dashboard Nilai Sekolah dengan Google Sheets & Data Studio

**Untuk:** guru Informatika SMA · **Kelas:** XII · **Elemen:** Analisis Data (AD)
**Pendamping artikel:** *Big Data & Visualisasi Data dengan Looker Studio / Google Sheets*
**Data:** `data-nilai-sma-dummy.csv` dan `data-kehadiran-sma-dummy.csv` (dummy, 80 siswa, 4 kelas, 3 mapel, 4 asesmen)

> **Catatan untuk guru:** seluruh angka dihitung dari berkas CSV dummy di folder `/files/looker-studio/`. Jangan menukar data dummy dengan data siswa nyata. Kunci ini sebaiknya tidak dibagikan ke siswa sebelum mereka menyelesaikan eksplorasi.

## 1. Ringkasan angka kunci

| Ukuran | Nilai |
|---|---|
| Jumlah baris nilai | 960 (80 siswa × 3 mapel × 4 asesmen) |
| Rata-rata seluruh nilai | 78,624 → **78,6** |
| Nilai ≥ 75 (baris) | 642 dari 960 → **66,875% ≈ 66,9%** |
| Siswa dengan rata-rata ≥ 75 | 56 dari 80 → **70,0%** |
| Rata-rata Informatika | 82,1219 → **82,1** (254/320 = 79,4% tuntas) |
| Rata-rata Bahasa Indonesia | 79,0687 → **79,1** (218/320 = 68,1% tuntas) |
| Rata-rata Matematika | 74,6813 → **74,7** (170/320 = 53,1% tuntas) |
| Rata-rata Formatif 1 | 75,9792 → **76,0** (136/240 = 56,7% tuntas) |
| Rata-rata Formatif 2 | 78,125 → **78,1** (157/240 = 65,4% tuntas) |
| Rata-rata Sumatif Tengah | 78,9875 → **79,0** (163/240 = 67,9% tuntas) |
| Rata-rata Sumatif Akhir | 81,4042 → **81,4** (186/240 = 77,5% tuntas) |
| Rata-rata kehadiran | 83,72 → **83,7** (rentang 68–96) |
| Sel terendah | **XII-3 Matematika**: rata-rata 69,275 → **69,3**; 20/80 = **25,0%** tuntas |
| Sel tertinggi | **XII-4 Informatika**: rata-rata 83,2625 → **83,3**; 61/80 = 76,25% tuntas |

## 2. Rencana pembelajaran 3 JP (135 menit)

| Waktu | Tahap | Kegiatan | Catatan guru |
|---|---|---|---|
| 5' | Apersepsi | Sambungkan dengan artikel *Mengenal Big Data*. Tanya: "Apakah nilai satu sekolah termasuk Big Data?" | Arahkan: data kecil–menengah cukup di Sheets; BigQuery untuk skala besar. |
| 10' | Orientasi | Jelaskan tujuan, alur 6 langkah, aturan data dummy, pembagian kelompok dan berkas. | Tunjukkan video demo filter dan anatomi dashboard. |
| 25' | Kegiatan 1 | Impor CSV, buat tab `nilai` + `kehadiran`, kerjakan rumus `COUNT`, `AVERAGE`, `COUNTIF`, `AVERAGEIF`, `QUERY`. | Keliling; cek pemisah argumen sesuai lokal spreadsheet. |
| 15' | Kegiatan 2 | Buat data source Google Sheets di Data Studio, catat fields, credentials, freshness. | Tekankan 1 data source = 1 tab dan header satu baris. |
| 35' | Kegiatan 3–4 | Bangun scorecard, grafik batang, grafik garis, tabel, kontrol filter, lalu calculated field. | Pastikan grafik tren memakai `tanggal`. |
| 20' | Kegiatan 5 | Uji tiap filter, isi tabel pengamatan, jawab pertanyaan pengamatan. | Bandingkan hasil antarkelompok; bahas perbedaan pembulatan. |
| 15' | Kegiatan 6 | Tulis temuan, rekomendasi, keterbatasan; presentasi kilat 1–2 kelompok. | Minta setiap klaim disertai angka. |
| 10' | Refleksi & penilaian | Refleksi tertulis, serahkan tautan laporan/PDF dan lembar kerja. | Gunakan rubrik bagian 8. |

## 3. Kunci Kegiatan 1 — Eksplorasi di Google Sheets

| No | Yang dicari | Hasil |
|---|---|---|
| 1 | Banyak data nilai | 960 |
| 2 | Rata-rata seluruh nilai | 78,624 (tampil 78,62 atau 78,6) |
| 3 | Banyak nilai ≥ 75 | 642 |
| 4 | Proporsi nilai ≥ 75 | 0,66875 = 66,875% ≈ 66,9% |
| 5 | Rata-rata Matematika | 74,68125 ≈ 74,68 |
| 6 | Rata-rata Sumatif Akhir | 81,40417 ≈ 81,40 |
| 7 | QUERY rata-rata per mapel (urut menurun) | Informatika 82,12; Bahasa Indonesia 79,07; Matematika 74,68 |

**Jawaban pertanyaan:**

1. Ada 960 baris karena satu baris = satu nilai seorang siswa pada satu mapel dan satu asesmen: 80 siswa × 3 mapel × 4 asesmen = 960. Delapan puluh adalah jumlah siswa, bukan jumlah baris.
2. Angka 66,9% adalah proporsi **baris nilai** yang ≥ 75 (642/960). Jika dihitung per siswa (rata-rata 12 nilai tiap siswa ≥ 75), hasilnya 56/80 = 70,0%. Keduanya sah, tetapi menjawab pertanyaan berbeda; selalu sebutkan unit analisisnya.

> **Catatan QUERY:** jika rumus error, periksa nama tab (`nilai`), rentang `A1:G961`, dan penulisan tanda kutip. Kolom D = `mapel`, kolom G = `nilai`. `QUERY` menjalankan bahasa kueri Google Visualization API pada data.

## 4. Kunci Kegiatan 2 — Data source

| Field | Tipe terdeteksi | Default aggregation | Catatan |
|---|---|---|---|
| `tanggal` | Date (YYYYMMDD) | None | Pastikan dikenali sebagai tanggal, bukan teks. |
| `bulan` | Text | None | Bisa juga dijadikan Date/bulan bila perlu. |
| `kelas` | Text | None | Dimension. |
| `mapel` | Text | None | Dimension; dipakai untuk kontrol filter. |
| `asesmen` | Text | None | Urutan alfabetis tidak kronologis; untuk tren gunakan `tanggal`. |
| `siswa_id` | Text | None | Identifier anonim; jangan dijadikan metric angka. |
| `nilai` | Number | Sum | Ubah ke Average di grafik atau ubah default aggregation menjadi Average. |

- **Data credentials:** default *Owner's credentials* (kredensial pemilik data source). Untuk berbagi laporan tanpa memberi akses ke spreadsheet, opsi ini lazim dipakai, tetapi hanya boleh dibagikan ke orang yang tepercaya. Alternatif: *Viewer's credentials* (penerima harus punya akses ke dataset) atau *service account credentials*.
- **Data freshness:** default Google Sheets **15 menit**; opsi 1, 4, atau 12 jam. Refresh manual dapat dilakukan editor; ada jeda minimum 1 menit antarmanual refresh.
- **Jika kolom berubah:** Data Studio memeriksa nilai/baris baru otomatis saat query dijalankan, tetapi kolom baru tidak muncul sampai **refresh fields** pada data source dilakukan.

## 5. Kunci Kegiatan 3 — Membangun laporan

- **Dimension** adalah kategori atau sumbu (mis. `mapel`, `kelas`, `tanggal`); **metric** adalah angka hasil agregasi (mis. Average `nilai`, Record Count, `COUNT_DISTINCT(siswa_id)`).
- **Jumlah siswa** memakai `COUNT_DISTINCT(siswa_id)` = 80 (bukan Count baris, yang menghasilkan 960).
- **Grafik tren** sebaiknya memakai `tanggal` sebagai dimension dan Average `nilai` sebagai metric. Jika memakai `asesmen`, urutan alfabetis akan salah (Formatif 1, Formatif 2, Sumatif Akhir, Sumatif Tengah).
- **`siswa_id` tidak cocok sebagai metric** karena ia pengenal (teks), bukan besaran yang bermakna dijumlahkan atau dirata-ratakan.
- Default aggregation `nilai` adalah **Sum**; di grafik kita memilih **Average**. Menampilkan Sum tanpa sadar adalah kesalahan umum.
- Batas **50 grafik per halaman**; batas **blend 5 tabel**.

## 6. Kunci Kegiatan 4 — Calculated field

- `Status Tuntas`: `CASE WHEN nilai >= 75 THEN "Tuntas" ELSE "Belum tuntas" END` → dimensi teks.
- `Persentase Tuntas`: `SUM(CASE WHEN nilai >= 75 THEN 1 ELSE 0 END) / COUNT(nilai)` → metrik 642/960 = 0,66875 → **66,9%**.
- Jika formula tidak diterima, alternatif: buat `Status Tuntas`, lalu tabel/pivot dengan `Record Count` per status; atau metrik `Tuntas` = `SUM(CASE WHEN nilai >= 75 THEN 1 ELSE 0 END)` lalu bandingkan dengan `COUNT(nilai)`.
- **Blend:** calculated field yang dibuat di data source **tidak dapat** dipakai pada data hasil blend (dokumentasi: "You can't use a data source calculated field with blended data"). Solusi: buat calculated field tingkat grafik (*chart-specific*) pada data blend, atau siapkan field di sumber data sebelum di-blend.

## 7. Kunci Kegiatan 5 — Tabel pengamatan filter

| Filter mapel | Rata-rata | % nilai tuntas (≥75) | Jumlah baris | Rata-rata XII-3 | Kelas rata-rata tertinggi |
|---|---|---|---|---|---|
| Semua mapel | 78,6 (78,62) | 66,9% | 960 | 75,4 | XII-1 (80,4) |
| Matematika | 74,7 (74,68) | 53,1% | 320 | 69,3 | XII-1 (78,3) |
| Informatika | 82,1 (82,12) | 79,4% | 320 | 80,9 | XII-4 (83,3) |
| Bahasa Indonesia | 79,1 (79,07) | 68,1% | 320 | 76,2 | XII-2 (80,5)* |

\* Bahasa Indonesia: XII-2 = 80,46 dan XII-1 = 80,45; keduanya tampil 80,5 bila dibulatkan 1 desimal. Siswa yang menulis XII-1 perlu diapresiasi bila menyertakan angka lebih presisi.

**Jawaban pertanyaan pengamatan:**

1. Menjadi **320 baris** = 80 siswa × 4 asesmen untuk mapel Matematika saja. Filter membatasi baris yang memenuhi syarat `mapel = "Matematika"`.
2. **XII-3**: rata-rata Matematika 69,3 (terendah dari semua sel kelas × mapel) dan hanya 25,0% nilai yang ≥ 75 (20 dari 80 nilai). Bandingkan dengan XII-1: 78,3 dan 71,25% tuntas (57/80).
3. **Tidak.** Isi Google Sheets tidak berubah. Filter hanya mengubah query/agregasi yang dikirim ke data source, sehingga angka dan grafik yang tampil berubah. Data bisa dilayani dari memori hingga ambang *data freshness* (default 15 menit) terlampaui atau data di-refresh manual.
4. Formatif 1 = 76,0 dan Sumatif Akhir = 81,4; selisih **+5,4 poin** (tepatnya +5,42). Ini **bukan bukti otomatis** siswa menjadi lebih pintar: bisa karena materi Sumatif Akhir lebih mudah, soal berbeda, latihan berulang, efektivitas pembelajaran, atau faktor lain. Perlu bukti tambahan (mis. analisis butir soal, nilai tugas, perbandingan kelas).

## 8. Kunci Kegiatan 6 — Interpretasi, etika, dan tantangan lanjut

**Contoh temuan:**

1. Rata-rata seluruh nilai 78,6 dengan 66,9% baris nilai ≥ 75. Matematika terendah (74,7; 53,1% tuntas), terpaut 7,4 poin dari Informatika (82,1; 79,4% tuntas).
2. Sel terendah adalah XII-3 Matematika: 69,3 dengan ketuntasan 25,0% — jauh di bawah kelas lain dalam mapel yang sama (XII-1: 78,3; 71,25% tuntas).
3. Tren empat asesmen naik konsisten: 76,0 → 78,1 → 79,0 → 81,4 (+5,42 poin). Kenaikan terjadi di ketiga mapel: Informatika +6,25; Matematika +4,68; Bahasa Indonesia +5,35.

**Contoh rekomendasi:**

- Program pendampingan terarah untuk Matematika, khususnya XII-3 (tutor sebaya, latihan bertahap, analisis butir soal untuk menemukan topik sulit).
- Pertahankan praktik pembelajaran Informatika dan telusuri apa yang bisa diadaptasi ke Matematika.
- Jadwalkan review formatif rutin dan pantau tren setelah tindakan; jangan berhenti pada satu rapor.

**Contoh keterbatasan:**

- Data dummy dan dirancang dengan pola tertentu; tidak mewakili siswa nyata.
- Hanya 3 mapel dan 4 asesmen; tidak ada data butir soal, tugas harian, latar belakang siswa, atau kualitas mengajar.
- Persentase tuntas dihitung dari baris nilai; jika memakai rata-rata per siswa, hasilnya 70,0% siswa tuntas.
- Korelasi bukan sebab-akibat.

**Etika:**

- Jangan masukkan nama, NISN, nilai individual yang bisa diidentifikasi, kehadiran per tanggal, foto, atau data kesehatan.
- Hanya pihak berwenang (guru, wali kelas, kepala sekolah) yang boleh mengakses data nyata; gunakan izin sekolah dan patuhi UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.
- Tautan laporan publik dapat diakses siapa saja yang memiliki tautan; untuk data nyata, batasi akses dan pertimbangkan kredensial data.
- Korelasi kehadiran–nilai bukan bukti sebab-akibat; banyak faktor lain (motivasi, dukungan rumah, akses belajar) dapat memengaruhi keduanya.

**Tantangan lanjut (opsional):**

- Rata-rata per siswa + kehadiran → korelasi Pearson **r ≈ 0,629**.
- Korelasi langsung dari 960 baris nilai (setiap baris dipasangkan ke kehadiran siswanya) → **r ≈ 0,494**.
- Keduanya berbeda karena pada tingkat baris terdapat variasi antarmapel/asesmen di dalam diri siswa; merata-ratakan per siswa menekan derau dalam-siswa tersebut. Keduanya tetap korelasi, bukan sebab-akibat. Pada data dummy, hubungan ini memang dibangun ke dalam generator.

## 9. Rubrik penilaian lengkap

Total skor maksimum 16 (4 kriteria × 4 level). Nilai akhir = (total / 16) × 100. Kategori: 13–16 Sangat baik; 9–12 Baik; 5–8 Cukup; 1–4 Perlu bimbingan.

| Kriteria | 4 — Sangat baik | 3 — Baik | 2 — Cukup | 1 — Perlu bimbingan |
|---|---|---|---|---|
| **A. Kebenaran angka & data** | Semua angka utama benar (78,6; 66,9%; 80; 960; 82,1; 79,1; 74,7; tren 76,0→81,4); pembulatan konsisten; dicek ke data asli. | Sebagian besar benar; ada 1–2 selisih kecil yang tidak mengubah kesimpulan. | Beberapa angka salah atau pembulatan tidak konsisten; kesimpulan masih terarah. | Banyak angka salah atau berasal dari tebakan; data tidak sesuai sumber. |
| **B. Kelengkapan & fungsi dashboard** | Semua komponen wajib ada dan berfungsi: 4 scorecard, bar, line (dimension `tanggal`), tabel per kelas, kontrol filter mapel/kelas. | Satu komponen kurang atau satu kontrol belum berfungsi penuh. | Dua komponen kurang atau filter tidak terhubung ke semua grafik. | Dashboard belum menampilkan data yang diminta atau tidak dapat dibaca. |
| **C. Interaktivitas & desain visual** | Filter mengubah seluruh halaman; judul jelas; grafik sesuai pertanyaan; sumbu batang mulai 0; tata letak rapi; tidak berlebihan grafik. | Sebagian besar rapi dan interaktif; ada sedikit masalah judul/urutan/warna. | Beberapa grafik sulit dibaca atau tidak sesuai pertanyaan; filter hanya mengubah sebagian. | Tampilan berantakan, tidak interaktif, atau grafik menyesatkan (mis. sumbu terpotong). |
| **D. Interpretasi, etika & refleksi** | Temuan berbasis angka; rekomendasi spesifik dan masuk akal; menyebut keterbatasan dan korelasi ≠ sebab-akibat; tidak ada data pribadi. | Temuan dan rekomendasi baik; keterbatasan atau etika disebut singkat. | Temuan masih umum/opini; rekomendasi kurang terkait angka; etika disebut seadanya. | Tidak ada interpretasi berbasis data, atau memuat data pribadi nyata. |

## 10. Miskonsepsi umum dan cara menanggapinya

| Miskonsepsi | Tanggapan |
|---|---|
| "Data Studio menyimpan data di dalamnya." | Data Studio memakai koneksi langsung ke data source (mis. Sheets/BigQuery); data tetap di sumbernya. Ada opsi *extracted data source* atau *file upload* yang membuat salinan statis, tetapi bukan default konektor Sheets. |
| "Menggeser filter mengubah isi Sheets." | Tidak; hanya query dan tampilan yang berubah. |
| "66,9% tuntas berarti 66,9% siswa tuntas." | Itu proporsi baris nilai; per siswa, 56/80 = 70,0% tuntas. Tekankan unit analisis. |
| "Membagikan laporan berarti membagikan data source." | Berbagi laporan dan berbagi data source adalah dua hal terpisah. Namun dengan kredensial pemilik, penonton laporan dapat melihat data yang dilayani data source; bagikan hanya ke pihak tepercaya. |
| "Sumbu grafik harus dipotong supaya perbedaan terlihat." | Jangan memotong sumbu batang tanpa alasan kuat; mulai dari 0 agar proporsi jujur. |
| "Data Studio adalah alat Big Data." | Data Studio adalah lapisan visualisasi; untuk data TB–PB, olah dulu di BigQuery (atau sistem Big Data lain), baru tampilkan. |
| "Korelasi berarti sebab-akibat." | Dua variabel bisa bergerak bersama karena faktor ketiga, kebetulan, atau desain data. |
| "Data dummy tidak perlu aturan etika." | Justifikasi memakai dummy justru agar aman; kebiasaan baik (minimalisasi, anonim) dilatih sejak awal. |

## 11. Diferensiasi

- **Siswa perlu bantuan:** sediakan spreadsheet templat dengan header sudah diimpor; batasi target ke 3 komponen (scorecard, bar, filter) dan gunakan rumus yang sudah ditulis di lembar kerja; pasangkan dengan teman.
- **Siswa cepat:** tantang membuat blend `nilai` + `kehadiran` (maks. 5 tabel), membuat calculated field tingkat grafik, atau mengekspor PDF dan membandingkan angka sebelum/sesudah filter.
- **Kelompok:** bagi peran: *data steward* (Sheets), *dashboard builder* (Data Studio), *analyst* (interpretasi), *presenter*. Semua anggota harus bisa menjelaskan angka utama.

## 12. Sumber angka

- `data-nilai-sma-dummy.csv` — 960 baris; kolom `tanggal, bulan, kelas, mapel, asesmen, siswa_id, nilai`.
- `data-kehadiran-sma-dummy.csv` — 80 baris; kolom `siswa_id, kelas, kehadiran_persen`.
- Seluruh data dihasilkan secara sintetis untuk pembelajaran (seed tetap); tidak berasal dari siswa nyata.
