---
title: "Studi Kasus Spreadsheet: Rekap Nilai Kelas dari Data Mentah sampai Ringkasan (Kelas X)"
date: 2027-01-02
publishedAt: "2027-01-02T02:00:00Z"
description: "Tutorial praktik Kelas X: studi kasus rekap nilai kelas di spreadsheet dari data mentah sampai ringkasan. Rapikan data, hitung AVERAGE/MAX/MIN, beri status, lalu urutkan dan filter."
kelas: "X"
elemen: "TIK"
topik: ["aplikasi-perkantoran", "spreadsheet", "analisis-data"]
tags: ["informatika-sma", "kelas-x", "tik", "spreadsheet", "google-sheets", "microsoft-excel", "tutorial", "studi-kasus"]
seri:
  id: spreadsheet-dasar-kelas-x
  judul: "Spreadsheet Dasar Kelas X"
  bagian: 5
  total: 5
sumber:
  - nama: "Microsoft Support - AVERAGE function"
    url: "https://support.microsoft.com/en-us/office/average-function-047bac88-d466-426c-a32b-8f33eb960cf6"
    catatan: "referensi resmi fungsi AVERAGE; akses 2027-01-02"
  - nama: "Microsoft Support - MAX function"
    url: "https://support.microsoft.com/en-us/office/max-function-e0012414-9ac8-4b34-9a47-73e662c08098"
    catatan: "referensi resmi fungsi MAX; akses 2027-01-02"
  - nama: "Microsoft Support - MIN function"
    url: "https://support.microsoft.com/en-us/office/min-function-61635d12-920f-4ce2-a70f-96f202dcc152"
    catatan: "referensi resmi fungsi MIN; akses 2027-01-02"
  - nama: "Microsoft Support - Sort data in a range or table"
    url: "https://support.microsoft.com/en-us/office/sort-data-in-a-range-or-table-62d0b95d-2a90-4610-a6ae-2e545c4a4654"
    catatan: "referensi resmi sortir data di Excel; akses 2027-01-02"
  - nama: "Microsoft Support - Filter data in a range or table"
    url: "https://support.microsoft.com/en-us/office/filter-data-in-a-range-or-table-01832226-31b5-4568-8806-38c37dcc180e"
    catatan: "referensi resmi filter data di Excel; akses 2027-01-02"
image: "/images/artikel/studi-kasus-rekap-nilai-kelas-spreadsheet-kelas-x/cover.svg"
draft: false
---

Kamu sudah belajar fungsi dasar, sortir/filter, merapikan data, sampai rumus IF. Sekarang saatnya menggabungkan semuanya dalam satu **studi kasus nyata**: mengolah rekap nilai kelas dari data mentah sampai jadi ringkasan yang bisa dibaca.

Ini bagian 5 (penutup) jalur [Spreadsheet Dasar di Mulai di Sini](/mulai/). Kalau butuh mengulang dasar, lihat [AVERAGE, MAX, MIN](/artikel/2026/12/fungsi-average-max-min-nilai-ulangan-kelas-x/), [Sort & Filter](/artikel/2026/12/mengurutkan-menyaring-data-sort-filter-kelas-x/), dan [Membersihkan Data Kotor](/artikel/2026/12/membersihkan-data-kotor-di-spreadsheet-hapus-duplikat-kelas-x/).

![Ilustrasi studi kasus rekap nilai kelas di spreadsheet](/images/artikel/studi-kasus-rekap-nilai-kelas-spreadsheet-kelas-x/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti studi kasus ini, kamu dapat:

- Mengolah data nilai mentah menjadi tabel yang rapi.
- Menghitung rata-rata, nilai tertinggi, dan nilai terendah kelas.
- Memberi status tuntas/remidi dengan rumus sederhana.
- Menyaring dan mengurutkan data untuk menjawab pertanyaan tertentu.
- Membuat ringkasan singkat yang bisa dipakai untuk keputusan kelas.

## Prasyarat

- Sudah mencoba dasar spreadsheet (isi tabel, rumus `=`, rentang sel).
- Mengenal AVERAGE/MAX/MIN, Sort & Filter, dan konsep data bersih.

## Alat & bahan

- Google Sheets atau Microsoft Excel (salah satu saja).
- Data contoh di artikel ini (bisa diketik ulang).
- Browser/internet (jika memakai Google Sheets).

## Estimasi waktu

- 30–45 menit.

## Data contoh (mentah)

Bayangkan kamu diminta merekap nilai ulangan Informatika. Data awalnya seperti ini (ada baris kosong dan satu nama duplikat):

| Nama | Kelas | Nilai |
|---|---|---:|
| Adit | X-1 | 78 |
| Sinta | X-1 | 92 |
| Bima | X-1 | 65 |
|  |  |  |
| Rani | X-1 | 88 |
| Adit | X-1 | 78 |
| Dewa | X-1 | 74 |
| Lala | X-1 | 95 |
| Gilang | X-1 | 60 |

> Data ini dummy (contoh). Jangan memasukkan data pribadi asli ke contoh publik.

## Langkah-langkah

![Diagram alur studi kasus rekap nilai](/images/artikel/studi-kasus-rekap-nilai-kelas-spreadsheet-kelas-x/diagram-alur-rekap-nilai.svg)

*Gambar: diagram alur studi kasus (karya sendiri).*

### Langkah 1 — Salin data dan rapikan

**Lakukan:**
1. Buat sheet baru, lalu ketik data contoh di atas (kolom A: Nama, B: Kelas, C: Nilai).
2. Hapus baris kosong.
3. Cek duplikat (nama+kelas+nilai sama). Di contoh ini, baris **Adit** ganda — hapus salah satunya.

**Hasil yang diharapkan:** tabel berisi 7 baris data siswa yang unik, tanpa baris kosong.

### Langkah 2 — Hitung ringkasan kelas (AVERAGE, MAX, MIN)

Di bawah tabel (misalnya baris ringkasan), masukkan rumus:

```text
=AVERAGE(C2:C8)
=MAX(C2:C8)
=MIN(C2:C8)
```

(Sesuaikan rentang `C2:C8` dengan posisi datamu.)

**Hasil yang diharapkan:**
- Rata-rata = **78,86** (dibulatkan sesuai tampilan)
- Nilai tertinggi = **95** (Lala)
- Nilai terendah = **60** (Gilang)

### Langkah 3 — Tambah kolom Status (Tuntas/Remidi)

Tambahkan kolom **D** bernama `Status`. Misal KKM = 75, isi D2:

```text
=IF(C2>=75,"Tuntas","Remidi")
```

Salin rumus ke bawah.

**Hasil yang diharapkan:** siswa dengan nilai >= 75 berstatus *Tuntas*, sisanya *Remidi* (Bima 65, Dewa 74, Gilang 60).

### Langkah 4 — Urutkan dan filter untuk menjawab pertanyaan

**Lakukan:**
1. Urutkan kolom **Nilai** dari terbesar ke terkecil (descending) untuk melihat peringkat.
2. Aktifkan **Filter**, lalu filter kolom **Status = Remidi**.

**Hasil yang diharapkan:** saat difilter Remidi, hanya muncul Bima, Dewa, Gilang. Kamu langsung tahu siapa yang perlu tindak lanjut.

### Langkah 5 — Buat ringkasan kecil

Buat blok ringkasan di samping/bawah tabel, misalnya:

| Ringkasan | Nilai |
|---|---:|
| Rata-rata kelas | 78,86 |
| Nilai tertinggi | 95 |
| Nilai terendah | 60 |
| Jumlah siswa | 7 |
| Jumlah remidi | 3 |

Untuk jumlah siswa/remidi kamu bisa pakai `COUNTA`/`COUNTIF` (opsional, sesuai kemampuan).

**Hasil yang diharapkan:** ada satu blok ringkasan yang bisa dibaca guru/wali kelas tanpa melihat baris data satu per satu.

## Verifikasi hasil

Cek cepat:

- [ ] Tidak ada baris kosong/duplikat.
- [ ] Rumus AVERAGE/MAX/MIN mengacu ke rentang yang benar.
- [ ] Status Tuntas/Remidi sesuai KKM.
- [ ] Filter Remidi menampilkan siswa yang tepat.
- [ ] Ringkasan sesuai data.

## Troubleshooting

- **Rata-rata kelihatan aneh:** pastikan rentang tidak ikut baris judul/teks.
- **Status semua Tuntas/Remidi:** cek operator (`>=`) dan nilai KKM.
- **Filter tidak muncul semua baris:** matikan filter dulu, lalu aktifkan lagi pada seluruh tabel.
- **Angka tidak ikut terhitung:** kemungkinan tersimpan sebagai teks; ubah ke format angka.

## Tantangan lanjutan

1. Tambah kolom **Nilai 2** lalu hitung rata-rata tiap siswa.
2. Gunakan `COUNTIF` untuk menghitung jumlah Tuntas/Remidi otomatis.
3. Tambahkan Conditional Formatting warna merah untuk Remidi (lihat [Otomasi Spreadsheet Dasar](/artikel/2026/12/otomasi-spreadsheet-dasar-if-xlookup-conditional-formatting-kelas-x/)).

## Foto konteks

![Laptop dengan tampilan spreadsheet di notebook](/images/artikel/studi-kasus-rekap-nilai-kelas-spreadsheet-kelas-x/foto-lab-notebook-spreadsheet.jpg)

*Foto: lab notebook menampilkan program spreadsheet di layar. MikeRun (karya sendiri), via Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), https://commons.wikimedia.org/wiki/File:Lab-notebook-spreadsheet-simulation.jpg (akses 2027-01-02; diubah ukurannya).*

## Video pendukung

Video berikut (resmi Google, bahasa Inggris) menunjukkan cara sortir dan filter data di Google Sheets — langkah yang kamu pakai di studi kasus ini:

https://www.youtube.com/watch?v=zQrPZvednYA

*Catatan akses: video YouTube, butuh internet. Jika diblokir jaringan, buka langsung di YouTube dengan akun yang sesuai.*

## Ringkasan

- Studi kasus yang baik mengikuti alur: **rapikan → hitung → beri status → urutkan/filter → ringkas**.
- Rumus dasar (AVERAGE/MAX/MIN/IF) jadi berguna saat dipakai untuk menjawab pertanyaan nyata.
- Spreadsheet yang rapi membantu mengambil keputusan, bukan sekadar menyimpan angka.
