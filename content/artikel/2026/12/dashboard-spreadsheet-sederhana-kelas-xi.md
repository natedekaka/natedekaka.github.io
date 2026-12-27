---
title: "Dashboard Spreadsheet Sederhana: Angka Penting dalam Satu Layar (Kelas XI)"
date: 2026-12-28
publishedAt: "2026-12-28T05:00:00Z"
description: "Belajar membuat dashboard spreadsheet sederhana yang menampilkan angka penting dalam satu layar. Praktik: kartu total, rata-rata, tertinggi, dan grafik mini dari data kelas."
kelas: "XI"
elemen: "AD"
topik: ["analisis-data", "spreadsheet", "dashboard", "visualisasi-data"]
tags: ["informatika-sma", "kelas-xi", "ad", "analisis-data", "spreadsheet", "dashboard", "chart", "sparkline"]
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "rujukan resmi kurikulum/CP Informatika; elemen Analisis Data (AD) mencakup pengolahan, analisis, dan visualisasi data. Periksa versi/dokumen CP terbaru yang berlaku; akses 2026-12-28."
  - nama: "Microsoft Support - Create a chart from start to finish"
    url: "https://support.microsoft.com/en-us/office/create-a-chart-from-start-to-finish-0baf399e-dd61-4e18-8a73-b3fd5d5680c2"
    catatan: "dokumentasi resmi membuat grafik di Excel; akses 2026-12-28."
  - nama: "Microsoft Support - Use sparklines to show data trends"
    url: "https://support.microsoft.com/en-us/office/use-sparklines-to-show-data-trends-1474e169-008c-4783-926b-5c60e620f5ca"
    catatan: "dokumentasi resmi sparkline (grafik mini dalam sel) di Excel; akses 2026-12-28."
  - nama: "Google Docs Editors Help - Add & edit a chart or graph"
    url: "https://support.google.com/docs/answer/63824"
    catatan: "dokumentasi resmi membuat dan mengedit grafik di Google Sheets; akses 2026-12-28."
  - nama: "Google Docs Editors Help - SPARKLINE"
    url: "https://support.google.com/docs/answer/3093289"
    catatan: "dokumentasi resmi fungsi SPARKLINE di Google Sheets; akses 2026-12-28."
image: "/images/artikel/dashboard-spreadsheet-sederhana-kelas-xi/cover.svg"
draft: false
---

Guru wali kelas membuka spreadsheet nilai, lalu harus scroll ke sana kemari: "Berapa rata-ratanya? Siapa nilai tertinggi? Totalnya berapa?" Kalau semua angka penting tersebar di banyak sel, informasi jadi lambat dibaca.

**Dashboard spreadsheet** menyelesaikan ini. Dalam satu layar, angka-angka penting langsung terlihat: total, rata-rata, nilai tertinggi, dan grafik mini. Bukan dashboard rumit seperti aplikasi bisnis — cukup dashboard sederhana yang rapi dan berguna.

![Contoh layout dashboard spreadsheet sederhana dengan kartu KPI dan grafik mini](/images/artikel/dashboard-spreadsheet-sederhana-kelas-xi/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mempelajari materi ini, kamu dapat:

- Menjelaskan apa itu dashboard spreadsheet dan manfaatnya.
- Menentukan angka penting (KPI) yang perlu ditampilkan dari data kelas.
- Membuat kartu angka (total, rata-rata, tertinggi) dengan rumus spreadsheet.
- Membuat grafik mini untuk menampilkan pola data secara cepat.
- Menata dashboard sederhana yang terbaca dalam satu layar.

## Konsep inti

### Apa itu dashboard spreadsheet?

**Dashboard** adalah tampilan ringkas yang menampilkan informasi paling penting dalam satu tempat. Dalam spreadsheet, dashboard biasanya berisi:
- **kartu angka (KPI card)**: angka kunci seperti total, rata-rata, nilai tertinggi;
- **grafik**: visualisasi tren/perbandingan;
- **tata letak rapi**: mudah dibaca tanpa scroll panjang.

Tujuannya bukan menampilkan semua data, tetapi menampilkan **yang paling penting untuk keputusan cepat**.

### Prinsip dashboard yang baik

1. **Satu layar, cepat terbaca.** Orang harus paham dalam hitungan detik.
2. **Angka penting di atas.** KPI utama ditempatkan paling terlihat.
3. **Sederhana, tidak ramai.** Grafik secukupnya; hindari warna/efek berlebihan.
4. **Data sumber terpisah.** Data mentah di sheet/tab sendiri, dashboard di sheet/tab lain.
5. **Update otomatis.** Angka di dashboard berasal dari rumus, bukan ketik manual.

### Kartu angka (KPI)

KPI (*Key Performance Indicator*) adalah angka ringkas yang menunjukkan kondisi penting. Untuk data nilai kelas, contoh KPI:

| KPI | Rumus | Makna |
|---|---|---|
| Total | `=SUM(C2:C11)` | Jumlah keseluruhan nilai |
| Rata-rata | `=AVERAGE(C2:C11)` | Nilai rata-rata kelas |
| Tertinggi | `=MAX(C2:C11)` | Nilai terbaik |
| Terendah | `=MIN(C2:C11)` | Nilai paling rendah |
| Jumlah siswa | `=COUNT(C2:C11)` | Banyak data yang dihitung |

### Grafik mini

**Grafik mini** membantu melihat pola tanpa membaca angka satu per satu. Dua pilihan mudah:

- **Grafik kolom/bar biasa** (ukuran kecil): bagus untuk membandingkan nilai per siswa.
- **Sparkline**: grafik sangat kecil di dalam/sekitar sel untuk melihat tren cepat.
  - Excel: tab **Insert** → **Sparklines**.
  - Google Sheets: rumus `=SPARKLINE(C2:C11)`.

Pilih grafik yang paling mudah dibaca untuk data kamu.

## Contoh data kelas

Kita pakai data nilai ulangan Informatika 10 siswa:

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

Dari data ini, dashboard akan menampilkan: Total = 804, Rata-rata = 80,4, Tertinggi = 95, Terendah = 68, Jumlah siswa = 10.

![Laptop menampilkan grafik statistik dan data](/images/artikel/dashboard-spreadsheet-sederhana-kelas-xi/foto-laptop-statistik-dashboard.jpg)
*Foto: Carlos Muza (Unsplash), via Wikimedia Commons · [Statistics on a laptop (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Statistics_on_a_laptop_(Unsplash).jpg) · lisensi: [Unsplash License](https://unsplash.com/license) · akses 2026-12-28. (diubah: di-resize ke lebar 1280px).*

## Praktik: membuat dashboard satu layar dari data kelas

### Langkah 1 — Siapkan data sumber

1. Buka Excel / Google Sheets.
2. Buat sheet/tab bernama **Data**.
3. Masukkan tabel nilai 10 siswa (No, Nama, Nilai).
4. Pastikan data rapi (header jelas, nilai berupa angka).

**Hasil yang diharapkan:** data sumber siap dipakai rumus.

### Langkah 2 — Buat sheet Dashboard

1. Buat sheet/tab baru bernama **Dashboard**.
2. Beri judul besar: "Dashboard Nilai Kelas X".
3. Siapkan 4-5 kotak area untuk kartu KPI (bisa pakai border/warna isi sel).

**Hasil yang diharapkan:** ada halaman kosong khusus dashboard.

### Langkah 3 — Buat kartu KPI

Di setiap kotak KPI, tulis label dan rumusnya. Contoh (jika data ada di sheet `Data` kolom `C2:C11`):

- **Total:** `=SUM(Data!C2:C11)`
- **Rata-rata:** `=AVERAGE(Data!C2:C11)`
- **Tertinggi:** `=MAX(Data!C2:C11)`
- **Terendah:** `=MIN(Data!C2:C11)`

Format angka rata-rata agar mudah dibaca (mis. 1 desimal).

**Tips tampilan:**
- perbesar font angka (mis. 24-36 pt),
- label kecil di atasnya ("RATA-RATA"),
- gunakan warna lembut berbeda per kartu.

**Hasil yang diharapkan:** 4 kartu menampilkan angka yang benar dan update otomatis saat data berubah.

### Langkah 4 — Buat grafik mini

Pilih salah satu (atau keduanya):

**Opsi A — Grafik kolom (disarankan untuk pemula):**
1. Kembali ke sheet **Data**, blok kolom Nama dan Nilai.
2. **Insert** → **Chart**.
3. Pilih **Column chart**.
4. Pindahkan/posisikan grafik ke sheet **Dashboard**.
5. Kecilkan ukurannya agar muat satu layar.

**Opsi B — Sparkline (grafik mini di sel):**
- Google Sheets: di sel dashboard, ketik `=SPARKLINE(Data!C2:C11,{"charttype","column"})`.
- Excel: pilih sel tujuan → **Insert** → **Sparklines** → pilih data range.

**Hasil yang diharapkan:** ada visual yang menunjukkan perbandingan nilai antar siswa secara cepat.

### Langkah 5 — Tata letak satu layar

1. Letakkan kartu KPI di baris atas (sejajar).
2. Letakkan grafik di bawah kartu.
3. Tambahkan keterangan kecil: nama kelas, mata pelajaran, periode/tanggal.
4. Rapikan: sejajarkan kotak, gunakan warna konsisten, hindari terlalu banyak font.

**Hasil yang diharapkan:** dashboard terlihat rapi dalam satu layar tanpa scroll berlebihan.

### Langkah 6 — Uji update otomatis

1. Ubah salah satu nilai di sheet **Data** (mis. nilai Bima dari 70 menjadi 85).
2. Kembali ke Dashboard.
3. Pastikan angka Total/Rata-rata/grafik ikut berubah.

**Hasil yang diharapkan:** dashboard "hidup" karena memakai rumus, bukan angka ketikan manual.

## Verifikasi hasil

- [ ] Semua kartu KPI menampilkan angka yang benar sesuai data.
- [ ] Rumus mengacu ke sheet/range data yang tepat.
- [ ] Grafik sesuai dengan data (nama & nilai cocok).
- [ ] Dashboard muat dibaca dalam satu layar.
- [ ] Saat data diubah, dashboard ikut berubah otomatis.

## Kesalahan umum

- **Mengetik angka manual di dashboard.** Akibatnya dashboard tidak update saat data berubah. Gunakan rumus.
- **Range salah.** KPI menghitung data yang tidak lengkap/kelebihan.
- **Dashboard terlalu ramai.** Terlalu banyak warna/grafik malah bikin bingung.
- **Data sumber tidak rapi.** Header ganda, angka jadi teks, atau baris kosong merusak rumus/grafik.
- **Grafik terlalu besar/kecil.** Pastikan tetap terbaca.

## Pengayaan (opsional)

- Tambahkan kartu **Jumlah lulus KKM**: `=COUNTIF(Data!C2:C11;">=75")`.
- Tambahkan kartu **Persentase lulus**: `=COUNTIF(Data!C2:C11;">=75")/COUNT(Data!C2:C11)`.
- Gunakan **conditional formatting** pada tabel data (merah untuk di bawah KKM).
- Tambahkan **slicer/filter** (Excel/Sheets) untuk dashboard interaktif (lanjutan).

## Video pembelajaran

[Tutorial membuat Dashboard Penjualan Google Sheets dari nol | Visualisasi data - Entrefine](https://www.youtube.com/watch?v=3gnKK2BOMbQ)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-28. Judul/kanal/ketersediaan dapat berubah. Video dipilih karena relevan dengan konsep membuat dashboard di Google Sheets (kartu angka + grafik ringkas). Konteks contoh di video adalah data penjualan, sedangkan praktik artikel ini memakai data nilai kelas — konsep dashboard-nya sama.

## Latihan singkat

1. Buat dashboard nilai kelas dengan 5 kartu: Total, Rata-rata, Tertinggi, Terendah, Jumlah Siswa.
2. Tambahkan 1 grafik kolom nilai per siswa.
3. Tambahkan kartu "Jumlah Siswa di Atas Rata-Rata" (petunjuk: `COUNTIF`).
4. Ubah 2 nilai di data sumber dan pastikan dashboard update otomatis.
5. Tantangan: buat versi dashboard untuk data absensi atau kas kelas.

## Ringkasan

- **Dashboard spreadsheet** menampilkan angka penting dalam satu layar agar cepat dibaca.
- Kartu KPI (Total, Rata-rata, Tertinggi, Terendah) dibuat dengan rumus sehingga **otomatis update**.
- Grafik mini (column chart/sparkline) membantu melihat pola data dengan cepat.
- Dashboard yang baik: sederhana, rapi, satu layar, dan memisahkan data sumber dari tampilan dashboard.
