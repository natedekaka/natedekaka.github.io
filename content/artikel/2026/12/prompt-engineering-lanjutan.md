---
title: "Prompt Engineering Lanjutan: Dari Prompt Biasa ke Chain-of-Thought & Role Prompting"
date: 2026-12-23
publishedAt: "2026-12-23T12:47:43Z"
description: "Lanjutan prompt engineering: role prompting, few-shot, dekomposisi, chain-of-thought, self-check, template siap pakai, contoh bagus vs jelek, dan latihan untuk tugas sekolah."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "prompt-engineering", "literasi-ai"]
tags: ["ai", "prompt-engineering", "literasi-digital", "informatika-sma"]
sumber:
  - nama: "OpenAI - Prompt engineering"
    url: "https://platform.openai.com/docs/guides/prompt-engineering"
    catatan: "panduan resmi; akses 2026-12-23"
  - nama: "Google - Gemini API: Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "dokumentasi resmi; akses 2026-12-23"
  - nama: "Anthropic - Prompt engineering overview"
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
    catatan: "dokumentasi resmi; akses 2026-12-23"
  - nama: "Wei et al. - Chain-of-Thought Prompting Elicits Reasoning in Large Language Models"
    url: "https://arxiv.org/abs/2201.11903"
    catatan: "makalah CoT; akses 2026-12-23"
  - nama: "Kojima et al. - Large Language Models are Zero-Shot Reasoners"
    url: "https://arxiv.org/abs/2205.11916"
    catatan: "makalah zero-shot CoT; akses 2026-12-23"
  - nama: "Kong et al. - Better Zero-Shot Reasoning with Role-Play Prompting"
    url: "https://arxiv.org/abs/2308.07702"
    catatan: "makalah role-play prompting; akses 2026-12-23"
image: "/images/artikel/prompt-engineering-lanjutan/cover.svg"
draft: false
---

Di artikel pertama, kita belajar dasar menyusun prompt: tugas, konteks, format, dan batasan. Itu sudah cukup untuk banyak hal. Tetapi ada kalanya jawaban AI masih dangkal, melebar, atau terasa yakin padahal salah.

"Lanjutan" bukan berarti mantra rahasia. Yang berubah adalah:

- kamu mengatur **peran** dan **audiens**,
- memberi **contoh**,
- memecah tugas,
- meminta **alasan** sebelum kesimpulan,
- dan meminta AI **memeriksa ulang** sebelum menyerahkan jawaban.

Artikel ini melanjutkan materi dasar tadi dengan teknik yang masih mudah dipakai siswa: role prompting, few-shot, dekomposisi, chain-of-thought, self-check, dan meta-prompting. Ada contoh bagus vs jelek, template siap pakai, dan latihan untuk tugas sekolah.

![Ilustrasi: prompt terstruktur dengan peran, tugas, konteks, langkah, format, dan pemeriksaan, serta jawaban yang menyusun rencana, pengerjaan, dan pengecekan](/images/artikel/prompt-engineering-lanjutan/cover.svg)

## Tujuan belajar

Setelah membaca artikel ini, kamu diharapkan dapat:

- Membedakan prompt dasar dan prompt terstruktur tingkat lanjut.
- Memakai role prompting secara berguna, bukan sekadar menambah pujian.
- Memberi contoh (few-shot) dengan format yang konsisten.
- Memecah tugas besar menjadi langkah kecil.
- Meminta chain-of-thought dengan cara yang aman dan bisa diverifikasi.
- Meminta AI memeriksa jawabannya sendiri dengan rubrik.
- Menyusun dan memperbaiki prompt untuk tugas sekolah.
- Mengenali jebakan: alasan yang terdengar meyakinkan tetapi salah, dan peran yang tidak menambah keahlian.

## Konsep inti

### 1. Apa yang berubah di level lanjutan?

| Level dasar | Level lanjutan |
|---|---|
| "Jelaskan X" | "Kamu guru X. Jelaskan untuk siswa kelas Y, dengan urutan Z." |
| Satu instruksi | Tugas dipecah menjadi beberapa langkah |
| Tanpa contoh | 1–3 contoh input-output |
| Langsung jawaban | Minta alasan singkat, lalu jawaban |
| Percaya hasil | Minta self-check dengan rubrik |
| Format bebas | Format dan batasan ditentukan |

Intinya bukan prompt yang lebih panjang, tetapi **informasi yang lebih tepat** dan **pemeriksaan yang lebih jelas**.

### 2. Anatomi prompt lanjutan

```text
Kamu adalah [peran yang relevan dan spesifik].

Tugas: [apa yang harus dilakukan].
Konteks: [audiens, materi, tingkat pemahaman, sumber].
Alasan: [minta langkah kunci atau pertimbangan, bukan tebakan].
Format: [tabel / poin / langkah bernomor / maksimal N kata].
Batasan: [bahasa, larangan, jangan menambah fakta baru].
Pemeriksaan: [sebelum final, cek dengan kriteria...].
```

Tidak semua bagian perlu setiap kali. Untuk tugas sederhana, cukup tugas + format. Untuk soal hitungan, bagian "alasan" dan "pemeriksaan" paling menolong.

![Diagram anatomi prompt lanjutan: peran, tugas, konteks, alasan, format, batasan, dan pemeriksaan](/images/artikel/prompt-engineering-lanjutan/anatomi-prompt.svg)

### 3. Role prompting: memberi peran yang berguna

Role prompting berarti memberitahu AI **siapa** yang seolah-olah menjawab, untuk **siapa**, dan dengan **gaya** apa.

Contoh peran yang berguna:

- "Kamu guru Informatika SMA yang menjelaskan bertahap dan menyebut istilah asing."
- "Kamu editor yang ketat tetapi sopan, fokus pada kejelasan kalimat."
- "Kamu teman belajar yang bertanya balik sebelum memberi jawaban."

Contoh peran yang kurang berguna:

- "Kamu AI paling jenius di dunia." (tidak menambah informasi)
- "Kamu dokter, diagnosa penyakit saya." (bahaya; AI bukan pengganti dokter)

Riset role-play prompting menunjukkan bahwa memberi peran bisa memicu proses berpikir yang lebih baik pada beberapa tugas, dibandingkan prompt zero-shot biasa. Tetapi hasilnya bergantung pada tugas dan model. Peran **tidak** memberi AI keahlian baru yang tidak dimilikinya.

Template peran:

```text
Kamu [peran] yang [ciri relevan].
Jelaskan untuk [audiens] yang [tingkat pemahaman].
Fokus pada [hal], hindari [hal yang menyesatkan].
```

### 4. Few-shot: memberi contoh

Jika AI perlu meniru gaya atau format tertentu, tunjukkan 1–3 contoh.

```text
Tugas: ubah kalimat berita menjadi judul ringkas.

Contoh:
Input: "Pemerintah menambah kuota beasiswa untuk siswa SMA."
Output: "Kuota Beasiswa SMA Ditambah"

Input: "Sekolah mengadakan pelatihan pemilahan sampah pada Jumat."
Output: "Pelatihan Pemilahan Sampah di Sekolah"

Sekarang:
Input: "[kalimatmu]"
Output:
```

Aturan:

- Format contoh harus konsisten.
- Sertakan satu contoh yang agak sulit, bukan hanya yang mudah.
- Jangan memberi contoh yang saling bertentangan.
- Untuk tugas berbahasa Indonesia, gunakan contoh berbahasa Indonesia.

### 5. Dekomposisi: pecah tugas besar

Tugas seperti "buat presentasi lengkap" terlalu besar. Pecah:

```text
Kerjakan satu langkah dulu, lalu berhenti dan tunggu.
Langkah 1: buat outline 5 slide dari teks ini.
```

Setelah outline disetujui, lanjutkan:

```text
Langkah 2: tulis isi slide 1–2 dari outline yang sudah disetujui.
```

Keuntungan: kamu bisa memeriksa di setiap langkah, dan kesalahan tidak menyebar ke seluruh hasil.

### 6. Chain-of-thought: meminta alasan

**Chain-of-thought (CoT)** adalah teknik meminta model menunjukkan langkah antara sebelum jawaban akhir.

Zero-shot CoT cukup sederhana:

```text
Selesaikan soal ini. Pikirkan langkah demi langkah, lalu beri jawaban akhir.
```

Few-shot CoT memberi contoh yang berisi langkah:

```text
Contoh:
Soal: 12 apel dibagi 3 kotak. Berapa apel per kotak?
Langkah: 12 / 3 = 4.
Jawaban: 4 apel.

Sekarang:
Soal: [soalmu]
```

Penelitian CoT menunjukkan peningkatan pada tugas penalaran seperti matematika, logika, dan simbolik, terutama pada model besar. Tetapi:

- CoT **bukan bukti** bahwa jawabannya benar. Model bisa membuat langkah yang terdengar logis tetapi salah.
- Untuk tugas sederhana (hafalan, definisi, kreativitas), CoT kadang membuat jawaban bertele-tele.
- Beberapa model "reasoning" punya proses berpikir internal yang tidak selalu ditampilkan. Kamu bisa meminta **ringkasan langkah kunci**, bukan memaksa seluruh proses.

Cara aman:

```text
Tulis langkah kunci (maksimal 5 langkah), lalu jawaban akhir.
Setelah itu, cek ulang perhitungan dengan cara berbeda.
```

### 7. Self-consistency versi mudah: dua cara, lalu bandingkan

Self-consistency penuh meminta beberapa jawaban lalu memilih yang paling konsisten. Versi kelas yang mudah:

```text
Selesaikan soal ini dengan dua cara berbeda.
Setelah itu, bandingkan kedua hasil.
Jika berbeda, jelaskan mana yang lebih bisa dipercaya dan mengapa.
```

Ini melatih siswa melihat bahwa satu jawaban belum tentu benar.

### 8. Self-check dengan rubrik

Sebelum menerima jawaban, minta AI menilai dirinya dengan kriteria yang **kamu** tentukan:

```text
Sebelum final, nilai jawabanmu dengan rubrik ini:
- Akurasi fakta: 1–5
- Kejelasan: 1–5
- Kelengkapan: 1–5
Jika ada skor di bawah 4, perbaiki dulu, lalu tampilkan versi final.
```

Hati-hati: self-check juga bisa salah. Rubrik membantu mengarahkan, bukan menjamin.

### 9. Format, batasan, dan meta-prompting

**Format**: tabel, poin, langkah bernomor, JSON, atau batas kata.

```text
Format: tabel 3 kolom (klaim | bukti | sumber).
```

**Batasan**: apa yang tidak boleh.

```text
Batasan: jangan menambah fakta yang tidak ada di teks. Jika tidak yakin, tulis "tidak disebutkan".
```

**Meta-prompting**: minta AI memperbaiki prompt-mu.

```text
Prompt saya: "[prompt asli]"
Tugas: perbaiki prompt ini agar lebih jelas.
Jangan langsung menjawab pertanyaannya.
Tambahkan konteks, format, dan kriteria pemeriksaan yang hilang.
Tampilkan prompt versi baru dalam satu blok teks.
```

### 10. Ringkasan teknik

| Teknik | Kapan berguna | Contoh tambahan | Risiko |
|---|---|---|---|
| Role prompting | Gaya dan audiens perlu diatur | "Kamu guru yang sabar" | Terasa pintar padahal tidak |
| Few-shot | Format/gaya harus ditiru | 2 contoh input-output | Contoh buruk ditiru |
| Dekomposisi | Tugas besar dan berurutan | "Kerjakan langkah 1 saja" | Butuh lebih banyak bolak-balik |
| Chain-of-thought | Matematika, logika, analisis | "Tulis langkah kunci" | Alasan bisa salah |
| Self-consistency | Jawaban bisa berbeda-beda | "Kerjakan dengan 2 cara" | Lebih panjang |
| Self-check | Perlu mutu akhir | "Nilai dengan rubrik" | Bisa menilai diri terlalu tinggi |
| Format/batasan | Output harus dipakai | "Tabel, maksimal 100 kata" | Terlalu kaku |
| Meta-prompting | Prompt belum efektif | "Perbaiki prompt ini" | Prompt jadi terlalu panjang |

### 11. Contoh bagus vs jelek

**Contoh 1 — menjelaskan materi sejarah**

Kurang efektif:

```text
Jelaskan Perang Diponegoro.
```

Lebih baik:

```text
Kamu guru sejarah SMA yang menjelaskan sebab-akibat, bukan menghafal tahun.

Tugas: jelaskan Perang Diponegoro dalam 3 bagian:
(1) penyebab utama, (2) jalannya singkat, (3) dampaknya.
Konteks: siswa kelas XI; buku teks menyebut konflik tanah dan campur tangan Belanda.
Format: 5 poin, maksimal 2 kalimat per poin.
Langkah: sebelum menjawab, susun kerangka 3 bagian di baris pertama.
Batasan: sebutkan tahun hanya jika kamu yakin; tandai bagian yang perlu dicek ke buku.
```

**Contoh 2 — soal matematika**

Kurang efektif:

```text
Berapa hasil 3/4 + 2/5?
```

Lebih baik:

```text
Selesaikan 3/4 + 2/5.
Tulis langkah kunci: samakan penyebut, jumlahkan, sederhanakan.
Lalu jawaban akhir.
Setelah itu, cek ulang dengan cara kedua (ubah ke desimal).
Jika hasilnya berbeda, jelaskan kesalahannya.
```

**Contoh 3 — menulis esai**

Kurang efektif:

```text
Buat esai tentang sampah plastik.
```

Lebih baik:

```text
Kamu editor yang ketat tetapi sopan.
Saya akan menulis esai tentang sampah plastik.
Tugasmu: (1) ajukan 3 pertanyaan yang membuat tesis saya lebih tajam,
(2) tunggu jawaban saya,
(3) beri umpan balik pada paragraf pembuka dengan rubrik: tesis jelas,
    bukti cukup, kalimat lancar,
(4) jangan menulis ulang paragraf saya.
```

Perhatikan: prompt yang lebih baik tidak selalu lebih panjang. Yang penting adalah **tujuan, konteks, dan cara pemeriksaan**-nya jelas.

![Perbandingan prompt biasa yang singkat dengan prompt lanjutan yang memuat peran, konteks, langkah, format, dan pemeriksaan](/images/artikel/prompt-engineering-lanjutan/contoh-bagus-jelek.svg)

### 12. Tangga teknik

Tidak semua tugas butuh semua teknik. Gunakan yang paling sederhana yang cukup.

![Tangga teknik dari prompt dasar, role prompting, few-shot, dekomposisi, chain-of-thought, sampai self-check](/images/artikel/prompt-engineering-lanjutan/tangga-teknik.svg)

## Template siap pakai

### A. Tutor dengan langkah

```text
Kamu guru [mapel] SMA yang sabar.
Tugas: bantu saya memahami [konsep], bukan langsung memberi jawaban.
Konteks: saya kelas [X/XI/XII]; saya sudah paham [ini], bingung [itu].
Langkah: (1) jelaskan inti, (2) beri contoh, (3) ajukan 1 pertanyaan cek paham.
Format: maksimal 200 kata.
Batasan: jika ada bagian yang disederhanakan, tandai.
```

### B. Latihan soal bertingkat

```text
Buat 5 soal tentang [topik] untuk kelas [X/XI/XII].
Aturan: 3 mudah, 2 sedang. Tampilkan soal dulu; tunggu jawaban saya.
Setelah saya menjawab, beri kunci + langkah kunci + kesalahan yang mungkin terjadi.
Batasan: jangan keluar dari materi [batas materi].
```

### C. Umpan balik esai

```text
Kamu editor yang ketat tetapi sopan.
Ini paragraf saya: "[tempel]".
Beri umpan balik dengan rubrik: tesis, bukti, struktur, gaya.
Format: 2 kekuatan, 3 perbaikan konkret, 1 pertanyaan untuk saya.
Batasan: jangan menulis ulang paragraf saya.
```

### D. Ringkasan berjenjang

```text
Ringkas teks berikut dalam 3 tingkat:
(1) 1 kalimat, (2) 3 poin, (3) 1 paragraf.
Gunakan hanya teks ini. Tandai bagian yang tidak disebutkan.
[tempel teks]
```

### E. Debug kode

```text
Kamu mentor programming.
Kode: [tempel].
Perilaku yang diharapkan: [jelaskan].
Tugas: (1) temukan baris bermasalah, (2) jelaskan penyebab,
(3) beri perbaikan minimal, (4) beri 2 kasus uji.
Batasan: jangan menulis ulang seluruh program.
```

### F. Meta-prompt

```text
Prompt saya: "[prompt asli]".
Tugas: perbaiki prompt ini, jangan menjawab pertanyaannya.
Tambahkan: audiens, konteks, format, batasan, dan cara mengecek hasil.
Tampilkan prompt baru dalam satu blok.
```

[Unduh kumpulan template ini (Markdown)](/files/prompt-lanjutan/template-prompt-lanjutan-id.md)

## Studi kasus: satu tugas, empat tingkat prompt

Tugas: "Jelaskan dampak media sosial pada remaja."

| Versi | Prompt | Yang ditambahkan | Yang biasanya berubah |
|---|---|---|---|
| 1 | "Jelaskan dampak media sosial." | — | Jawaban umum |
| 2 | "Jelaskan dampak media sosial untuk siswa kelas X." | Audiens | Lebih sesuai tingkat |
| 3 | "Kamu guru yang seimbang. Jelaskan 3 dampak positif dan 3 negatif untuk siswa kelas X, dalam tabel, maksimal 2 kalimat per sel." | Peran + format + batas | Lebih rapi dan terukur |
| 4 | Versi 3 + "Setiap klaim beri satu bukti atau tandai 'perlu bukti'. Sebelum final, cek apakah ada klaim yang berlebihan." | Bukti + self-check | Lebih jujur, tapi tetap harus diverifikasi |

Kesimpulan: prompt tingkat 4 bukan "ajaib", tetapi memberi AI struktur dan kriteria yang lebih jelas. Kamu tetap harus memeriksa isinya.

## Latihan tugas sekolah

### Latihan 1: Naikkan level prompt

Ambil prompt sederhana ini, lalu perbaiki dengan: peran, audiens, format, dan satu langkah pemeriksaan.

```text
Jelaskan fotosintesis.
```

Tulis versi barumu di sini:

```text
Kamu ________________________________________________
Tugas: ______________________________________________
Konteks: ____________________________________________
Langkah: ____________________________________________
Format: _____________________________________________
Batasan/pemeriksaan: _________________________________
```

### Latihan 2: Bandingkan dua peran

Kirim prompt yang sama dua kali:

- "Kamu guru yang menjelaskan pelan-pelan."
- "Kamu teman sebaya yang menjelaskan dengan santai."

Catat: mana yang lebih mudah dipahami, mana yang lebih akurat, dan mana yang lebih cepat.

### Latihan 3: Dua cara

Minta AI mengerjakan satu soal dengan dua cara berbeda. Periksa apakah jawabannya konsisten. Jika berbeda, jangan langsung pilih salah satu: cek ke buku.

### Latihan 4: Uji alasan

Ambil jawaban CoT dari AI. Pilih satu langkah, lalu:

1. Tulis ulang langkah itu dengan kata-katamu.
2. Hitung atau cek sendiri.
3. Tandai apakah langkah itu benar.

Jika satu langkah salah, seluruh jawaban perlu diperiksa.

### Latihan 5: Tukar prompt

Tukar prompt dengan teman. Minta teman menilai:

- Apakah tugasnya jelas?
- Apakah audiensnya jelas?
- Apakah formatnya bisa dieksekusi?
- Apakah ada cara memeriksa hasilnya?

## Checklist sebelum mengirim prompt

- [ ] Tugasnya satu dan jelas.
- [ ] Audiens dan tingkat pemahaman disebut.
- [ ] Konteks atau sumber diberikan.
- [ ] Format keluaran ditentukan.
- [ ] Ada batasan (panjang, bahasa, larangan menambah fakta).
- [ ] Ada cara pemeriksaan (langkah kunci, rubrik, atau dua cara).
- [ ] Tidak ada data pribadi atau dokumen rahasia.
- [ ] Saya tahu bagian mana yang harus saya verifikasi sendiri.

## Jebakan dan etika

- **CoT bukan bukti.** Tulisan yang runut bisa saja salah. Verifikasi langkah kunci.
- **Peran bukan keahlian.** "Kamu dokter" tidak membuat AI bisa mendiagnosis. Untuk masalah kesehatan, tanya tenaga profesional.
- **Jangan kirim data pribadi.** Nama lengkap, NIK, alamat, nilai, atau foto orang lain tidak perlu masuk prompt.
- **Integritas akademik.** AI boleh membantu latihan dan umpan balik, bukan menyerahkan karya sebagai milikmu tanpa pemahaman.
- **Jangan menilai orang dengan AI.** Model bisa bias dan salah.
- **Hati-hati ketergantungan.** Jika kamu selalu meminta jawaban sebelum mencoba, kemampuanmu tidak terlatih.

## Video belajar

[Prompt Engineering Tutorial – Master ChatGPT and LLM Responses](https://www.youtube.com/watch?v=_ZvnD73m40o)

*Video: freeCodeCamp.org via YouTube, 41:36. Diakses 2026-12-23.*

[Advanced Prompt Engineering: OpenAI Hackathon](https://www.youtube.com/watch?v=kr5X3QvPzvM)

*Video: Microsoft DevRadio via YouTube, 1:24:05. Diakses 2026-12-23.*

## Ringkasan

- Prompt lanjutan = peran, contoh, dekomposisi, alasan, format, dan pemeriksaan.
- Role prompting berguna untuk gaya dan audiens; bukan penambah keahlian.
- Few-shot meniru format; contoh yang konsisten lebih penting daripada banyak contoh.
- Dekomposisi mengurangi kesalahan menyebar.
- Chain-of-thought membantu penalaran, tetapi alasannya bisa salah.
- Self-check dan dua cara membantu menangkap kesalahan, bukan menghilangkannya.
- Template berguna sebagai titik awal; verifikasi tetap tugas manusia.

## Referensi

- OpenAI. *Prompt engineering*. https://platform.openai.com/docs/guides/prompt-engineering (akses 2026-12-23).
- Google. *Gemini API: Prompt design strategies*. https://ai.google.dev/gemini-api/docs/prompting-strategies (akses 2026-12-23).
- Anthropic. *Prompt engineering overview*. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview (akses 2026-12-23).
- Wei, J. et al. *Chain-of-Thought Prompting Elicits Reasoning in Large Language Models*. https://arxiv.org/abs/2201.11903 (akses 2026-12-23).
- Kojima, T. et al. *Large Language Models are Zero-Shot Reasoners*. https://arxiv.org/abs/2205.11916 (akses 2026-12-23).
- Kong, A. et al. *Better Zero-Shot Reasoning with Role-Play Prompting*. https://arxiv.org/abs/2308.07702 (akses 2026-12-23).
