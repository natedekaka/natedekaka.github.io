---
title: "Mail Merge Lanjut: Membuat Sertifikat Massal dari Data Spreadsheet (Kelas XI)"
date: 2026-12-28
publishedAt: "2026-12-28T06:00:00Z"
description: "Panduan lengkap mail merge untuk membuat sertifikat massal dari data spreadsheet. Praktik: satu template sertifikat, 30 nama terisi otomatis, siap dicetak atau disimpan sebagai PDF."
kelas: "XI"
elemen: "TIK"
topik: ["aplikasi-perkantoran", "pengolah-kata", "mail-merge", "spreadsheet"]
tags: ["informatika-sma", "kelas-xi", "tik", "mail-merge", "sertifikat", "word", "excel", "google-sheets"]
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "rujukan resmi kurikulum/CP Informatika; elemen TIK mencakup pemanfaatan aplikasi perkantoran untuk produktivitas. Periksa versi/dokumen CP terbaru yang berlaku; akses 2026-12-28."
  - nama: "Microsoft Support - Use mail merge for bulk email, letters, labels, and envelopes"
    url: "https://support.microsoft.com/en-us/office/use-mail-merge-for-bulk-email-letters-labels-and-envelopes-f488ed5b-b849-4c11-9cff-932c49474705"
    catatan: "dokumentasi resmi alur mail merge di Word; akses 2026-12-28."
  - nama: "Microsoft Support - Mail merge using an Excel spreadsheet"
    url: "https://support.microsoft.com/en-us/office/mail-merge-using-an-excel-spreadsheet-858c7d7f-5cc0-4ba1-9a7b-0a948fa3d7d3"
    catatan: "dokumentasi resmi mail merge Word dengan sumber data Excel; akses 2026-12-28."
  - nama: "Google for Developers - Mail merge in Google Docs"
    url: "https://developers.google.com/workspace/docs/api/samples/mail-merge"
    catatan: "contoh resmi jalur mail merge di ekosistem Google (Docs/Sheets/API) sebagai alternatif; akses 2026-12-28."
image: "/images/artikel/mail-merge-sertifikat-massal-spreadsheet-kelas-xi/cover.svg"
draft: false
---

Panitia lomba kelas sudah selesai menilai. Sekarang ada 30 peserta yang harus dapat sertifikat. Kalau satu per satu diketik namanya, lalu dicek, lalu dicetak... waktunya habis dan risiko salah ketik besar.

Solusinya: **mail merge**. Kamu cukup menyiapkan **satu template sertifikat** dan **satu tabel data** (30 nama). Spreadsheet memberi datanya, Word mengisi namanya otomatis — lalu semua sertifikat siap dicetak atau disimpan sebagai PDF.

![Diagram mail merge sertifikat massal dari data spreadsheet](/images/artikel/mail-merge-sertifikat-massal-spreadsheet-kelas-xi/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mempelajari materi ini, kamu dapat:

- Menjelaskan konsep mail merge (template + sumber data + merge field).
- Menyiapkan data spreadsheet yang rapi untuk sertifikat massal.
- Menghubungkan template sertifikat Word dengan data Excel/Sheets.
- Menghasilkan banyak sertifikat (mis. 30 nama) secara otomatis.
- Mengekspor/mencetak hasil mail merge sebagai dokumen siap pakai (cetak/PDF).

## Konsep inti

### Apa itu mail merge?

**Mail merge** adalah fitur untuk membuat banyak dokumen dari satu template dengan mengambil data dari sumber data (data source). Bagian yang berubah (misalnya nama, kelas, peringkat) ditandai dengan **merge field**.

Tiga komponen utama:

| Komponen | Peran | Contoh sertifikat |
|---|---|---|
| **Template (main document)** | Desain dokumen utama | Sertifikat Word dengan tata letak tetap |
| **Sumber data (data source)** | Tabel data penerima | Excel/Sheets berisi Nama, Kelas, Predikat |
| **Merge field** | Tempat data masuk | `«Nama»`, `«Kelas»` |

### Kenapa cocok untuk sertifikat?

Karena sertifikat punya pola yang sama: desain sama, hanya identitas penerima yang berbeda. Mail merge menghindari:
- copy-paste nama satu per satu,
- salah ketik nama,
- format yang geser karena diedit manual.

### Word+Excel vs jalur Google

| Jalur | Cocok untuk | Catatan |
|---|---|---|
| **Word + Excel (utama)** | Sertifikat cetak/PDF, kontrol layout presisi | Paling umum untuk sertifikat; fitur Mailings bawaan Word |
| **Google Docs + Sheets** | Kolaborasi online | Bisa lewat add-on/Apps Script/Docs API; fitur bawaannya tidak selengkap Word Mailings |
| **Canva/alat desain lain** | Desain visual cepat | Ada fitur bulk create, tapi alur/fitur tergantung platform |

Artikel ini fokus ke jalur **Word + Excel** karena paling langsung untuk kebutuhan "siap cetak/PDF".

## Contoh data sertifikat (30 nama)

Siapkan spreadsheet dengan header yang jelas. Contoh kolom:

| No | Nama | Kelas | Predikat | Tanggal |
|---:|---|---|---|---|
| 1 | Adit Pratama | XI-1 | Juara 1 Lomba Poster | 28 Desember 2026 |
| 2 | Bima Sakti | XI-1 | Juara 2 Lomba Poster | 28 Desember 2026 |
| 3 | Citra Dewi | XI-2 | Peserta Aktif | 28 Desember 2026 |
| ... | ... | ... | ... | ... |
| 30 | Zahra Putri | XI-6 | Peserta Aktif | 28 Desember 2026 |

Aturan data:
- baris pertama = **header** (Nama, Kelas, Predikat, Tanggal);
- satu baris = satu penerima sertifikat;
- ejaan nama harus final (cek ulang sebelum merge);
- tidak ada baris kosong di tengah.

![Seseorang bekerja dengan laptop di meja](/images/artikel/mail-merge-sertifikat-massal-spreadsheet-kelas-xi/foto-orang-bekerja-laptop.jpg)
*Foto: Shixart1985 (Wikimedia Commons) · [Focused individual working on a laptop at a desk with a planner and smartphone in a cozy indoor setting.jpg](https://commons.wikimedia.org/wiki/File:Focused_individual_working_on_a_laptop_at_a_desk_with_a_planner_and_smartphone_in_a_cozy_indoor_setting.jpg) · lisensi: [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) · akses 2026-12-28. (diubah: di-resize ke lebar 1280px).*

## Praktik: satu template, 30 nama, siap cetak/PDF

### Langkah 1 — Siapkan data di Excel

1. Buka Excel (atau Google Sheets lalu unduh sebagai `.xlsx`).
2. Buat kolom: `No`, `Nama`, `Kelas`, `Predikat`, `Tanggal`.
3. Isi 30 baris data peserta.
4. Simpan file, misalnya `data-sertifikat.xlsx`.
5. **Tutup file Excel** sebelum dihubungkan ke Word (menghindari masalah akses file).

**Hasil yang diharapkan:** file data rapi dan siap dipakai sebagai data source.

### Langkah 2 — Siapkan template sertifikat di Word

1. Buka Microsoft Word, buat dokumen baru (atau buka desain sertifikat yang sudah ada).
2. Atur ukuran halaman (mis. A4 Landscape: Layout → Size → A4, Orientation → Landscape).
3. Desain sertifikat: judul "SERTIFIKAT", teks pembuka, tempat nama, predikat, tanggal, tanda tangan.
4. Pada posisi nama, ketik sementara teks placeholder seperti `[NAMA]` (nanti diganti merge field).

**Hasil yang diharapkan:** template sertifikat tampil rapi, tinggal bagian data yang akan diisi otomatis.

### Langkah 3 — Hubungkan template ke data Excel

1. Di Word, buka tab **Mailings**.
2. Klik **Select Recipients** → **Use an Existing List...**
3. Pilih file `data-sertifikat.xlsx` → Open.
4. Pilih sheet yang benar (mis. Sheet1) → pastikan "First row of data contains column headers" dicentang → OK.

**Hasil yang diharapkan:** Word terhubung ke sumber data; tombol Insert Merge Field aktif.

### Langkah 4 — Sisipkan merge field

1. Seleksi placeholder `[NAMA]` di template.
2. Klik **Insert Merge Field** → pilih **Nama**.
3. Ulangi untuk field lain: `Kelas`, `Predikat`, `Tanggal`.

Contoh hasil di template:

```text
Diberikan kepada:
«Nama»
Kelas: «Kelas»
Sebagai: «Predikat»
Tanggal: «Tanggal»
```

**Hasil yang diharapkan:** template berisi merge field, bukan nama manual.

### Langkah 5 — Preview hasil

1. Klik **Preview Results** di tab Mailings.
2. Gunakan tombol panah Next/Previous untuk melihat data peserta 1, 2, 3, ... 30.
3. Cek: nama benar, ejaan benar, layout tidak geser, field tidak kosong.

**Hasil yang diharapkan:** setiap nama tampil sesuai data Excel.

### Langkah 6 — Selesaikan: cetak atau simpan PDF

Pilih salah satu:

**A. Cetak langsung:**
- Klik **Finish & Merge** → **Print Documents...**
- Pilih All / Current record / range.

**B. Simpan sebagai dokumen gabungan (bisa diedit/dicek dulu):**
- Klik **Finish & Merge** → **Edit Individual Documents...**
- Pilih All → OK. Word membuat dokumen baru berisi semua sertifikat (30 halaman).
- Simpan sebagai PDF: **File → Save As / Export → PDF**.

**C. Kirim email (jika konteksnya surat/email, bukan sertifikat cetak):** tidak dipakai untuk kasus ini.

**Hasil yang diharapkan:** 30 sertifikat siap dicetak atau tersimpan sebagai PDF.

## Verifikasi hasil

- [ ] Jumlah halaman/dokumen hasil merge = jumlah baris data (30).
- [ ] Nama pada beberapa sampel (awal, tengah, akhir) cocok dengan Excel.
- [ ] Tidak ada field kosong (`«Nama»` masih muncul = field belum terhubung/terisi).
- [ ] Layout tidak bergeser (nama panjang tetap muat).
- [ ] File PDF bisa dibuka dan terbaca jelas.

## Kesalahan umum

- **File Excel masih terbuka saat dihubungkan.** Bisa menyebabkan error/koneksi gagal. Tutup dulu.
- **Header kolom berubah setelah dihubungkan.** Merge field jadi tidak cocok. Jangan ganti nama header setelah mapping.
- **Ejaan nama salah di data sumber.** Mail merge hanya mengisi apa yang ada di data — "sampah masuk, sampah keluar". Cek data dulu.
- **Nama panjang merusak layout.** Siapkan ruang nama yang cukup; gunakan ukuran font yang fleksibel.
- **Lupa preview sebelum cetak massal.** Selalu preview beberapa data dulu agar tidak buang kertas.
- **Baris kosong di Excel.** Bisa menghasilkan sertifikat kosong.

## Tips kualitas sertifikat

- Gunakan font nama yang jelas dan elegan, tapi tetap terbaca.
- Simpan PDF final untuk arsip (lebih stabil saat dicetak di komputer lain).
- Tambahkan nomor sertifikat (`No_Sertifikat`) di data agar tiap sertifikat punya identitas unik.
- Jika butuh verifikasi, tambahkan QR code/link verifikasi (konsep lanjutan).
- Uji cetak 1 halaman dulu sebelum cetak 30 lembar.

## Video pembelajaran

[Cara Mudah Membuat Banyak Sertifikat dengan Mail Merge di Microsoft Word (Tutorial Bikin Sertifikat) - Hari Aspriyono](https://www.youtube.com/watch?v=W-nws5URtI8)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-28. Judul/kanal/ketersediaan dapat berubah. Video dipilih karena sangat relevan dengan praktik membuat sertifikat massal menggunakan mail merge Word dari data Excel; bukan pengganti penjelasan artikel ini.

## Latihan singkat

1. Buat data Excel berisi 10 nama teman sekelas (Nama, Kelas, Predikat).
2. Buat template sertifikat sederhana di Word.
3. Lakukan mail merge sampai tahap Preview Results.
4. Hasilkan dokumen gabungan (Edit Individual Documents) lalu simpan sebagai PDF.
5. Tantangan: tambah kolom `Nomor_Sertifikat` dan tampilkan di template.

## Ringkasan

- **Mail merge** menggabungkan satu template dengan banyak data sehingga dokumen massal bisa dibuat otomatis.
- Untuk sertifikat: siapkan **data rapi** (Excel/Sheets) + **template Word** + **merge field**.
- Alur utama: Select Recipients → Insert Merge Field → Preview → Finish & Merge.
- Hasil bisa langsung **dicetak** atau disimpan sebagai **PDF**; selalu cek ejaan dan preview sebelum produksi massal.
