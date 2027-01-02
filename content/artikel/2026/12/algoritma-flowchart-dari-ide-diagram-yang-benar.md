---
title: "Algoritma & Flowchart: Dari Ide ke Diagram yang Benar"
date: 2026-12-24
publishedAt: "2026-12-24T00:15:00Z"
description: "Menguasai algoritma dan flowchart sebagai fondasi pemikiran logis sebelum kode. Aturan flowchart, kesalahan umum, dan praktik membuat flowchart untuk masalah sederhana (antrian, nilai siswa) - lengkap untuk kelas XI."
kelas: "XI"
elemen: "AD"
topik: ["ai", "algoritma", "flowchart", "pemrosesan-data"]
tags: ["informatika-sma", "algoritma", "flowchart", "kelas-xi", "logika", "problem-solving"]
sumber:
  - nama: "Kurikulum Informatika SMA Kelas XI - Buku Teks dan Modul"
    url: "https://kurikulum.kemdikbud.go.id"
    catatan: "Sumber resmi; verifikasi bab Algoritma & Flowchart di kurikel XI"
  - nama: "Google - CS First: Flowchart & Algorithm"
    url: "https://csfirst.withgoogle.com/"
    catatan: "Akses 2026-12-24; tutorial interaktif untuk pemula"
  - nama: "Flowgorithm - Visual Programming Language"
    url: "https://flowgorithm.org/"
    catatan: "Alat merancang flowchart yang bisa dieksekusi; akses 2026-12-24"
  - nama: "TechCrunch - Why learning to code starts with flowcharts"
    url: "https://techcrunch.com/2023/03/15/why-learning-to-code-starts-with-flowcharts/"
    catatan: "Wawasan penting tentang alur berpikir sebelum coding; akses 2026-12-24"
  - nama: "W3Schools - Flowchart Maker"
    url: "https://www.w3schools.com/howto/howto_flowchart.asp"
    catatan: "Referensi praktis untuk menggambar flowchart; akses 2026-12-24"
image: "/images/artikel/algoritma-flowchart/cover.svg"
draft: false
---

Algoritma adalah **langkah-langkah terstruktur** untuk menyelesaikan masalah, sedangkan **flowchart** adalah representasi visual dari algoritma menggunakan simbol-simbol standar. Kedua konsep ini menjadi **fondasi esensial** sebelum menulis kode komputer—tanpa algoritma yang jelas, kode hanya menjadi sekumpulan perintah acak yang tidak akan bekerja.

Bagi siswa kelas XI, pemahaman algoritma dan flowchart tidak hanya diperlukan untuk pelajaran Informatika, tetapi juga berlaku untuk pemecahan masalah di berbagai mata pelajaran lain. Artikel ini akan membimbing Anda dari konsep hingga praktik membuat flowchart yang benar.

<picture>
  <source srcset="/images/algoritma-flowchart/cover.webp" type="image/webp">
  <img src="/images/algoritma-flowchart/cover.svg" alt="Cover: Konsep algoritma dan flowchart">
</picture>

## Tujuan belajar

Setelah membaca dan mempraktikkan artikel ini, siswa kelas XI diharapkan dapat:

- Menjelaskan perbedaan **algoritma** (langkah teks) dan **flowchart** (grafik).
- Mengidentifikasi **simbol flowchart** standar dan makna masing-masing.
- Menghindari **kesalahan umum** dalam merancang flowchart (loop tak berhenti, koneksi salah, dsb).
- Menerapkan **baik** dalam membuat flowchart untuk masalah sehari-hari (antrian, nilai siswa, dan lain-lain).
- Menghubungkan algoritma ke pemrograman dengan merancang kode dari flowchart.

## 1. Apa Itu Algoritma?

**Algoritma** adalah kumpulan langkah-tahap yang **terstruktur dan pasti** untuk menyelesaikan masalah atau menyelesaikan tugas. Ciri-ciri algoritma yang baik:

1. **Input**: Algoritma menerima input data (bisa kosong, satu, atau lebih).
2. **Output**: Algoritma menghasilkan output yang spesifik.
3. ** definiteness**: Setiap langkah harus jelas dan tidak ambigu.
4. **Finiteness**: Algoritma harus berhenti setelah jumlah langkah terbatas.
5. **Effectiveness**: Setiap langkah dapat dieksekusi dengan basic operations.

**Contoh kehidupan nyata:**
- **Resep masak**: masukkan bahan A, masak 10 menit, tambah bumbu B, dan sebagainya.
- **Rute ke sekolah**: Ambil jalan utama, belok kiri di perpustakaan, turun di pintu X.

> **Penting:** Algoritma **bukan** kode komputer. Ia adalah **deskripsi logika** yang bisa diimplementasikan dalam Bahasa pemapa apapun (Python, Java, C++, dsb.).

## 2. Dasar Flowchart: Simbol & Makna

**Flowchart** adalah representasi grafis dari algoritma menggunakan simbol-simbol standar. Setiap simbol memiliki makna khusus:

| Simbol | Nama | Makna |
|--------|------|-------|
| ▯ | **Oval (Start/Stop)** | Mulai atau akhir proses |
| ▭ | **Proses (Process)** | Operasi perhitungan, penugasan, atau tindakan |
| ◊ | **Input/Output** | Data masuk (baca) atau data keluar (tulis/tampilkan) |
| □ | **Decision (Keputusan)** | Pernyataan kondisional (if/else)—memeriksa kondisi benar/salah |
| ⟳ | **Loop (Perulangan)** | Ulangi langkah tertentu hingga kondisi terpenuhi |
| → | **Flow Garis** | Menunjukkan alur dari satu langkah ke langkah selanjutnya |

### Contoh Sederhana: Flowchart "Cek Nilai Lulus/Tidak"

```
[Start]
    │
    ▼
[Masukkan nilai]
    │
    ▼
[Nilai ≥ 60?]──┐
    │            │ Yes
    │            ▼
    │      [Lulus]
    │            │
    │            ▼
    └──┬ No
       │
       ▼
[Belum Lulus]
       │
       ▼
[Selesai]
```

### Aturan Dasar Membuat Flowchart yang Benar

1. **Satu titik mulai (Oval)** — Hanya ada satu titik start.
2. **Simbol Decision** selalu memiliki **2 cabang keluar** (Benar/Salah, Ya/Tidak).
3. **Garis koneksi** diberi label (misal: "Ya", "Tidak", "≥ 60", "< 60").
4. **Tidak ada garis silang** — garis koneksi tidak boleh memotong garis lain kecuali di simpul (decision).
5. **Satu titik stop (Oval)** — Harus ada di ujung akhir.
6. **Jangan ada masuk ke dalam simbol** — semuanya harus mengalir dari atas ke bawah atau kiri ke kanan.

## 3. Kesalahan Umum dalam Membuat Flowchart

Banyak pemula membuat flowchart yang salah. Berikut kesalahan yang paling sering terjadi dan cara memperbaikinya:

### A. Loop Tak Berhenti (Infinite Loop)

**Masalah:** Flowchart mengulang diri tanpa henti karena tidak ada kondisi berhenti.

**Contoh salah:**
```
[Start]
    │
    ▼
[Tambah 1 ke counter]
    │
    ▼
[Counter < 10?]──┐
    │             │ Yes
    │             ▼
    │   [Tambah 1]──┤
    │             │    │
    │             ▼    │
    └──┬(Kembali ke)  │
       │              │
```

**Perbaikan:** Tambahkan variabel yang berubah setiap iterasi dan pastikan kondisi akhir akan tercapai.

### B. Koneksi Tidak Logis

**Masalah:** Garis koneksi melompat ke simbol yang salah atau tidak memiliki label.

**Contoh salah:**
```
[Proses] → (tanpa label) → [Decision]
```

**Perbaikan:** Tambahkan label pada setiap garis, misal: "Lanjutkan", "Cek kondisi", dsb.

### C. Decision dengan Lebih dari 2 Cabang

**Masalah:** Simbol Decision memiliki 3+ cabang keluar, sedangkan standar hanya menerima 2 (Benar/Salah).

**Contoh salah:**
```
[Decision] → Ya → [A] │       │ Tidak → [B]
                         │
                       → [C] ← Salah
```

**Perbaikan:** Pisahkan menjadi dua decision sequential, atau gabungkan kondisi ke dalam satu kalimat.

### D. Tidak Ada Simbol Start/Stop

**Masalah:** Flowchart dimulai langsung dari proses tanpa simbol Oval awal.

**Perbaikan:** Selalu mulai dengan `[Start]` dan berakhir dengan `[Selesai]` atau `[Stop]`.

## 4. Praktik: Flowchart Masalah Antrian Tiket

Bayangkan Anda membuat sistem antrik tiket bioskop. Berikut adalah langkah-langkahnya dan flowchart-nya:

### Masalah:
- **Tujuan:** Mengelola antrian pembelian tiket dengan fair usage.
- **Input:** Jumlah orang antrian, waktu kedatangan.
- **Proses:** Cek kapasitas, berikan nomor antrian, notifikasi saat giliran tiba.
- **Output:** Nomor antrian terdistribusi secara adil.

### Flowchart Sederhana:

```
[Start]
    │
    ▼
[Orang datang ke counter]
    │
    ▼
[Apakah counter masih operasional?]
    │
    ├── Yes──▼──[Ambil nomor antrian]
    │           │
    │           ▼──[Tampilkan nomor di layar]
    │                       │
    │                       ▼──[Pelanggan berbelanja]
    │                                   │
    │                                   ▼──[Selesai]
    │
    └── No──▼──[Tutup counter]
                │
                ▼──[Selesai]
```

### Penjelasan Logika:

1. **Start** — Mulai proses.
2. **Counter operasional?** — Decision (Yes/No).
3. **Ya:** Ambil nomor → Tampilkan → Selesai.
4. **No:** Tutup counter → Selesai.

## 5. Praktik: Flowchart Nilai Siswa (Lulus/Tidak)

Buat flowchart untuk menentukan siswa lulus atau tidak berdasarkan nilai akhir.

### Spesifikasi:
- **Input:** Nilai akhir siswa (0–100).
- **Output:** "LULUS" jika ≥ 70, "TIDAK LULUS" jika < 70.
- **Kondisi:** Lulus jika nilai ≥ 70, otherwise Tidak Lulus.

### Flowchart:

```
[Start]
    │
    ▼
[Masukkan nilai akhir]
    │
    ▼
[Nilai ≥ 70?]──┐
    │            │ Yes
    │            ▼
    │    [Output: LULUS]
    │            │
    │            ▼
    └──┬ No
       │
       ▼
[Output: TIDAK LULUS]
       │
       ▼
[Selesai]
```

## 5. Alat Bantu Membuat Flowchart

### A. Alat Tradisional
- **Kertas & Pensil** — Cara paling sederhana, cocok untuk awal pembelajaran.
- **Whiteboard** — Memudahkan perbaikan dan modifikasi.

### B. Alat Digital (Disarankan untuk Kelas XI)
1. **Flowgorithm** — Software gratis yang menghasilkan flowchart dan kode executable (Python, C#, Java).
2. **Lucidchart** — Editor flowchart online dengan fitur drag-and-drop.
3. **draw.io** — Gratis, open-source, bekerja langsung di browser.
4. **Microsoft Visio** — Untuk pengguna enterprise dengan fitur lengkap.

### C. Integrasi dengan Pemrograman
Setelah flowchart selesai, siswa bisa:
- Menyalin logika flowchart ke dalam kode program.
- Memeriksa apakah alur kode sesuai dengan flowchart yang sudah dibuat.
- Mencari perbedaan antara desain awal (flowchart) dengan implementasi akhirnya (code).

## 6. Aktivitas Kelas: "Buat Flowchart Masalahmu"

**Tujuan:** Melatih kemampuan merancang flowchart mandiri.

**Alat:** Print lembar kerja ini atau gunakan whiteboard/gambar di tablet.

**Langkah 1: Pilih Masalah**
Pilih salah satu masalah di bawah ini:
1. Sistem pembagian tugak rumah tangga.
2. Cek apakah umur cukup untuk mengendarai motor.
3. Menentukan grade nilai (A, B, C, D, E) berdasarkan skor.
4. Menentukan apakah hari kerja atau libur.

**Langkah 2: Isi Lembar Kerja**

| No | Langkah | Simbol | Keterangan |
|---|---|---|---|
| 1 | | [Start] | |
| 2 | | | |
| 3 | | | |
| 4 | | [Decision] | |
| 5 | | | |
| 6 | | [Process] | |
| 7 | | [Output] | |
| 8 | | [Stop] | |

**Langkah 3: Tukarkan Simbol dengan Penjelasan Anda**

**Langkah 4: Tukarkan Garis Koneksi dengan Label**

**Langkah 5: Tanyakan kepada Teman Sebangku**
- "Apakah flowchartmu berhenti pada titik yang benar?"
- "Apakah semua decision memiliki 2 cabang (Ya/Tidak)?"
- "Apakah ada langkah yang bisa diinterpretasikan dua cara?"

## 7. Referensi & Sumber Tambahan

- [Kurikulum Informatika SMA Kelas XI - Bab Algoritma & Flowchart](https://kurikulum.kemdikbud.go.id) (akses 2026-12-24).
- [CS First by Google - Flowchart & Algorithm](https://csfirst.withgoogle.com/) (akses 2026-12-24).
- [Flowgorithm Official Documentation](https://flowgorithm.org/docs/) (akses 2026-12-24).
- [W3Schools Flowchart Maker](https://www.w3schools.com/howto/howto_flowchart.asp) (akses 2026-12-24).

## Latihan & Diskusi Kelas

1. **Identifikasi simbol:** Tunjukkan 5 simbol flowchart di atas dan minta siswa menulis makna masing-masing di buku.
2. **Kesalahan remedial:** Tunjukkan 3 contoh flowchart dengan kesalahan (loop tak berhenti, koneksi salah, dsb) dan minta siswa memperbaikinya.
3. **Latihan mandiri:** Setiap siswa membuat flowchart untuk "Menghitung faktorial bilangan n" atau "Mengecek bilangan prima".
4. **Diskusi kelas:** Bagi flowchart hasil mandiri dan berikan umpan balik bersama.


## Video pendukung

[Algoritma & Pemrograman: Flowchart](https://www.youtube.com/watch?v=BVzBSWkmEDk)

*Catatan akses: Video penjelasan konsep flowchart sebagai pendukung materi algoritma dan pemrograman. Video diperiksa 2026-12-29, dapat diputar lewat pemutar YouTube (domain privasi `youtube-nocookie`). Judul/kanal bisa berubah.*

## Cek hasil

- [ ] Algoritmaku punya langkah runtut, jelas, dan ada akhirnya.
- [ ] Simbol flowchart yang kupakai sesuai fungsinya.
- [ ] Aku sudah uji flowchart dengan minimal 2 kasus (normal & kasus berbeda).

## Ringkasan

Algoritma dan flowchart adalah ** dua sisi sama mata** dalam pemikiran komputasional: algoritma adalah **langkah tertulis**, sedangkan flowchart adalah **representasi visual**. Kemampuan membuat flowchart yang benar adalah skill fundamental yang harus dikuasai sebelum mempelajari pemrograman. Melalui simbol standar, aturan struktur, dan praktik masalah sehari-hari, siswa kelas XI bisa mengembangkan kemampuan logika yang akan membantu tidak hanya di pelajaran Informatika, tetapi juga dalam pemecahan masalah umum.

---

*Disusun untuk Catatan AI dan Informatika Nate · natedekaka.github.io · 2026-12-24*
