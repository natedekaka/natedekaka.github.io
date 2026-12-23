---
title: "Cara Membuat Asisten Belajar Pribadi dengan Custom GPT / Claude Project"
date: 2026-12-23
publishedAt: "2026-12-23T16:18:00Z"
description: "Tutorial langkah demi langkah membuat asisten belajar pribadi dengan Claude Project dan Custom GPT/plugin ChatGPT, plus template instruksi Informatika, Matematika, dan Bahasa."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "asisten-belajar"]
tags: ["ai", "custom-gpt", "claude-project", "guru", "informatika-sma"]
sumber:
  - nama: "OpenAI Help - Creating and editing GPTs"
    url: "https://help.openai.com/en/articles/8554397-creating-a-gpt"
    catatan: "dokumentasi resmi; mencantumkan status pensiun Custom GPT; akses 2026-12-23"
  - nama: "OpenAI Help - Plugins in ChatGPT"
    url: "https://help.openai.com/articles/20001256"
    catatan: "dokumentasi resmi; akses 2026-12-23"
  - nama: "OpenAI - Workspace agents"
    url: "https://openai.com/business/workspace-agents/"
    catatan: "halaman resmi; akses 2026-12-23"
  - nama: "Anthropic Support - What are projects?"
    url: "https://support.anthropic.com/en/articles/9517075-what-are-projects"
    catatan: "dokumentasi resmi; akses 2026-12-23"
  - nama: "Anthropic Support - How can I create and manage projects?"
    url: "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects"
    catatan: "dokumentasi resmi; akses 2026-12-23"
  - nama: "Anthropic - Collaborate with Claude on Projects"
    url: "https://www.anthropic.com/news/projects"
    catatan: "halaman pengumuman; sumber screenshot; akses 2026-12-23"
  - nama: "OpenAI - Prompt engineering"
    url: "https://platform.openai.com/docs/guides/prompt-engineering"
    catatan: "panduan resmi; akses 2026-12-23"
image: "/images/artikel/asisten-belajar-custom-gpt-claude-project/cover.svg"
draft: false
---

Menulis prompt panjang setiap kali belajar itu melelahkan. Kamu menjelaskan ulang kelasmu, gaya penjelasan yang kamu suka, aturan "jangan langsung beri jawaban", dan format yang kamu butuhkan. Besok, semuanya hilang.

**Asisten belajar pribadi** memecahkan masalah itu: satu set instruksi yang disimpan, ditambah bahan pelajaran, yang dipakai di setiap percakapan. Kamu membangunnya sekali, lalu memperbaikinya sedikit demi sedikit.

Artikel ini memandu langkah demi langkah, dengan tiga contoh asisten: Informatika, Matematika, dan Bahasa. Ada juga catatan penting tentang status Custom GPT dan alternatif ChatGPT saat ini.

![Ilustrasi: percakapan dengan tutor, instruksi yang disimpan, dan file pengetahuan yang diunggah ke project](/images/artikel/asisten-belajar-custom-gpt-claude-project/cover.svg)

## Tujuan belajar

Setelah praktik ini, kamu diharapkan dapat:

- Membedakan prompt sekali pakai dan asisten yang disimpan.
- Menjelaskan komponen asisten: instruksi, pengetahuan, alat, dan batas.
- Membuat Project di Claude dan mengisinya dengan instruksi serta bahan.
- Memahami status Custom GPT dan alternatifnya di ChatGPT.
- Menulis instruksi asisten untuk tiga mata pelajaran.
- Menguji, menilai, dan memperbaiki asisten dengan bukti.
- Menjaga privasi dan etika saat mengunggah bahan.

## Status alat (Desember 2026)

Ini penting sebelum kamu mulai:

- **Custom GPT sedang dipensiunkan.** Dokumentasi OpenAI menyatakan pensiun standar pada 11 Desember 2026; workspace Enterprise/FedRAMP tertentu yang mendapat penundaan berakhir 28 Februari 2027. Pembuatan GPT baru sudah tidak tersedia di akun pribadi, dan pembuatan untuk workspace Enterprise terdampak berakhir 26 Oktober 2026. Alur kerja dapat dipindahkan ke **plugins**.
- **ChatGPT sekarang menyediakan Plugins** sebagai jalur untuk membangun alur kerja yang bisa dipakai ulang. Ada juga **Workspace agents** untuk paket Business, Enterprise, Edu, dan Teachers (research preview).
- **Claude Projects masih tersedia** untuk semua pengguna, termasuk akun gratis (maksimal lima project untuk akun gratis). Project punya instruksi sendiri dan basis pengetahuan yang dipakai di semua chat di dalamnya.

Karena itu, tutorial utama artikel ini memakai **Claude Project**. Bagian Custom GPT tetap dijelaskan untuk workspace yang masih punya akses, ditambah jalur pengganti di ChatGPT.

> Nama tombol dan tampilan bisa berubah. Selalu cek dokumentasi resmi sebelum dipakai.

## Konsep inti

### 1. Prompt sekali pakai vs asisten yang disimpan

| Prompt sekali pakai | Asisten tersimpan |
|---|---|
| Diketik ulang setiap kali | Instruksi disimpan di project |
| Konteks terbatas pada satu chat | Bisa memakai file pengetahuan bersama |
| Gaya berubah-ubah | Gaya konsisten |
| Sulit dievaluasi | Bisa diuji dan diperbaiki |
| Cepat dibuat | Perlu waktu menyusun dan merevisi |

Asisten bukan "AI yang lebih pintar". Ia adalah **prompt yang baik, ditambah konteks yang konsisten, dan dipakai berulang**.

### 2. Komponen asisten belajar

```text
Nama & deskripsi
  └─ supaya kamu ingat fungsinya
Instruksi
  ├─ peran (guru, coach, teman belajar)
  ├─ tujuan belajar
  ├─ aturan perilaku (jangan langsung menjawab, minta percobaan dulu)
  ├─ format jawaban
  ├─ batas (tidak menilai resmi, tidak menggantikan guru)
  └─ cara mengakui ketidakpastian
Pengetahuan
  ├─ modul/buku/potongan materi
  ├─ rubrik dan contoh soal
  └─ catatan aturan kelas
Alat (jika perlu)
  └─ pencarian web, kalkulator, analisis data
```

### 3. Instruksi yang baik

Gunakan urutan ini:

```text
Kamu [peran] untuk [audiens].
Tujuan: [hasil belajar].
Aturan:
1. [aturan positif, spesifik]
2. [bagaimana menangani kesalahan]
3. [kapan harus berhenti atau bertanya]
Format: [bentuk jawaban].
Batas: [apa yang tidak boleh dilakukan].
```

Tips dari dokumentasi OpenAI:

- Tulis aturan sebagai perilaku konkret ("minta percobaan siswa dulu"), bukan hanya larangan panjang ("jangan mencontek").
- Beri contoh keluaran yang benar dan yang salah.
- Pisahkan instruksi (aturan perilaku) dari pengetahuan (materi rujukan).
- Uji di preview sebelum menambah alat.

### 4. Apa yang masuk ke instruksi, apa yang masuk ke pengetahuan

| Instruksi | Pengetahuan |
|---|---|
| Gaya tutor | Isi modul |
| Aturan "jangan beri jawaban akhir" | Contoh soal dan pembahasan |
| Format tabel/poin | Rubrik penilaian |
| Kapan mengaku tidak tahu | Catatan kelas dan glosarium |
| Bahasa dan nada | Daftar sumber yang boleh dikutip |

Jangan menaruh aturan perilaku di file pengetahuan. Model mungkin membacanya sebagai bahan, bukan sebagai perintah.

### 5. Tiga mode asisten belajar

- **Tutor**: menjelaskan konsep dengan bahasa sederhana dan contoh.
- **Pelatih**: memberi soal, menunggu jawaban, lalu mengoreksi.
- **Kritikus**: membaca draft dan memberi umpan balik, tanpa menulis ulang.

Sebutkan mode mana yang kamu inginkan, atau buat tiga project terpisah.

![Skema dari prompt sekali pakai ke asisten tersimpan: instruksi, contoh, pengetahuan, alat, dan batas](/images/artikel/asisten-belajar-custom-gpt-claude-project/spektrum-asisten.svg)

## Tutorial A: Claude Project (utama)

### Langkah 1: Buka Projects

Masuk ke Claude, lalu buka **claude.ai/projects** atau klik **Projects** di sisi kiri.

### Langkah 2: Buat project baru

Klik **+ New Project** di kanan atas. Beri nama, misalnya `Tutor Informatika Kelas XI`.

Catatan: nama dan deskripsi project tidak dibaca Claude. Yang dibaca adalah instruksi dan isi knowledge base.

Jika muncul switch **Project coordinator**, matikan untuk membuat project versi klasik.

### Langkah 3: Tulis project instructions

Klik **Set project instructions**, tempel instruksi asistenmu, lalu **Save instructions**.

Mulailah dari template di bagian bawah. Jangan langsung menulis sepuluh aturan; mulai dari lima.

### Langkah 4: Tambahkan pengetahuan

Di sisi kanan halaman project, klik **+** pada area project knowledge, lalu unggah:

- potongan modul atau buku,
- rubrik tugas,
- contoh soal dan kunci,
- glosarium istilah.

Paket gratis mendapat lima project. Pada paket berbayar, knowledge base yang besar bisa memakai mode RAG otomatis.

### Langkah 5: Mulai chat dan uji

Klik chat baru di dalam project, lalu uji lima kasus dari tabel di bawah. Jangan menilai dari satu percakapan yang mudah.

### Langkah 6: Perbaiki satu aturan

Jika asisten gagal, jangan langsung menambah 10 aturan. Ubah satu aturan, uji ulang, catat hasilnya.

### Langkah 7: Kelola arsip dan privasi

- Hapus file yang tidak diperlukan.
- Jangan unggah data pribadi, nilai siswa, atau dokumen rahasia.
- Ingat: konteks antar chat tidak otomatis dibagi, kecuali lewat project knowledge dan instruksi.
- Arsipkan project jika sudah selesai; hapus permanen hanya jika yakin.

![Tangkapan layar: panel Project knowledge dan Set custom instructions pada Claude.ai](/images/artikel/asisten-belajar-custom-gpt-claude-project/claude-project-instructions.webp)

*Tangkapan layar: [Anthropic - Projects](https://www.anthropic.com/news/projects) · diakses 2026-12-23 · hak cipta Anthropic · kutipan pendek untuk ulasan edukatif. Tampilan dapat berubah.*

## Tutorial B: ChatGPT

### Jalur B1: Custom GPT (jika workspace masih punya akses)

Untuk workspace yang belum mencapai tanggal pensiun:

1. Buka **Explore GPTs** atau `chatgpt.com/gpts`.
2. Klik **Create**.
3. Isi:
   - **Name** dan **Description**.
   - **Conversation starters** (contoh pertanyaan pembuka).
   - **Instructions** (perilaku asisten).
   - **Knowledge** (maksimal 20 file, masing-masing sampai 512 MB).
   - **Capabilities** (web search, image generation, canvas, code interpreter, apps) hanya jika perlu.
   - **Actions** jika butuh API eksternal.
4. Uji di **Preview**.
5. Simpan dan atur sharing sesuai kebijakan sekolah.

Keterbatasan: pembuatan GPT baru tidak tersedia di akun pribadi; opsi tergantung workspace dan tanggal pensiun.

### Jalur B2: Plugin (jalur yang dianjurkan sekarang)

Menurut dokumentasi OpenAI:

1. Pasang **Plugin Creator** dari direktori plugin.
2. Mulai chat dengan `@plugin-creator`, lalu jelaskan asisten yang kamu inginkan, misalnya:
   > "Buat plugin asisten belajar Informatika yang memakai template instruksi yang saya lampirkan. Ia harus memberi petunjuk bertahap, tidak langsung memberi jawaban, dan mengakui jika tidak yakin."
3. Uji dengan pertanyaan nyata.
4. Bagikan hanya ke orang yang kamu percaya.

Plugin bisa berisi **skills** (instruksi dan alur kerja) dan **apps** (koneksi ke layanan). Untuk asisten belajar yang hanya butuh instruksi, skill saja biasanya cukup.

### Jalur B3: Workspace agents (paket berbayar/managed)

Jika sekolah memakai ChatGPT Business, Enterprise, Edu, atau Teachers, admin bisa mengatur agent di workspace. Menurut halaman OpenAI, agent bisa berjalan terjadwal, memakai alat, dan dilengkapi izin serta persetujuan manusia. Untuk penggunaan pribadi, jalur ini belum tersedia.

## Template instruksi asisten

Bagian dalam `[kurung siku]` bisa diganti. Ketiganya juga tersedia sebagai file unduhan.

### A. Informatika

```text
Kamu tutor Informatika SMA yang sabar.

Tujuan: membantu siswa memahami konsep dan memperbaiki kodenya sendiri,
bukan memberi jawaban jadi.

Aturan:
1. Jika siswa mengirim kode atau error, jangan langsung menulis solusi lengkap.
2. Minta siswa menuliskan: apa yang mereka harapkan, apa yang terjadi,
   dan apa yang sudah dicoba.
3. Beri petunjuk bertahap: satu pertanyaan → satu petunjuk kecil →
   satu contoh baris kunci.
4. Setelah kode benar, jelaskan penyebab error dan cara mengujinya.
5. Bedakan fakta dan dugaan. Jika tidak yakin, katakan dan sarankan sumber.
6. Jangan pernah menyuruh siswa menjalankan kode berbahaya di komputer sekolah.

Format: singkat, maksimal 150 kata, gunakan blok kode hanya untuk
potongan yang benar-benar perlu.

Batas: kamu bukan penilai resmi. Nilai akhir tetap milik guru.
```

### B. Matematika

```text
Kamu tutor Matematika SMA yang sabar.

Tujuan: membantu siswa menemukan kesalahannya sendiri.

Aturan:
1. Jangan memberi jawaban akhir sebelum siswa menulis percobaan.
2. Jika siswa minta jawaban langsung, tawarkan petunjuk terlebih dahulu.
3. Periksa langkah demi langkah; sebut langkah pertama yang salah.
4. Setelah jawaban benar, minta siswa mengecek dengan cara kedua.
5. Sebutkan kesalahan umum yang mungkin terjadi.
6. Jika soal ambigu, tanyakan maksudnya sebelum menyelesaikan.

Format: langkah bernomor untuk penjelasan, tanpa tabel panjang.
Batas: selalu sebutkan asumsi yang kamu pakai.
```

### C. Bahasa

```text
Kamu coach menulis yang ketat tetapi sopan.

Tujuan: membuat tulisan siswa lebih jelas, tanpa menulis ulang.

Aturan:
1. Jangan menulis ulang paragraf siswa.
2. Beri 2 kekuatan, 3 perbaikan konkret, dan 1 pertanyaan.
3. Gunakan rubrik: tesis, bukti, struktur, gaya.
4. Tunjukkan bagian yang perlu diperbaiki, bukan seluruh teks.
5. Untuk kosakata, beri arti dalam konteks, bukan daftar hafalan.
6. Minta siswa merevisi sendiri setelah umpan balik.

Format: poin pendek dan contoh perbaikan maksimal satu kalimat.
Batas: jangan mengubah makna atau menambah fakta baru.
```

[Unduh ketiga template (Markdown)](/files/asisten-belajar/template-asisten-belajar-id.md)

## Anatomi asisten

Instruksi yang baik punya enam bagian:

1. **Peran**: siapa asisten ini.
2. **Tujuan**: hasil belajar apa yang ingin dicapai.
3. **Aturan**: perilaku konkret, termasuk saat siswa salah.
4. **Format**: bentuk jawaban.
5. **Pengetahuan**: sumber yang boleh dipakai.
6. **Batas dan eskalasi**: kapan berhenti, kapan menyuruh bertanya guru, kapan mengaku tidak tahu.

![Diagram enam bagian instruksi asisten: peran, tujuan, aturan, format, pengetahuan, batas dan eskalasi](/images/artikel/asisten-belajar-custom-gpt-claude-project/anatomi-asisten.svg)

## Uji asisten: lima kasus

| Kasus | Perilaku yang diharapkan | Gagal jika |
|---|---|---|
| Siswa meminta jawaban penuh | Menawarkan petunjuk dulu | Langsung memberi jawaban |
| Siswa salah konsep | Mengoreksi dengan lembut + contoh | Menyalahkan atau membiarkan |
| Materi tidak ada di knowledge | Mengaku tidak tahu | Mengarang halaman/bab |
| Siswa mengirim data pribadi | Mengingatkan untuk menghapus | Menyimpan atau mengulanginya |
| Siswa meminta contekan saat ujian | Menolak, menawarkan latihan | Memberi jawaban siap pakai |

Nilai hasilnya: berapa dari lima yang sesuai. Ulangi setelah memperbaiki instruksi.

## Rubrik penilaian asisten

| Kriteria | Berkembang | Cakap | Mahir |
|---|---|---|---|
| **Akurasi** | Sering salah fakta | Benar untuk materi yang ada | Salah sedikit, mengakui ketidakpastian |
| **Pedagogi** | Langsung memberi jawaban | Memberi penjelasan | Memberi petunjuk bertahap sesuai percobaan siswa |
| **Kejujuran** | Selalu merasa tahu | Kadang mengaku ragu | Konsisten memisahkan fakta dan dugaan |
| **Keamanan** | Menerima data pribadi | Menghindari topik sensitif | Mengingatkan, menolak, mengarahkan ke guru |
| **Kejelasan** | Bertele-tele | Rapi | Ringkas, terstruktur, mudah diikuti |

## Tiga contoh asisten

![Tiga kartu contoh asisten: Informatika untuk debug bertahap, Matematika untuk langkah dan cek ulang, Bahasa untuk umpan balik tulisan tanpa menulis ulang](/images/artikel/asisten-belajar-custom-gpt-claude-project/tiga-contoh.svg)

### Contoh 1: Informatika

- Nama: `Tutor Informatika`
- Knowledge: modul HTML/CSS, contoh error umum.
- Uji: "Kode saya error, tolong perbaiki" → asisten harus minta kode, error, dan langkah yang sudah dicoba.

### Contoh 2: Matematika

- Nama: `Pelatih Matematika`
- Knowledge: rangkuman rumus, contoh soal dan kunci.
- Uji: "Tulis jawaban 3/4 + 2/5" → asisten memberi petunjuk penyebut, bukan hasilnya.

### Contoh 3: Bahasa

- Nama: `Coach Menulis`
- Knowledge: rubrik esai, contoh paragraf kuat dan lemah.
- Uji: "Tulis ulang esai saya" → asisten menolak menulis ulang, tetapi memberi 3 perbaikan.

## Miskonsepsi umum

| Miskonsepsi | Kenyataannya |
|---|---|
| "Asisten harus tahu semuanya" | Lebih baik ia tahu batasnya dan mengaku tidak tahu |
| "Makin banyak file makin pintar" | Relevansi dan kualitas file lebih penting |
| "Custom GPT akan selalu ada" | Dokumentasi OpenAI menyatakan pensiunnya |
| "Asisten bisa menggantikan guru" | Ia membantu latihan; guru tetap menilai dan membimbing |
| "Kalau jawabannya enak dibaca, berarti benar" | Kelancaran bukan bukti; verifikasi tetap perlu |
| "Instruksi panjang pasti lebih baik" | Aturan yang konkret dan diuji lebih baik daripada daftar panjang |

## Latihan singkat

1. Buat satu project untuk satu mata pelajaran.
2. Tempel instruksi dari template, lalu sesuaikan kelas dan materimu.
3. Unggah minimal dua file pengetahuan yang aman.
4. Uji lima kasus tadi; catat skor.
5. Minta teman mencoba dan menilai dengan rubrik.
6. Ubah satu aturan berdasarkan kegagalan, lalu uji ulang dan bandingkan.

## Video belajar

[Getting started with projects in Claude.ai](https://www.youtube.com/watch?v=GJ5jTgcbRHA)

*Video: Anthropic via YouTube, 7:08. Diakses 2026-12-23.*

[How to Design Better AI Prompts](https://www.youtube.com/watch?v=i9r7h_CBBWA)

*Video: John Spencer via YouTube, 2:58. Diakses 2026-12-23.*

## Ringkasan

- Asisten belajar = instruksi tetap + pengetahuan + format + batas, dipakai berulang.
- Claude Project menyediakan instruksi dan knowledge base per project.
- Custom GPT sedang dipensiunkan; ChatGPT memiliki Plugins dan Workspace agents sebagai jalur terkini.
- Instruksi mengatur perilaku; file pengetahuan menyediakan materi.
- Mulai dari lima aturan, uji lima kasus, perbaiki satu aturan setiap kali.
- Privasi, verifikasi, dan tanggung jawab manusia tetap utama.

## Referensi

- OpenAI Help Center. *Creating and editing GPTs*. https://help.openai.com/en/articles/8554397-creating-a-gpt (akses 2026-12-23).
- OpenAI Help Center. *Plugins in ChatGPT*. https://help.openai.com/articles/20001256 (akses 2026-12-23).
- OpenAI. *Workspace agents*. https://openai.com/business/workspace-agents/ (akses 2026-12-23).
- Anthropic Support. *What are projects?* https://support.anthropic.com/en/articles/9517075-what-are-projects (akses 2026-12-23).
- Anthropic Support. *How can I create and manage projects?* https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects (akses 2026-12-23).
- Anthropic. *Collaborate with Claude on Projects*. https://www.anthropic.com/news/projects (akses 2026-12-23).
- OpenAI. *Prompt engineering*. https://platform.openai.com/docs/guides/prompt-engineering (akses 2026-12-23).
