---
title: "Praktik Searching dan Sorting Pakai Kartu Nama Siswa"
date: 2026-12-27
publishedAt: "2026-12-27T01:00:00Z"
description: "Tutorial praktik Kelas X untuk memahami searching dan sorting lewat kartu nama siswa: langkah berurutan, perbandingan, verifikasi, troubleshooting, dan latihan."
kelas: "X"
elemen: "BK"
topik: ["berpikir-komputasional", "algoritma", "searching-sorting"]
tags: ["informatika-sma", "kelas-x", "searching", "sorting", "algoritma", "berpikir-komputasional", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase E (Berpikir Komputasional)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-e/"
    catatan: "sumber resmi; Fase E BK mencakup strategi algoritmik standar seperti pencarian dan pengurutan; akses 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-27"
  - nama: "CS Unplugged - Searching Algorithms"
    url: "https://www.csunplugged.org/en/topics/searching-algorithms/"
    catatan: "sumber edukasi kredibel; konsep pencarian/algoritma; akses 2026-12-27"
  - nama: "CS Unplugged - Sorting Algorithms"
    url: "https://www.csunplugged.org/en/topics/sorting-algorithms/"
    catatan: "sumber edukasi kredibel; konsep pengurutan/algoritma; akses 2026-12-27"
  - nama: "BBC Bitesize - What is searching and sorting?"
    url: "https://www.bbc.co.uk/bitesize/topics/z7d634j/articles/z8bkwmn"
    catatan: "sumber edukasi kredibel; pengantar searching & sorting; akses 2026-12-27"
image: "/images/artikel/praktik-searching-dan-sorting-pakai-kartu-nama-siswa-kelas-x/cover.svg"
draft: false
---

Mencari satu nama di tumpukan kartu yang berantakan terasa lambat. Tapi kalau kartunya sudah urut A–Z, pencarian jadi jauh lebih mudah. Dari aktivitas sederhana ini, siswa bisa memahami dua ide penting algoritma: **searching (pencarian)** dan **sorting (pengurutan)**.

Tutorial ini adalah praktik kelas yang bisa langsung dilakukan dengan kartu nama/index card.

![Ilustrasi kartu nama siswa untuk praktik searching dan sorting](/images/artikel/praktik-searching-dan-sorting-pakai-kartu-nama-siswa-kelas-x/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Menjelaskan perbedaan searching dan sorting dengan contoh nyata.
- Melakukan praktik linear search menggunakan kartu nama.
- Melakukan praktik sorting (mengurutkan) data secara manual.
- Membandingkan jumlah langkah pencarian pada data acak vs data terurut.
- Menyimpulkan mengapa data terurut membantu pencarian.

## Prasyarat

- Pengetahuan: mengenal urutan alfabet (A–Z) dan perbandingan sederhana.
- Tidak perlu laptop/koding (praktik unplugged).
- Sikap: teliti saat membandingkan dan mencatat langkah.

## Alat & bahan

- 10–20 kartu nama / index card / kertas potong (1 kartu = 1 nama).
- Spidol/pulpen.
- Meja/area untuk menyusun kartu.
- Lembar catat (kertas/spreadsheet) untuk mencatat jumlah langkah.

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 30–45 menit.
- Tingkat: pemula (Kelas X).

## Konsep singkat

- **Searching (pencarian)**: proses menemukan data tertentu dari sekumpulan data.
- **Sorting (pengurutan)**: proses menyusun data berdasarkan aturan (mis. A–Z, kecil–besar).
- **Linear search**: mengecek data satu per satu dari awal sampai ketemu (atau habis).
- Data yang **sudah terurut** biasanya membuat pencarian lebih terarah dan efisien.

![Diagram praktik linear search dan sorting pada kartu nama](/images/artikel/praktik-searching-dan-sorting-pakai-kartu-nama-siswa-kelas-x/diagram-searching-sorting-kartu.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

![Foto tumpukan kartu indeks/kartu catatan sebagai media praktik](/images/artikel/praktik-searching-dan-sorting-pakai-kartu-nama-siswa-kelas-x/foto-kartu-indeks.jpg)

*Foto: kartu indeks (index cards) sebagai contoh media praktik. Sumber: Goatid/Wikimedia Commons, [Index cards](https://commons.wikimedia.org/wiki/File:Index_cards.jpg), lisensi [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), akses 2026-12-27.*

## Langkah-langkah

### Langkah 1 — Siapkan data kartu (acak)

**Lakukan:**
1. Tulis 10–20 nama (atau nama + nomor absen) pada kartu, masing-masing 1 kartu.
2. Acak susunan kartu di meja (jangan urut).
3. Tentukan 1 nama target yang akan dicari (mis. "Dina").

**Hasil yang diharapkan:** Kamu punya kumpulan data acak dan satu target pencarian yang jelas.

### Langkah 2 — Praktik linear search pada data acak

**Lakukan:**
1. Mulai dari kartu paling kiri/atas.
2. Cek kartu satu per satu: "Apakah ini nama target?"
3. Jika belum, lanjut ke kartu berikutnya. Jika ya, berhenti.
4. Catat berapa kali kamu melakukan pengecekan sampai ketemu.

**Hasil yang diharapkan:** Nama target ditemukan setelah sejumlah langkah (mis. 4 cek). Kamu bisa menyebut jumlah langkahnya.

### Langkah 3 — Lakukan sorting (urutkan A–Z)

**Lakukan:**
1. Ambil semua kartu kembali dalam kondisi acak.
2. Urutkan kartu berdasarkan nama A–Z secara manual. Contoh cara sederhana (selection sort gaya manual):
   - cari nama yang paling awal alfabetnya dari tumpukan,
   - letakkan di posisi pertama,
   - ulangi untuk sisa kartu.
3. Pastikan hasil akhir sudah urut dari A sampai Z.

**Hasil yang diharapkan:** Susunan kartu menjadi terurut A–Z (mis. Andi, Budi, Dina, Rina, Sari).

### Langkah 4 — Cari lagi pada data terurut

**Lakukan:**
1. Gunakan target nama yang sama (mis. "Dina").
2. Cari lagi di kartu yang sudah urut.
3. Catat jumlah langkah pengecekan.
4. Bandingkan dengan hasil Langkah 2.

**Hasil yang diharapkan:** Kamu melihat perbedaan jumlah langkah. Pada data terurut, proses mencari terasa lebih terarah (dan bisa lebih sedikit langkah).

### Langkah 5 — Catat perbandingan dalam tabel

**Lakukan:**
1. Buat tabel sederhana di kertas/spreadsheet.
2. Isi hasil percobaan.

| Kondisi data | Target | Jumlah cek (langkah) | Keterangan |
|---|---|---:|---|
| Acak | Dina | 4 | Cek satu per satu sampai ketemu |
| Terurut A–Z | Dina | 3 | Lebih mudah menebak posisi |

*Catatan: angka di tabel adalah contoh; hasil kelompokmu bisa berbeda.*

**Hasil yang diharapkan:** Ada bukti perbandingan yang bisa didiskusikan, bukan hanya "terasa lebih cepat".

## Verifikasi hasil

- [ ] Ada set kartu data (acak) dan target pencarian yang jelas.
- [ ] Kamu melakukan linear search dan mencatat jumlah langkah.
- [ ] Kartu berhasil diurutkan A–Z.
- [ ] Kamu membandingkan pencarian pada data acak vs terurut.
- [ ] Kamu bisa menjelaskan bedanya searching dan sorting.

Jika semua cek terpenuhi, praktik berhasil.

## Troubleshooting / kesalahan umum

- **Gejala:** Hasil langkah tiap kelompok berbeda jauh. → **Penyebab:** Posisi target memang berbeda/acak. → **Solusi:** Ini normal; lakukan beberapa percobaan lalu bandingkan pola.
- **Gejala:** Bingung saat mengurutkan. → **Penyebab:** Tidak ada aturan urut yang disepakati. → **Solusi:** Sepakati aturan dulu (A–Z, huruf besar/kecil dianggap sama).
- **Gejala:** Kartu "hilang"/dobel. → **Penyebab:** Data tidak tertata. → **Solusi:** Hitung jumlah kartu sebelum dan sesudah sorting.
- **Gejala:** Mengira sorting dan searching sama. → **Penyebab:** Keduanya sama-sama memproses data. → **Solusi:** Ingat: *sorting* menata, *searching* menemukan.

## Tantangan lanjutan

1. Coba cari nama yang **tidak ada** di tumpukan. Berapa langkah linear search sampai yakin tidak ada?
2. Coba urutkan berdasarkan **nomor absen** (angka), bukan nama.
3. Bandingkan dua cara sorting manual (mis. selection vs insertion sederhana). Mana yang lebih mudah dijelaskan?
4. Jika data 100 kartu, strategi apa yang akan kamu pakai?

## Video pembelajaran

[What’s the fastest way to alphabetize your bookshelf? - Chand John (TED-Ed)](https://www.youtube.com/watch?v=WaNLJf8xzC4)

[Select-sort with Gypsy folk dance (AlgoRythmics)](https://www.youtube.com/watch?v=Ns4TPTC8whw)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris/visual (konsep sorting relevan sebagai pelengkap); bukan pengganti praktik langkah-langkah di artikel.

## Ringkasan

- **Searching** adalah proses menemukan data; **sorting** adalah proses mengurutkan data.
- **Linear search** mengecek data satu per satu sampai target ditemukan.
- Data yang terurut membuat pencarian lebih terarah dan mudah dikelola.
- Praktik kartu nama membantu melihat algoritma secara nyata, bukan hanya teori.
