---
title: "Membuat Grafik Batang dan Lingkaran dari Data Survei Kelas (Kelas X)"
date: 2026-12-28
publishedAt: "2026-12-28T02:00:00Z"
description: "Belajar mengubah data survei kelas menjadi grafik batang dan lingkaran yang mudah dibaca. Praktik: mengolah hasil Google Forms di Google Sheets lalu menyiapkan grafik untuk presentasi."
kelas: "X"
elemen: "AD"
topik: ["analisis-data", "visualisasi-data", "spreadsheet", "google-forms"]
tags: ["informatika-sma", "kelas-x", "ad", "analisis-data", "grafik", "diagram-batang", "diagram-lingkaran", "google-forms", "google-sheets"]
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase E (SMA Kelas X) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "rujukan resmi kurikulum/CP Informatika; elemen Analisis Data (AD) mencakup pengolahan dan visualisasi data dengan perkakas TIK. Periksa versi/dokumen CP terbaru yang berlaku; akses 2026-12-28."
  - nama: "Google Docs Editors Help - Add & edit a chart or graph"
    url: "https://support.google.com/docs/answer/63824"
    catatan: "dokumentasi resmi membuat dan mengedit grafik di Google Sheets; akses 2026-12-28."
  - nama: "Google Docs Editors Help - Types of charts & graphs in Google Sheets"
    url: "https://support.google.com/docs/answer/190718"
    catatan: "panduan resmi jenis grafik (termasuk column/bar dan pie) dan kapan menggunakannya; akses 2026-12-28."
  - nama: "Google Docs Editors Help - View & manage form responses"
    url: "https://support.google.com/docs/answer/139706"
    catatan: "dokumentasi resmi melihat respons Google Forms, ringkasan, dan membuka data di Google Sheets; akses 2026-12-28."
image: "/images/artikel/grafik-batang-lingkaran-data-survei-kelas-x/cover.svg"
draft: false
---

Kelasmu baru saja mengisi survei Google Forms tentang "Media belajar favorit". Hasilnya ada puluhan jawaban, tapi kalau ditampilkan sebagai daftar panjang, teman-teman malah sulit melihat polanya. Mana yang paling banyak dipilih? Berapa persen yang memilih video?

Di sinilah **grafik** membantu. Data angka diubah menjadi gambar yang lebih cepat dipahami. Dua grafik yang paling sering dipakai untuk survei sederhana adalah **grafik batang** dan **grafik lingkaran**.

![Diagram data survei diubah menjadi grafik batang dan grafik lingkaran](/images/artikel/grafik-batang-lingkaran-data-survei-kelas-x/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mempelajari materi ini, kamu dapat:

- Menjelaskan perbedaan fungsi grafik batang dan grafik lingkaran.
- Memilih jenis grafik yang sesuai dengan pertanyaan dari data survei.
- Mengubah hasil respons Google Forms menjadi data yang siap dibuat grafik di Google Sheets.
- Membuat grafik batang dan grafik lingkaran yang rapi dan siap dipresentasikan.

## Konsep inti

### Kenapa data perlu divisualisasikan?

Tabel angka itu akurat, tetapi tidak selalu cepat dibaca. Grafik membantu kita melihat **perbandingan**, **pola**, dan **proporsi** dalam sekali lihat. Untuk presentasi kelas, grafik yang jelas biasanya lebih mudah dipahami daripada tabel panjang.

### Grafik batang

**Grafik batang** (bar/column chart) menampilkan data dengan batang-batang. Panjang/tinggi batang menunjukkan jumlah atau nilai.

Cocok untuk:
- membandingkan jumlah antar kategori (mis. Video vs Buku vs Podcast);
- melihat kategori mana yang paling besar/kecil.

Contoh pertanyaan: *Media belajar mana yang paling banyak dipilih?*

### Grafik lingkaran

**Grafik lingkaran** (pie chart) menampilkan data sebagai bagian dari satu lingkaran utuh (100%).

Cocok untuk:
- melihat **proporsi/persentase** tiap kategori dari keseluruhan;
- ketika jumlah kategori tidak terlalu banyak (biasanya 2–6 kategori agar tetap terbaca).

Contoh pertanyaan: *Berapa persen siswa yang memilih video?*

### Kapan pilih batang, kapan pilih lingkaran?

| Kebutuhan | Grafik yang cocok | Alasan |
|---|---|---|
| Membandingkan nilai antar kategori | Batang | Tinggi batang mudah dibandingkan |
| Melihat porsi dari total 100% | Lingkaran | Terlihat bagian dari keseluruhan |
| Kategori banyak/selisih kecil | Batang | Lebih mudah dibaca daripada irisan kecil |
| Menunjukkan tren waktu | Garis (bukan keduanya) | Garis lebih cocok untuk perubahan waktu |

> Catatan: grafik lingkaran kurang cocok jika kategorinya terlalu banyak atau selisihnya sangat kecil, karena irisannya sulit dibedakan.

## Contoh data survei

Contoh hasil survei 30 siswa kelas X: "Media belajar favoritmu?"

| Media belajar | Jumlah suara |
|---|---:|
| Video | 12 |
| Buku | 8 |
| Kuis interaktif | 6 |
| Podcast | 4 |
| **Total** | **30** |

Dari data ini:
- **Grafik batang** cocok untuk membandingkan mana yang paling banyak dipilih.
- **Grafik lingkaran** cocok untuk menunjukkan porsi tiap media (mis. Video = 12/30 = 40%).

![Laptop menampilkan beberapa grafik data di layar](/images/artikel/grafik-batang-lingkaran-data-survei-kelas-x/foto-laptop-grafik-data.jpg)
*Foto: rawpixel (Pixabay), via Wikimedia Commons · [Laptop with many charts on screen on cluttered desk.jpg](https://commons.wikimedia.org/wiki/File:Laptop_with_many_charts_on_screen_on_cluttered_desk.jpg) · lisensi: [CC0 1.0 Public Domain Dedication](https://creativecommons.org/publicdomain/zero/1.0/deed.en) · akses 2026-12-28. (diubah: di-resize ke lebar 1280px).*

## Praktik: mengubah hasil Google Forms jadi grafik yang siap dipresentasikan

Praktik ini memakai alur: **Google Forms → Google Sheets → Grafik**.

### Langkah 1 — Buka respons Google Forms

1. Buka Google Forms yang sudah berisi respons survei (kamu harus punya akses sebagai pemilik/editor form).
2. Klik tab **Responses** (Respons).
3. Lihat ringkasan otomatis. Google Forms biasanya sudah menampilkan grafik sederhana per pertanyaan.

**Hasil yang diharapkan:** kamu bisa melihat ringkasan jawaban responden.

### Langkah 2 — Buka data di Google Sheets

1. Di tab **Responses**, klik ikon **Link to Sheets** (ikon spreadsheet hijau).
2. Pilih **Create a new spreadsheet** (atau buka spreadsheet yang sudah terhubung).
3. Google Sheets akan terbuka berisi data respons dalam bentuk tabel.

**Hasil yang diharapkan:** data survei tampil rapi di baris dan kolom (tiap baris = 1 respons).

### Langkah 3 — Siapkan data ringkasan

Kalau datanya masih berupa jawaban mentah (satu baris per responden), buat tabel ringkasan kecil seperti contoh di atas.

1. Buat dua kolom: **Kategori** dan **Jumlah**.
2. Isi kategori (mis. Video, Buku, Kuis interaktif, Podcast).
3. Hitung jumlahnya. Kamu bisa hitung manual untuk data kecil, atau pakai rumus `=COUNTIF(rentang;"Video")` untuk data yang lebih banyak.

**Hasil yang diharapkan:** ada tabel ringkasan sederhana yang siap dijadikan grafik.

### Langkah 4 — Buat grafik batang

1. Blok tabel ringkasan (termasuk header, mis. `A1:B5`).
2. Klik **Insert** → **Chart**.
3. Di panel Chart editor, pilih **Chart type**: **Column chart** atau **Bar chart**.
4. Pastikan sumbu/kategori dan nilai sudah benar.

**Hasil yang diharapkan:** grafik batang muncul dan menunjukkan perbandingan jumlah tiap kategori.

### Langkah 5 — Buat grafik lingkaran

1. Blok lagi tabel ringkasan yang sama.
2. Klik **Insert** → **Chart**.
3. Ubah **Chart type** menjadi **Pie chart**.
4. Cek apakah label dan persentase tampil jelas.

**Hasil yang diharapkan:** grafik lingkaran menampilkan proporsi tiap kategori dari total.

### Langkah 6 — Rapikan agar siap dipresentasikan

Sebelum dipakai presentasi, periksa:

1. **Judul grafik** jelas (mis. "Media Belajar Favorit Kelas X").
2. **Label kategori** terbaca (bukan cuma angka).
3. **Warna** kontras dan tidak membingungkan.
4. **Sumber data** jelas (mis. "Survei kelas X, N=30, 2026").
5. **Tidak menyesatkan**: jangan memotong sumbu atau memilih grafik yang membuat perbedaan terlihat berlebihan.

**Hasil yang diharapkan:** grafik bisa dipahami orang lain dalam beberapa detik tanpa penjelasan panjang.

## Verifikasi hasil

- [ ] Apakah data grafik sesuai dengan tabel ringkasan (angka tidak salah)?
- [ ] Apakah grafik batang dipakai untuk membandingkan kategori?
- [ ] Apakah grafik lingkaran menampilkan proporsi dari total yang sama?
- [ ] Apakah judul, label, dan jumlah/persen terbaca jelas?
- [ ] Apakah grafik siap dimasukkan ke slide presentasi?

## Kesalahan umum

- **Memakai grafik lingkaran untuk terlalu banyak kategori.** Irisan kecil sulit dibaca; pakai grafik batang.
- **Label tidak jelas.** Grafik tanpa judul/label membuat audiens menebak-nebak.
- **Data ringkasan salah.** Sebelum membuat grafik, pastikan total dan hitungan kategori sudah benar.
- **Grafik dibuat dari data mentah yang salah blok.** Pastikan yang diblok adalah tabel ringkasan, bukan seluruh kolom respons mentah.
- **Terlalu banyak hiasan.** Efek 3D/warna berlebihan bisa mengganggu keterbacaan.

## Video pembelajaran

[Tutorial Membuat Grafik dengan Google Spreadsheet - Laboratorium Fisika PTKI Medan](https://www.youtube.com/watch?v=rOc8I5OpQWQ)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-28. Judul/kanal/ketersediaan dapat berubah. Video dipilih karena relevan dengan cara membuat grafik di Google Spreadsheet (langkah lanjutan setelah data Google Forms dibuka di Sheets); bukan pengganti penjelasan artikel ini.

## Latihan singkat

1. Buat survei singkat 1 pertanyaan di Google Forms (mis. "Aplikasi belajar favorit"). Kumpulkan minimal 10 jawaban dari teman sekelas.
2. Buka responsnya di Google Sheets, lalu buat tabel ringkasan.
3. Buat **satu grafik batang** dan **satu grafik lingkaran** dari data yang sama.
4. Jawab: grafik mana yang lebih mudah menjelaskan "mana yang paling populer"? Grafik mana yang lebih mudah menjelaskan "berapa persen memilih aplikasi X"?

## Cek hasil

- [ ] Aku memilih jenis grafik yang sesuai dengan data/pertanyaan.
- [ ] Judul, label, dan legenda grafik terbaca jelas.
- [ ] Aku bisa menjelaskan makna grafik dengan kalimat sederhana.

## Ringkasan

- **Grafik batang** cocok untuk membandingkan jumlah antar kategori.
- **Grafik lingkaran** cocok untuk menunjukkan proporsi/persen dari keseluruhan.
- Alur praktis: hasil **Google Forms** → buka di **Google Sheets** → buat tabel ringkasan → sisipkan grafik → rapikan judul/label.
- Grafik yang baik bukan yang paling ramai, tetapi yang **akurat, jelas, dan mudah dibaca**.
