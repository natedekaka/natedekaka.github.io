---
title: "Dasar Pemrograman Python untuk Pemula (Bagian 8: Mini Proyek Kuis Skor Sederhana)"
date: 2027-01-02
publishedAt: "2027-01-02T03:00:00Z"
description: "Mini proyek Python untuk pemula: buat kuis skor sederhana dengan list of dict, perulangan, percabangan, dan fungsi. Bisa dijalankan di Google Colab."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "proyek", "kuis"]
tags: ["informatika-sma", "kelas-xi", "python", "proyek", "kuis"]
seri:
  id: python-dasar-pemula
  judul: "Dasar Pemrograman Python untuk Pemula"
  bagian: 8
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "dokumentasi resmi; akses 2027-01-02"
  - nama: "Python Documentation - Data Structures"
    url: "https://docs.python.org/3/tutorial/datastructures.html"
    catatan: "referensi list dan dictionary; akses 2027-01-02"
  - nama: "Python Documentation - random.shuffle"
    url: "https://docs.python.org/3/library/random.html#random.shuffle"
    catatan: "referensi resmi pengacakan urutan list (opsional); akses 2027-01-02"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "platform latihan interaktif; akses 2027-01-02"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-8/cover.svg"
draft: false
---

Setelah [Bagian 7: Mini Proyek Aplikasi Nilai](/artikel/2026/12/dasar-pemrograman-python-pemula-bagian-7/), kamu sudah bisa merangkai banyak konsep jadi satu program. Di bagian 8 ini kita buat proyek kecil lain dengan rasa berbeda: **kuis skor sederhana**.

Proyek ini cocok untuk latihan karena memakai bahan-bahan inti seri [Python Dasar di Mulai di Sini](/mulai/): list, dictionary, perulangan, percabangan, fungsi, dan input.

![Ilustrasi mini proyek kuis skor Python](/images/artikel/dasar-pemrograman-python-pemula-bagian-8/cover.svg)

*Gambar: ilustrasi orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah praktik ini, kamu diharapkan dapat:

- Menyimpan data soal dalam struktur `list` berisi `dict`.
- Menampilkan soal satu per satu dengan perulangan.
- Memeriksa jawaban pengguna dengan percabangan.
- Menghitung skor dan menampilkan hasil akhir.
- Memecah program menjadi fungsi sederhana.

## Prasyarat

- Sudah mengikuti Bagian 1–7 (minimal paham variabel, if/else, for, list/dict, fungsi).
- Akun Google untuk membuka Google Colab (gratis).

## Alat & bahan

- Browser + [Google Colab](https://colab.research.google.com/).
- Tidak perlu instalasi Python di komputer.

## Estimasi waktu

- 30–45 menit.

## Langkah-langkah

### Langkah 1 — Siapkan data soal

**Lakukan:** buat sel baru di Colab, lalu ketik kode ini.

```python
soal = [
    {
        "pertanyaan": "Ibu kota Indonesia adalah?",
        "jawaban": "jakarta"
    },
    {
        "pertanyaan": "2 + 5 = ?",
        "jawaban": "7"
    },
    {
        "pertanyaan": "Tipe data untuk teks di Python disebut?",
        "jawaban": "string"
    }
]
```

**Hasil yang diharapkan:** tidak ada output, tapi data soal tersimpan di variabel `soal`.

### Langkah 2 — Buat fungsi untuk menanyakan satu soal

```python
def tanya(pertanyaan, jawaban_benar):
    jawaban = input(pertanyaan + " ")
    if jawaban.strip().lower() == jawaban_benar.lower():
        print("Benar! +10")
        return 10
    else:
        print("Belum tepat. Jawaban:", jawaban_benar)
        return 0
```

**Hasil yang diharapkan:** fungsi siap dipakai; `strip()` membersihkan spasi dan `lower()` menyamakan huruf besar/kecil.

### Langkah 3 — Jalankan kuis dengan perulangan

```python
def jalankan_kuis(daftar_soal):
    skor = 0
    for item in daftar_soal:
        skor += tanya(item["pertanyaan"], item["jawaban"])
        print()  # baris kosong agar rapi
    return skor
```

**Hasil yang diharapkan:** program bisa memproses semua soal tanpa menulis kode berulang.

### Langkah 4 — Tampilkan hasil akhir

```python
def tampilkan_hasil(skor, total_soal):
    maksimal = total_soal * 10
    print("Skor akhir:", skor, "/", maksimal)
    if skor == maksimal:
        print("Hebat! Semua benar.")
    elif skor >= maksimal // 2:
        print("Bagus, terus latihan.")
    else:
        print("Coba lagi, kamu pasti bisa.")
```

**Hasil yang diharapkan:** ada umpan balik yang jelas sesuai skor.

### Langkah 5 — Gabungkan dan jalankan

```python
skor_akhir = jalankan_kuis(soal)
tampilkan_hasil(skor_akhir, len(soal))
```

**Hasil yang diharapkan:** kuis berjalan dari awal sampai akhir, lalu menampilkan skor.

## Contoh jalannya program

```text
Ibu kota Indonesia adalah? Jakarta
Benar! +10

2 + 5 = ? 7
Benar! +10

Tipe data untuk teks di Python disebut? string
Benar! +10

Skor akhir: 30 / 30
Hebat! Semua benar.
```

## Verifikasi hasil

- [ ] Semua soal muncul bergantian.
- [ ] Jawaban benar menambah skor 10.
- [ ] Jawaban salah menampilkan jawaban yang benar.
- [ ] Skor akhir sesuai jumlah jawaban benar.
- [ ] Program tidak error saat dijalankan di Colab.

## Troubleshooting

- **`NameError: name 'soal' is not defined`:** jalankan sel Langkah 1 dulu.
- **Input dianggap salah padahal benar:** pastikan ada `lower()`/`strip()` (contoh: "Jakarta" vs "jakarta").
- **Kuis langsung selesai:** cek apakah `soal` berisi data dan loop memakai `daftar_soal`.
- **Skor tidak bertambah:** pastikan `skor += tanya(...)` dan fungsi mengembalikan angka.

## Tantangan lanjutan

1. Tambah 2 soal baru ke list `soal`.
2. Acak urutan soal dengan `random.shuffle(soal)` sebelum kuis dimulai (lihat dokumentasi `random`).
3. Simpan skor ke file teks (mengulang materi file di Bagian 7).
4. Buat kategori: Matematika / Informatika / Umum.

## Foto konteks

![Layar laptop menampilkan kode pemrograman](/images/artikel/dasar-pemrograman-python-pemula-bagian-8/foto-programming-code.jpg)

*Foto: kode pemrograman di layar (HTML/JavaScript). Martin Vorel (karya sendiri), via Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), https://commons.wikimedia.org/wiki/File:Programming_code.jpg (akses 2027-01-02; diubah ukurannya).*

## Video pendukung

Video berikut menunjukkan contoh pembuatan kuis Python (bahasa Inggris):

https://www.youtube.com/watch?v=zehwgTB0vV8

*Catatan akses: video YouTube, butuh internet. Jika diblokir jaringan, buka langsung di YouTube dengan akun yang sesuai.*

## Ringkasan

- Mini proyek kuis menggabungkan konsep inti Python: data, loop, if/else, fungsi, dan input.
- Struktur data `list of dict` membuat soal mudah ditambah tanpa mengubah logika utama.
- Program kecil yang rapi lebih mudah diuji dan dikembangkan.
