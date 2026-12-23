---
title: "Prompt Engineering untuk Siswa: Cara Bertanya ke AI yang Baik"
date: 2026-12-22
publishedAt: "2026-12-22T10:27:33Z"
description: "Panduan praktis menyusun prompt untuk AI: formula 4 bagian, 5 level prompt, 8 template siap pakai, contoh bagus vs jelek, kuis, dan cheat sheet."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "prompt-engineering", "informatika-sma", "literasi-digital"]
sumber:
  - nama: "OpenAI - Prompt engineering"
    url: "https://platform.openai.com/docs/guides/prompt-engineering"
    catatan: "panduan resmi; akses 2026-12-22; halaman dapat berubah"
  - nama: "Google - Gemini API: Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "dokumentasi resmi; akses 2026-12-22; versi model dapat berubah"
  - nama: "Anthropic - Prompt engineering overview"
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
    catatan: "dokumentasi resmi; akses 2026-12-22"
image: "/images/artikel/prompt-engineering-untuk-siswa/cover.svg"
draft: false
---

Bayangkan dua siswa mendapat tugas yang sama: menjelaskan apa itu *machine learning*.

Siswa pertama menulis: **"Jelaskan machine learning."** Ia mendapat jawaban yang benar, tetapi terasa seperti definisi kamus: panjang, umum, dan tidak menjawab bagian yang sebenarnya ia bingungkan.

Siswa kedua menulis: **"Saya kelas XI dan baru belajar machine learning. Jelaskan bedanya dengan pemrograman biasa dalam 5 poin, masing-masing maksimal 2 kalimat, lalu beri 1 contoh yang dekat dengan kehidupan siswa."** Jawabannya lebih pendek, lebih tepat, dan langsung bisa dipakai.

Selisihnya bukan bakat. Siswa kedua hanya memberi *brief* yang jelas. Keterampilan menyusun brief inilah yang disebut **prompt engineering**: menulis instruksi untuk AI dengan tujuan, konteks, format, dan batasan yang jelas. Ini bukan trik rahasia, melainkan cara berpikir rapi yang bisa dilatih siapa saja.

Artikel ini untuk siswa SMA kelas X–XII (dan siapa saja yang ingin belajar bertanya ke AI), lengkap dengan template yang bisa langsung dipakai.

![Ilustrasi: kartu prompt berisi tugas, konteks, format, dan batasan, serta jawaban AI yang terstruktur](/images/artikel/prompt-engineering-untuk-siswa/cover.svg)

## Tujuan belajar

Setelah membaca artikel ini, kamu diharapkan dapat:

- Menjelaskan apa itu prompt dan mengapa kualitasnya memengaruhi jawaban AI.
- Menyusun prompt dengan formula **Tugas + Konteks + Format + Batasan**.
- Membedakan prompt level pemula dan prompt yang lebih matang.
- Memakai template prompt untuk belajar, berlatih soal, menulis, dan mengoding.
- Memperbaiki prompt yang hasilnya kurang memuaskan.
- Memeriksa jawaban AI secara kritis serta menjaga data pribadi.

## Konsep inti

### 1. Prompt itu brief tugas, bukan mantra

Model bahasa bekerja dengan memprediksi kelanjutan teks yang paling mungkin berdasarkan pola dari data latihannya. Prompt-mu adalah konteks yang mengarahkan prediksi itu. Semakin jelas maksudmu, semakin kecil ruang bagi AI untuk menebak secara salah.

Perbedaan kecil di prompt bisa mengubah hasil besar:

- *"Jelaskan jaringan komputer."* → jawaban umum, mungkin terlalu luas.
- *"Jelaskan jaringan komputer untuk siswa kelas X dalam 5 poin, masing-masing maksimal 2 kalimat, dengan satu analogi sehari-hari."* → jawaban yang lebih terarah.

### 2. AI tidak tahu konteksmu sampai kamu memberitahunya

AI tidak tahu kamu kelas berapa, materi apa yang sudah dipelajari, format tugas apa yang diminta guru, atau di mana kamu masih bingung. Semua itu harus masuk ke prompt.

Ini juga alasan jawaban AI kadang terasa "umum": bukan karena AI tidak pintar, tetapi karena kita belum memberi tahu apa yang kita butuhkan.

### 3. Formula 4 bagian

Gunakan urutan ini untuk hampir semua tugas belajar:

| Bagian | Pertanyaan yang dijawab | Contoh isi |
|---|---|---|
| **Tugas** | Apa yang harus dilakukan? | "Buat 5 soal latihan tentang subnetting." |
| **Konteks** | Untuk siapa, dari materi apa, sampai mana pemahamanku? | "Saya kelas X, baru belajar IP address dan subnet mask." |
| **Format** | Bentuk jawaban seperti apa? | "Tabel: soal, jawaban singkat, pembahasan." |
| **Batasan** | Apa yang tidak boleh atau harus diperhatikan? | "Bahasa Indonesia, tanpa istilah yang belum dijelaskan." |

Template dasarnya:

```text
Kamu adalah [peran, opsional: guru Informatika yang sabar].
Tugas: [apa yang harus dilakukan].
Konteks: saya siswa kelas [X/XI/XII] yang sedang belajar [topik];
          sudah paham [hal ini], masih bingung [hal itu].
Format: [poin / tabel / langkah bernomor / kode / maksimal N kata].
Batasan: [bahasa Indonesia, jelaskan istilah asing, jangan
          memberi jawaban akhir sebelum saya mencoba].
```

Peran bersifat opsional. Kadang ia membantu menentukan gaya, tetapi tugas, konteks, format, dan batasan biasanya lebih berpengaruh.

### 4. Anatomi prompt: satu contoh dibedah

Perhatikan prompt berikut:

```text
Kamu adalah guru Informatika yang sabar.
Tugas: buat 5 soal latihan tentang subnetting.
Konteks: saya siswa kelas X; saya sudah paham IP address,
         tetapi masih bingung subnet mask.
Format: tabel dengan kolom soal, kunci, dan pembahasan singkat.
Batasan: bahasa Indonesia; 3 soal mudah dan 2 sedang;
         jangan beri soal jebakan.
```

Isinya bisa dibaca baris per baris:

| Baris | Bagian | Fungsinya |
|---|---|---|
| "Kamu adalah guru Informatika…" | Peran | Mengatur gaya bahasa |
| "buat 5 soal latihan…" | Tugas | Menentukan pekerjaan |
| "saya siswa kelas X…" | Konteks | Menyesuaikan tingkat |
| "tabel dengan kolom…" | Format | Menentukan bentuk keluaran |
| "3 mudah, 2 sedang…" | Batasan | Mengatur tingkat kesulitan |

![Diagram: lima bagian prompt (peran, tugas, konteks, format, batasan) dengan contoh kalimat masing-masing](/images/artikel/prompt-engineering-untuk-siswa/anatomi-prompt.svg)

Tidak semua prompt perlu lima baris. Untuk tugas singkat, cukup tugas + format. Untuk belajar, konteks hampir selalu menolong.

### 5. Satu permintaan, lima level prompt

Lihat bagaimana satu permintaan berkembang. Topiknya: fotosintesis.

| Level | Prompt | Yang ditambahkan |
|---|---|---|
| 1 | "Jelaskan fotosintesis." | Tidak ada konteks |
| 2 | "Jelaskan fotosintesis untuk siswa kelas X." | Audiens |
| 3 | "Jelaskan untuk kelas X dalam 5 poin, maksimal 2 kalimat per poin." | Format dan panjang |
| 4 | "Saya sudah paham klorofil, tetapi bingung tahap terang dan gelap. Jelaskan keduanya dalam 5 poin." | Konteks personal |
| 5 | "Sama seperti sebelumnya, tetapi bedakan fakta dan analogi; tandai bagian yang disederhanakan; akhiri dengan 2 pertanyaan cek pemahaman." | Batasan dan verifikasi |

Perhatikan: level 5 bukan "prompt ajaib". Ia hanya menambahkan informasi yang memang dibutuhkan AI untuk menjawab seperti yang kamu mau.

![Diagram: lima level prompt untuk topik fotosintesis, dari kalimat dasar sampai prompt dengan konteks, batasan, dan permintaan verifikasi](/images/artikel/prompt-engineering-untuk-siswa/lima-level-prompt.svg)

### 6. Template siap pakai

**A. Memahami konsep**

```text
Tugas: jelaskan [konsep] dengan bahasa sederhana.
Konteks: saya siswa kelas [X/XI/XII], baru pertama kali
         mempelajarinya.
Format: 3 bagian — definisi singkat, analogi sehari-hari,
        dan 1 contoh nyata.
Batasan: maksimal 150 kata; jelaskan istilah asing yang kamu pakai.
```

**B. Latihan soal bertingkat**

```text
Tugas: buat 5 soal pilihan ganda tentang [topik].
Konteks: saya sudah belajar [materi]; ini latihan mandiri.
Format: soal dulu saja, tanpa jawaban. Setelah saya membalas,
        baru berikan kunci + pembahasan tiap soal.
Batasan: 3 soal mudah, 2 soal sedang; jangan keluar dari materi.
```

**C. Umpan balik tulisan**

```text
Tugas: beri umpan balik pada paragraf jawaban saya, bukan menulis ulang.
Konteks: ini jawaban esai saya untuk soal "[soal]".
Format: (1) apa yang sudah baik, (2) 3 kelemahan utama,
        (3) satu pertanyaan yang membuat saya berpikir.
Batasan: jangan mengganti kalimat saya; tunjukkan bagian yang perlu diperbaiki.
```

**D. Ringkas bacaan panjang**

```text
Tugas: ringkas teks berikut untuk persiapan ulangan.
Konteks: materi [mapel/topik]; saya perlu hafal ide utama, bukan detail.
Format: 5 poin utama + 3 istilah penting beserta artinya.
Batasan: gunakan teks yang saya berikan saja; jika ada hal yang
          tidak ada di teks, tandai "tidak disebutkan".
[tempel teks]
```

**E. Debug kode**

```text
Tugas: temukan kesalahan kode saya dan jelaskan penyebabnya.
Konteks: saya belajar Python; kode seharusnya [perilaku yang diharapkan].
Format: (1) baris bermasalah, (2) penyebab, (3) perbaikan minimal,
        (4) cara menguji.
Batasan: jangan menulis ulang seluruh program; jelaskan langkahnya.
```

```python
# tempel kodenya di sini
```

**F. Belajar dengan cara bertanya balik (Socratic)**

```text
Tugas: bantu saya memahami [topik] dengan bertanya, bukan langsung menjawab.
Konteks: saya siswa kelas [X/XI/XII].
Format: ajukan 1 pertanyaan pada satu waktu; tunggu jawaban saya;
        beri petunjuk kecil jika saya salah.
Batasan: jangan beri jawaban penuh sebelum saya mencoba minimal 2 kali.
```

**G. Cek pemahaman sebelum ulangan**

```text
Tugas: uji pemahaman saya tentang [materi] sebelum ulangan.
Konteks: saya sudah belajar [daftar bab]; bentuk ulangan [jenis soal].
Format: 10 pertanyaan campuran (6 pilihan ganda, 4 isian singkat),
        satu per satu. Setelah saya menjawab semuanya, beri nilai
        dan jelaskan yang salah.
Batasan: jangan memberi petunjuk kecuali saya meminta; fokus pada
          materi yang saya sebut.
```

**H. Ubah catatan menjadi flashcard**

```text
Tugas: ubah catatan berikut menjadi 10 flashcard tanya-jawab.
Konteks: untuk ulangan [mapel] besok.
Format: tabel (pertanyaan | jawaban singkat | bagian catatan asal).
Batasan: hanya dari catatan saya; tandai kartu yang meragukan.
[tempel catatan]
```

### 7. Pola prompt yang berguna

Setelah terbiasa dengan formula dasar, kamu bisa menambahkan "pola" berikut sesuai kebutuhan:

| Pola | Kapan dipakai | Contoh kalimat tambahan |
|---|---|---|
| **Beri contoh (few-shot)** | AI perlu meniru gaya tertentu | "Contoh jawaban yang saya suka: … Tiru gayanya." |
| **Minta langkah** | Soal hitungan atau logika | "Tunjukkan langkahnya, bukan hanya hasil akhir." |
| **Minta rubrik** | Tugas menulis atau proyek | "Nilai jawaban saya dengan rubrik: isi, struktur, bahasa." |
| **Minta bertanya balik** | Kamu belum jelas harus mulai dari mana | "Tanyakan 2 hal yang perlu kamu tahu sebelum menjawab." |
| **Minta tandai ketidakpastian** | Materi faktual atau angka | "Tandai klaim yang mungkin keliru atau perlu dicek." |
| **Minta variasi level** | Kamu ingin penjelasan berlapis | "Beri 3 versi: SD, SMA, dan kuliah." |
| **Tetapkan peran** | Gaya jawaban perlu diatur | "Bertindaklah sebagai guru yang sabar, bukan pemeriksa." |
| **Pecah tugas** | Pekerjaan besar dan berurutan | "Kerjakan langkah 1 dulu; tunggu sebelum lanjut." |

Kombinasikan maksimal 2–3 pola dalam satu prompt. Terlalu banyak permintaan sekaligus justru membuat AI melewatkan sebagian.

### 8. Contoh bagus vs jelek

**Contoh 1 — meminta penjelasan**

Kurang efektif:

```text
Jelaskan jaringan komputer.
```

Lebih baik:

```text
Jelaskan perbedaan LAN, MAN, dan WAN untuk siswa kelas X.
Format: tabel 3 kolom (jenis, cakupan, contoh).
Batasan: 1 kalimat per sel, bahasa Indonesia.
```

Kenapa lebih baik: ada tugas yang spesifik, konteks tingkat, format jelas, dan batas panjang.

**Contoh 2 — meminta latihan soal**

Kurang efektif:

```text
Buat soal.
```

Lebih baik:

```text
Buat 5 soal tentang konversi bilangan biner ke desimal untuk kelas X.
Format: 5 soal saja dulu; kunci dan pembahasan setelah saya menjawab.
Batasan: tidak ada soal jebakan; setiap soal punya 1 jawaban benar.
```

Kenapa lebih baik: AI tahu materi, jumlah, tingkat, format, dan kapan memberi kunci.

**Contoh 3 — meminta bantuan menulis**

Kurang efektif:

```text
Tulis esai tentang sampah plastik.
```

Lebih baik:

```text
Saya menulis esai tentang sampah plastik. Beri umpan balik
pada paragraf pembuka saya: apakah tesisnya jelas dan apakah
kalimat pertama menarik? Jangan menulis ulang; beri 3 saran
dan 1 contoh perbaikan singkat.
```

Kenapa lebih baik: AI membantu proses belajarmu tanpa mengambil alih pekerjaan.

![Perbandingan: prompt "Jelaskan jaringan komputer" tanpa audiens dan format, versus prompt yang menyebut audiens, format tabel, dan batasan](/images/artikel/prompt-engineering-untuk-siswa/contoh-prompt.svg)

### 9. Resep cepat per mata pelajaran

| Mata pelajaran | Tugas umum | Tambahan yang menolong |
|---|---|---|
| Matematika | Mengerjakan soal | "Tunjukkan langkah, sebutkan rumus yang dipakai, dan cek ulang hasil di akhir." |
| IPA (Fisika/Kimia/Biologi) | Memahami proses | "Urutkan prosesnya; bedakan fakta dan analogi; jelaskan istilah." |
| Bahasa Indonesia/Inggris | Menulis | "Jangan menulis ulang; beri rubrik dan contoh perbaikan singkat." |
| Sejarah | Kronologi dan sebab-akibat | "Pisahkan peristiwa, penyebab, dan interpretasi; tandai yang belum pasti." |
| Informatika | Kode dan konsep | "Jelaskan error, perbaikan minimal, dan kasus uji." |
| Pelajaran apa pun | Cek jawaban | "Tandai klaim yang perlu saya verifikasi ke buku." |

### 10. Cara memperbaiki prompt yang hasilnya kurang

- **Tambah konteks**: kelas, materi, tujuan, tingkat kesulitan.
- **Minta format**: tabel, poin, langkah bernomor, atau panjang tertentu.
- **Beri contoh**: "Jawaban yang saya suka berbentuk seperti ini: …"
- **Pecah tugas besar**: satu prompt untuk satu langkah.
- **Minta AI bertanya balik**: "Tanyakan 2 hal yang perlu kamu tahu sebelum menjawab."
- **Minta variasi**: "Beri 3 versi: paling sederhana, sedang, paling mendalam."
- **Minta AI menandai ketidakpastian**: "Tandai bagian yang mungkin keliru atau perlu diverifikasi."
- **Iterasi**: setelah jawaban pertama, bilang apa yang kurang dan apa yang harus dipertahankan.

Prompt engineering bersifat iteratif. Jawaban pertama adalah awal percakapan, bukan hasil akhir.

### 11. Tanda jawaban AI perlu dicek ulang

Waspadai jawaban yang:

- Memuat angka, statistik, atau kutipan tanpa sumber yang jelas.
- Menyebut buku, jurnal, tokoh, atau tautan yang tidak kamu temukan di tempat lain.
- Terdengar sangat lancar dan lengkap untuk soal yang sebenarnya rumit.
- Mengklaim versi, harga, atau kebijakan terbaru padahal pengetahuan model punya batas waktu.
- Berubah total saat kamu tanya ulang dengan kalimat berbeda.

Untuk hal penting, langkahnya selalu sama: **cek ke buku, situs resmi, atau guru**.

### 12. Kesalahan umum

| Kesalahan | Akibat | Perbaikan |
|---|---|---|
| Prompt terlalu umum | Jawaban generik | Tambah konteks dan format |
| Terlalu banyak tugas sekaligus | Sebagian tugas terlewat | Pecah menjadi beberapa prompt |
| Tidak menyebut tingkat pemahaman | Penjelasan terlalu sulit/mudah | Sebut kelas dan materi yang sudah dikuasai |
| Tidak meminta format | Jawaban bertele-tele | Tentukan bentuk dan panjang |
| Langsung percaya | Fakta/angka/sumber bisa salah | Cek ke buku atau sumber asli |
| Menyalin tanpa memahami | Tidak benar-benar belajar | Minta penjelasan dan kerjakan ulang sendiri |

### 13. Etika, keamanan, dan kejujuran akademik

- **Jangan kirim data pribadi**: NIK, alamat rumah, nomor HP, foto orang lain, atau dokumen internal sekolah.
- **Verifikasi**: AI bisa salah dengan sangat percaya diri. Cek angka, nama, kutipan, dan sumber ke buku atau situs resmi.
- **Jangan kira AI selalu tahu yang terbaru**: pengetahuan model punya batas waktu; untuk hal terkini, cek sumber asli.
- **Ikuti aturan guru/sekolah**: ada tugas yang boleh dibantu AI, ada yang tidak. Jika ragu, tanyakan.
- **Akui penggunaan AI** jika diminta, dan pastikan karya yang dikumpulkan tetap hasil pemahamanmu.
- **Hati-hati hak cipta**: jangan klaim gambar atau teks buatan AI sebagai milik orang lain tanpa memperhatikan ketentuan.

## Latihan singkat

**Misi 10 menit.** Pilih satu materi yang sedang kamu pelajari, lalu:

1. Tulis prompt level 1 (satu kalimat).
2. Perbaiki menjadi level 3 (tambah format dan panjang).
3. Perbaiki menjadi level 4 (tambah konteks: apa yang sudah kamu paham dan apa yang masih bingung).
4. Bandingkan ketiga jawaban. Catat satu perbedaan yang paling terasa.

Latihan tambahan:

1. Ambil prompt *"Jelaskan AI"* lalu perbaiki dengan formula 4 bagian.
2. Minta AI membuat 3 soal, jawab sendiri, baru minta pembahasan. Catat soal mana yang paling sulit.
3. Minta AI mengoreksi paragrafmu, lalu tulis ulang paragraf itu dengan kata-katamu sendiri.
4. Tantang AI: "Sebutkan satu hal yang mungkin salah dalam jawabanmu tadi." Periksa jawabannya.

**Kuis singkat**

1. Apa 4 bagian formula prompt yang dibahas di artikel ini?
2. Mana yang lebih baik: "Buat soal" atau "Buat 5 soal pilihan ganda tentang [topik] untuk kelas X, tanpa kunci dulu"? Mengapa?
3. Sebutkan satu hal yang tidak boleh kamu kirim ke AI.

<details>
<summary>Kunci</summary>

1. Tugas, Konteks, Format, Batasan.
2. Yang kedua, karena menyebut jumlah, jenis soal, materi, tingkat, dan format keluaran.
3. Data pribadi (misalnya NIK, alamat rumah, nomor HP, foto orang lain, dokumen internal sekolah).

</details>

## Ringkasan

- Prompt yang baik adalah brief yang jelas: tugas, konteks, format, batasan.
- Beri tahu AI siapa kamu dan apa yang sudah kamu pahami.
- Contoh, format, dan iterasi meningkatkan hasil jauh lebih besar daripada kalimat yang "ajaib".
- Gunakan AI untuk belajar berpikir, bukan menggantikan proses berpikir.
- Selalu verifikasi dan jaga data pribadi.

**Cheat sheet 1 menit**

```text
PROMPT BAGUS = Tugas + Konteks + Format + Batasan

Sebelum kirim, cek:
[ ] Apa tugasnya?          → kata kerja yang jelas
[ ] Untuk siapa?           → kelas, materi, tingkat
[ ] Bentuknya apa?         → tabel / poin / langkah / kode
[ ] Batasnya apa?          → bahasa, panjang, larangan

Setelah dapat jawaban:
[ ] Apakah menjawab pertanyaanku?
[ ] Bagian mana yang perlu dicek?
[ ] Apa yang harus kuminta next?
```

## Referensi

- OpenAI. *Prompt engineering*. https://platform.openai.com/docs/guides/prompt-engineering (akses 2026-12-22; halaman dapat berubah).
- Google. *Gemini API: Prompt design strategies*. https://ai.google.dev/gemini-api/docs/prompting-strategies (akses 2026-12-22; versi model dapat berubah).
- Anthropic. *Prompt engineering overview*. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview (akses 2026-12-22).
