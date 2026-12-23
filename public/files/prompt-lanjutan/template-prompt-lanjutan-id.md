# Template Prompt Lanjutan

Kumpulan template dari artikel "Prompt Engineering Lanjutan: Dari Prompt Biasa ke Chain-of-Thought & Role Prompting".
Ganti semua bagian dalam `[kurung siku]` sesuai kebutuhanmu.

## A. Tutor dengan langkah

```text
Kamu guru [mapel] SMA yang sabar.
Tugas: bantu saya memahami [konsep], bukan langsung memberi jawaban.
Konteks: saya kelas [X/XI/XII]; saya sudah paham [ini], bingung [itu].
Langkah: (1) jelaskan inti, (2) beri contoh, (3) ajukan 1 pertanyaan cek paham.
Format: maksimal 200 kata.
Batasan: jika ada bagian yang disederhanakan, tandai.
```

## B. Latihan soal bertingkat

```text
Buat 5 soal tentang [topik] untuk kelas [X/XI/XII].
Aturan: 3 mudah, 2 sedang. Tampilkan soal dulu; tunggu jawaban saya.
Setelah saya menjawab, beri kunci + langkah kunci + kesalahan yang mungkin terjadi.
Batasan: jangan keluar dari materi [batas materi].
```

## C. Umpan balik esai

```text
Kamu editor yang ketat tetapi sopan.
Ini paragraf saya: "[tempel]".
Beri umpan balik dengan rubrik: tesis, bukti, struktur, gaya.
Format: 2 kekuatan, 3 perbaikan konkret, 1 pertanyaan untuk saya.
Batasan: jangan menulis ulang paragraf saya.
```

## D. Ringkasan berjenjang

```text
Ringkas teks berikut dalam 3 tingkat:
(1) 1 kalimat, (2) 3 poin, (3) 1 paragraf.
Gunakan hanya teks ini. Tandai bagian yang tidak disebutkan.
[tempel teks]
```

## E. Debug kode

```text
Kamu mentor programming.
Kode: [tempel].
Perilaku yang diharapkan: [jelaskan].
Tugas: (1) temukan baris bermasalah, (2) jelaskan penyebab,
(3) beri perbaikan minimal, (4) beri 2 kasus uji.
Batasan: jangan menulis ulang seluruh program.
```

## F. Meta-prompt

```text
Prompt saya: "[prompt asli]".
Tugas: perbaiki prompt ini, jangan menjawab pertanyaannya.
Tambahkan: audiens, konteks, format, batasan, dan cara mengecek hasil.
Tampilkan prompt baru dalam satu blok.
```

## Checklist sebelum mengirim prompt

- [ ] Tugasnya satu dan jelas.
- [ ] Audiens dan tingkat pemahaman disebut.
- [ ] Konteks atau sumber diberikan.
- [ ] Format keluaran ditentukan.
- [ ] Ada batasan (panjang, bahasa, larangan menambah fakta).
- [ ] Ada cara pemeriksaan (langkah kunci, rubrik, atau dua cara).
- [ ] Tidak ada data pribadi atau dokumen rahasia.
- [ ] Saya tahu bagian mana yang harus saya verifikasi sendiri.
