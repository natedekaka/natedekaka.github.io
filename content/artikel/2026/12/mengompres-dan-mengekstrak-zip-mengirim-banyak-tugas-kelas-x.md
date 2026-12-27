---
title: "Mengompres dan Mengekstrak File ZIP: Mengirim Banyak Tugas dalam Satu File"
date: 2026-12-27
publishedAt: "2026-12-27T16:00:00Z"
description: "Tutorial praktik Kelas X mengompres dan mengekstrak file ZIP: teori kompresi, cara zip folder tugas, kirim, lalu ekstrak dan cek isinya."
kelas: "X"
elemen: "TIK"
topik: ["literasi-digital", "manajemen-file", "produktivitas"]
tags: ["informatika-sma", "kelas-x", "zip", "kompres", "ekstrak", "manajemen-file", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase E"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-e/"
    catatan: "sumber resmi; Fase E (Kelas X) mencakup literasi digital dan pemanfaatan TIK; akses 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-27"
  - nama: "PKWARE - APPNOTE.TXT (ZIP File Format Specification)"
    url: "https://pkware.cachefly.net/webdocs/casestudies/APPNOTE.TXT"
    catatan: "sumber primer/spesifikasi format ZIP; akses 2026-12-27"
  - nama: "Microsoft Support - Zip and unzip files"
    url: "https://support.microsoft.com/en-us/windows/zip-and-unzip-files-8d28fa72-f2f9-712f-67df-f80cf89fd4e5"
    catatan: "panduan resmi penggunaan ZIP di Windows; akses 2026-12-27"
image: "/images/artikel/mengompres-dan-mengekstrak-zip-mengirim-banyak-tugas-kelas-x/cover.svg"
draft: false
---

Kalau harus mengirim 10 file tugas, mengirim satu per satu itu ribet dan rawan ada yang ketinggalan. Solusinya: jadikan satu paket **ZIP**.

Tutorial ini membahas teorinya (apa itu kompresi/ZIP) lalu praktik: kompres folder tugas, kirim, ekstrak, dan cek isinya.

![Ilustrasi kompres dan ekstrak file ZIP](/images/artikel/mengompres-dan-mengekstrak-zip-mengirim-banyak-tugas-kelas-x/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Menjelaskan apa itu kompresi, arsip, ZIP, dan ekstrak.
- Mengompres folder tugas menjadi satu file ZIP.
- Mengekstrak file ZIP dengan benar.
- Mengecek isi hasil ekstrak agar tidak ada file yang hilang/rusak.

## Prasyarat

- Bisa mengelola file/folder dasar.
- Punya folder tugas contoh berisi beberapa file.

## Alat & bahan

- Laptop/PC (Windows/Linux/macOS).
- File manager bawaan (File Explorer/Finder/Files).
- Folder latihan: `Tugas-Informatika/` berisi 3–10 file.

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 25–35 menit.
- Tingkat: pemula (Kelas X).

## Teori dasar

| Istilah | Arti sederhana | Contoh |
|---|---|---|
| **Kompresi (compression)** | Cara mengecilkan ukuran data dengan teknik pengkodean | file jadi lebih kecil/lebih mudah dikirim |
| **Lossless** | Kompresi tanpa kehilangan data; isi bisa kembali sama persis | ZIP umumnya lossless untuk file dokumen |
| **Arsip (archive)** | Paket yang membungkus satu atau banyak file jadi satu wadah | `Tugas.zip` berisi banyak file |
| **ZIP** | Format arsip/kompresi yang sangat umum | `Tugas-Informatika.zip` |
| **Ekstrak (unzip/extract)** | Mengeluarkan kembali isi ZIP menjadi file/folder biasa | ZIP → folder asli |
| **Kompres vs Ekstrak** | Kompres = bungkus/kecilkan; Ekstrak = buka kembalikan | zip lalu unzip |

**Kenapa ZIP berguna?**
- Mengirim banyak file jadi **1 file** saja.
- Menjaga struktur folder tetap rapi.
- Sering memperkecil ukuran (tergantung jenis file).
- Lebih mudah dicek: satu paket, satu kiriman.

**Sekilas format lain:** selain ZIP ada RAR, 7z, tar.gz. Untuk tugas sekolah, **ZIP** paling aman karena didukung bawaan hampir semua OS.

![Diagram proses kompres, kirim, ekstrak, dan cek ZIP](/images/artikel/mengompres-dan-mengekstrak-zip-mengirim-banyak-tugas-kelas-x/diagram-proses-zip-ekstrak.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Langkah-langkah

### Langkah 1 — Siapkan folder tugas

**Lakukan:**
1. Buat folder `Tugas-Informatika/`.
2. Isi dengan 3 file contoh (boleh .docx/.pdf/.txt/.jpg).
3. Pastikan nama file sudah jelas (pakai pola penamaan yang rapi).

Contoh isi:
- `2026-12-27_Informatika_Laporan-Jaringan_v1.docx`
- `2026-12-27_Informatika_Latihan-Data_v1.xlsx`
- `README.txt`

**Hasil yang diharapkan:** Ada satu folder berisi beberapa file tugas.

### Langkah 2 — Kompres folder menjadi ZIP

**Lakukan (pilih sesuai OS):**
- **Windows (File Explorer):** klik kanan folder `Tugas-Informatika` → *Compress to ZIP file* / *Send to > Compressed (zipped) folder*.
- **macOS (Finder):** klik kanan folder → *Compress "Tugas-Informatika"*.
- **Linux (file manager):** klik kanan folder → *Compress...* → pilih format `.zip`.
- **Linux (terminal, opsional):**

```bash
zip -r Tugas-Informatika.zip Tugas-Informatika/
```

**Hasil yang diharapkan:** Muncul file `Tugas-Informatika.zip`.

### Langkah 3 — Kirim/mindahkan ZIP lalu cek

**Lakukan:**
1. Lihat ukuran file ZIP (klik kanan → Properties/Get Info).
2. Simulasikan "kirim": upload ke Google Drive / lampirkan email / pindah ke flashdisk / kirim ke folder lain.
3. Pastikan nama ZIP jelas, mis. `2026-12-27_Informatika_Tugas-Pekan4.zip`.

**Hasil yang diharapkan:** Satu file ZIP siap dikirim (bukan 10 file terpisah).

### Langkah 4 — Ekstrak ZIP

**Lakukan:**
- **Windows:** klik kanan ZIP → *Extract All...* → pilih lokasi → Extract.
- **macOS:** double-click file ZIP.
- **Linux (file manager):** klik kanan ZIP → *Extract Here* / *Extract to...*.
- **Linux (terminal, opsional):**

```bash
unzip Tugas-Informatika.zip -d tujuan/
```

**Hasil yang diharapkan:** Folder `Tugas-Informatika/` muncul kembali di lokasi tujuan.

### Langkah 5 — Cek isi hasil ekstrak

**Lakukan:**
1. Bandingkan jumlah file: sebelum kompres vs sesudah ekstrak.
2. Buka 1–2 file untuk memastikan tidak rusak.
3. Cek struktur folder tidak dobel (mis. `Tugas-Informatika/Tugas-Informatika/...`).

**Hasil yang diharapkan:** Isi ZIP utuh, lengkap, dan bisa dibuka.

![Contoh tangkapan layar proses zip dan ekstrak](/images/artikel/mengompres-dan-mengekstrak-zip-mengirim-banyak-tugas-kelas-x/screenshot-zip-ekstrak.png)

*Gambar: tangkapan layar contoh proses kompres dan ekstrak (karya sendiri, diambil 2026-12-27). Tampilan file manager/terminal dapat berbeda di tiap perangkat.*

## Verifikasi hasil

- [ ] File `.zip` berhasil dibuat.
- [ ] ZIP berisi folder/file yang benar.
- [ ] Hasil ekstrak memiliki jumlah file yang sama.
- [ ] File hasil ekstrak bisa dibuka.
- [ ] Tidak ada folder dobel setelah ekstrak.

## Troubleshooting / kesalahan umum

- **Gejala:** Penerima bilang file kurang. → **Penyebab:** belum semua file masuk folder sebelum di-zip. → **Solusi:** cek isi folder dulu, lalu kompres ulang.
- **Gejala:** Setelah ekstrak ada folder dobel. → **Penyebab:** cara ekstrak/struktur arsip. → **Solusi:** gunakan "Extract to..." ke folder tujuan yang jelas.
- **Gejala:** ZIP tidak bisa dibuka. → **Penyebab:** unduhan tidak lengkap/rusak. → **Solusi:** unduh ulang, cek ukuran file.
- **Gejala:** Ukuran ZIP hampir sama. → **Penyebab:** file sudah terkompres (mis. JPG/MP4). → **Solusi:** normal; tujuan ZIP tetap praktis untuk bundling.
- **Gejala:** File tidak bisa diekstrak (password). → **Penyebab:** ZIP dienkripsi. → **Solusi:** minta password dari pengirim; gunakan password aman.

## Tantangan lanjutan

1. Buat ZIP berisi folder per mapel (struktur rapi).
2. Bandingkan ukuran folder asli vs ZIP dan catat selisihnya.
3. Coba ekstrak di perangkat/OS berbeda untuk memastikan kompatibel.
4. Buat aturan penamaan ZIP kelas: `YYYY-MM-DD_Mapel_NamaTugas_NamaSiswa.zip`.

## Video pembelajaran

[How to Zip and Unzip Files in Windows 11 (Tech Tips with Brian Sensei)](https://www.youtube.com/watch?v=a_7oAFR7jOY)

[EASY! How to Zip Files and Folders in Less Than 1 Minute (Mac & Windows PCs) (Lifey Guy)](https://www.youtube.com/watch?v=wUp8RgMj5KQ)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris sebagai pelengkap praktik.

## Ringkasan

- **ZIP** adalah arsip/kompresi untuk membungkus banyak file jadi satu paket.
- Kompresi ZIP umumnya **lossless**, jadi isi bisa kembali utuh saat diekstrak.
- Praktik aman: kompres → kirim → ekstrak → **cek isi**.
- Nama ZIP yang jelas membantu guru/teman menemukan tugas dengan cepat.
