# Lembar Kerja: Dashboard Nilai Sekolah dengan Google Sheets & Data Studio

**Mata pelajaran:** Informatika · **Kelas:** XII · **Elemen:** Analisis Data (AD)
**Alokasi waktu:** 2–3 JP (90–135 menit) · **Bentuk:** individu atau kelompok 2–3 orang
**Nama:** ______________________________  **Kelas:** __________  **Kelompok:** __________

> **Aturan data:** semua data dalam lembar kerja ini adalah **data dummy/fiktif**. Jangan mengganti data dummy dengan nama, NISN, nilai, atau kehadiran siswa nyata. Untuk praktik di sekolah, gunakan data agregat atau anonim, dan ikuti kebijakan pelindungan data pribadi.

## Tujuan

Setelah menyelesaikan lembar kerja ini, kamu diharapkan dapat:

1. Menyiapkan tabel data yang rapi di Google Sheets untuk kebutuhan visualisasi.
2. Menghubungkan Google Sheets sebagai *data source* di Data Studio (dahulu Looker Studio).
3. Membangun dashboard interaktif berisi scorecard, grafik, tabel, dan kontrol filter.
4. Membuat *calculated field* untuk menghitung status dan persentase ketuntasan.
5. Menguji dashboard dengan filter, membaca temuan, dan menyusun rekomendasi berbasis data.
6. Menjelaskan keterbatasan data serta kapan diperlukan alat skala Big Data seperti BigQuery.

## Berkas yang kamu perlukan

Unduh dua berkas berikut dari artikel (folder `/files/looker-studio/`):

- `data-nilai-sma-dummy.csv` — 960 baris nilai (80 siswa × 3 mapel × 4 asesmen).
- `data-kehadiran-sma-dummy.csv` — 80 baris kehadiran (satu baris per siswa).

Buka [sheets.google.com](https://sheets.google.com), buat spreadsheet baru, lalu impor kedua CSV sebagai dua tab terpisah: tab `nilai` dan tab `kehadiran`. Pastikan baris pertama menjadi header.

### Kamus data `nilai`

| Kolom | Isi | Contoh | Tipe |
|---|---|---|---|
| `tanggal` | Tanggal asesmen (Format tanggal di Sheets) | 2026-08-21 | Date |
| `bulan` | Bulan asesmen | 2026-08 | Text |
| `kelas` | Kode kelas | XII-3 | Text |
| `mapel` | Mata pelajaran | Matematika | Text |
| `asesmen` | Nama asesmen | Sumatif Tengah | Text |
| `siswa_id` | Kode siswa anonim (bukan nama/NISN) | S042 | Text |
| `nilai` | Skor 0–100 | 81 | Number |

### Kamus data `kehadiran`

| Kolom | Isi | Contoh | Tipe |
|---|---|---|---|
| `siswa_id` | Kode siswa anonim; sama dengan di tab `nilai` | S042 | Text |
| `kelas` | Kode kelas | XII-3 | Text |
| `kehadiran_persen` | Persentase kehadiran 0–100 | 87 | Number |

**Fakta data:** 4 kelas (XII-1 s.d. XII-4) × 20 siswa = 80 siswa. Setiap siswa punya 3 mapel × 4 asesmen = 12 nilai. Total 80 × 12 = 960 baris nilai. Asesmen berlangsung pada 21 Agustus, 18 September, 16 Oktober, dan 20 November 2026.

---

## Kegiatan 1 — Eksplorasi data di Google Sheets (±25 menit)

Di tab baru bernama `rekap`, buat tabel seperti di bawah lalu tulis rumus yang sesuai. Contoh rumus memakai pemisah koma dan referensi tab `nilai` dengan data di `A1:G961`. Jika lokal spreadsheet-mu memakai titik koma (`;`) atau desimal koma, sesuaikan penulisan rumus.

| No | Yang dicari | Petunjuk rumus | Hasilmu |
|---|---|---|---|
| 1 | Banyak data nilai | `=COUNT(nilai!G2:G961)` | |
| 2 | Rata-rata seluruh nilai | `=AVERAGE(nilai!G2:G961)` | |
| 3 | Banyak nilai ≥ 75 | `=COUNTIF(nilai!G2:G961, ">=75")` | |
| 4 | Proporsi nilai ≥ 75 | `=COUNTIF(nilai!G2:G961, ">=75") / COUNT(nilai!G2:G961)` (format persen) | |
| 5 | Rata-rata nilai Matematika | `=AVERAGEIF(nilai!D2:D961, "Matematika", nilai!G2:G961)` | |
| 6 | Rata-rata nilai Sumatif Akhir | `=AVERAGEIF(nilai!E2:E961, "Sumatif Akhir", nilai!G2:G961)` | |
| 7 | Rata-rata tiap mapel (tantangan) | `=QUERY(nilai!A1:G961, "select D, avg(G) group by D order by avg(G) desc label avg(G) 'Rata-rata'", 1)` | |

Tulis urutan mapel dari rata-rata tertinggi ke terendah menurut rumus QUERY: ________________________________

**Pertanyaan:**

1. Mengapa jumlah baris 960, bukan 80?
2. Apa perbedaan hasil nomor 4 dengan "persentase siswa yang rata-ratanya ≥ 75"? (Kamu boleh mencoba menghitungnya di tab bantu.)

---

## Kegiatan 2 — Membuat data source di Data Studio (±15 menit)

Buka [datastudio.google.com](https://datastudio.google.com) dengan akun Google sekolah/pribadimu, lalu ikuti langkah berikut.

1. Klik **Create** → **Data source**.
2. Pilih konektor **Google Sheets**.
3. Pilih spreadsheet dan worksheet/tab **`nilai`** (satu data source hanya untuk satu tab).
4. Centang **Use first row as headers**. Biarkan **Optional Range** kosong jika satu tab hanya berisi satu tabel.
5. Klik **CONNECT**, lalu periksa panel *fields*. Catat hasil pengamatanmu:

| Field | Tipe yang terdeteksi | Default aggregation | Catatanmu |
|---|---|---|---|
| `tanggal` | | | |
| `bulan` | | | |
| `kelas` | | | |
| `mapel` | | | |
| `asesmen` | | | |
| `siswa_id` | | | |
| `nilai` | | | |

6. Periksa pengaturan berikut dan catat nilainya:
   - **Data credentials:** ______________________
   - **Data freshness:** ______________________ (default untuk Google Sheets: 15 menit; pilihan lain 1, 4, atau 12 jam)
7. Klik **CREATE REPORT** (atau **ADD TO REPORT** jika laporan sudah ada).

**Pertanyaan:** Apa yang harus dilakukan jika kamu menambah kolom baru di Google Sheets setelah data source dibuat? Mengapa?

---

## Kegiatan 3 — Membangun laporan dashboard (±40 menit)

Rancang satu halaman laporan berjudul **"Dashboard Nilai Kelas XII — data dummy"** dengan komponen minimal berikut.

| Komponen | Jenis grafik | Dimension | Metric | Pengaturan penting |
|---|---|---|---|---|
| Rata-rata nilai | Scorecard | — | Average of `nilai` | Format 1 desimal |
| Proporsi nilai tuntas | Scorecard | — | Calculated field `Persentase Tuntas` (Kegiatan 4) | Format persen, 1 desimal |
| Jumlah siswa | Scorecard | — | `COUNT_DISTINCT(siswa_id)` | Hasil 80 |
| Jumlah data nilai | Scorecard | — | Record Count | Hasil 960 |
| Rata-rata per mapel | Bar chart | `mapel` | Average of `nilai` | Urutkan dari terbesar |
| Tren rata-rata | Line chart | `tanggal` | Average of `nilai` | Sumbu waktu memakai `tanggal`, bukan nama asesmen |
| Rekap per kelas | Table | `kelas` | Average of `nilai`, `Persentase Tuntas` | 4 baris saja |
| Filter mapel | Drop-down control | Control field: `mapel` | — | Uji semua pilihan |
| Filter kelas | Drop-down control (opsional) | Control field: `kelas` | — | Uji semua pilihan |

**Tips:**

- Di panel *Properties*, tentukan **Dimension** (dimensi: kategori/waktu) dan **Metric** (metrik: angka yang dihitung, mis. rata-rata, jumlah, persentase).
- Batas grafik di Data Studio adalah **50 grafik per halaman**. Jangan menumpuk semua angka; pilih yang menjawab pertanyaan.
- Beri judul yang bermakna pada setiap grafik (bukan "Chart 1").

**Catat pengaturan akhirmu:**

- Dimension grafik tren: ____________________
- Metric grafik tren: ____________________
- Nilai default aggregation untuk `nilai`: ____________________
- Apakah `siswa_id` cocok dijadikan metric? Mengapa? ____________________

---

## Kegiatan 4 — Calculated field (±15 menit)

Di data source (menu **Resource → Manage added data sources → Edit**), tambahkan dua calculated field berikut.

1. **Status Tuntas** (tipe dimensi/teks):

   ```
   CASE WHEN nilai >= 75 THEN "Tuntas" ELSE "Belum tuntas" END
   ```

2. **Persentase Tuntas** (tipe metrik/angka, format persen 1 desimal):

   ```
   SUM(CASE WHEN nilai >= 75 THEN 1 ELSE 0 END) / COUNT(nilai)
   ```

Tambahkan **Persentase Tuntas** ke scorecard dan tabel. Jika formula tidak diterima di akunmu, gunakan `Status Tuntas` sebagai dimension lalu hitung proporsi dengan tabel/pivot, dan catat perbedaan hasilnya.

**Uji:** dengan filter "Semua mapel", apakah scorecard menampilkan **66,9%**? Jika belum, periksa pembulatan, filter, dan field yang dipakai.

**Pertanyaan:** Mengapa calculated field yang dibuat di data source tidak bisa langsung dipakai pada data hasil *blend*? Apa solusinya?

---

## Kegiatan 5 — Uji filter dan catat pengamatan (±20 menit)

Pilih setiap opsi pada filter mapel. Setiap kali filter berubah, catat angka pada scorecard dan grafik. Bulatkan rata-rata ke 1 desimal.

| Filter mapel | Rata-rata | % nilai tuntas | Jumlah baris | Rata-rata XII-3 | Kelas rata-rata tertinggi |
|---|---|---|---|---|---|
| Semua mapel | | | | | |
| Matematika | | | | | |
| Informatika | | | | | |
| Bahasa Indonesia | | | | | |

**Pertanyaan pengamatan:**

1. Ketika kamu memilih "Matematika", jumlah baris berubah dari 960 menjadi berapa? Mengapa tepat angka itu?
2. Kelas mana yang paling perlu pendampingan Matematika? Sebutkan dua angka pendukung dari dashboard.
3. Apakah pemilihan filter mengubah isi Google Sheets? Jelaskan apa yang sebenarnya berubah.
4. Bandingkan rata-rata "Formatif 1" dan "Sumatif Akhir". Berapa selisihnya? Apakah ini otomatis membuktikan siswa menjadi lebih pintar? Jelaskan.

---

## Kegiatan 6 — Dari data ke keputusan (±20 menit)

Berdasarkan dashboard-mu, tulis:

- **3 temuan** (gunakan angka, bukan opini):
- **2 rekomendasi** (untuk guru, wali kelas, atau sekolah):
- **1 keterbatasan data** (apa yang belum bisa disimpulkan dari data ini):

| Temuan (angka + makna) | Rekomendasi | Alasan |
|---|---|---|
| 1. | | |
| 2. | | |
| 3. | | |

**Pertanyaan etika:**

1. Data pribadi apa yang **tidak** boleh kamu masukkan ke sheet/dashboard praktik ini?
2. Jika dashboard berisi data nyata, siapa yang seharusnya boleh melihatnya? Apa risikonya bila tautan dibagikan publik?
3. Sebuah dashboard menunjukkan kehadiran tinggi berkorelasi dengan nilai tinggi. Apakah kehadiran pasti menyebabkan nilai naik? Sebutkan faktor lain yang mungkin berpengaruh.

### Tantangan lanjut (opsional)

Di tab `bantu`, buat daftar 80 `siswa_id` unik beserta rata-rata nilainya (gunakan `AVERAGEIF`), lalu gabungkan dengan data kehadiran. Hitung korelasi nilai rata-rata siswa dan persentase kehadiran memakai `=CORREL(...)`. Bandingkan hasilnya dengan korelasi yang dihitung dari 960 baris nilai biasa (bukan rata-rata per siswa). Diskusikan mengapa keduanya bisa berbeda dan mengapa korelasi bukan bukti sebab-akibat.

---

## Rubrik penilaian singkat

| Kriteria | Indikator | Skor 1–4 |
|---|---|---|
| Kebenaran angka | Scorecard dan grafik sesuai data dummy (dibulatkan wajar); tidak ada angka asal. | |
| Kelengkapan komponen | Minimal 4 scorecard, 1 bar chart, 1 line chart, 1 tabel, 2 kontrol filter berfungsi. | |
| Interaktivitas & desain | Filter mengubah seluruh halaman; judul jelas; tata letak rapi; tidak berlebihan grafik. | |
| Interpretasi & etika | Temuan berbasis angka; rekomendasi masuk akal; menyebut keterbatasan; tidak memakai data pribadi nyata. | |
| **Total** | | **/16** |

*Rubrik lengkap untuk guru tersedia di `kunci-guru-dashboard-sekolah-id.md`.*

## Daftar periksa sebelum mengumpulkan

- [ ] Laporan memakai data dummy dan tidak memuat nama, NISN, atau foto siswa.
- [ ] Judul laporan mencantumkan nama kelompok dan kelas.
- [ ] Semua komponen wajib tersedia dan berfungsi saat filter diubah.
- [ ] Angka sudah dicek ulang terhadap data asli (bukan hanya "kelihatan benar").
- [ ] Tautan laporan diatur agar dapat dilihat (view-only) tanpa hak edit; atau ekspor PDF melalui **Share → Download**.
- [ ] Lembar kerja ini terisi lengkap, termasuk refleksi dan daftar periksa.

## Refleksi

1. Hal baru apa yang kamu pelajari tentang mengubah data menjadi dashboard?
2. Kesulitan terbesar apa yang kamu alami, dan bagaimana kamu mengatasinya?
3. Jika kamu punya data sekolah lain, pertanyaan apa yang ingin kamu jawab dengan dashboard?
