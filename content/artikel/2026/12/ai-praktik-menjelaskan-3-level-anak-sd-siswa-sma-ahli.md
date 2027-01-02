---
title: "AI Praktik: Minta AI Menjelaskan dengan 3 Level — Anak SD, Siswa SMA, Ahli"
date: 2026-12-30
publishedAt: "2026-12-30T12:00:00Z"
description: "Praktik langkah demi langkah meminta AI menjelaskan satu topik sulit dengan 3 level (Anak SD, Siswa SMA, Ahli) sampai benar-benar paham. Lengkap dengan template prompt, contoh, cek pemahaman, dan troubleshooting."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "belajar", "tutorial"]
sumber:
  - nama: "OpenAI Help Center (ID) - Bagaimana pendidik dapat mulai menggunakan ChatGPT?"
    url: "https://help.openai.com/id-id/articles/8313929-getting-started-with-chatgpt-as-an-educator"
    catatan: "sumber resmi; contoh penggunaan ChatGPT untuk penjelasan, contoh, dan dukungan belajar; akses 2026-12-30"
  - nama: "OpenAI Help Center (ID) - Menggunakan Mode Belajar di ChatGPT"
    url: "https://help.openai.com/id-id/articles/11780217-using-study-mode-in-chatgpt"
    catatan: "sumber resmi; panduan belajar bertahap, pertanyaan pemandu, dan cek pemahaman; akses 2026-12-30"
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "sumber resmi; praktik menulis instruksi yang jelas, memberi konteks, dan batasan; akses 2026-12-30. Panduan dapat berubah."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "sumber resmi; strategi desain prompt (konteks, instruksi, contoh/format); akses 2026-12-30. Panduan dapat berubah."
image: "/images/artikel/ai-praktik-menjelaskan-3-level-anak-sd-siswa-sma-ahli/cover.svg"
draft: false
---

Pernah minta AI menjelaskan sesuatu, tapi jawabannya terasa terlalu rumit? Atau sebaliknya, terlalu sederhana sampai tidak menjawab pertanyaanmu? Masalahnya sering bukan di topiknya, tapi di **level penjelasannya**.

Di praktik ini, kamu akan memakai satu trik sederhana tapi kuat: minta AI menjelaskan **satu topik sulit** dengan **3 level** — **Anak SD**, **Siswa SMA**, dan **Ahli**. Tujuannya bukan mengumpulkan tiga jawaban, melainkan naik tangga pemahaman pelan-pelan sampai kamu benar-benar paham.

![Diagram 3 level penjelasan AI: Anak SD, Siswa SMA, Ahli](/images/artikel/ai-praktik-menjelaskan-3-level-anak-sd-siswa-sma-ahli/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti praktik ini, kamu dapat:

- Meminta AI menjelaskan topik sulit dengan level bahasa yang sesuai.
- Menggunakan template prompt 3 level (Anak SD, Siswa SMA, Ahli) untuk belajar bertahap.
- Membandingkan hasil tiap level untuk menemukan bagian yang belum kamu pahami.
- Mengecek jawaban AI agar tidak salah paham atau menerima halusinasi.

## Prasyarat

- Pengetahuan: tidak ada prasyarat khusus. Cukup punya satu topik yang ingin dipahami.
- Sikap belajar: mau membaca pelan-pelan dan menguji pemahaman sendiri.
- Sebelum mulai: siapkan catatan kecil (buku/catatan digital) untuk menulis “yang sudah paham” dan “yang masih bingung”.

## Alat & bahan

- Perangkat: laptop/PC/HP dengan browser.
- Akun/akses: salah satu chatbot AI (mis. ChatGPT, Gemini, Claude, atau sejenisnya). Fitur dan tampilan bisa berbeda.
- Bahan: 1 topik sulit yang ingin dipahami.
- Opsional: buku pelajaran/catatan guru/sumber resmi untuk verifikasi.

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 20–35 menit (untuk 1 topik).
- Tingkat: pemula.

## Konsep singkat

Kenapa trik 3 level ini efektif?

- **Level SD** memberi gambaran awal. Bahasa sederhana dan analogi membantu otak “menangkap bentuk” konsep dulu.
- **Level SMA** menghubungkan gambaran itu ke istilah pelajaran yang benar. Di sini kamu mulai paham konsep yang dipakai di sekolah.
- **Level Ahli** menunjukkan detail, asumsi, batasan, dan trade-off. Level ini berguna untuk melihat gambaran utuh, tapi jangan jadi titik mulai.

Penting: penjelasan yang lebih sederhana biasanya **menyederhanakan** kenyataan. Itu wajar, asal kita sadar apa yang disederhanakan. Karena itu, di setiap level kita akan minta AI menyebutkan **batas penjelasannya** dan kita tetap cek ke sumber tepercaya.

## Langkah-langkah

Kita akan pakai satu contoh topik sulit: **“Bagaimana AI mengenali gambar (misalnya kucing vs anjing)?”** Kamu bisa mengganti topik ini dengan materi yang sedang kamu pelajari.

![Alur praktik 1 topik sulit dijelaskan dengan 3 level AI](/images/artikel/ai-praktik-menjelaskan-3-level-anak-sd-siswa-sma-ahli/diagram-3-level.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

### Langkah 1 — Pilih 1 topik yang benar-benar bikin bingung

**Lakukan:**
1. Tulis 1 topik spesifik yang ingin kamu pahami. Hindari topik terlalu luas seperti “jelaskan semua tentang AI”.
2. Tulis level awalmu: “Saya pemula / saya siswa kelas X / saya sudah paham dasarnya”.
3. Tulis tujuanmu: “Saya ingin bisa menjelaskan ulang dengan kata-kata sendiri”.

Contoh:

```text
Topik: Bagaimana AI mengenali gambar (misalnya kucing vs anjing)?
Level saya: siswa SMA pemula.
Tujuan: saya bisa menjelaskan proses dasarnya dengan benar.
```

**Hasil yang diharapkan:** Kamu punya fokus belajar yang jelas, bukan pertanyaan yang terlalu besar.

### Langkah 2 — Minta penjelasan Level 1 (Anak SD)

**Lakukan:**
1. Buka chatbot AI.
2. Kirim prompt Level 1 berikut.

```text
Jelaskan topik ini untuk anak SD (sekitar usia 10 tahun): "Bagaimana AI mengenali gambar (misalnya kucing vs anjing)?"
Gunakan bahasa sangat sederhana dan kalimat pendek.
Gunakan 1 analogi dari kehidupan sehari-hari.
Jangan pakai istilah teknis. Kalau terpaksa ada istilah sulit, jelaskan dengan kata sederhana.
Maksimal 120 kata.
Akhiri dengan 1 pertanyaan kecil untuk mengecek apakah saya paham.
```

**Hasil yang diharapkan:** Kamu mendapat gambaran awal yang mudah dibayangkan. Kamu mungkin belum dapat istilah teknis, tapi mulai paham “inti ceritanya”.

Contoh inti jawaban yang baik (ringkas): AI seperti anak yang belajar membedakan kucing dan anjing setelah melihat banyak contoh gambar; lama-lama ia mengenali pola seperti bentuk telinga atau moncong. *Catatan: ini penyederhanaan, bukan penjelasan teknis lengkap.*

### Langkah 3 — Minta penjelasan Level 2 (Siswa SMA)

**Lakukan:**
1. Lanjutkan di chat yang sama agar AI ingat konteksnya.
2. Kirim prompt Level 2.

```text
Sekarang jelaskan topik yang sama untuk siswa SMA.
Gunakan istilah kunci yang benar (misalnya data, pola/ciri, model, pelatihan/training, prediksi), tapi jelaskan tiap istilah singkat.
Jelaskan prosesnya langkah demi langkah.
Beri 1 contoh nyata.
Sebutkan 2 hal yang sering disalahpahami.
Akhiri dengan ringkasan 3 poin.
```

**Hasil yang diharapkan:** Kamu mendapat penjelasan yang lebih “sekolah”: ada istilah, ada proses, ada contoh. Ini level yang biasanya paling pas untuk belajar materi SMA.

### Langkah 4 — Minta penjelasan Level 3 (Ahli)

**Lakukan:**
1. Masih di chat yang sama, minta versi ahli.
2. Gunakan prompt ini.

```text
Sekarang jelaskan topik yang sama untuk tingkat ahli/pembaca teknis.
Gunakan istilah teknis yang tepat.
Jelaskan asumsi penting, batasan, dan risiko kesalahan (misalnya bias data atau salah klasifikasi).
Sebutkan apa yang disederhanakan pada penjelasan level SD dan SMA.
Jangan mengarang fakta; jika ada hal yang bergantung pada konteks, sebutkan.
```

**Hasil yang diharapkan:** Kamu melihat gambaran yang lebih lengkap: bukan cuma “cara kerjanya”, tapi juga batasan dan risikonya. Tidak apa-apa kalau belum paham semua—tujuannya melihat peta besarnya.

### Langkah 5 — Bandingkan 3 level dan uji pemahamanmu

**Lakukan:**
1. Minta AI merangkum perbedaan ketiga level.
2. Minta kuis kecil untuk mengecek pemahamanmu.

```text
Buat tabel perbandingan 3 level penjelasan tadi (Anak SD, Siswa SMA, Ahli) dengan kolom: tujuan, bahasa, contoh/analogi, dan hal yang disederhanakan.
Lalu buat 3 pertanyaan kuis singkat untuk mengecek pemahaman saya.
Setelah saya jawab, koreksi jawaban saya dengan ramah dan jelaskan bagian yang salah.
```

**Hasil yang diharapkan:** Kamu tahu bagian mana yang sudah kamu pahami dan mana yang masih kabur. Momen “bisa menjawab kuis dengan kata sendiri” adalah tanda pemahaman mulai terbentuk.

## Contoh ringkas: 1 topik, 3 level

Berikut gambaran perbedaannya (contoh ringkas, bukan kutipan hasil AI mentah):

| Level | Fokus penjelasan | Contoh cara bicara |
|---|---|---|
| Anak SD | Gambaran inti + analogi | “AI belajar dari banyak contoh gambar, seperti kamu belajar mengenali hewan.” |
| Siswa SMA | Konsep + istilah kunci + proses | “Model dilatih dengan data gambar berlabel, lalu memprediksi gambar baru berdasarkan pola yang dipelajari.” |
| Ahli | Detail teknis + asumsi + batasan | “Performa dipengaruhi kualitas dataset, representasi fitur/arsitektur, evaluasi, dan risiko bias atau overfitting.” |

*Catatan: contoh di tabel adalah ringkasan edukatif. Saat praktik nyata, selalu cek istilah dan klaim teknis dengan sumber pelajaran/primer yang tepercaya.*

## Video pendukung

Video berikut menjelaskan ide “ELI5 prompting” (minta penjelasan sangat sederhana) yang sejalan dengan Level 1 dalam praktik ini. Video ini berbahasa Inggris; gunakan sebagai pelengkap konsep, lalu terapkan template 3 level di atas saat praktik.

[Explain Like I am 5 (ELI5) Prompting: How ChatGPT Turns Complex Ideas into Simple Ones (YouTube, AI Revolution Zone)](https://www.youtube.com/watch?v=UFp4vRgPhCw)

*Catatan akses: diperiksa 2026-12-30, diputar lewat domain privasi `youtube-nocookie` (mode embed privasi yang ditingkatkan). Judul/kanal/ketersediaan video bisa berubah. Video bersifat pelengkap; jangan menjadikannya satu-satunya sumber.*

## Verifikasi hasil

Gunakan checklist ini setelah praktik:

- [ ] Saya bisa menjelaskan topik itu dengan kata-kata sendiri (tanpa menyalin jawaban AI).
- [ ] Saya bisa memberi versi penjelasan sederhana (mirip Level SD) kepada orang lain.
- [ ] Saya paham istilah kunci di Level SMA (bukan hanya hafal).
- [ ] Saya tahu minimal 1 batasan/penyederhanaan dari penjelasan AI.
- [ ] Saya sudah cek poin penting ke sumber tepercaya (buku/catatan guru/dokumentasi resmi).

Jika semua cek terpenuhi, praktik berhasil. Kalau belum, ulangi dari level yang masih terasa kabur.

## Troubleshooting / kesalahan umum

- **Gejala:** Jawaban Level SD masih terlalu rumit. → **Penyebab:** Batasan level kurang jelas. → **Solusi:** Tambahkan “gunakan kalimat sangat pendek, maksimal 100 kata, tanpa istilah teknis”.
- **Gejala:** Jawaban Level Ahli penuh jargon dan kamu tersesat. → **Penyebab:** Kamu lompat terlalu jauh. → **Solusi:** Minta AI jelaskan dulu 5 istilah terpenting dari jawaban ahli dalam bahasa SMA.
- **Gejala:** Tiga level terasa mirip-mirip saja. → **Penyebab:** Prompt belum meminta perbedaan yang jelas. → **Solusi:** Minta tabel perbandingan dan minta AI menandai “apa yang baru ditambah di level ini”.
- **Gejala:** Jawaban terdengar yakin tapi kamu ragu benar/salah. → **Penyebab:** AI bisa salah atau mengarang detail (halusinasi). → **Solusi:** Minta sumber/batas kepastian, lalu cek ke buku pelajaran, guru, atau dokumentasi resmi.
- **Gejala:** Kamu merasa “paham” saat membaca, tapi tidak bisa menjelaskan ulang. → **Penyebab:** Pemahaman masih pasif. → **Solusi:** Tutup chat, lalu jelaskan ulang dengan suara/kata-kata sendiri. Jika macet, itu titik yang perlu dipelajari lagi.

## Tantangan lanjutan

1. Coba topik Informatika lain (mis. enkripsi, algoritma sorting, atau cara kerja DNS) dengan template 3 level yang sama.
2. Minta AI membuat 1 soal latihan untuk tiap level, lalu jawab tanpa melihat penjelasan.
3. Bandingkan hasil dari dua AI berbeda untuk topik yang sama. Catat perbedaan dan bagian yang perlu diverifikasi.
4. Buat “catatan 3 level” versimu sendiri: 3 kalimat (SD), 1 paragraf (SMA), 5 istilah kunci (Ahli).

## Cek hasil

- [ ] Aku paham penjelasan level SD dan bisa lanjut ke level SMA/Ahli.
- [ ] Aku bisa menjelaskan ulang topik dengan kata-kataku sendiri.
- [ ] Aku sudah menandai bagian yang perlu dicek ke sumber tepercaya.

## Ringkasan

- Minta AI menjelaskan satu topik sulit dengan **3 level** (Anak SD, Siswa SMA, Ahli) agar pemahaman naik bertahap.
- Kunci hasil yang bagus ada di prompt: sebutkan level, tujuan, format, dan minta batas penyederhanaan.
- Jangan berhenti di “terasa paham”; uji dengan menjelaskan ulang dan cek ke sumber tepercaya.
- Kamu berhasil kalau kamu bisa naik level tanpa kehilangan makna inti topiknya.

*Catatan penulis: contoh topik di artikel ini (pengenalan gambar AI) disederhanakan untuk tujuan belajar. Perlu verifikasi: foto real belum ditambahkan (alasan: topik ini adalah praktik prompting digital/abstrak, bukan objek/perangkat nyata; bukti visual memakai diagram SVG orisinal). Keputusan penggunaan foto real dikonfirmasi ke pengguna sebelum publish.*
