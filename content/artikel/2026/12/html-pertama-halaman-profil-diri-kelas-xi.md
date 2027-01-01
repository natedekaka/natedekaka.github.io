---
title: "HTML Pertama: Membuat Halaman Profil Diri (Kelas XI)"
date: 2026-12-28
publishedAt: "2026-12-28T07:00:00Z"
description: "Belajar HTML dari nol dengan membuat halaman profil diri. Praktik: judul, paragraf, gambar, tautan, dan daftar dalam satu file .html."
kelas: "XI"
elemen: "TIK"
topik: ["web", "html", "pemrograman-web"]
tags: ["informatika-sma", "kelas-xi", "tik", "html", "web", "profil-diri"]
seri:
  id: web-dari-nol
  judul: "Web dari Nol"
  bagian: 1
  total: 5
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "rujukan resmi kurikulum/CP Informatika; elemen TIK mencakup pemanfaatan teknologi/perkakas untuk membuat konten digital. Periksa versi/dokumen CP terbaru yang berlaku; akses 2026-12-28."
  - nama: "MDN Web Docs - Basic HTML syntax"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax"
    catatan: "referensi dasar sintaks HTML, elemen/tag, dan atribut; akses 2026-12-28."
  - nama: "MDN Web Docs - HTML: Creating the content"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Creating_the_content"
    catatan: "panduan praktis membuat konten HTML pertama (heading, paragraf, gambar, link, list); akses 2026-12-28."
  - nama: "MDN Web Docs - HTML images"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images"
    catatan: "referensi penggunaan tag img dan atribut alt/src; akses 2026-12-28."
image: "/images/artikel/html-pertama-halaman-profil-diri-kelas-xi/cover.svg"
draft: false
---

Hampir semua halaman web yang kamu buka — dari portal sekolah sampai media sosial — dibangun dari bahan dasar yang sama: **HTML**. Kabar baiknya, kamu bisa membuat halaman web pertamamu hanya dengan teks editor dan browser.

Di artikel ini, kita akan membuat **halaman profil diri** dalam satu file `.html`. Isinya sederhana tapi lengkap: judul, paragraf, gambar, tautan, dan daftar. Ini langkah 1 jalur [Web dari Nol di Mulai di Sini](/mulai/); setelah ini lanjut ke [CSS Pertama: Halaman Profil](/artikel/2026/12/css-pertama-halaman-profil-kelas-xi/).

![Ilustrasi kode HTML halaman profil dan hasil tampilannya di browser](/images/artikel/html-pertama-halaman-profil-diri-kelas-xi/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mempelajari materi ini, kamu dapat:

- Menjelaskan fungsi HTML sebagai bahasa penanda (markup) untuk struktur halaman web.
- Mengenali struktur dasar dokumen HTML (`<!DOCTYPE html>`, `html`, `head`, `body`).
- Menggunakan tag dasar: heading, paragraf, gambar, tautan, dan daftar.
- Membuat satu file halaman profil diri dan membukanya di browser.

## Konsep inti

### Apa itu HTML?

**HTML** (*HyperText Markup Language*) adalah bahasa penanda untuk menyusun struktur konten halaman web. HTML bukan bahasa pemrograman — HTML tidak menghitung atau membuat logika seperti Python; HTML memberi "label" pada konten: ini judul, ini paragraf, ini gambar, ini tautan.

### Tag, elemen, dan atribut

- **Tag** adalah penanda di dalam kurung siku, misalnya `<p>` dan `</p>`.
- **Elemen** biasanya terdiri dari tag pembuka, isi, dan tag penutup: `<p>Halo</p>`.
- **Atribut** memberi informasi tambahan pada tag: `<img src="foto.jpg" alt="Foto profil">`.

Contoh:

```html
<a href="https://github.com/natedekaka">GitHub saya</a>
```

- `a` = tag tautan
- `href` = atribut (alamat tujuan)
- `GitHub saya` = teks yang terlihat/klik

### Struktur dasar dokumen HTML

Setiap file HTML yang baik punya kerangka dasar:

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Judul Halaman</title>
</head>
<body>
  <!-- isi halaman di sini -->
</body>
</html>
```

Fungsi singkat:
- `<!DOCTYPE html>`: memberi tahu browser ini dokumen HTML5.
- `<html>`: pembungkus seluruh halaman.
- `<head>`: informasi halaman (tidak tampil sebagai konten utama).
- `<meta charset="UTF-8">`: supaya teks (termasuk bahasa Indonesia) tampil benar.
- `<title>`: judul di tab browser.
- `<body>`: isi yang terlihat di halaman.

### Tag yang akan dipakai

| Tag | Fungsi | Contoh |
|---|---|---|
| `<h1>` - `<h6>` | Judul/heading (h1 paling besar) | `<h1>Profil Saya</h1>` |
| `<p>` | Paragraf | `<p>Saya siswa kelas XI.</p>` |
| `<img>` | Menampilkan gambar | `<img src="foto.jpg" alt="Foto profil">` |
| `<a>` | Tautan/link | `<a href="https://...">Kunjungi</a>` |
| `<ul>` + `<li>` | Daftar bullet | `<ul><li>Membaca</li></ul>` |
| `<ol>` + `<li>` | Daftar bernomor | `<ol><li>HTML</li></ol>` |

> Catatan: `<img>` tidak punya tag penutup. Atribut `alt` penting untuk aksesibilitas (teks pengganti jika gambar gagal tampil).

## Prasyarat

- Bisa membuat, mengganti nama, dan menyimpan file di komputer.
- Belum pernah menulis HTML pun tidak masalah.

## Alat & bahan

- Teks editor (Notepad/VS Code/dll.).
- Browser modern (Chrome/Firefox/Edge).

## Praktik: membuat halaman profil diri

### Langkah 1 — Siapkan folder dan file

1. Buat folder baru, misalnya `profil-html`.
2. Buka teks editor (VS Code / Notepad / editor lain).
3. Buat file baru bernama `profil.html`.
4. (Opsional) Siapkan satu foto dengan nama `foto-profil.jpg` di folder yang sama.

**Hasil yang diharapkan:** ada file `profil.html` siap diedit.

### Langkah 2 — Tulis struktur dasar HTML

Ketik kerangka ini:

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Profil Diri - Nama Kamu</title>
</head>
<body>

</body>
</html>
```

Simpan file.

**Hasil yang diharapkan:** file punya struktur HTML yang valid.

### Langkah 3 — Tambahkan judul dan paragraf

Di dalam `<body>`, tambahkan:

```html
  <h1>Halo, saya Nama Kamu</h1>
  <p>Saya siswa kelas XI yang sedang belajar Informatika. Saya tertarik dengan teknologi web dan ingin bisa membuat website sendiri.</p>
```

**Hasil yang diharapkan:** ada judul besar dan satu paragraf perkenalan.

### Langkah 4 — Tambahkan gambar

Tambahkan tag gambar:

```html
  <h2>Foto Profil</h2>
  <img src="foto-profil.jpg" alt="Foto profil Nama Kamu" width="200">
```

Jika belum punya foto, kamu bisa sementara pakai gambar dari internet (URL) atau lewati langkah ini lalu tambahkan nanti. Pastikan nama file di `src` sama persis dengan nama file gambar.

**Hasil yang diharapkan:** gambar tampil di halaman (atau ikon gambar rusak jika file belum ada — ini petunjuk untuk memperbaiki `src`).

### Langkah 5 — Tambahkan tautan

```html
  <h2>Temukan saya</h2>
  <p>Kunjungi profil saya di <a href="https://github.com/" target="_blank">GitHub</a>.</p>
```

Atribut `target="_blank"` membuat tautan terbuka di tab baru (opsional).

**Hasil yang diharapkan:** ada teks tautan yang bisa diklik.

### Langkah 6 — Tambahkan daftar

```html
  <h2>Hobi dan Minat</h2>
  <ul>
    <li>Membaca</li>
    <li>Desain</li>
    <li>Belajar pemrograman</li>
  </ul>

  <h2>Target Belajar</h2>
  <ol>
    <li>Memahami dasar HTML</li>
    <li>Belajar CSS untuk tampilan</li>
    <li>Membuat website sederhana</li>
  </ol>
```

**Hasil yang diharapkan:** ada daftar bullet (hobi) dan daftar bernomor (target).

### Langkah 7 — Simpan dan buka di browser

1. Simpan file (`Ctrl+S`).
2. Buka file `profil.html` dengan klik dua kali, atau klik kanan → Open with → browser.
3. Lihat hasilnya.

**Hasil yang diharapkan:** halaman profil tampil di browser dengan judul, paragraf, gambar, tautan, dan daftar.

## Kode lengkap contoh

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Profil Diri - Nate</title>
</head>
<body>
  <h1>Halo, saya Nate</h1>
  <p>Saya siswa kelas XI yang sedang belajar Informatika. Saya tertarik dengan teknologi web dan ingin bisa membuat website sendiri.</p>

  <h2>Foto Profil</h2>
  <img src="foto-profil.jpg" alt="Foto profil Nate" width="200">

  <h2>Temukan saya</h2>
  <p>Kunjungi profil saya di <a href="https://github.com/natedekaka" target="_blank">GitHub</a>.</p>

  <h2>Hobi dan Minat</h2>
  <ul>
    <li>Membaca</li>
    <li>Desain</li>
    <li>Belajar pemrograman</li>
  </ul>

  <h2>Target Belajar</h2>
  <ol>
    <li>Memahami dasar HTML</li>
    <li>Belajar CSS untuk tampilan</li>
    <li>Membuat website sederhana</li>
  </ol>
</body>
</html>
```

> Kamu boleh mengganti nama, hobi, tautan, dan isi sesuai profilmu sendiri.

![Siswa melakukan coding website di laptop](/images/artikel/html-pertama-halaman-profil-diri-kelas-xi/foto-mahasiswa-coding-website.jpg)
*Foto: @matylda (hackNY, Flickr), via Wikimedia Commons · [Website Coding.jpg](https://commons.wikimedia.org/wiki/File:Website_Coding.jpg) · lisensi: [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) · akses 2026-12-28. (diubah: di-resize ke lebar 1280px).*

## Verifikasi hasil

- [ ] File bernama `.html` dan bisa dibuka di browser.
- [ ] Judul muncul di tab browser (`<title>`) dan di halaman (`<h1>`).
- [ ] Paragraf tampil sebagai teks.
- [ ] Gambar tampil (atau `alt` dipahami jika gambar belum ada).
- [ ] Tautan bisa diklik dan membuka alamat yang benar.
- [ ] Daftar tampil sebagai bullet/nomor.

## Kesalahan umum

- **Lupa menutup tag.** Misalnya `<p>` tanpa `</p>` bisa membuat tampilan berantakan.
- **Nama file gambar salah.** `foto.jpg` berbeda dengan `Foto.jpg` di beberapa sistem. Samakan persis.
- **Lupa tanda kutip atribut.** Tulis `src="foto.jpg"`, bukan `src=foto.jpg` tanpa kutip (meski kadang jalan, kebiasaan baiknya pakai kutip).
- **File disimpan sebagai `.txt`.** Pastikan ekstensi benar-benar `.html`.
- **Tidak pakai `alt` pada gambar.** Gambar tetap tampil, tapi aksesibilitas jadi buruk.

## Pengayaan (opsional)

- Tambahkan `<hr>` untuk garis pemisah dan `<br>` untuk baris baru (gunakan seperlunya).
- Tambahkan CSS sederhana di dalam `<style>` di `<head>` untuk warna/font.
- Pelajari tag semantik: `<header>`, `<main>`, `<section>`, `<footer>`.
- Unggah ke GitHub Pages agar bisa diakses online (lanjutan).

## Video pembelajaran

[HTML Dasar : Pendahuluan HTML (1/13) - WPU (Web Programming UNPAS)](https://www.youtube.com/watch?v=NBZ9Ro6UKV8)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-28. Judul/kanal/ketersediaan dapat berubah. Video ini adalah pengantar seri HTML Dasar dari WPU (materi relevan sebagai fondasi); bukan pengganti praktik lengkap di artikel ini.

## Latihan singkat

1. Ubah isi halaman menjadi profilmu sendiri (nama, hobi, minat, target).
2. Tambahkan satu heading `<h2>` baru berisi "Mata Pelajaran Favorit" dan daftar isinya.
3. Tambahkan tautan ke media sosial atau website sekolahmu.
4. Tambahkan satu gambar lain (mis. logo sekolah) dengan `alt` yang jelas.
5. Tantangan: buat file kedua `kontak.html` dan hubungkan dari `profil.html` dengan tautan.

## Ringkasan

- **HTML** adalah bahasa penanda untuk menyusun struktur konten halaman web.
- Struktur dasar HTML: `<!DOCTYPE html>`, `html`, `head`, `body`.
- Dengan tag dasar (`h1`, `p`, `img`, `a`, `ul/ol/li`) kamu sudah bisa membuat halaman profil diri yang utuh.
- Satu file `.html` bisa langsung dibuka di browser — ini langkah pertama menuju pembuatan web.
