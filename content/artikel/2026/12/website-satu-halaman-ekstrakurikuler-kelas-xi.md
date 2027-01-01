---
title: "Membuat Website Satu Halaman untuk Ekstrakurikuler (Kelas XI)"
date: 2026-12-28
publishedAt: "2026-12-28T09:00:00Z"
description: "Panduan lengkap membuat website satu halaman untuk ekstrakurikuler dengan HTML dan CSS. Praktik: struktur section, kartu kegiatan, jadwal, kontak, siap dibuka di browser dan dibagikan."
kelas: "XI"
elemen: "TIK"
topik: ["web", "html", "css"]
tags: ["informatika-sma", "kelas-xi", "tik", "html", "css", "web", "ekstrakurikuler"]
seri:
  id: web-dari-nol
  judul: "Web dari Nol"
  bagian: 3
  total: 5
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "rujukan resmi kurikulum/CP Informatika; elemen TIK mencakup pemanfaatan teknologi/perkakas untuk membuat konten digital. Periksa versi/dokumen CP terbaru yang berlaku; akses 2026-12-28."
  - nama: "MDN Web Docs - Structuring a page of content"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_a_page_of_content"
    catatan: "panduan menyusun struktur halaman web dengan section/elemen semantik; akses 2026-12-28."
  - nama: "MDN Web Docs - CSS: Styling the content"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Styling_the_content"
    catatan: "panduan dasar styling CSS; akses 2026-12-28."
  - nama: "MDN Web Docs - Getting started with CSS"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started"
    catatan: "pengenalan sintaks CSS; akses 2026-12-28."
image: "/images/artikel/website-satu-halaman-ekstrakurikuler-kelas-xi/cover.svg"
draft: false
---

Ekstrakurikuler sekolah punya kegiatan seru, tapi infonya sering tersebar di chat grup, poster cetak, atau mulut ke mulut. Bagaimana kalau ada satu halaman web sederhana yang berisi semua info penting: apa kegiatannya, kapan jadwalnya, dan cara gabung?

Di artikel ini, kamu akan membuat **website satu halaman** untuk ekstrakurikuler menggunakan **HTML + CSS**. Hasilnya bisa langsung dibuka di browser dan dibagikan ke teman.

![Sketsa website satu halaman untuk ekstrakurikuler](/images/artikel/website-satu-halaman-ekstrakurikuler-kelas-xi/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mempelajari materi ini, kamu dapat:

- Merencanakan struktur konten website satu halaman yang jelas.
- Menyusun section halaman dengan HTML (header/hero, tentang, kegiatan, jadwal, kontak, footer).
- Memberi gaya halaman dengan CSS agar rapi dan menarik.
- Membuka hasil website di browser dan menyiapkannya untuk dibagikan.

## Konsep inti

### Apa itu website satu halaman?

**Website satu halaman (one-page website)** adalah situs yang konten utamanya ada di satu halaman. Pengunjung tinggal scroll ke bawah untuk melihat bagian-bagian penting. Cocok untuk:
- profil ekstrakurikuler/komunitas,
- landing page acara,
- portofolio sederhana.

### Struktur section yang baik

Agar mudah dibaca, bagi halaman menjadi section:

| Section | Isi |
|---|---|
| **Hero/Header** | Nama ekstrakurikuler, ajakan singkat, tombol |
| **Tentang** | Penjelasan singkat |
| **Kegiatan** | Daftar kegiatan/keunggulan |
| **Jadwal** | Hari, jam, tempat |
| **Kontak** | Cara gabung / media sosial |
| **Footer** | Catatan penutup/copyright |

### HTML + CSS: pembagian tugas

- **HTML** menyusun struktur dan isi.
- **CSS** mengatur tampilan (warna, font, jarak, layout).

Untuk proyek ini, kita pakai dua file: `index.html` dan `style.css` agar rapi.

## Praktik: website satu halaman ekstrakurikuler

Contoh yang dibuat: **Klub Coding Sekolah**. Kamu bisa mengganti isinya dengan ekstrakurikulermu sendiri (Pramuka, Paskibra, KIR, Musik, dll).

### Langkah 1 — Siapkan folder proyek

Buat folder:

```text
klub-coding/
├── index.html
└── style.css
```

(Opsional) tambah folder `img/` jika mau pakai gambar.

**Hasil yang diharapkan:** struktur file siap.

### Langkah 2 — Buat kerangka HTML

Isi `index.html`:

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Klub Coding Sekolah</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="hero" id="beranda">
    <nav class="nav">
      <div class="logo">Klub Coding</div>
      <ul class="menu">
        <li><a href="#tentang">Tentang</a></li>
        <li><a href="#kegiatan">Kegiatan</a></li>
        <li><a href="#jadwal">Jadwal</a></li>
        <li><a href="#kontak">Kontak</a></li>
      </ul>
    </nav>
    <div class="hero-text">
      <p class="label">EKSTRAKURIKULER SMA</p>
      <h1>Belajar, bikin proyek, dan tumbuh bareng.</h1>
      <p>Klub Coding adalah tempat siswa belajar web, pemrograman, dan kolaborasi proyek digital.</p>
      <a class="btn" href="#kontak">Gabung Yuk</a>
    </div>
  </header>

  <main>
    <section id="tentang" class="section">
      <h2>Tentang Klub</h2>
      <p>Kami adalah ekstrakurikuler yang fokus pada literasi digital dan pembuatan karya. Tidak harus jago dulu — yang penting mau belajar.</p>
    </section>

    <section id="kegiatan" class="section alt">
      <h2>Kegiatan Kami</h2>
      <div class="cards">
        <article class="card">
          <h3>Belajar HTML & CSS</h3>
          <p>Membuat halaman web sederhana dari nol.</p>
        </article>
        <article class="card">
          <h3>Proyek Mini</h3>
          <p>Bikin karya kecil bareng tim: web profil, poster digital, atau aplikasi sederhana.</p>
        </article>
        <article class="card">
          <h3>Berbagi Karya</h3>
          <p>Presentasi hasil proyek dan saling memberi masukan.</p>
        </article>
      </div>
    </section>

    <section id="jadwal" class="section">
      <h2>Jadwal Latihan</h2>
      <table>
        <tr><th>Hari</th><th>Waktu</th><th>Tempat</th></tr>
        <tr><td>Jumat</td><td>15.00 – 17.00</td><td>Lab Komputer</td></tr>
      </table>
    </section>

    <section id="kontak" class="section alt">
      <h2>Kontak & Pendaftaran</h2>
      <p>Tertarik gabung? Hubungi kami:</p>
      <ul>
        <li>Instagram: <a href="https://instagram.com/" target="_blank">@klubcoding</a></li>
        <li>Email: <a href="mailto:klub@sekolah.sch.id">klub@sekolah.sch.id</a></li>
      </ul>
    </section>
  </main>

  <footer class="footer">
    <p>© 2026 Klub Coding Sekolah. Dibuat dengan HTML & CSS.</p>
  </footer>
</body>
</html>
```

**Hasil yang diharapkan:** konten lengkap sudah tampil, tapi masih belum rapi (belum ada CSS).

### Langkah 3 — Tambahkan CSS

Isi `style.css`:

```css
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: Arial, sans-serif;
  color: #1f2a37;
  line-height: 1.6;
  background: #f6f8fb;
}
a { color: #2563eb; }

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 24px;
  max-width: 1000px;
  margin: 0 auto;
}
.logo { font-weight: 700; font-size: 20px; color: #fff; }
.menu { list-style: none; display: flex; gap: 16px; margin: 0; padding: 0; }
.menu a { color: #dbeafe; text-decoration: none; font-weight: 600; }
.menu a:hover { color: #fff; }

.hero {
  background: linear-gradient(135deg, #1d4ed8, #2563eb);
  color: #fff;
  padding-bottom: 48px;
}
.hero-text { max-width: 1000px; margin: 40px auto 0; padding: 0 24px; }
.hero .label { font-size: 13px; letter-spacing: 1px; color: #bfdbfe; margin: 0; }
.hero h1 { font-size: 40px; margin: 10px 0; line-height: 1.2; max-width: 700px; }
.hero p { max-width: 650px; color: #dbeafe; }
.btn {
  display: inline-block;
  margin-top: 14px;
  background: #fff;
  color: #1d4ed8;
  padding: 12px 20px;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 700;
}

.section { max-width: 1000px; margin: 0 auto; padding: 48px 24px; }
.section.alt { background: #ffffff; max-width: none; }
.section.alt > * { max-width: 1000px; margin-left: auto; margin-right: auto; }
.section h2 { margin-top: 0; color: #1e3a5f; font-size: 30px; }

.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 18px; }
.card {
  background: #f8fafc;
  border: 1px solid #dbe3ef;
  border-radius: 14px;
  padding: 20px;
}
.card h3 { margin-top: 0; color: #2563eb; }

table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 10px; overflow: hidden; }
th, td { padding: 12px 14px; border-bottom: 1px solid #e5e7eb; text-align: left; }
th { background: #eff6ff; color: #1e3a5f; }

.footer {
  background: #1e293b;
  color: #cbd5e1;
  text-align: center;
  padding: 22px;
}
```

Simpan, lalu refresh browser.

**Hasil yang diharapkan:** halaman tampil sebagai website satu halaman yang rapi dan enak dibaca.

### Langkah 4 — Personalisasi konten

Ganti:
- nama ekstrakurikuler, deskripsi, kegiatan, jadwal, kontak;
- warna utama di CSS (`#2563eb` / `#1d4ed8`) sesuai identitas klub;
- tambahkan gambar/logo jika ada (pastikan lisensi/izin jelas).

**Hasil yang diharapkan:** website terasa milik ekstrakurikulermu sendiri.

### Langkah 5 — Uji dan bagikan

**Uji lokal:**
- klik semua menu (harus lompat ke section);
- cek tautan kontak;
- cek tampilan di layar HP (perkecil jendela browser).

**Bagikan:**
- cara paling mudah: kirim folder proyek (ZIP) ke teman/guru;
- cara online: unggah ke GitHub Pages/Netlify (lanjutan).

**Hasil yang diharapkan:** website bisa dibuka orang lain dengan mudah.

![Seseorang belajar coding di laptop](/images/artikel/website-satu-halaman-ekstrakurikuler-kelas-xi/foto-belajar-coding.jpg)
*Foto: Preply.com Images (Flickr), via Wikimedia Commons · [Learning to Code.jpg](https://commons.wikimedia.org/wiki/File:Learning_to_Code.jpg) · lisensi: [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) · akses 2026-12-28. (diubah: di-resize ke lebar 1280px).*

## Verifikasi hasil

- [ ] `index.html` dan `style.css` terhubung dengan benar (`<link rel="stylesheet" href="style.css">`).
- [ ] Semua section tampil: hero, tentang, kegiatan, jadwal, kontak, footer.
- [ ] Link navigasi melompat ke section yang tepat.
- [ ] Tabel jadwal terbaca rapi.
- [ ] Halaman bisa dibuka di browser dan tampilan tidak berantakan.

## Kesalahan umum

- **Path CSS salah.** Jika `style.css` tidak terbaca, cek nama file dan lokasi.
- **Lupa `id` section.** Link `#jadwal` tidak akan bekerja jika section tidak punya `id="jadwal"`.
- **Terlalu banyak info.** One-page harus ringkas; pilih info paling penting.
- **Kontras warna buruk.** Pastikan teks mudah dibaca.
- **Gambar terlalu besar/tanpa lisensi.** Gunakan gambar secukupnya dan jelas izinnya.

## Pengayaan (opsional)

- Tambahkan foto kegiatan (karya sendiri/izin jelas).
- Tambahkan tombol "Daftar" ke Google Form.
- Buat versi responsif lebih rapi untuk HP.
- Publikasikan lewat GitHub Pages agar punya link publik.

## Video pembelajaran

[Membuat WEBSITE Kedai Kopi RESPONSIVE dengan HTML & CSS dari 0 + Autodeploy ke WEB HOSTING - WPU](https://www.youtube.com/watch?v=MCVkMmYL-aY)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-28. Judul/kanal/ketersediaan dapat berubah. Contoh proyek di video adalah website kedai kopi (bukan ekstrakurikuler), tetapi konsep pembuatan website satu halaman dengan HTML+CSS sangat relevan sebagai referensi; bukan pengganti praktik di artikel ini.

## Latihan singkat

1. Ganti isi website menjadi ekstrakurikuler pilihanmu.
2. Tambahkan 1 section baru: "Prestasi" atau "Galeri".
3. Tambahkan 1 tombol tautan ke formulir pendaftaran.
4. Ubah warna tema agar sesuai identitas ekstrakurikuler.
5. Tantangan: publikasikan halaman ke GitHub Pages dan bagikan link-nya.

## Ringkasan

- Website satu halaman cocok untuk profil ekstrakurikuler karena ringkas dan mudah dibaca.
- **HTML** menyusun struktur section, **CSS** mempercantik tampilan.
- Dengan dua file (`index.html` + `style.css`), kamu bisa membuat web yang siap dibuka di browser.
- Setelah diuji, website bisa dibagikan sebagai folder/ZIP atau dipublikasikan online.
