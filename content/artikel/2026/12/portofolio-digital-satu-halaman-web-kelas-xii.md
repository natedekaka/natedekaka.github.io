---
title: "Portofolio Digital: Menyusun Karya Jadi Satu Halaman Web (Kelas XII)"
date: 2026-12-29
publishedAt: "2026-12-29T06:00:00Z"
description: "Praktik Kelas XII menyusun portofolio digital satu halaman: mengumpulkan proyek Kelas X–XII, menulis refleksi singkat tiap karya, lalu menampilkannya dengan HTML dan CSS."
kelas: "XII"
elemen: "TIK"
topik: ["web", "html", "css", "portofolio"]
tags: ["informatika-sma", "kelas-xii", "tik", "web", "html", "css", "portofolio", "refleksi"]
seri:
  id: web-dari-nol
  judul: "Web dari Nol"
  bagian: 4
  total: 5
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "rujukan resmi kurikulum/CP Informatika Fase F; portofolio/produk digital web selaras dengan elemen TIK (pemanfaatan teknologi/perkakas untuk membuat konten/produk digital). Periksa versi/dokumen CP terbaru yang berlaku; situs tidak dapat dipastikan selalu tersedia saat penyusunan, akses 2026-12-29."
  - nama: "MDN Web Docs - Structuring content with HTML"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content"
    catatan: "panduan menyusun struktur halaman web dengan HTML semantik; akses 2026-12-29."
  - nama: "MDN Web Docs - Getting started with CSS"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started"
    catatan: "dasar sintaks dan cara menerapkan CSS; akses 2026-12-29."
  - nama: "web.dev - Learn HTML"
    url: "https://web.dev/learn/html"
    catatan: "materi dasar HTML; akses 2026-12-29."
image: "/images/artikel/portofolio-digital-satu-halaman-web-kelas-xii/cover.svg"
draft: false
---

Selama tiga tahun belajar Informatika, kamu sudah membuat banyak karya: dokumen, program kecil, analisis data, proyek web, sampai eksperimen AI. Masalahnya, karya itu sering tercecer di folder yang berbeda. **Portofolio digital** merapikannya jadi satu tempat yang bisa ditunjukkan ke guru, teman, atau bahkan saat seleksi perguruan tinggi.

Di praktik ini, kamu akan mengumpulkan proyek dari Kelas X sampai XII, menulis **refleksi singkat** untuk tiap karya, lalu menyusunnya menjadi **satu halaman web** sederhana.

![Diagram struktur portofolio digital satu halaman web dengan bagian karya Kelas X, XI, XII dan refleksi](/images/artikel/portofolio-digital-satu-halaman-web-kelas-xii/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mengikuti praktik ini, kamu dapat:

- Mengumpulkan dan memilih karya Informatika dari Kelas X sampai XII yang layak ditampilkan.
- Menulis refleksi singkat yang jelas untuk tiap karya (konteks, proses, hasil, pelajaran).
- Menyusun portofolio digital sebagai satu halaman web menggunakan HTML dan CSS.
- Menyajikan bukti belajar secara rapi, jujur, dan mudah dibagikan.

## Prasyarat

- Pengetahuan dasar HTML dan CSS (tag dasar, struktur file, cara membuka file di browser).
- Sudah punya minimal beberapa karya/proyek Informatika dari Kelas X–XII (file, tangkapan layar, tautan, atau catatan).
- Akun/akses: tidak wajib. Jika ingin dipublikasikan, siapkan akun GitHub (opsional).

## Alat & bahan

- Laptop/PC dengan browser (Chrome/Firefox/Edge).
- Editor teks (VS Code, Notepad++, atau sejenisnya).
- Folder berisi bukti karya (dokumen, gambar tangkapan layar, tautan proyek).
- Koneksi internet (opsional, untuk mencari referensi/publikasi).

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 60–90 menit (tergantung banyaknya karya yang dikurasi).
- Tingkat: pemula–menengah (Kelas XII).

## Konsep singkat

**Portofolio digital** adalah kumpulan bukti karya yang dipilih dan disusun untuk menunjukkan proses belajar serta kemampuanmu. Portofolio yang baik bukan sekadar "banyak file", tetapi punya tiga hal:

1. **Karya terpilih** — bukan semua tugas, tapi yang paling mewakili perkembanganmu.
2. **Bukti** — tangkapan layar, tautan, file, atau foto yang menunjukkan karya itu nyata.
3. **Refleksi** — penjelasan singkat apa yang kamu kerjakan dan apa yang kamu pelajari.

Kenapa satu halaman web? Karena mudah dibuka di browser, ringan, dan bisa jadi fondasi portofolio yang lebih besar nanti.

![Seseorang mengerjakan kode di laptop dengan dua layar](/images/artikel/portofolio-digital-satu-halaman-web-kelas-xii/foto-coding-laptop-wikimedia.jpg)
*Foto: Matthew (WMF), "Coding Shots Annual Plan high res-5" (Wikimedia Commons, 2011) · https://commons.wikimedia.org/wiki/File:Coding_Shots_Annual_Plan_high_res-5.jpg · CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0) · akses 2026-12-29. Diubah: diubah ukurannya (resized) ke lebar 1280px.*

## Langkah-langkah

### Langkah 1 — Siapkan folder proyek

Buat satu folder khusus portofolio agar rapi:

```text
portfolio-saya/
├── index.html
├── style.css
└── img/
    ├── karya-kelas-x.png
    ├── karya-kelas-xi.png
    └── karya-kelas-xii.png
```

**Lakukan:**
1. Buat folder `portfolio-saya`.
2. Buat dua file kosong: `index.html` dan `style.css`.
3. Buat folder `img/` untuk menyimpan tangkapan layar/bukti karya.

**Hasil yang diharapkan:** semua bahan akan terkumpul di satu tempat, bukan tercecer.

### Langkah 2 — Kumpulkan dan pilih proyek Kelas X–XII

Ini inti praktik pertama: **kurasi**, bukan menumpuk semua file.

**Lakukan:**
1. Buka kembali catatan/file tugas Informatika dari Kelas X, XI, dan XII.
2. Pilih **1–2 karya terbaik per kelas** (total 3–6 karya). Pilih yang paling menunjukkan proses belajarmu.
3. Catat dalam tabel inventaris seperti ini:

| Kelas | Nama proyek/karya | Jenis bukti | Tautan/lokasi file |
|---|---|---|---|
| X | Contoh: Algoritma & program sederhana | Screenshot kode/hasil | `img/karya-kelas-x.png` |
| XI | Contoh: Website satu halaman ekstrakurikuler | Screenshot halaman | `img/karya-kelas-xi.png` |
| XII | Contoh: Proyek AI/analisis data | Screenshot/grafik | `img/karya-kelas-xii.png` |

**Hasil yang diharapkan:** kamu punya daftar karya terpilih yang mewakili perjalanan belajar X → XI → XII.

> **Tips:** pilih karya yang bervariasi (bukan semuanya jenis sama) agar portofolio menunjukkan kemampuan yang beragam.

### Langkah 3 — Tulis refleksi singkat tiap karya

Ini inti praktik kedua: setiap karya perlu **refleksi singkat** agar pembaca paham maknanya.

**Lakukan:** untuk tiap karya, tulis 3–5 kalimat dengan panduan ini:

| Bagian refleksi | Pertanyaan pemandu | Contoh singkat |
|---|---|---|
| **Konteks** | Apa tugas/proyeknya? Kapan/dalam materi apa? | "Proyek ini dibuat saat materi web Kelas XI." |
| **Peran & proses** | Apa yang kamu lakukan? Alat apa yang dipakai? | "Saya menyusun struktur HTML lalu memberi gaya dengan CSS." |
| **Hasil** | Apa yang jadi/berhasil? | "Halaman bisa dibuka di browser dan menampilkan info kegiatan." |
| **Pelajaran** | Apa yang kamu pelajari / apa yang akan diperbaiki? | "Saya belajar pentingnya struktur section; lain kali ingin menambah responsif." |

**Contoh refleksi singkat (satu karya):**

> **Website Satu Halaman Ekstrakurikuler (Kelas XI).** Saya membuat halaman web sederhana berisi info kegiatan, jadwal, dan kontak menggunakan HTML dan CSS. Tantangan utama adalah merapikan tata letak agar mudah dibaca. Dari proyek ini saya belajar bahwa struktur konten yang jelas membuat website lebih berguna.

**Hasil yang diharapkan:** tiap karya punya cerita belajar, bukan hanya gambar/tangkapan layar.

### Langkah 4 — Buat kerangka HTML satu halaman

Buka `index.html` lalu tulis struktur dasar. Satu halaman ini akan memuat semua bagian portofolio.

**Lakukan:** salin kerangka berikut ke `index.html`:

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Portofolio Digital - Nama Kamu</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="hero" id="beranda">
    <nav class="nav">
      <div class="logo">Portofolio Saya</div>
      <ul class="menu">
        <li><a href="#tentang">Tentang</a></li>
        <li><a href="#karya">Karya</a></li>
        <li><a href="#refleksi">Refleksi</a></li>
        <li><a href="#kontak">Kontak</a></li>
      </ul>
    </nav>
    <div class="hero-text">
      <p class="label">PORTOFOLIO DIGITAL · KELAS XII</p>
      <h1>Nama Lengkap Kamu</h1>
      <p>Siswa SMA yang belajar Informatika dan membangun karya digital dari Kelas X sampai XII.</p>
      <a class="btn" href="#karya">Lihat Karya</a>
    </div>
  </header>

  <main>
    <section id="tentang" class="section">
      <h2>Tentang Saya</h2>
      <p>Tulis 2–3 kalimat tentang minat belajarmu di Informatika dan arah yang ingin kamu kembangkan.</p>
    </section>

    <section id="karya" class="section section-alt">
      <h2>Karya Pilihan (Kelas X–XII)</h2>
      <div class="grid">
        <article class="card">
          <p class="badge badge-x">Kelas X</p>
          <h3>Nama Proyek Kelas X</h3>
          <p class="bukti">Bukti: screenshot / tautan proyek</p>
          <p><strong>Refleksi:</strong> Tulis 2–3 kalimat: konteks, proses, hasil, dan pelajaran.</p>
        </article>
        <article class="card">
          <p class="badge badge-xi">Kelas XI</p>
          <h3>Nama Proyek Kelas XI</h3>
          <p class="bukti">Bukti: screenshot / tautan proyek</p>
          <p><strong>Refleksi:</strong> Tulis 2–3 kalimat: konteks, proses, hasil, dan pelajaran.</p>
        </article>
        <article class="card">
          <p class="badge badge-xii">Kelas XII</p>
          <h3>Nama Proyek Kelas XII</h3>
          <p class="bukti">Bukti: screenshot / tautan proyek</p>
          <p><strong>Refleksi:</strong> Tulis 2–3 kalimat: konteks, proses, hasil, dan pelajaran.</p>
        </article>
      </div>
    </section>

    <section id="refleksi" class="section">
      <h2>Refleksi Belajar</h2>
      <p>Tulis 1 paragraf singkat: bagaimana perkembanganmu dari Kelas X ke XII? Keterampilan apa yang paling berkembang? Apa yang ingin kamu pelajari selanjutnya?</p>
    </section>

    <section id="kontak" class="section section-alt">
      <h2>Kontak</h2>
      <p>Email: nama@email.com</p>
      <p>GitHub / tautan lain: https://github.com/username</p>
    </section>
  </main>

  <footer class="footer">
    <p>© 2026 Nama Kamu · Portofolio Digital Informatika</p>
  </footer>
</body>
</html>
```

**Hasil yang diharapkan:** saat dibuka di browser, konten sudah tampil (masih polos, belum ada gaya).

### Langkah 5 — Tambahkan CSS agar rapi

Buka `style.css` dan isi gaya dasar:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: Arial, sans-serif; line-height: 1.6; color: #1f2a3a; background: #f6f8fb; }
a { color: inherit; }

.nav { display: flex; justify-content: space-between; align-items: center; padding: 16px 24px; max-width: 1000px; margin: 0 auto; }
.logo { font-weight: 700; font-size: 20px; }
.menu { list-style: none; display: flex; gap: 16px; margin: 0; padding: 0; }
.menu a { text-decoration: none; font-weight: 600; }

.hero { background: #1f4b99; color: #fff; padding-bottom: 48px; }
.hero-text { max-width: 1000px; margin: 32px auto 0; padding: 0 24px; }
.label { letter-spacing: 1px; font-size: 13px; opacity: 0.9; }
.hero h1 { font-size: 40px; margin: 8px 0; }
.btn { display: inline-block; margin-top: 12px; background: #fff; color: #1f4b99; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-weight: 700; }

.section { max-width: 1000px; margin: 0 auto; padding: 40px 24px; }
.section-alt { background: #ffffff; max-width: none; }
.section-alt > * { max-width: 1000px; margin-left: auto; margin-right: auto; }
.section-alt .grid { max-width: 1000px; margin: 16px auto 0; }
h2 { margin-top: 0; color: #1f4b99; }

.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin-top: 16px; }
.card { background: #fff; border: 1px solid #dbe3ef; border-radius: 10px; padding: 18px; }
.section-alt .card { background: #f8fafc; }
.bukti { color: #4a5a70; font-size: 14px; }

.badge { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 13px; font-weight: 700; margin: 0 0 8px; }
.badge-x { background: #e8f7ef; color: #1f6a45; }
.badge-xi { background: #fff6dd; color: #7a5a00; }
.badge-xii { background: #fdeeee; color: #9a2c2c; }

.footer { text-align: center; padding: 24px; color: #4a5a70; font-size: 14px; }
```

**Hasil yang diharapkan:** halaman tampil lebih rapi, punya navigasi, kartu karya per kelas, dan badge warna.

### Langkah 6 — Isi karya dan refleksi nyata

Sekarang ganti placeholder dengan data asli dari Langkah 2 dan 3.

**Lakukan:**
1. Ganti "Nama Lengkap Kamu", deskripsi, dan kontak.
2. Isi tiap kartu dengan nama proyek nyata, bukti, dan refleksi singkat.
3. Tambahkan gambar bukti (opsional tapi disarankan) di dalam kartu:

```html
<article class="card">
  <p class="badge badge-x">Kelas X</p>
  <img src="img/karya-kelas-x.png" alt="Tangkapan layar program Python Kelas X" style="width:100%;border-radius:8px;border:1px solid #dbe3ef;">
  <h3>Program Pengolah Nilai</h3>
  <p class="bukti">Bukti: tangkapan layar hasil program</p>
  <p><strong>Refleksi:</strong> Saya membuat program sederhana untuk menghitung rata-rata nilai. Saya belajar logika percabangan dan perulangan. Lain kali saya ingin menambah validasi input.</p>
</article>
```

4. Tulis paragraf "Refleksi Belajar" yang merangkum perkembanganmu dari X ke XII.

**Hasil yang diharapkan:** portofolio berisi karya nyata dan refleksi personal, bukan template kosong.

### Langkah 7 — Buka dan uji di browser

**Lakukan:**
1. Klik dua kali `index.html` (atau buka lewat browser).
2. Cek semua tautan navigasi (Tentang, Karya, Refleksi, Kontak).
3. Kecilkan lebar jendela browser untuk melihat tampilan di ukuran HP.

**Hasil yang diharapkan:** halaman bisa dibaca dengan baik di desktop maupun layar kecil.

## Video pembelajaran

[MEMBUAT WEBSITE PORTOFOLIO DENGAN HTML CSS DAN JAVASCRIPT (RumahRafif)](https://www.youtube.com/watch?v=WrReJSbvLfY)

*Catatan akses: video diperiksa 2026-12-29 (Bahasa Indonesia). Video diputar lewat domain privasi `youtube-nocookie` oleh situs; konten dapat berubah/tersedia sewaktu-waktu.*

## Verifikasi hasil

Cek portofoliomu dengan daftar ini:

- [ ] Ada minimal 3 karya (mewakili Kelas X, XI, dan XII).
- [ ] Tiap karya punya nama, bukti (screenshot/tautan), dan refleksi singkat.
- [ ] Refleksi menjawab konteks, proses/hasil, dan pelajaran.
- [ ] Halaman `index.html` bisa dibuka di browser tanpa error.
- [ ] Navigasi/menu mengarah ke section yang benar.
- [ ] Tampilan masih terbaca saat jendela diperkecil (HP).
- [ ] Tidak ada data pribadi sensitif (alamat rumah, nomor privat, dll.).

Jika semua kotak tercentang, portofolio satu halamanmu siap ditunjukkan.

## Troubleshooting / kesalahan umum

- **Gejala:** Gambar tidak muncul → **Penyebab:** nama/path file salah atau file belum ada di folder `img/` → **Solusi:** pastikan nama file persis sama (termasuk huruf besar/kecil) dan path-nya benar, mis. `img/karya-kelas-x.png`.
- **Gejala:** Tampilan masih polos (CSS tidak aktif) → **Penyebab:** `<link rel="stylesheet" href="style.css">` salah path atau nama file beda → **Solusi:** pastikan `style.css` satu folder dengan `index.html` dan nama file sama persis.
- **Gejala:** Kartu karya terlalu padat/sulit dibaca → **Penyebab:** refleksi terlalu panjang atau semua karya dimasukkan → **Solusi:** pilih 1–2 karya terbaik per kelas, ringkas refleksi jadi 2–4 kalimat.
- **Gejala:** Tautan menu tidak melompat ke section → **Penyebab:** `href="#karya"` tidak cocok dengan `id="karya"` → **Solusi:** samakan nilai `href` dan `id`.

## Tantangan lanjutan

1. Tambahkan tombol/tautan "Lihat proyek" yang mengarah ke demo atau repository GitHub.
2. Tambahkan foto profil dan deskripsi singkat yang lebih personal (tetap aman, tanpa data sensitif).
3. Publikasikan ke GitHub Pages agar bisa dibagikan lewat link.
4. Tambahkan section "Sertifikat/Pencapaian" dengan bukti yang relevan.

## Ringkasan

- Portofolio digital yang baik berisi karya terpilih, bukti nyata, dan refleksi singkat.
- Praktik ini mengkurasi karya Kelas X–XII lalu menyusunnya menjadi satu halaman web (HTML + CSS).
- Refleksi membuat portofolio bukan sekadar kumpulan file, tetapi cerita perkembangan belajar yang bisa dipertanggungjawabkan.
