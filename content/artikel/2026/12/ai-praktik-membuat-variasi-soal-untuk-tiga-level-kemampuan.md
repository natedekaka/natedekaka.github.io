---
title: "AI Praktik: Membuat Variasi Soal untuk Tiga Level Kemampuan"
date: 2026-12-31
publishedAt: "2026-12-31T08:00:00Z"
description: "Praktik membuat variasi soal dengan AI: satu soal dasar diubah menjadi versi mudah, sedang, dan tantangan lengkap dengan kunci jawaban dan alasan levelnya."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "asesmen", "soal", "diferensiasi", "guru"]
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "sumber resmi; praktik instruksi jelas, konteks, format output, dan iterasi; akses 2026-12-31. Panduan dapat berubah."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "sumber resmi; strategi prompt (instruksi jelas, format/struktur output, iterasi); akses 2026-12-31. Panduan dapat berubah."
  - nama: "Education Week (YouTube) - Differentiating Instruction: It's Not as Hard as You Think"
    url: "https://www.youtube.com/watch?v=h7-D3gi2lL8"
    catatan: "sumber edukasi kredibel; penjelasan praktis tentang diferensiasi pembelajaran sesuai kebutuhan siswa; diperiksa 2026-12-31 (oEmbed judul/kanal tersedia); konten dapat berubah."
image: "/images/artikel/ai-praktik-membuat-variasi-soal-untuk-tiga-level-kemampuan/cover.svg"
draft: false
---

Di kelas yang sama, kemampuan siswa bisa berbeda-beda. Ada yang butuh soal dengan langkah lebih jelas, ada yang siap soal standar, dan ada yang butuh tantangan. Masalahnya, membuat variasi soal sering memakan waktu.

Di praktik ini, kamu akan memakai AI untuk mengubah **satu soal dasar** menjadi tiga versi: **mudah, sedang, dan tantangan**. Hasilnya bukan hanya soal, tapi juga kunci jawaban dan alasan kenapa tiap versi berbeda level.

![Diagram satu soal dasar menjadi tiga level soal dengan AI](/images/artikel/ai-praktik-membuat-variasi-soal-untuk-tiga-level-kemampuan/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah praktik ini, kamu dapat:

- Membuat variasi soal dari satu kompetensi yang sama.
- Membedakan level mudah, sedang, dan tantangan dengan jelas.
- Meminta AI menyertakan kunci jawaban dan alasan level.
- Mengecek kualitas soal sebelum dipakai.

## Konsep singkat: apa yang dibedakan?

Membuat soal tiga level bukan berarti membuat topik yang berbeda. Yang dibedakan adalah **tingkat dukungan dan kompleksitas**.

| Level | Ciri umum | Contoh bantuan/kompleksitas |
|---|---|---|
| Mudah | Langkah lebih dipandu, angka/konteks sederhana | 1-2 langkah, petunjuk jelas |
| Sedang | Sesuai target kompetensi standar | Butuh penerapan konsep biasa |
| Tantangan | Butuh analisis, strategi, atau langkah balik | Multi-langkah, konteks baru, penalaran |

Prinsip penting: semua level tetap mengukur **kompetensi yang sama**.

## Langkah-langkah

### Langkah 1 — Pilih soal dasar dan tujuan

Tentukan dulu soal dasarnya dan apa yang ingin diukur.

**Contoh:**

```text
Mata pelajaran: Matematika
Topik: rata-rata
Tujuan: siswa dapat menghitung rata-rata dan menafsirkan hasilnya
Soal dasar: Nilai ulangan Ani adalah 72, 85, 79, 84. Berapa rata-ratanya?
```

Kamu juga bisa memakai topik lain: Informatika (logika/percabangan), bahasa, IPA, atau IPS.

### Langkah 2 — Minta AI buat 3 versi level

Gunakan prompt yang eksplisit.

**Prompt:**

```text
Buatkan variasi soal dari soal dasar berikut.

Soal dasar:
Nilai ulangan Ani adalah 72, 85, 79, 84. Berapa rata-ratanya?

Buat 3 versi:
1. Mudah
2. Sedang
3. Tantangan

Aturan:
- Tetap mengukur kompetensi yang sama (rata-rata).
- Bedakan tingkat dukungan/kompleksitas, bukan topiknya.
- Gunakan bahasa Indonesia yang jelas.
- Sertakan kunci jawaban dan penjelasan singkat untuk tiap versi.
- Sertakan alasan kenapa tiap soal termasuk mudah/sedang/tantangan.
```

**Hasil yang diharapkan:** AI menghasilkan 3 soal + kunci + alasan level.

### Langkah 3 — Lihat contoh hasil (dan cek)

Contoh variasi yang baik:

![Contoh variasi soal mudah sedang tantangan untuk topik rata-rata](/images/artikel/ai-praktik-membuat-variasi-soal-untuk-tiga-level-kemampuan/diagram-tiga-level-soal.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate (contoh).*

Contoh tabel:

| Level | Soal | Kunci jawaban |
|---|---|---|
| Mudah | Nilai ulangan Ani: 70, 80, 90. Hitung rata-ratanya. | (70+80+90)/3 = 80 |
| Sedang | Nilai ulangan Ani: 72, 85, 79, 84. Hitung rata-ratanya. | (72+85+79+84)/4 = 320/4 = 80 |
| Tantangan | Rata-rata 4 ulangan Ani adalah 80. Tiga nilainya 72, 85, 79. Berapa nilai ulangan ke-4? | Total = 4x80 = 320. 72+85+79 = 236. Nilai ke-4 = 320-236 = 84 |

**Cek cepat:**

- Apakah soalnya benar? (ya, hitungan di atas benar)
- Apakah levelnya benar-benar naik? (mudah: hitung langsung; sedang: data lebih banyak; tantangan: membalik konsep)
- Apakah bahasanya jelas untuk siswa?

### Langkah 4 — Minta AI rapikan format

Jika hasilnya masih berantakan, minta format tabel.

**Prompt lanjutan:**

```text
Rapikan hasilnya dalam tabel dengan kolom:
Level | Soal | Kunci jawaban | Alasan level | Perlu verifikasi (Ya/Tidak).
```

Kolom "Perlu verifikasi" membantu kamu menandai soal yang masih ragu.

### Langkah 5 — Sesuaikan dengan konteks kelas

Minta AI menyesuaikan level dengan kelas nyata.

**Prompt lanjutan:**

```text
Sesuaikan versi mudah untuk siswa yang masih butuh bantuan langkah.
Sesuaikan versi tantangan untuk siswa cepat belajar, tapi jangan keluar dari topik rata-rata.
```

Kamu bisa juga minta variasi konteks (nilai ulangan, jarak lari, data proyek) agar soal lebih relevan.

## Contoh di luar matematika (Informatika)

**Soal dasar:** "Buat algoritma menentukan apakah sebuah angka ganjil atau genap."

- **Mudah:** lengkapi bagian yang kosong pada algoritma.
- **Sedang:** tulis algoritma lengkap dari awal.
- **Tantangan:** buat algoritma yang juga menangani input tidak valid (bukan angka) atau jelaskan alasannya.

Intinya sama: kompetensi sama, kompleksitas berbeda.

## Template prompt siap pakai

```text
Saya ingin membuat variasi soal untuk diferensiasi.

Konteks:
- Mapel/topik: [ ... ]
- Kelas/level: [ ... ]
- Kompetensi yang diukur: [ ... ]
- Soal dasar: [ ... ]

Buat 3 versi soal: Mudah, Sedang, Tantangan.
Aturan:
- Kompetensi tetap sama.
- Bedakan dukungan/kompleksitas.
- Bahasa jelas sesuai level siswa.
- Sertakan kunci jawaban singkat.
- Sertakan alasan kenapa tiap soal termasuk level tersebut.
- Tandai "Perlu verifikasi" jika ada bagian yang ragu.

Format: tabel.
```

## Kesalahan umum

- **Level hanya beda angka.** Angka lebih besar belum tentu lebih sulit; bisa jadi hanya lebih capek.
- **Topik ikut berubah.** Soal tantangan malah masuk materi lain.
- **Jawaban AI salah.** Selalu cek kunci jawaban, terutama matematika/logika.
- **Bahasa terlalu rumit.** Level mudah harus benar-benar lebih mudah dipahami.
- **Tidak ada alasan level.** Tanpa alasan, sulit mengecek apakah diferensiasinya tepat.

## Latihan singkat

1. Pilih 1 soal dasar dari mapel yang kamu ajar/pelajari.
2. Minta AI membuat versi mudah, sedang, dan tantangan.
3. Cek kunci jawaban dan tandai soal yang perlu verifikasi.
4. Uji 1 soal ke teman/siswa dan lihat apakah levelnya terasa pas.

## Foto contoh (konteks nyata)

![Siswa menulis saat ujian di kelas](/images/artikel/ai-praktik-membuat-variasi-soal-untuk-tiga-level-kemampuan/foto-siswa-menulis-ujian-kelas.jpg)
*Foto: Alison wood (karya sendiri) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hand-writing-exam-classroom.jpg) · lisensi: [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) · akses 2026-12-31. (diubah: resize ke lebar 1280px, kompresi JPG). Contoh konteks nyata pengerjaan soal/asesmen di kelas.*

## Video pembelajaran

[Differentiating Instruction: It's Not as Hard as You Think (Education Week)](https://www.youtube.com/watch?v=h7-D3gi2lL8)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-31. Judul/kanal: "Differentiating Instruction: It's Not as Hard as You Think" - Education Week (terverifikasi lewat oEmbed). Video relevan untuk memahami diferensiasi pembelajaran (menyesuaikan dukungan/level untuk kebutuhan siswa). Judul/penyedia/ketersediaan dapat berubah.

## Cek hasil

- [ ] Ada 3 level soal (mudah/sedang/tantangan) dengan topik yang sama.
- [ ] Kunci jawaban dan alasan level sudah dicek.
- [ ] Soal sudah disesuaikan dengan materi/kelas sebenarnya.

## Ringkasan

- Satu soal dasar bisa dikembangkan jadi 3 level: mudah, sedang, tantangan.
- Level dibedakan oleh dukungan dan kompleksitas, bukan ganti topik.
- Minta AI menyertakan kunci jawaban, alasan level, dan tanda perlu verifikasi.
- Guru/tutor tetap wajib mengecek kebenaran dan kesesuaian soal sebelum dipakai.
