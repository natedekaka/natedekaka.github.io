---
title: "Deploy Website ke Cloud: Dari File Lokal Jadi Bisa Dibuka Semua Orang (Kelas XII)"
date: 2026-12-29
publishedAt: "2026-12-29T09:00:00Z"
description: "Panduan lengkap dan mudah Kelas XII untuk deploy website statis ke cloud dengan GitHub Pages: dari file lokal, unggah, aktifkan Pages, sampai bagikan tautan publik."
kelas: "XII"
elemen: "TIK"
topik: ["web", "hosting", "github-pages", "deploy"]
tags: ["informatika-sma", "kelas-xii", "tik", "web", "hosting", "github-pages", "deploy"]
seri:
  id: web-dari-nol
  judul: "Web dari Nol"
  bagian: 5
  total: 5
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "rujukan resmi kurikulum/CP Informatika Fase F; praktik publikasi/deploy produk web selaras dengan elemen TIK (pemanfaatan teknologi/perkakas untuk membuat dan mempublikasikan produk digital). Periksa versi/dokumen CP terbaru yang berlaku; akses 2026-12-29."
  - nama: "GitHub Docs - Quickstart for GitHub Pages"
    url: "https://docs.github.com/en/pages/quickstart"
    catatan: "panduan resmi langkah cepat membuat situs GitHub Pages; akses 2026-12-29."
  - nama: "GitHub Docs - Creating a GitHub Pages site"
    url: "https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site"
    catatan: "panduan resmi membuat/mengaktifkan situs GitHub Pages dari repository; akses 2026-12-29."
  - nama: "MDN Web Docs - What is a web server?"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server"
    catatan: "penjelasan konsep web server/hosting (mengapa file perlu disajikan oleh server agar bisa diakses lewat web); akses 2026-12-29."
image: "/images/artikel/deploy-website-statis-cloud-github-pages-kelas-xii/cover.svg"
draft: false
---

Kamu sudah bisa membuat website di laptop sendiri: ada `index.html`, `style.css`, dan gambar. Tapi saat file itu kamu kirim ke teman, yang mereka terima cuma file mentah — belum tentu mudah dibuka, apalagi tampil rapi. Supaya website bisa dibuka siapa saja lewat HP atau laptop, kamu perlu **deploy** (menayangkan) website ke internet.

Kabar baiknya: untuk website statis (HTML, CSS, gambar), kamu bisa melakukannya **gratis**. Di artikel ini, kita akan praktik langkah demi langkah memakai **GitHub Pages** sampai websitemu punya tautan publik yang bisa dibagikan. Artikel ini adalah langkah terakhir jalur [Web dari Nol di Mulai di Sini](/mulai/); kalau belum punya halaman web, mulai dari [Portofolio Digital Satu Halaman Web](/artikel/2026/12/portofolio-digital-satu-halaman-web-kelas-xii/).

![Diagram alur deploy website statis dari file lokal ke GitHub lalu GitHub Pages sampai URL publik](/images/artikel/deploy-website-statis-cloud-github-pages-kelas-xii/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mengikuti praktik ini, kamu dapat:

- Menjelaskan perbedaan file website lokal dan website yang sudah di-deploy ke cloud.
- Menyiapkan folder website statis yang siap diunggah.
- Mengunggah website statis ke GitHub dan mengaktifkan GitHub Pages.
- Membagikan tautan publik dan menguji apakah website bisa dibuka di perangkat lain.

## Prasyarat

- Sudah punya website statis sederhana (minimal `index.html`). Boleh pakai proyek portofolio/tugas sebelumnya.
- Bisa mengoperasikan browser dan manajemen file/folder dasar.
- Punya email aktif untuk membuat akun GitHub (jika belum punya).

## Alat & bahan

- Laptop/PC dengan browser (Chrome/Firefox/Edge).
- Koneksi internet.
- Folder proyek website statis, contoh:

```text
my-website/
├── index.html
├── style.css
└── img/
    └── foto.jpg
```

- Akun GitHub (gratis). Jika belum ada, kita buat di langkah praktik.

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 30–60 menit.
- Tingkat: pemula (Kelas XII). Tidak perlu terminal/command line.

## Konsep singkat

### Apa itu deploy?

**Deploy** artinya menaruh/menerbitkan website ke server (komputer yang selalu online) agar bisa diakses lewat internet. Setelah di-deploy, websitemu punya **URL** (tautan) seperti:

```text
https://username.github.io/my-website/
```

### Lokal vs cloud

| Aspek | File lokal | Sudah di-deploy (cloud) |
|---|---|---|
| Lokasi file | Di laptop kamu | Di server/hosting |
| Cara buka | Klik `index.html` di komputer sendiri | Buka URL di browser |
| Bisa dibuka orang lain? | Tidak (kecuali kamu kirim file-nya) | Ya, siapa saja yang punya tautan |
| Butuh internet? | Tidak | Ya (untuk mengakses) |

### Kenapa GitHub Pages?

**GitHub Pages** adalah layanan hosting statis gratis dari GitHub. Cocok untuk website HTML/CSS/JS/gambar karena:

- gratis untuk situs statis,
- mudah diaktifkan dari repository,
- dapat URL publik yang bisa dibagikan,
- terhubung dengan penyimpanan file (repository) sehingga mudah diperbarui.

> **Catatan penting:** repository GitHub Pages yang bersifat *public* berarti file website bisa dilihat orang lain. Jangan unggah password, token, data pribadi, atau dokumen rahasia.

![Seseorang mengerjakan kode web di laptop](/images/artikel/deploy-website-statis-cloud-github-pages-kelas-xii/foto-coding-laptop-wikimedia.jpg)
*Foto: Matthew (WMF), "Coding Shots Annual Plan high res-5" (Wikimedia Commons, 2011) · https://commons.wikimedia.org/wiki/File:Coding_Shots_Annual_Plan_high_res-5.jpg · CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0) · akses 2026-12-29. Diubah: diubah ukurannya (resized) ke lebar 1280px.*

## Langkah-langkah

### Langkah 1 — Siapkan dan uji website di lokal

Sebelum diunggah, pastikan websitemu sudah berjalan normal di komputer sendiri.

**Lakukan:**
1. Siapkan satu folder proyek, misalnya `my-website`.
2. Pastikan file utama bernama **`index.html`** (huruf kecil, nama persis).
3. Pastikan CSS/gambar memakai path yang benar (contoh: `style.css`, `img/foto.jpg`).
4. Klik dua kali `index.html` untuk membuka di browser.

Struktur minimal:

```text
my-website/
├── index.html
├── style.css
└── img/
    └── foto.jpg
```

**Hasil yang diharapkan:** halaman tampil normal di browser lokal. Gambar dan CSS terbaca.

> **Kenapa harus `index.html`?** Banyak server web (termasuk GitHub Pages) otomatis mencari `index.html` sebagai halaman utama folder.

### Langkah 2 — Masuk ke GitHub

**Lakukan:**
1. Buka [https://github.com](https://github.com).
2. Jika belum punya akun, klik **Sign up** dan buat akun (pakai email yang bisa diakses).
3. Jika sudah punya akun, klik **Sign in**.

**Hasil yang diharapkan:** kamu bisa masuk ke dashboard GitHub.

> **Tips nama akun:** pilih username yang rapi/profesional, karena bisa muncul di URL website.

### Langkah 3 — Buat repository baru

Repository adalah "folder proyek" di GitHub.

**Lakukan:**
1. Di pojok kanan atas, klik tombol **+** lalu pilih **New repository**.
2. Isi **Repository name**, misalnya `my-website`.
3. Pilih **Public** (agar bisa dipakai GitHub Pages gratis dengan pengaturan umum).
4. (Opsional) centang **Add a README file**.
5. Klik **Create repository**.

**Hasil yang diharapkan:** repository baru terbentuk dan kamu melihat halaman repository.

### Langkah 4 — Unggah file website

Kita pakai cara termudah: unggah lewat browser (tanpa terminal).

**Lakukan:**
1. Di halaman repository, klik **Add file** → **Upload files**.
2. Seret (drag) semua isi folder website: `index.html`, `style.css`, dan folder `img/` (jika ada).
3. Pastikan `index.html` berada di **root** repository (bukan di dalam folder ganda).
4. Tulis pesan singkat di "Commit changes", misalnya `upload website statis`.
5. Klik **Commit changes**.

**Hasil yang diharapkan:** file-file website tampil di halaman utama repository.

> **Pengecekan cepat:** kamu harus bisa melihat `index.html` langsung di daftar file repository, bukan `my-website/index.html` di dalam subfolder.

### Langkah 5 — Aktifkan GitHub Pages

Sekarang nyalakan hosting-nya.

**Lakukan:**
1. Di repository, klik tab **Settings**.
2. Di menu kiri, cari dan klik **Pages**.
3. Pada bagian **Build and deployment**:
   - **Source**: pilih *Deploy from a branch*.
   - **Branch**: pilih `main` dan folder **/ (root)**.
4. Klik **Save**.

**Hasil yang diharapkan:** GitHub menampilkan informasi bahwa situs sedang/akan di-deploy. URL biasanya muncul setelah proses selesai.

Catatan: antarmuka GitHub bisa berubah sewaktu-waktu, tetapi intinya sama: *Settings → Pages → pilih branch `main` → root → Save*.

### Langkah 6 — Buka URL website

**Lakukan:**
1. Tunggu 1–3 menit (kadang lebih).
2. Muat ulang halaman **Settings → Pages**.
3. Klik URL yang muncul, formatnya biasanya:

```text
https://username.github.io/my-website/
```

(Ganti `username` dengan username GitHub kamu, dan `my-website` dengan nama repository.)

**Hasil yang diharapkan:** website kamu terbuka di browser lewat internet, bukan dari file lokal.

### Langkah 7 — Bagikan tautan dan uji

Deploy belum selesai sebelum diuji di perangkat lain.

**Lakukan:**
1. Salin URL website.
2. Kirim tautan ke teman/guru lewat chat.
3. Coba buka di HP kamu (pakai koneksi internet/data).
4. Cek apakah tampilan, gambar, dan link berfungsi.

**Hasil yang diharapkan:** orang lain bisa membuka website kamu hanya dengan tautan.

### Langkah 8 — Perbarui website (jika ada revisi)

Kalau kamu mengubah file di laptop, website online belum otomatis berubah. Kamu perlu mengunggah versi barunya.

**Lakukan:**
1. Edit file di laptop (misalnya perbaiki teks di `index.html`).
2. Uji dulu di lokal.
3. Di GitHub repository, buka **Add file → Upload files**.
4. Unggah file yang diperbarui (nama file sama untuk menimpa).
5. Klik **Commit changes**.
6. Tunggu sebentar, lalu refresh URL website.

**Hasil yang diharapkan:** perubahan tampil di website publik.

## Video pembelajaran

[#9 GITHUB PAGES / NGOBAR#12 : Web Hosting Gratis dengan GitHub Pages (WPU / Sandhika Galih)](https://www.youtube.com/watch?v=rgDDWhQe-ow)

*Catatan akses: video diperiksa 2026-12-29 (Bahasa Indonesia). Video diputar lewat domain privasi `youtube-nocookie` oleh situs; konten/antarmuka GitHub yang ditampilkan di video dapat berubah seiring waktu.*

## Verifikasi hasil

Gunakan checklist ini:

- [ ] `index.html` ada di root repository.
- [ ] Repository berisi CSS/gambar yang dibutuhkan.
- [ ] GitHub Pages sudah aktif (Settings → Pages, branch `main`, root).
- [ ] URL publik bisa dibuka.
- [ ] Website bisa dibuka di perangkat lain (misalnya HP).
- [ ] Gambar dan CSS tampil normal (bukan berantakan).
- [ ] Tidak ada data pribadi/rahasia yang ikut terunggah.

Jika semua tercentang, deploy berhasil.

## Troubleshooting / kesalahan umum

- **Gejala:** Muncul 404 saat buka URL → **Penyebab:** Pages belum aktif, nama file bukan `index.html`, atau file ada di subfolder → **Solusi:** cek Settings → Pages, pastikan branch/folder benar, dan pastikan `index.html` ada di root.
- **Gejala:** Halaman tampil tapi tanpa gaya (polos) → **Penyebab:** path CSS salah atau nama file tidak cocok (huruf besar/kecil beda) → **Solusi:** cek `<link rel="stylesheet" href="style.css">` dan pastikan nama file sama persis.
- **Gejala:** Gambar tidak muncul → **Penyebab:** path gambar salah / file belum terunggah → **Solusi:** pastikan file gambar ada di repo dan path-nya benar, mis. `img/foto.jpg`.
- **Gejala:** Sudah upload tapi web belum berubah → **Penyebab:** proses deploy belum selesai atau browser masih menyimpan cache → **Solusi:** tunggu 1–3 menit, lalu refresh keras (Ctrl+F5) atau buka di tab/private window.
- **Gejala:** URL tidak bisa dibuka publik → **Penyebab:** repository private/pengaturan Pages tidak sesuai → **Solusi:** cek visibility repo dan pengaturan Pages; untuk kebutuhan tugas sekolah, public repo biasanya paling mudah.

## Keamanan & etika publikasi

- Jangan unggah data pribadi (alamat rumah, nomor HP pribadi, NIK, data teman) ke website publik.
- Jangan unggah password, API key, atau file rahasia.
- Gunakan foto/gambar yang kamu miliki atau berlisensi jelas.
- Tulis identitas secukupnya (nama panggilan/profesional sesuai kebutuhan).

## Tantangan lanjutan

1. Perbarui website: ubah satu bagian konten, upload ulang, dan cek perubahannya online.
2. Pakai nama repository `username.github.io` untuk membuat situs utama akun (lihat dokumentasi GitHub Pages).
3. Hubungkan domain sendiri (opsional, berbayar) jika nanti dibutuhkan.
4. Coba bandingkan dengan layanan hosting statis lain (misalnya Netlify/Cloudflare Pages) dan catat perbedaan langkahnya.

## Ringkasan

- Website lokal hanya bisa dibuka di komputer sendiri; website yang di-deploy punya URL publik.
- GitHub Pages adalah cara gratis dan mudah untuk menayangkan website statis.
- Kunci praktik: siapkan `index.html` di root, unggah ke repository, aktifkan Pages, lalu uji dan bagikan tautannya.
