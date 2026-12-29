---
title: "AI Praktik: Prompt yang Jelas dalam 4 Bagian — Peran, Tugas, Batasan, Contoh"
date: 2026-12-29
publishedAt: "2026-12-29T12:00:00Z"
description: "Panduan praktis menulis prompt AI yang jelas dengan 4 bagian: Peran, Tugas, Batasan, dan Contoh. Lengkap dengan contoh sebelum-sesudah yang bisa langsung ditiru."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "literasi-digital", "prompt"]
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "panduan praktik prompt engineering (instruksi jelas, konteks, contoh, batasan); akses 2026-12-29. Praktik/fitur dapat berubah."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "panduan strategi desain prompt (konteks, instruksi, contoh/few-shot, format); akses 2026-12-29. Panduan dapat berubah."
  - nama: "Anthropic Docs - Prompt engineering overview"
    url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview"
    catatan: "ringkasan teknik prompt engineering (jelas, spesifik, contoh, struktur); akses 2026-12-29. Panduan dapat berubah."
image: "/images/artikel/prompt-jelas-4-bagian-peran-tugas-batasan-contoh/cover.svg"
draft: false
---

Pernah minta bantuan AI, tapi jawabannya terlalu umum, terlalu panjang, atau malah melenceng? Sering kali masalahnya bukan di AI-nya saja, tetapi di **prompt** (perintah/instruksi) yang kita berikan.

Kabar baiknya, kamu tidak perlu jago teknis untuk membuat prompt yang lebih baik. Cukup pakai pola sederhana 4 bagian: **Peran, Tugas, Batasan, Contoh**. Di artikel ini, kamu akan melihat cara mengubah prompt asal-asalan jadi prompt yang hasilnya lebih langsung bisa dipakai.

![Diagram 4 bagian prompt: Peran, Tugas, Batasan, Contoh untuk menghasilkan prompt yang lebih jelas](/images/artikel/prompt-jelas-4-bagian-peran-tugas-batasan-contoh/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah membaca artikel ini, kamu dapat:

- Menjelaskan kenapa prompt yang terlalu umum sering menghasilkan jawaban yang kurang pas.
- Menyusun prompt dengan 4 bagian: Peran, Tugas, Batasan, dan Contoh.
- Mengubah prompt asal-asalan menjadi prompt yang lebih jelas dan siap dipakai.
- Mengecek hasil AI dengan sikap kritis sebelum digunakan.

## Konsep inti

### Kenapa prompt "asal" sering gagal?

AI tidak bisa membaca pikiran kita. Kalau instruksinya hanya "buatkan materi", AI harus menebak: materi apa, untuk siapa, sepanjang apa, gaya bahasanya bagaimana, dan formatnya seperti apa. Tebakan itu yang sering membuat hasilnya tidak sesuai.

Bandingkan:

| Prompt asal | Masalah |
|---|---|
| "Buatkan materi AI." | Terlalu umum: topik apa, untuk siapa, berapa panjang? |
| "Bikin soal." | Tidak jelas mapel, kelas, jumlah, bentuk soal. |
| "Perbaiki tulisan ini." | Tidak jelas diperbaiki bagian apa dan gayanya mau seperti apa. |

### 4 bagian prompt yang jelas

Gunakan 4 bagian ini sebagai kerangka. Tidak harus selalu sempurna, tapi makin jelas, makin baik hasilnya.

| Bagian | Pertanyaan pemandu | Contoh isi |
|---|---|---|
| **Peran** | AI bertindak sebagai apa? | "Kamu adalah guru Informatika SMA." |
| **Tugas** | Apa yang harus dikerjakan? | "Buatkan ringkasan materi tentang etika AI." |
| **Batasan** | Apa aturan/formatnya? | "Untuk siswa kelas X, 150 kata, bahasa sederhana, pakai poin." |
| **Contoh** | Seperti apa hasil yang diinginkan? | "Contoh format: Judul, 3 poin inti, 1 contoh sehari-hari." |

### Template siap pakai

```text
Peran: [AI berperan sebagai apa]
Tugas: [apa yang harus dibuat/dikerjakan]
Batasan:
- [audiens/untuk siapa]
- [panjang/jumlah]
- [bahasa/gaya]
- [format output]
Contoh hasil yang saya mau:
[contoh singkat format/gaya]
```

> **Catatan:** "Contoh" bisa berupa contoh format, contoh nada tulisan, atau contoh jawaban singkat. Memberi contoh membantu AI meniru pola yang kamu inginkan.

![Seseorang bekerja di laptop, konteks penggunaan alat digital untuk menyusun prompt](/images/artikel/prompt-jelas-4-bagian-peran-tugas-batasan-contoh/foto-coding-laptop-wikimedia.jpg)
*Foto: Matthew (WMF), "Coding Shots Annual Plan high res-5" (Wikimedia Commons, 2011) · https://commons.wikimedia.org/wiki/File:Coding_Shots_Annual_Plan_high_res-5.jpg · CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0) · akses 2026-12-29. Diubah: diubah ukurannya (resized) ke lebar 1280px.*

## Praktik: ubah prompt asal-asalan jadi prompt jelas

Inti praktik ini sederhana: ambil prompt yang terlalu umum, lalu tambahkan 4 bagian.

### Contoh 1 — Minta ringkasan materi

**Prompt asal-asalan:**

```text
Jelaskan AI.
```

**Prompt jelas (4 bagian):**

```text
Peran: Kamu adalah guru Informatika SMA yang menjelaskan dengan bahasa sederhana.
Tugas: Jelaskan apa itu kecerdasan artifisial (AI).
Batasan:
- Untuk siswa kelas X yang baru belajar.
- Maksimal 120 kata.
- Gunakan Bahasa Indonesia yang mudah dipahami.
- Sertakan 1 contoh penggunaan AI dalam kehidupan sehari-hari.
Contoh format:
Definisi: ...
Contoh sehari-hari: ...
Hal yang perlu diingat: ...
```

**Kenapa lebih baik:** AI tahu audiensnya siapa, topiknya apa, panjangnya berapa, dan bentuk jawabannya seperti apa.

### Contoh 2 — Minta soal latihan

**Prompt asal-asalan:**

```text
Buatkan soal tentang jaringan komputer.
```

**Prompt jelas (4 bagian):**

```text
Peran: Kamu adalah guru Informatika SMA.
Tugas: Buatkan soal latihan tentang dasar jaringan komputer (LAN dan internet).
Batasan:
- Untuk siswa kelas X.
- Buat 5 soal pilihan ganda.
- Setiap soal punya 4 pilihan (A-D) dan 1 jawaban benar.
- Sertakan kunci jawaban di akhir.
Contoh format:
1. Pertanyaan...
A. ...
B. ...
C. ...
D. ...
Kunci jawaban: 1-B, 2-C, ...
```

**Kenapa lebih baik:** jumlah soal, bentuk soal, dan format kunci jawaban sudah jelas.

### Contoh 3 — Minta ide kegiatan

**Prompt asal-asalan:**

```text
Kasih ide kegiatan kelas.
```

**Prompt jelas (4 bagian):**

```text
Peran: Kamu adalah guru BK/Informatika yang kreatif.
Tugas: Berikan ide kegiatan literasi digital untuk siswa SMA.
Batasan:
- Untuk 30 siswa kelas XI.
- Durasi 45 menit.
- Kegiatan bisa dilakukan di kelas tanpa alat khusus.
- Berikan 3 ide, masing-masing maksimal 60 kata.
Contoh format:
Ide 1: [Nama kegiatan]
Tujuan: ...
Langkah singkat: ...
```

**Kenapa lebih baik:** konteks kelas, durasi, dan keterbatasan alat sudah disebutkan.

### Contoh 4 — Merapikan pesan

**Prompt asal-asalan:**

```text
Bikin pesan buat wali murid.
```

**Prompt jelas (4 bagian):**

```text
Peran: Kamu adalah wali kelas SMA.
Tugas: Tulis pesan WhatsApp untuk wali murid tentang pengingat pertemuan orang tua.
Batasan:
- Bahasa sopan dan jelas.
- Maksimal 80 kata.
- Sertakan hari, tanggal, jam, dan tempat.
- Akhiri dengan kalimat ajakan hadir.
Contoh nada: ramah, sopan, tidak terlalu panjang.
```

**Kenapa lebih baik:** tujuan pesan, nada, dan informasi wajib sudah ditentukan.

## Langkah cepat saat kamu bingung

Kalau kamu tidak tahu mulai dari mana, isi 4 pertanyaan ini dulu:

1. **Peran:** "AI-nya mau jadi siapa?"
2. **Tugas:** "Saya mau minta apa?"
3. **Batasan:** "Hasilnya harus seperti apa?"
4. **Contoh:** "Bentuk jawabannya mau mirip apa?"

Bahkan kalau kamu hanya mengisi 2–3 bagian saja, hasilnya biasanya sudah jauh lebih baik daripada prompt satu baris.

## Latihan singkat

Coba perbaiki prompt asal-asalan ini dengan pola 4 bagian:

1. "Buatkan poster."
2. "Jelaskan coding."
3. "Kasih caption Instagram."

Contoh jawaban untuk nomor 2:

```text
Peran: Kamu adalah guru Informatika.
Tugas: Jelaskan apa itu coding.
Batasan:
- Untuk siswa SMA pemula.
- Maksimal 100 kata.
- Bahasa Indonesia sederhana.
- Sertakan 1 contoh aktivitas coding sehari-hari di sekolah.
Contoh format: definisi singkat + contoh + kenapa penting.
```

## Kesalahan umum

- **Terlalu umum:** "Buatkan materi" tanpa topik/audiens.
- **Terlalu banyak maunya sekaligus:** minta 10 hal dalam satu prompt tanpa prioritas.
- **Tanpa batasan format:** hasil jadi panjang dan sulit dipakai.
- **Langsung percaya:** jawaban AI bisa salah, bias, atau mengarang (halusinasi). Selalu cek fakta, angka, nama, dan kutipan.
- **Memasukkan data sensitif:** jangan tempel data pribadi/rahasia ke prompt.

## Glosarium kecil

- **Prompt:** instruksi/perintah yang kamu berikan ke AI.
- **Peran (role):** posisi/sudut pandang yang kamu minta dipakai AI.
- **Batasan (constraint):** aturan output seperti panjang, format, bahasa, atau audiens.
- **Contoh (example):** sampel hasil/gaya untuk memberi pola pada AI.
- **Halusinasi:** ketika AI menghasilkan jawaban yang terdengar meyakinkan tapi salah atau tidak berdasar.

## Video pembelajaran

[#DevCoach 196: Prompt Engineering | Keterampilan Krusial Developer di Era AI (Dicoding Indonesia)](https://www.youtube.com/watch?v=smvR5QdHqHQ)

*Catatan akses: video diperiksa 2026-12-29 (Bahasa Indonesia, kanal edukasi Dicoding Indonesia). Video membahas prompt engineering secara umum/untuk developer, tetapi konsep menulis prompt yang jelas tetap relevan untuk pemula. Video diputar lewat domain privasi `youtube-nocookie` oleh situs; konten dapat berubah/tersedia sewaktu-waktu.*

## Ringkasan

- Prompt yang jelas membantu AI memberi hasil yang lebih sesuai.
- Gunakan 4 bagian: **Peran, Tugas, Batasan, Contoh**.
- Praktik paling cepat: ubah prompt asal-asalan dengan menambah konteks, aturan, dan contoh format.
- Hasil AI tetap harus dicek sebelum dipakai, terutama untuk fakta dan data penting.
