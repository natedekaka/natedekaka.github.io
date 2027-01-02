---
title: "AI Praktik: Membuat Gambar Ilustrasi Materi dengan Prompt yang Tepat"
date: 2026-12-31
publishedAt: "2026-12-31T13:00:00Z"
description: "Praktik mengubah satu konsep abstrak jadi ilustrasi yang layak masuk slide dengan bantuan AI: susun prompt yang jelas, iterasi hasil, lalu cek kejelasan dan ketepatannya."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "gambar-ai", "ilustrasi", "slide", "materi-ajar"]
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "sumber resmi; praktik instruksi jelas, konteks, format output, dan iterasi; akses 2026-12-31. Panduan dapat berubah."
  - nama: "OpenAI Developers - Image generation guide"
    url: "https://developers.openai.com/api/docs/guides/images-vision"
    catatan: "sumber resmi; panduan pembuatan/edit gambar dan praktik prompt visual; akses 2026-12-31. Fitur/model dapat berubah."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "sumber resmi; strategi prompt (instruksi spesifik, konteks, iterasi); akses 2026-12-31. Panduan dapat berubah."
  - nama: "Event Guru ID (YouTube) - H2: Webinar Cara Mudah Menyusun Prompt AI untuk Media Pembelajaran Kelas Interaktif dan Inovatif"
    url: "https://www.youtube.com/watch?v=a_2j5Q8ycQg"
    catatan: "sumber video edukasi (bukan kanal resmi Kemendikdasmen); relevan untuk menyusun prompt AI pada media pembelajaran; diperiksa 2026-12-31 (oEmbed judul/kanal tersedia); konten dapat berubah."
image: "/images/artikel/ai-praktik-membuat-gambar-ilustrasi-materi-dengan-prompt-yang-tepat/cover.svg"
draft: false
---

Konsep abstrak sering sulit "terlihat". Misalnya *jejak digital*, *algoritma*, atau *keamanan data* — siswa bisa mendengar istilahnya, tapi belum kebayang bentuknya.

AI pembuat gambar bisa membantu mengubah konsep itu menjadi ilustrasi. Tapi kalau prompt-nya cuma "buat gambar jejak digital", hasilnya sering terlalu ramai, terlalu literal, atau tidak cocok untuk slide.

Di praktik ini, kita akan mengubah **satu konsep abstrak** menjadi **satu gambar ilustrasi yang layak masuk slide** dengan prompt yang tepat.

![Diagram alur dari konsep abstrak menjadi ilustrasi slide dengan prompt yang tepat](/images/artikel/ai-praktik-membuat-gambar-ilustrasi-materi-dengan-prompt-yang-tepat/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah praktik ini, kamu dapat:

- Memilih satu pesan visual dari konsep abstrak.
- Menulis prompt gambar yang jelas untuk kebutuhan materi/slide.
- Memperbaiki hasil gambar dengan iterasi prompt.
- Mengecek apakah ilustrasi sudah jelas, akurat, dan layak dipakai di slide.

## Aturan aman dan etis

Sebelum membuat gambar:

- **Jangan pakai wajah/orang nyata tanpa izin.** Hindari mengunggah foto siswa/teman/guru untuk diubah-ubah tanpa persetujuan.
- **Jangan meniru logo, karakter, atau karya berhak cipta** secara spesifik.
- **Hindari stereotip.** Jangan menggambarkan kelompok tertentu secara merendahkan atau klise.
- **Jaga ketepatan materi.** Ilustrasi tidak boleh menyesatkan (terutama untuk sains, sejarah, atau kesehatan).
- **Hindari teks kecil di dalam gambar AI.** Teks hasil AI sering salah eja; tulis teks slide di aplikasi presentasi.
- **Sebutkan batasan jelas.** Misalnya "tanpa watermark, tanpa teks, tanpa logo merek".

## Contoh kasus: konsep abstrak "jejak digital"

Konsep: *jejak digital* adalah rekam jejak aktivitas seseorang di internet.

Masalah visualnya: "jejak" itu abstrak. Kalau prompt terlalu bebas, AI bisa membuat gambar kaki robot, kota futuristik, atau layar penuh ikon acak.

Pesan visual yang kita inginkan (1 kalimat):

> Aktivitas online meninggalkan jejak yang bisa diikuti.

Ini akan jadi kompas saat menulis prompt.

## Struktur prompt gambar yang tepat

![Struktur prompt gambar ilustrasi materi: subjek, konteks, gaya, komposisi, warna, batasan](/images/artikel/ai-praktik-membuat-gambar-ilustrasi-materi-dengan-prompt-yang-tepat/diagram-struktur-prompt-gambar.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

Prompt yang baik biasanya punya bagian ini:

| Bagian | Fungsi | Contoh |
|---|---|---|
| Subjek utama | Apa yang harus terlihat | Ilustrasi konsep jejak digital |
| Konteks/audiens | Untuk siapa dan dipakai di mana | Untuk slide siswa SMA |
| Gaya visual | Tampilan gambar | Ilustrasi flat, ikon sederhana |
| Komposisi | Susunan dan ruang | Rasio 16:9, ruang kosong di kanan untuk teks |
| Warna/suasana | Mood yang mendukung | Biru-hijau, bersih, edukatif |
| Batasan | Yang harus dihindari | Tanpa teks, tanpa logo merek, tanpa wajah nyata |

## Langkah-langkah

![Alur praktik membuat ilustrasi materi dengan prompt AI](/images/artikel/ai-praktik-membuat-gambar-ilustrasi-materi-dengan-prompt-yang-tepat/diagram-alur-prompt-ke-slide.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

### Langkah 1 — Tentukan 1 pesan visual

Jangan mulai dari "gambar yang keren". Mulai dari pesan.

Isi singkat ini dulu:

```text
Konsep: jejak digital
Audiens: siswa SMA
Pesan 1 slide: aktivitas online meninggalkan jejak yang bisa diikuti
Tempat pakai: slide presentasi (16:9)
```

**Hasil yang diharapkan:** kamu punya arah yang jelas, jadi prompt tidak melebar.

### Langkah 2 — Tulis prompt dasar

Mulai dari prompt sederhana tapi spesifik.

**Prompt dasar:**

```text
Buat ilustrasi edukatif tentang konsep "jejak digital" untuk siswa SMA.
Tampilkan jejak kaki digital di jalur internet, dengan ikon sederhana seperti pencarian, pesan, dan lokasi.
Gaya ilustrasi flat, bersih, mudah dipahami.
Latar sederhana, warna biru dan hijau muda.
Tanpa teks, tanpa logo merek, tanpa wajah orang nyata.
```

Kenapa ini lebih baik dari "buat gambar jejak digital"?

- Ada **audiens** (siswa SMA).
- Ada **metafora visual** (jejak kaki digital di jalur internet).
- Ada **gaya** (flat, sederhana).
- Ada **batasan** (tanpa teks/logo/wajah nyata).

### Langkah 3 — Buat versi layak slide

Gambar bagus belum tentu layak slide. Slide butuh ruang untuk judul/penjelasan.

**Prompt perbaikan untuk slide:**

```text
Perbaiki ilustrasi sebelumnya agar cocok untuk slide presentasi 16:9.
Komposisi sederhana dengan ruang kosong di sisi kanan untuk teks.
Fokus utama di sisi kiri.
Kurangi jumlah objek, gunakan kontras yang jelas.
Tetap tanpa teks, tanpa logo merek, tanpa watermark.
```

**Hasil yang diharapkan:** gambar lebih "lega" dan tidak berebut tempat dengan teks slide.

### Langkah 4 — Iterasi kalau hasil belum pas

Hasil AI jarang pas sekali jadi. Perbaiki satu-dua hal per iterasi.

Contoh masalah dan prompt perbaikan:

| Masalah hasil gambar | Prompt perbaikan |
|---|---|
| Terlalu ramai | "Kurangi jumlah ikon, sisakan lebih banyak ruang kosong." |
| Terlihat seperti dunia game/sci-fi | "Buat lebih edukatif dan sederhana, bukan gaya sci-fi." |
| Metafora tidak jelas | "Tegaskan metafora jejak kaki yang tersusun dari ikon aktivitas online." |
| Warna terlalu mencolok | "Gunakan palet warna lembut biru-hijau dengan kontras cukup." |
| Ada teks aneh di gambar | "Hapus semua teks/tulisan dari gambar." |

Tips: ubah **sedikit demi sedikit**. Kalau semua diubah sekaligus, kamu tidak tahu perbaikan mana yang berhasil.

### Langkah 5 — Cek kelayakan sebelum masuk slide

Gunakan checklist ini:

- [ ] Pesan visualnya langsung terbaca (dalam 5 detik).
- [ ] Konsepnya tidak menyesatkan.
- [ ] Tidak ada stereotip/bias yang mengganggu.
- [ ] Tidak ada logo merek/wajah nyata/tulisan aneh.
- [ ] Komposisi cukup sederhana untuk diproyeksikan.
- [ ] Ada ruang untuk judul atau poin teks.
- [ ] Gambar mendukung materi, bukan sekadar dekorasi.

Jika satu saja gagal, jangan dipaksakan. Perbaiki prompt atau pilih gambar lain.

## Template prompt siap pakai

```text
Buat ilustrasi edukatif tentang konsep "[KONSEP ABSTRAK]" untuk [AUDIENS].
Pesan visual utama: [APA YANG HARUS DIPAHAMI].

Gaya: [flat/ikon/ilustrasi sederhana/dll].
Komposisi: [16:9/1:1], [posisi objek], [ruang kosong untuk teks].
Warna/suasana: [palet warna], [suasana].

Wajib:
- jelas dan mudah dipahami
- cocok untuk slide presentasi

Hindari:
- teks/tulisan di dalam gambar
- logo merek
- wajah orang nyata
- detail terlalu ramai
- watermark
```

**Template prompt perbaikan:**

```text
Perbaiki gambar sebelumnya.
Pertahankan: [bagian yang sudah bagus].
Ubah: [1-2 hal yang perlu diperbaiki].
Hindari: [hal yang tidak boleh muncul].
```

## Contoh prompt lemah vs lebih tepat

| Prompt lemah | Kenapa lemah | Prompt lebih tepat |
|---|---|---|
| "Buat gambar jejak digital" | Terlalu umum, tidak ada audiens/gaya/komposisi | "Ilustrasi flat konsep jejak digital untuk slide siswa SMA, 16:9, sederhana, tanpa teks/logo." |
| "Buat gambar AI keren" | "Keren" tidak jelas | "Ilustrasi edukatif robot ramah membantu siswa belajar, gaya flat, warna biru lembut." |
| "Buat poster keamanan internet penuh tulisan" | AI sering salah menulis teks | "Ilustrasi keamanan internet tanpa teks; ruang kosong untuk judul slide." |

## Kesalahan umum

- **Prompt terlalu umum.** AI menebak-nebak maksudmu.
- **Terlalu banyak objek.** Slide jadi penuh dan pesan hilang.
- **Memaksa AI menulis teks panjang.** Lebih aman tulis teks di PowerPoint/Canva/Google Slides.
- **Metafora terlalu aneh.** Ilustrasi jadi membingungkan, bukan menjelaskan.
- **Tidak cek makna gambar.** Gambar bisa terlihat bagus tapi salah konsep.
- **Pakai gambar tanpa cek hak cipta/lisensi alat.** Periksa ketentuan alat AI yang kamu gunakan sebelum mempublikasikan.

## Latihan singkat

1. Pilih satu konsep abstrak: *algoritma*, *phishing*, *cloud storage*, atau *enkripsi*.
2. Tulis 1 pesan visual dalam satu kalimat.
3. Buat prompt dasar dengan struktur 6 bagian (subjek, audiens, gaya, komposisi, warna, batasan).
4. Hasilkan 2 variasi gambar (kalau alat mendukung).
5. Pilih satu yang paling layak masuk slide, lalu tulis alasanmu.

## Foto contoh (konteks nyata)

![Seseorang mempresentasikan materi dari laptop dengan layar proyektor di depan peserta](/images/artikel/ai-praktik-membuat-gambar-ilustrasi-materi-dengan-prompt-yang-tepat/foto-presentasi-materi-laptop.jpg)
*Foto: Jami (Wiki Ed) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SFSU_Wiki_Ed_Usability_testing.jpg) · lisensi: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) · akses 2026-12-31. (diubah: resize ke lebar 1280px dari Wikimedia Commons). Contoh konteks nyata penyiapan/presentasi materi dengan perangkat digital.*

## Video pembelajaran

[H2: Webinar Cara Mudah Menyusun Prompt AI untuk Media Pembelajaran Kelas Interaktif dan Inovatif (Event Guru ID)](https://www.youtube.com/watch?v=a_2j5Q8ycQg)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-31. Judul/kanal: "H2: Webinar Cara Mudah Menyusun Prompt AI untuk Media Pembelajaran Kelas Interaktif dan Inovatif" - Event Guru ID (terverifikasi lewat oEmbed). Video relevan sebagai pelengkap praktik menyusun prompt AI untuk media pembelajaran (bukan kanal resmi Kemendikdasmen). Judul/penyedia/ketersediaan dapat berubah.

## Cek hasil

- [ ] Gambar menyampaikan 1 pesan visual yang jelas.
- [ ] Teks/label pada gambar (jika ada) sudah dicek benar.
- [ ] Gaya, komposisi, dan izin penggunaan sudah sesuai kebutuhan materi.

## Ringkasan

- Mulai dari satu pesan visual, bukan dari keinginan "gambar keren".
- Prompt gambar yang baik itu spesifik: subjek, audiens, gaya, komposisi, warna, dan batasan.
- Ilustrasi slide harus sederhana, mudah dibaca, dan punya ruang untuk teks.
- Iterasi itu normal: perbaiki satu-dua hal sampai pesan visualnya jelas.
- Guru/pembuat materi tetap bertanggung jawab mengecek ketepatan makna, bias, dan izin penggunaan gambar.
