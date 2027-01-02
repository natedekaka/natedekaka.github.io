---
title: "AI Praktik: Merangkum Rapat dan Membuat Daftar Tindak Lanjut"
date: 2026-12-31
publishedAt: "2026-12-31T09:00:00Z"
description: "Praktik mengubah catatan/transkrip rapat yang berantakan menjadi ringkasan keputusan dan daftar tindak lanjut: tindakan, PIC, tenggat, dan status."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "rapat", "produktif", "belajar"]
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "sumber resmi; praktik instruksi jelas, konteks, format output, dan iterasi; akses 2026-12-31. Panduan dapat berubah."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "sumber resmi; strategi prompt (instruksi jelas, format/struktur output, iterasi); akses 2026-12-31. Panduan dapat berubah."
  - nama: "The EA Workflow Desk (YouTube) - How to Write Meeting Minutes With Clear Decisions and Action Items"
    url: "https://www.youtube.com/watch?v=DwXfB9DYqII"
    catatan: "sumber video edukasi; relevan untuk merangkum rapat menjadi keputusan dan action items (PIC/tenggat). Diperiksa 2026-12-31 (oEmbed judul/kanal tersedia); konten dapat berubah."
image: "/images/artikel/ai-praktik-merangkum-rapat-dan-membuat-daftar-tindak-lanjut/cover.svg"
draft: false
---

Rapat sering selesai dengan perasaan "tadi sudah dibahas", tapi tidak jelas siapa melakukan apa dan kapan selesai. Catatan rapat menumpuk, transkrip panjang, lalu tindak lanjutnya hilang.

Di praktik ini, kamu akan memakai AI untuk mengubah catatan/transkrip rapat yang berantakan menjadi dua hal yang berguna: **ringkasan keputusan** dan **daftar tindak lanjut** (tindakan, penanggung jawab/PIC, tenggat, status).

![Diagram merangkum rapat menjadi keputusan dan tindak lanjut dengan AI](/images/artikel/ai-praktik-merangkum-rapat-dan-membuat-daftar-tindak-lanjut/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah praktik ini, kamu dapat:

- Merangkum catatan rapat menjadi poin keputusan yang jelas.
- Mengubah hasil rapat menjadi tabel tindak lanjut yang bisa dipantau.
- Menandai informasi yang belum jelas agar tidak mengarang PIC/tenggat.
- Membuat ringkasan rapat yang siap dikirim ke tim.

## Sebelum mulai: aman dulu

Sebelum memasukkan catatan ke AI:

- **Hapus data sensitif** (NIK, alamat rumah, nomor pribadi, data siswa rahasia, password, data keuangan pribadi).
- Gunakan nama peran jika perlu (mis. "Koordinator acara") atau nama samaran untuk contoh.
- Jika rapat bersifat rahasia, ikuti kebijakan organisasi/sekolah tentang penggunaan AI.

## Langkah-langkah

### Langkah 1 — Siapkan catatan rapat

Kumpulkan catatan mentah. Tidak perlu rapi.

**Contoh catatan (fiktif):**

```text
Rapat panitia acara kelas - 31 Des 2026
Hadir: Rina, Budi, Sari
- bahas lomba antar kelas, setuju diadakan minggu ke-2 Januari
- poster perlu dibuat, Rina bisa urus desain
- Budi cek kebutuhan dana konsumsi
- tempat belum fix, mungkin aula
- undangan wali kelas belum dibagi
- rapat berikutnya Jumat
```

### Langkah 2 — Minta AI ringkas keputusan

Gunakan prompt yang meminta struktur jelas.

**Prompt:**

```text
Ringkas catatan rapat berikut.

Output yang saya mau:
1) Ringkasan singkat (3-5 poin)
2) Keputusan rapat
3) Hal yang belum diputuskan
4) Pertanyaan yang perlu dikonfirmasi

Aturan: jangan mengarang fakta. Jika informasi tidak ada, tulis "Perlu verifikasi".

Catatan rapat:
[TEMPEL CATATAN]
```

**Hasil yang diharapkan:** ringkasan singkat, bukan salinan ulang semua catatan.

### Langkah 3 — Minta tabel tindak lanjut

Ini bagian paling penting agar rapat menghasilkan aksi.

**Prompt lanjutan:**

```text
Dari catatan rapat yang sama, buat tabel tindak lanjut dengan kolom:
Tindakan | PIC | Tenggat | Status | Catatan

Aturan:
- Isi PIC/tenggat hanya jika disebut atau sangat jelas.
- Jika tidak jelas, tulis "Perlu verifikasi".
- Jangan mengarang tanggal.
- Status awal: Belum mulai / Dalam proses / Selesai.
```

### Langkah 4 — Cek hasil dan perbaiki ambiguitas

AI bisa salah menebak PIC atau tenggat. Periksa baris demi baris.

![Contoh tabel tindak lanjut rapat dengan PIC dan tenggat](/images/artikel/ai-praktik-merangkum-rapat-dan-membuat-daftar-tindak-lanjut/diagram-rapat-ke-tindak-lanjut.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate (contoh).*

Contoh hasil yang baik:

| Tindakan | PIC | Tenggat | Status | Catatan |
|---|---|---|---|---|
| Buat desain poster acara | Rina | Perlu verifikasi | Belum mulai | Desain disebut, tenggat belum ada |
| Cek kebutuhan dana konsumsi | Budi | Perlu verifikasi | Belum mulai | Rincian dana belum dibahas |
| Konfirmasi tempat acara | Perlu verifikasi | Sebelum rapat Jumat | Belum mulai | Tempat masih "mungkin aula" |
| Bagikan undangan ke wali kelas | Perlu verifikasi | Perlu verifikasi | Belum mulai | PIC belum disebut |

Perhatikan: baris yang tidak jelas ditandai **Perlu verifikasi**, bukan ditebak.

### Langkah 5 — Minta versi final untuk dikirim

Setelah kamu koreksi, minta AI merapikan versi final.

**Prompt lanjutan:**

```text
Rapikan ini menjadi notulen ringkas siap kirim ke grup tim.
Gunakan format:
- Ringkasan rapat
- Keputusan
- Tindak lanjut (tabel)
- Hal yang perlu verifikasi
Gunakan bahasa Indonesia yang singkat dan jelas.
```

## Template prompt siap pakai

```text
Kamu adalah asisten notulen rapat.

Tugas:
Ubah catatan rapat berikut menjadi notulen yang rapi.

Output:
1. Ringkasan (maks 5 poin)
2. Keputusan
3. Tabel tindak lanjut (Tindakan | PIC | Tenggat | Status | Catatan)
4. Hal yang perlu verifikasi

Aturan:
- Jangan mengarang fakta, nama PIC, atau tenggat.
- Jika informasi tidak ada/ambigu, tulis "Perlu verifikasi".
- Gunakan bahasa sederhana dan ringkas.

Catatan rapat:
[TEMPEL CATATAN]
```

## Kesalahan umum

- **Mengirim data sensitif.** Bersihkan dulu sebelum diproses AI.
- **Menerima PIC/tenggat palsu.** AI kadang "melengkapi" yang tidak ada.
- **Ringkasan terlalu panjang.** Minta batas poin/kalimat.
- **Tidak ada verifikasi.** Notulen harus dicek oleh peserta/koordinator rapat.
- **Tidak ada pemilik tugas.** Tanpa PIC dan tenggat, tindak lanjut mudah hilang.

## Latihan singkat

1. Ambil catatan rapat/meeting terakhir (atau buat contoh fiktif).
2. Minta AI membuat ringkasan keputusan dan tabel tindak lanjut.
3. Cek setiap baris: apakah PIC dan tenggatnya benar-benar ada di catatan?
4. Tandai yang ambigu dengan "Perlu verifikasi".
5. Kirim versi final yang sudah kamu cek.

## Foto contoh (konteks nyata)

![Seseorang mencatat saat rapat di meja kantor](/images/artikel/ai-praktik-merangkum-rapat-dan-membuat-daftar-tindak-lanjut/foto-catat-rapat-kantor.jpg)
*Foto: Shixart1985 (karya sendiri) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Business_professional_engages_in_note-taking_during_a_meeting_at_a_modern_office_desk.jpg) · lisensi: [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) · akses 2026-12-31. (diubah: resize ke lebar 1280px, kompresi JPG). Contoh konteks nyata pencatatan rapat yang bisa diringkas menjadi tindak lanjut.*

## Video pembelajaran

[How to Write Meeting Minutes With Clear Decisions and Action Items (The EA Workflow Desk)](https://www.youtube.com/watch?v=DwXfB9DYqII)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-31. Judul/kanal: "How to Write Meeting Minutes With Clear Decisions and Action Items" - The EA Workflow Desk (terverifikasi lewat oEmbed). Video relevan untuk struktur notulen, keputusan, dan action items (PIC/tenggat). Judul/penyedia/ketersediaan dapat berubah.

## Cek hasil

- [ ] Setiap tindakan punya PIC dan tenggat (atau ditandai "belum ditentukan").
- [ ] Tidak ada keputusan/tindakan yang dikarang di luar catatan.
- [ ] Data sensitif sudah disamarkan.
- [ ] Notulen sudah dicek sebelum dibagikan.

## Ringkasan

- AI bisa mengubah catatan rapat berantakan menjadi ringkasan yang bisa ditindaklanjuti.
- Keluaran paling berguna: keputusan + tabel tindakan, PIC, tenggat, status.
- Jangan kirim data sensitif dan jangan biarkan AI mengarang PIC/tenggat.
- Selalu verifikasi notulen sebelum dibagikan ke tim.
- Kamu berhasil kalau orang lain bisa langsung tahu: apa keputusannya dan siapa melakukan apa berikutnya.
