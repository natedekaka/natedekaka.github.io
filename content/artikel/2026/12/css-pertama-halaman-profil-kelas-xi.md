---
title: "CSS Pertama: Mengubah Halaman Polos Jadi Enak Dilihat (Kelas XI)"
date: 2026-12-28
publishedAt: "2026-12-28T08:00:00Z"
description: "Belajar CSS dasar untuk mempercantik halaman HTML. Praktik: mengatur warna, font, jarak, dan membuat kartu profil sederhana."
kelas: "XI"
elemen: "TIK"
topik: ["web", "css", "html"]
tags: ["informatika-sma", "kelas-xi", "tik", "css", "html", "web", "profil-diri"]
seri:
  id: web-dari-nol
  judul: "Web dari Nol"
  bagian: 2
  total: 5
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "rujukan resmi kurikulum/CP Informatika; elemen TIK mencakup pemanfaatan teknologi/perkakas untuk membuat konten digital. Periksa versi/dokumen CP terbaru yang berlaku; akses 2026-12-28."
  - nama: "MDN Web Docs - CSS: Styling the content"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Styling_the_content"
    catatan: "panduan dasar CSS untuk memberi gaya pada halaman web; akses 2026-12-28."
  - nama: "MDN Web Docs - Getting started with CSS"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started"
    catatan: "pengenalan sintaks CSS, selector, property, dan value; akses 2026-12-28."
  - nama: "MDN Web Docs - The box model"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model"
    catatan: "penjelasan box model (content, padding, border, margin) untuk mengatur jarak/tampilan; akses 2026-12-28."
image: "/images/artikel/css-pertama-halaman-profil-kelas-xi/cover.svg"
draft: false
---

Halaman profil HTML-mu sudah jadi: ada judul, paragraf, gambar, tautan, dan daftar. Tapi tampilannya masih polos — hitam putih, font default, semuanya menempel.

Di sinilah **CSS** masuk. Dengan beberapa baris CSS, halaman yang sama bisa terlihat jauh lebih rapi: ada warna, font yang nyaman, jarak yang pas, dan kartu profil sederhana.

![Perbandingan halaman HTML polos dan halaman profil dengan CSS](/images/artikel/css-pertama-halaman-profil-kelas-xi/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mempelajari materi ini, kamu dapat:

- Menjelaskan peran CSS untuk mengatur tampilan halaman web.
- Memahami sintaks dasar CSS (selector, property, value).
- Mengatur warna, font, dan jarak (margin/padding) pada elemen HTML.
- Membuat kartu profil sederhana yang rapi dengan CSS.

## Konsep inti

### Apa itu CSS?

**CSS** (*Cascading Style Sheets*) adalah bahasa untuk mengatur tampilan elemen HTML. Kalau HTML adalah "struktur/isi", CSS adalah "busana/tampilan"-nya.

Contoh peran:
- HTML: "Ini judul." (`<h1>Halo</h1>`)
- CSS: "Judulnya warna biru tua, ukuran 32px, font sans-serif."

### Sintaks dasar CSS

CSS ditulis dengan pola:

```css
selector {
  property: value;
}
```

Contoh:

```css
h1 {
  color: #1f2a37;
  font-size: 32px;
}
```

- `h1` = selector (elemen yang dipilih)
- `color` = property (yang diatur)
- `#1f2a37` = value (nilainya)

### Cara memasang CSS

Ada 3 cara, tapi untuk pemula kita pakai yang paling mudah: **internal CSS** dengan tag `<style>` di dalam `<head>`.

```html
<head>
  <style>
    body {
      font-family: Arial, sans-serif;
    }
  </style>
</head>
```

Nanti kalau sudah nyaman, CSS bisa dipindah ke file terpisah (`style.css`) — ini cara yang lebih rapi untuk proyek besar.

### Box model (singkat)

Setiap elemen HTML seperti "kotak". Box model punya 4 lapisan:

| Bagian | Fungsi |
|---|---|
| **Content** | Isi (teks/gambar) |
| **Padding** | Jarak di dalam kotak (antara isi dan border) |
| **Border** | Garis tepi kotak |
| **Margin** | Jarak di luar kotak (antar elemen) |

Kalau tampilan terasa "sempit" atau "nempel", biasanya yang perlu diatur adalah `padding` dan `margin`.

## Praktik: mempercantik halaman profil

Kita akan memakai halaman `profil.html` (dari materi HTML sebelumnya) lalu menambahkan CSS.

### Langkah 1 — Buka file profil.html

1. Buka folder proyek profilmu.
2. Buka `profil.html` di teks editor.
3. Pastikan strukturnya sudah ada (heading, paragraf, gambar, link, daftar).

**Hasil yang diharapkan:** file HTML siap diberi gaya.

### Langkah 2 — Tambahkan area CSS

Di dalam `<head>`, tambahkan `<style>`:

```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Profil Diri - Nate</title>
  <style>
    /* CSS akan ditulis di sini */
  </style>
</head>
```

**Hasil yang diharapkan:** halaman masih sama, tapi sudah ada tempat untuk CSS.

### Langkah 3 — Atur warna dan font dasar

Isi `<style>` dengan:

```css
    body {
      font-family: Arial, sans-serif;
      background-color: #f4f7fb;
      color: #1f2a37;
      margin: 0;
      padding: 24px;
    }

    h1 {
      color: #1e3a5f;
      margin-bottom: 8px;
    }

    h2 {
      color: #2563eb;
      margin-top: 24px;
    }

    p {
      line-height: 1.6;
    }
```

Simpan dan refresh browser.

**Hasil yang diharapkan:** latar belakang berubah lembut, font lebih rapi, jarak antar elemen lebih enak dibaca.

### Langkah 4 — Atur jarak dan tampilan gambar/tautan

Tambahkan:

```css
    img {
      width: 160px;
      border-radius: 12px;
      border: 3px solid #dbeafe;
    }

    a {
      color: #2563eb;
      text-decoration: none;
      font-weight: bold;
    }

    a:hover {
      text-decoration: underline;
    }
```

**Hasil yang diharapkan:** foto punya sudut membulat, tautan berwarna dan berubah saat kursor diarahkan (`hover`).

### Langkah 5 — Buat kartu profil sederhana

Bungkus isi profil dengan `<div class="card"> ... </div>` di dalam `<body>`. Lalu tambahkan CSS:

```html
<body>
  <div class="card">
    <!-- semua isi profil di sini -->
  </div>
</body>
```

```css
    .card {
      background-color: #ffffff;
      max-width: 720px;
      margin: 0 auto;
      padding: 28px;
      border-radius: 16px;
      border: 1px solid #dbe3ef;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
    }
```

**Hasil yang diharapkan:** profil tampil sebagai "kartu" putih di tengah dengan bayangan lembut.

### Langkah 6 — Rapikan daftar jadi label (opsional tapi keren)

Tambahkan class pada daftar hobi:

```html
  <ul class="hobi">
    <li>Membaca</li>
    <li>Desain</li>
    <li>Belajar pemrograman</li>
  </ul>
```

CSS:

```css
    .hobi {
      list-style: none;
      padding: 0;
    }

    .hobi li {
      display: inline-block;
      background-color: #eff6ff;
      color: #2563eb;
      padding: 8px 14px;
      margin: 4px 6px 4px 0;
      border-radius: 999px;
      border: 1px solid #bfdbfe;
    }
```

**Hasil yang diharapkan:** hobi tampil sebagai "pill/chip" kecil yang rapi.

## Kode lengkap contoh

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Profil Diri - Nate</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f4f7fb;
      color: #1f2a37;
      margin: 0;
      padding: 24px;
    }
    .card {
      background-color: #ffffff;
      max-width: 720px;
      margin: 0 auto;
      padding: 28px;
      border-radius: 16px;
      border: 1px solid #dbe3ef;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
    }
    h1 { color: #1e3a5f; margin-bottom: 8px; }
    h2 { color: #2563eb; margin-top: 24px; }
    p { line-height: 1.6; }
    img {
      width: 160px;
      border-radius: 12px;
      border: 3px solid #dbeafe;
    }
    a { color: #2563eb; text-decoration: none; font-weight: bold; }
    a:hover { text-decoration: underline; }
    .hobi { list-style: none; padding: 0; }
    .hobi li {
      display: inline-block;
      background-color: #eff6ff;
      color: #2563eb;
      padding: 8px 14px;
      margin: 4px 6px 4px 0;
      border-radius: 999px;
      border: 1px solid #bfdbfe;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Halo, saya Nate</h1>
    <p>Saya siswa kelas XI yang sedang belajar Informatika. Saya tertarik dengan teknologi web dan ingin bisa membuat website sendiri.</p>

    <h2>Foto Profil</h2>
    <img src="foto-profil.jpg" alt="Foto profil Nate">

    <h2>Temukan saya</h2>
    <p>Kunjungi profil saya di <a href="https://github.com/natedekaka" target="_blank">GitHub</a>.</p>

    <h2>Hobi dan Minat</h2>
    <ul class="hobi">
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
  </div>
</body>
</html>
```

![Layar komputer menampilkan kode pemrograman](/images/artikel/css-pertama-halaman-profil-kelas-xi/foto-kode-programming.jpg)
*Foto: Martin Vorel (Wikimedia Commons) · [Programming code.jpg](https://commons.wikimedia.org/wiki/File:Programming_code.jpg) · lisensi: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · akses 2026-12-28. (diubah: di-resize ke lebar 1280px).*

## Verifikasi hasil

- [ ] Halaman terbuka di browser tanpa error tampilan mencolok.
- [ ] Warna latar, warna teks, dan font berubah sesuai CSS.
- [ ] Kartu profil tampil di tengah dengan padding/border/shadow.
- [ ] Gambar punya ukuran dan sudut membulat.
- [ ] Tautan berubah saat hover.
- [ ] Daftar hobi tampil sebagai label/pill.

## Kesalahan umum

- **Salah tanda kurung/kurawal.** CSS memakai `{ }` dan setiap baris property diakhiri `;`.
- **Selector salah.** `.card` untuk class, `h1` untuk tag. Jangan tertukar.
- **CSS ditaruh di tempat salah.** Pastikan di dalam `<style>` di `<head>` (untuk cara internal).
- **Nama class tidak sama.** `class="card"` di HTML harus cocok dengan `.card` di CSS.
- **Terlalu banyak warna.** Mulai dari 2-3 warna utama agar tetap rapi.

## Pengayaan (opsional)

- Pindahkan CSS ke file `style.css` lalu hubungkan dengan `<link rel="stylesheet" href="style.css">`.
- Pelajari `:hover`, `transition`, dan `border-radius` lebih dalam.
- Coba buat layout responsif sederhana dengan `max-width` dan `padding`.
- Tambahkan font dari Google Fonts (dengan memperhatikan lisensi/privasi).

## Video pembelajaran

[CSS Dasar - 1 - Pendahuluan - WPU (Web Programming UNPAS)](https://www.youtube.com/watch?v=CleFk3BZB3g)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-28. Judul/kanal/ketersediaan dapat berubah. Video ini adalah pengantar seri CSS Dasar dari WPU (materi relevan sebagai fondasi); bukan pengganti praktik lengkap di artikel ini.

## Latihan singkat

1. Ganti palet warna kartu profil (latar, judul, tombol/tautan).
2. Ubah font dan ukuran heading/paragraf agar lebih nyaman dibaca.
3. Tambahkan kartu/section baru untuk "Kontak" dengan padding dan border.
4. Buat efek hover pada item hobi (mis. warna berubah saat diarahkan).
5. Tantangan: pindahkan CSS ke file `style.css` dan hubungkan ke HTML.

## Ringkasan

- **CSS** mengatur tampilan HTML: warna, font, jarak, dan layout.
- Sintaks dasarnya: `selector { property: value; }`.
- **Box model** (content, padding, border, margin) membantu mengatur jarak agar rapi.
- Dengan CSS sederhana, halaman profil HTML polos bisa berubah jadi kartu profil yang enak dilihat.
