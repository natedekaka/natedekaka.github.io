---
title: "Latihan Logika Python: Dari Soal Cerita ke Kode"
date: 2027-01-01
publishedAt: "2027-01-01T11:00:00Z"
description: "Latihan Kelas XI menerjemahkan soal cerita ke kode Python: pola input-proses-output, contoh if/elif/else bertahap, uji kasus, dan kesalahan umum."
kelas: "XI"
elemen: "AP"
topik: ["python", "algoritma", "pemrograman", "logika"]
tags: ["python", "algoritma", "pemrograman", "kelas-xi", "logika", "latihan"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; Fase F (Kelas XI-XII), acuan Algoritma dan Pemrograman; akses 2027-01-01"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2027-01-01"
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/"
    catatan: "dokumentasi resmi Python; akses 2027-01-01"
  - nama: "Python Documentation - More Control Flow Tools"
    url: "https://docs.python.org/3/tutorial/controlflow.html"
    catatan: "dokumentasi resmi Python (if/elif/else, for, while); akses 2027-01-01"
image: "/images/artikel/latihan-logika-python-dari-soal-cerita-ke-kode/diagram-soal-cerita-ke-kode.svg"
draft: false
---

Banyak siswa bisa paham sintaks Python, tapi bingung saat ketemu soal cerita: *"Kalau belanja lebih dari 100 ribu dapat diskon..."* atau *"Jika nilai di bawah 75 maka remedial..."*. Masalahnya biasanya bukan di Python-nya, tapi di langkah menerjemahkan masalah ke logika.

Artikel ini melatih pola sederhana: **soal cerita → input/proses/output → kode → uji**. Kalau kamu masih baru dengan dasar Python, mulai dulu dari [Dasar Pemrograman Python Pemula (Bagian 1)](/artikel/2026/12/dasar-pemrograman-python-pemula-bagian-1/).

![Diagram alur mengubah soal cerita menjadi kode Python: pahami soal, rancang input-proses-output, tulis kode, lalu uji](/images/artikel/latihan-logika-python-dari-soal-cerita-ke-kode/diagram-soal-cerita-ke-kode.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mengikuti latihan ini, kamu diharapkan dapat:

- Mengidentifikasi **input, proses, output** dari soal cerita.
- Menerjemahkan aturan sehari-hari menjadi kondisi `if`, `elif`, `else`.
- Menulis kode Python sederhana dari soal cerita.
- Menguji kode dengan beberapa kasus (termasuk batas).

## Pola 4 langkah

Gunakan pola ini sebelum menulis kode:

1. **Pahami soal** — Apa yang diketahui? Apa yang diminta?
2. **Rancang logika** — Tentukan input, proses (aturan/rumus), output.
3. **Tulis kode** — Ubah logika jadi Python.
4. **Uji** — Coba beberapa input, termasuk nilai batas.

Contoh cepat:

> "Jika total belanja lebih dari 100.000, pembeli dapat diskon 10%."

- Input: `total_belanja`
- Proses: jika `total_belanja > 100000`, hitung diskon 10%
- Output: `total_bayar`

## Contoh 1: Diskon belanja

**Soal cerita:** Sebuah toko memberi diskon 10% jika total belanja lebih dari Rp100.000. Jika tidak, tidak ada diskon. Tampilkan total yang harus dibayar.

**Rancang logika:**

| Input | Proses | Output |
|---|---|---|
| `total` (angka) | Jika `total > 100000`, bayar = `total * 0.9` | total bayar |

**Kode:**

```python
total = int(input("Masukkan total belanja: "))

if total > 100000:
    bayar = total * 0.9
    print("Dapat diskon 10%")
else:
    bayar = total
    print("Tidak dapat diskon")

print("Total bayar:", bayar)
```

**Uji:**

| Input | Hasil yang diharapkan | Kenapa |
|---|---:|---|
| 120000 | 108000.0 | lebih dari 100000 |
| 80000 | 80000 | tidak lebih dari 100000 |
| 100000 | 100000 | batas: soal bilang "lebih dari 100000" |

Perhatikan kasus batas `100000`: karena syaratnya `> 100000`, maka 100000 **tidak** dapat diskon.

## Contoh 2: Lulus atau remedial

**Soal cerita:** Seorang siswa dinyatakan lulus jika nilainya minimal 75. Jika kurang dari 75, siswa harus remedial.

**Rancang logika:**

- Input: `nilai`
- Proses: cek apakah `nilai >= 75`
- Output: "Lulus" atau "Remedial"

**Kode:**

```python
nilai = int(input("Masukkan nilai: "))

if nilai >= 75:
    print("Lulus")
else:
    print("Remedial")
```

**Uji:** `75` → Lulus, `74` → Remedial, `90` → Lulus.

Di sini pakai `>=` karena "minimal 75" berarti 75 sudah termasuk lulus.

## Contoh 3: Ongkos kirim bertingkat

**Soal cerita:** Ongkos kirim ditentukan berdasarkan berat paket:
- sampai 1 kg: Rp10.000
- lebih dari 1 kg sampai 5 kg: Rp20.000
- lebih dari 5 kg: Rp35.000

**Rancang logika:** ini ada lebih dari dua pilihan, jadi pakai `if/elif/else`.

```python
berat = float(input("Masukkan berat paket (kg): "))

if berat <= 1:
    ongkir = 10000
elif berat <= 5:
    ongkir = 20000
else:
    ongkir = 35000

print("Ongkos kirim: Rp", ongkir)
```

**Uji:**

| Berat | Ongkir | Cek |
|---:|---:|---|
| 0.5 | 10000 | <= 1 kg |
| 1 | 10000 | batas |
| 3 | 20000 | di antara 1 dan 5 |
| 5 | 20000 | batas |
| 6 | 35000 | lebih dari 5 |

Catatan: urutan kondisi penting. Python mengecek dari atas ke bawah dan berhenti di kondisi pertama yang benar.

## Contoh 4: Kategori tiket

**Soal cerita:** Harga tiket berdasarkan usia:
- usia di bawah 5 tahun: gratis
- usia 5 sampai 12 tahun: Rp20.000
- usia 13 sampai 59 tahun: Rp40.000
- usia 60 tahun ke atas: Rp25.000

```python
usia = int(input("Masukkan usia: "))

if usia < 5:
    harga = 0
elif usia <= 12:
    harga = 20000
elif usia <= 59:
    harga = 40000
else:
    harga = 25000

print("Harga tiket: Rp", harga)
```

**Uji batas:** `4` → 0, `5` → 20000, `12` → 20000, `13` → 40000, `59` → 40000, `60` → 25000.

Kasus batas seperti ini penting karena bug logika sering muncul di angka perbatasan.

## Latihan mandiri

Coba kerjakan sendiri dengan pola 4 langkah:

1. **Nilai huruf:** A (>= 90), B (>= 80), C (>= 70), D (>= 60), E (selainnya).
2. **Parkir:** 2 jam pertama Rp5.000, setiap jam berikutnya Rp2.000. (Petunjuk: pikirkan input jam, lalu hitung bertahap.)
3. **Login sederhana:** jika username `"siswa"` dan password `"12345"`, tampilkan "Berhasil login"; selain itu "Gagal".

Untuk soal nomor 3, ingat jangan pakai password asli/data sensitif saat latihan.

## Kesalahan umum

- **Langsung nulis kode** tanpa memahami soal.
- **Salah operator batas**: `>` vs `>=` (beda hasil di nilai batas).
- **Urutan `elif` salah**: cek kondisi besar dulu bisa menelan kondisi kecil.
- **Tidak uji kasus batas**: hanya coba satu input "normal".
- **Tipe data salah**: lupa `int()`/`float()` saat input angka.

## Video pendukung

[Belajar Python [Dasar] - 12 - Latihan Komparasi dan Logika](https://www.youtube.com/watch?v=-FqgZRDRuIM)

*Catatan akses: diperiksa 2027-01-01. Video oleh kanal Kelas Terbuka (Bahasa Indonesia), membahas latihan komparasi dan logika Python. Materi melengkapi latihan soal cerita di artikel ini. Embed memakai domain privasi `youtube-nocookie`.*

## Ringkasan

Menerjemahkan soal cerita ke kode itu keterampilan logika, bukan hafalan sintaks. Gunakan pola: **pahami soal → tentukan input/proses/output → tulis kode → uji kasus biasa dan batas**. Semakin sering latihan, semakin cepat kamu melihat pola masalahnya.

*Catatan penulis: Perlu verifikasi: foto real belum ditambahkan (topik latihan logika pemrograman/abstrak, tidak ada objek/perangkat nyata yang relevan untuk difoto). Jika ada foto kegiatan belajar/coding kelas sendiri yang relevan dan berizin, foto dapat ditambahkan kemudian.*
