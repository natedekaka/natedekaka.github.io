---
title: "AI untuk Membuat Infografis & Presentasi"
date: 2026-12-23
publishedAt: "2026-12-23T09:27:05Z"
description: "Panduan lengkap memakai AI untuk membuat infografis dan presentasi: alur kerja, prompt siap pakai, memilih chart, prinsip desain, verifikasi, etika, dan latihan."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "infografis", "presentasi"]
tags: ["ai", "infografis", "presentasi", "desain-visual", "informatika-sma"]
sumber:
  - nama: "Google Workspace - Slides"
    url: "https://workspace.google.com/products/slides/"
    catatan: "halaman resmi produk; akses 2026-12-23"
  - nama: "Napkin AI"
    url: "https://www.napkin.ai/"
    catatan: "halaman resmi produk; akses 2026-12-23"
  - nama: "Financial Times - Visual Vocabulary (chart-doctor)"
    url: "https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary"
    catatan: "panduan memilih jenis chart; akses 2026-12-23"
  - nama: "W3C - How to Meet WCAG 2.2"
    url: "https://www.w3.org/WAI/WCAG22/quickref/"
    catatan: "panduan aksesibilitas web; akses 2026-12-23"
  - nama: "OpenAI - Prompt engineering"
    url: "https://platform.openai.com/docs/guides/prompt-engineering"
    catatan: "panduan penulisan prompt; akses 2026-12-23"
image: "/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/cover.svg"
draft: false
---

AI sekarang bisa membuat 20 slide dalam satu menit. Tetapi slide yang banyak belum tentu dipahami. Infografis yang cantik belum tentu jujur. Dan gambar yang meyakinkan belum tentu berasal dari data yang benar.

Masalahnya biasanya bukan di alat, tetapi di urutan berpikir. Kebanyakan orang memulai dari "buatkan slide tentang topik X", lalu menerima hasil yang rapi tetapi kosong. Yang lebih baik: mulai dari **pesan**, kumpulkan **data**, baru pilih **visual**.

Artikel ini memandu alur itu langkah demi langkah, dengan prompt siap pakai, prinsip desain, cara memilih chart, checklist verifikasi, dan latihan. Cocok untuk siswa yang menyusun presentasi tugas maupun guru yang membuat bahan ajar.

## Tujuan belajar

Setelah membaca artikel ini, kamu diharapkan dapat:

- Menjelaskan peran AI di setiap tahap: riset, struktur, visual, dan revisi.
- Memilih jenis visual yang sesuai dengan data (bukan sekadar yang terlihat bagus).
- Menyusun prompt untuk outline, isi slide, kritik desain, dan alt text.
- Menerapkan prinsip desain dan aksesibilitas yang tetap relevan di era AI.
- Memverifikasi angka, kutipan, dan sumber sebelum presentasi dipakai.
- Menjelaskan etika atribusi dan batas penggunaan AI untuk karya visual.
- Membuat satu infografis atau presentasi pendek dari teks mentah.

## Konsep inti

### 1. Apa yang bisa dan tidak bisa dilakukan AI

| Tugas | AI bisa membantu | Manusia tetap harus |
|---|---|---|
| Merangkum sumber | Cepat, dalam banyak gaya | Memeriksa kutipan dan konteks |
| Membuat outline | Cepat menghasilkan struktur | Memilih satu pesan utama |
| Menulis draf slide | Banyak variasi kalimat | Memastikan akurasi dan nada |
| Menyarankan chart | Memberi beberapa opsi | Memeriksa data dan skala |
| Membuat gambar | Variasi visual cepat | Memeriksa hak, etika, dan relevansi |
| Menata layout | Template dan saran | Menjaga hierarki dan konteks |
| Menulis speaker notes | Draf awal | Latihan menyampaikan |
| Mengecek desain | Kritik awal | Keputusan akhir |

Pegangan utamanya: **AI mempercepat produksi, manusia bertanggung jawab pada isi.**

![Ilustrasi: teks mentah diubah AI menjadi slide dan infografis yang tertata, dengan manusia memeriksa hasilnya](/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/cover.svg)

### 2. Tiga lapis: pesan → data → visual

Urutan ini menentukan apakah presentasimu komunikatif atau hanya dekoratif.

1. **Pesan**: satu hal apa yang harus diingat audiens setelah slide ini?
2. **Data**: angka dari mana, periode apa, satuan apa, dan apa konteksnya?
3. **Visual**: bentuk apa yang paling mudah memahami data itu?

Jika kamu memulai dari visual, hasilnya sering kali indah tetapi tidak menjawab pertanyaan. Jika kamu memulai dari pesan, AI bisa membantumu mencari visual yang tepat.

Contoh:

- Topik: "sampah di sekolah".
- Pesan: "Sebagian besar sampah kantin kita organik."
- Data: berat per jenis sampah per minggu.
- Visual: stacked bar atau bar berurutan, bukan foto tempat sampah yang penuh.

### 3. Prinsip desain yang tidak berubah

AI bisa membuat slide dalam hitungan detik, tetapi prinsip berikut tetap harus dijaga:

- **Satu slide, satu pesan.** Judul sebaiknya berupa kesimpulan, bukan topik. "Sampah organik mendominasi" lebih baik daripada "Sampah".
- **Hierarki jelas.** Mana yang harus dibaca pertama, kedua, ketiga?
- **Kontras cukup.** Teks harus mudah dibaca di proyektor dan di HP. WCAG 2.2 memuat kriteria kontras dan alternatif teks untuk non-teks.
- **Jangan andalkan warna saja.** Beri label, pola, atau teks. Sebagian orang tidak bisa membedakan warna tertentu.
- **Ruang kosong itu bagian dari desain.** Slide yang penuh justru melelahkan.
- **Label langsung.** Tulis nilai di dekat batang garis, bukan legenda yang berjauhan.
- **Sumber di tempatnya.** Cantumkan sumber data di slide atau catatan.
- **Alt text untuk gambar.** Berguna untuk pembaca layar dan konteks.

![Perbandingan: slide penuh teks tanpa hierarki dengan slide yang punya satu pesan, satu chart berlabel, dan sumber data](/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/sebelum-sesudah.svg)

### 4. Memilih visual sesuai data

Panduan FT Visual Vocabulary mengelompokkan chart berdasarkan tujuan. Versi ringkasnya:

| Tujuan | Pertanyaan | Visual yang cocok |
|---|---|---|
| **Perbandingan** | Mana yang lebih besar? | Bar atau column |
| **Perubahan waktu** | Naik atau turun? | Line atau column time series |
| **Proporsi** | Bagian dari total? | Stacked bar; pie hanya untuk sedikit kategori |
| **Hubungan** | Apakah dua hal berkaitan? | Scatterplot |
| **Distribusi** | Bagaimana sebaran nilainya? | Histogram atau boxplot |
| **Peringkat** | Siapa paling tinggi? | Ordered bar |
| **Proses** | Apa urutan langkahnya? | Flowchart |
| **Hierarki** | Bagaimana strukturnya? | Tree atau mind map |
| **Lokasi** | Di mana kejadiannya? | Map, hanya jika lokasi memang penting |

Aturan sederhana: **jangan memakai pie untuk 10 kategori, jangan memakai line untuk kategori yang tidak berurutan, dan jangan memakai map hanya karena datanya punya nama daerah.**

![Diagram pemilih visual: perbandingan memakai bar, tren memakai line, proporsi memakai stacked bar, hubungan memakai scatter, distribusi memakai histogram, proses memakai flowchart](/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/pilih-visual.svg)

### 5. Alur kerja lima langkah

1. **Tetapkan pesan dan audiens.** Siapa yang menonton, berapa lama, dan apa yang harus mereka ingat?
2. **Kumpulkan bahan dan verifikasi.** Simpan sumber asli, angka, tanggal akses.
3. **Susun struktur dengan AI.** Minta outline, bukan langsung slide jadi.
4. **Pilih visual dan tata letak.** Mulai dari tabel data, pilih chart, baru hias.
5. **Uji dan revisi.** Minta orang lain melihat: apa yang pertama mereka pahami?

![Diagram lima langkah: tetapkan pesan, kumpulkan bahan, susun struktur dengan AI, pilih visual, uji dan revisi](/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/alur-kerja.svg)

### 6. Prompt yang berguna

**A. Outline presentasi**

```text
Tugas: buat outline presentasi 5 slide tentang [topik].
Konteks: audiens siswa kelas [X/XI/XII]; durasi 7 menit;
          sumber utama: [tempel teks atau daftar sumber].
Format: setiap slide berisi judul berupa kesimpulan,
        3 poin pendek, dan 1 saran visual.
Batasan: gunakan hanya sumber yang saya beri; tandai bagian
          yang tidak ada di sumber.
```

**B. Menulis isi slide**

```text
Tugas: ubah outline slide berikut menjadi teks slide yang ringkas.
Konteks: dipresentasikan di kelas, dibaca dari proyektor.
Format: maksimal 25 kata per slide; judul + 3 poin.
Batasan: jangan menambah angka atau klaim baru.
[tempel outline]
```

**C. Meminta kritik desain**

```text
Tugas: kritik slide berikut sebagai desainer presentasi.
Konteks: audiens siswa; proyektor; waktu 1 menit per slide.
Format: (1) pesan yang tertangkap, (2) 3 masalah hierarki/
        kontras/kepadatan, (3) satu perbaikan konkret.
Batasan: jangan menilai isi faktual; fokus pada kejelasan visual.
[tempel deskripsi atau teks slide]
```

**D. Memilih chart**

```text
Tugas: sarankan 2 jenis chart untuk data ini.
Konteks: [jelaskan audiens dan keputusan yang ingin diambil].
Format: tabel (chart | cocok untuk | kelemahan).
Batasan: sebutkan sumbu, satuan, dan jumlah kategori.
[tempel data atau tabel]
```

**E. Alt text**

```text
Tugas: tulis alt text untuk infografis berikut.
Konteks: pembaca layar; alt text harus menyampaikan inti data.
Format: maksimal 2 kalimat; sebutkan angka penting.
Batasan: jangan menulis "gambar infografis"; jelaskan isinya.
[tempel deskripsi visual atau data]
```

### 7. Studi kasus mini: dari teks ke tiga slide

*Data di bawah adalah contoh fiktif untuk latihan. Jangan tampilkan sebagai data nyata.*

Teks mentah:

> Sampah kantin sekolah minggu lalu: 120 kg organik, 80 kg anorganik, dan 20 kg kertas. Sebagian besar sampah bisa dikompos. Tempat sampah pemilah belum cukup, dan siswa masih mencampur sampah.

Langkah 1, pesan: "Sebagian besar sampah kantin kita organik, tetapi pemilahan belum berjalan."

Langkah 2, verifikasi: angka dari mana? timbang sendiri atau laporan petugas? Siapa yang mencatat? Tanggal berapa?

Langkah 3, struktur:

| Slide | Judul (assertion) | Isi | Visual |
|---|---|---|---|
| 1 | 220 kg sampah dalam satu minggu | Total dan tiga kategori | Stacked bar |
| 2 | 55% bisa dikompos | 120 kg organik dari 220 kg | Bar berurutan + label |
| 3 | Pemilahan belum berjalan | 2 alasan + 1 usulan | Flowchart sederhana / foto berlabel |

Langkah 4, kritik: apakah slide 2 benar-benar 55%? 120/220 = 54,5%, jadi tulis 54,5% atau bulatkan dengan jujur (sekitar 55%). Angka kecil pun harus konsisten.

Langkah 5, revisi: minta orang lain menutup slide dan menyebutkan pesannya. Jika mereka menyebut "sampah" tetapi bukan "organik", judul atau visualmu belum bekerja.

### 8. Alat dan peran masing-masing

| Alat | Kegunaan | Batas |
|---|---|---|
| **Google Slides + Gemini** | Meringkas isi, membuat slide dari perintah/Drive, membuat gambar | Hasil harus diperiksa; tidak semua fitur ada di akun gratis |
| **Napkin AI** | Mengubah teks menjadi diagram, flowchart, mind map, infografis, chart; ekspor PPT/PNG/PDF/SVG | Data dan angka tetap harus kamu periksa |
| **PowerPoint + Copilot** | Membuat atau merapikan deck di alur Microsoft | Fitur tergantung langganan |
| **Canva Magic Design** | Template dan variasi desain cepat | Bisa mengarah ke template generik; jaga orisinalitas |
| **Gamma** | Membuat deck dari prompt | Cek setiap klaim dan hak gambar |
| **Mermaid / Excalidraw** | Diagram yang kamu kontrol sendiri | Butuh sedikit keterampilan menulis diagram |

Catatan: fitur tiap alat cepat berubah. Cek dokumentasi resmi sebelum dipakai untuk tugas penting.

Google Slides menyediakan Gemini untuk meringkas isi, membuat slide dari perintah dan konten Drive, serta membuat gambar. Napkin AI mengubah teks menjadi visual seperti flowchart, mind map, infografis, dan chart, lalu mengekspornya ke PPT, PNG, PDF, atau SVG.

<video controls muted loop playsinline preload="metadata" poster="/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/gemini-slides.webp" style="width:100%; max-width:720px; display:block; border-radius:12px; margin:0 auto;">
  <source src="/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/gemini-slides-demo.mp4" type="video/mp4">
  Browser kamu tidak mendukung pemutar video HTML5. <a href="/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/gemini-slides-demo.mp4">Unduh video demo</a>.
</video>

*Video demo: Gemini di Google Slides membuat slide dari perintah. Sumber: [Google Workspace - Slides](https://workspace.google.com/products/slides/) · diakses 2026-12-23 · hak cipta Google · kutipan pendek untuk ulasan edukatif.*

![Tangkapan layar: Gemini membuat gambar di Google Slides, sementara kolaborator memberi komentar pada slide](/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/gemini-slides.webp)

*Tangkapan layar: [Google Workspace - Slides](https://workspace.google.com/products/slides/) · diakses 2026-12-23 · hak cipta Google · kutipan pendek untuk ulasan edukatif.*

![Tangkapan layar: visual funnel buatan Napkin AI ditempatkan sebagai infografis di slide presentasi](/images/artikel/ai-untuk-membuat-infografis-dan-presentasi/napkin-presentasi.webp)

*Tangkapan layar: [Napkin AI](https://www.napkin.ai/) · diakses 2026-12-23 · hak cipta Napkin AI · kutipan pendek untuk ulasan edukatif.*

[Introducing Napkin Slides – Make Presentations You're Proud Of](https://www.youtube.com/watch?v=RXtgY0fQ-4o)

*Video: Napkin AI via YouTube, 1:37. Diakses 2026-12-23.*

### 9. Verifikasi sebelum presentasi dipakai

- [ ] Setiap angka bisa ditelusuri ke sumbernya.
- [ ] Satuan, periode, dan jumlah sampel jelas.
- [ ] Kutipan ditulis persis, bukan parafrase yang diberi tanda kutip.
- [ ] Sumbu chart tidak dimulai dari angka yang menyesatkan tanpa alasan.
- [ ] Jumlah kategori tidak berlebihan.
- [ ] Gambar AI tidak dipakai sebagai "bukti" peristiwa.
- [ ] Sumber data tercantum di slide.
- [ ] Alt text tersedia untuk gambar penting.
- [ ] Kontras teks cukup.
- [ ] Kamu bisa menjelaskan setiap slide tanpa membaca naskah.

### 10. Etika dan atribusi

- Jangan mengklaim gambar AI sebagai buatan manusia lain, dan jangan menyembunyikan penggunaan AI jika itu relevan.
- Jangan memakai wajah, suara, atau karya orang lain tanpa izin.
- Jangan membuat infografis yang memakai angka benar tetapi konteks menyesatkan.
- Jangan mengunggah data pribadi siswa ke alat AI.
- Hormati lisensi template, ikon, dan gambar.
- Simpan versi asli dan catatan perubahan agar prosesmu bisa dipertanggungjawabkan.

### 11. Untuk siswa dan guru

**Siswa** bisa memakai AI untuk:

- Mengubah teks bacaan menjadi outline presentasi.
- Minta kritik atas slide sebelum dipresentasikan.
- Menyarankan chart dari data praktikum.
- Menulis alt text dan speaker notes.

**Guru** bisa memakai AI untuk:

- Membuat variasi slide materi dengan tingkat kesulitan berbeda.
- Menyusun infografis ringkas dari modul panjang.
- Membuat rubrik presentasi awal.
- Menyiapkan gambar diagram.

Batas yang sebaiknya dipegang: AI boleh membantu proses, tetapi karya yang dikumpulkan tetap harus kamu pahami, verifikasi, dan pertanggungjawabkan.

## Latihan singkat

### Latihan 1: Audit satu slide

Ambil satu slide yang pernah kamu buat, lalu jawab:

1. Apa satu pesan slide ini?
2. Apa yang pertama dibaca mata?
3. Apakah ada elemen yang tidak perlu?
4. Apakah chart-nya cocok dengan datanya?
5. Apakah sumber dan satuan jelas?

### Latihan 2: 200 kata menjadi 3 slide

Ringkas satu teks 200 kata menjadi tiga slide dengan judul berupa kesimpulan. Setiap slide maksimal 25 kata dan satu visual.

### Latihan 3: Pilih chart

Tentukan chart yang paling tepat:

1. Nilai ulangan lima kelas berbeda.
2. Perkembangan jumlah kunjungan perpustakaan selama 12 bulan.
3. Bagian anggaran: gaji, listrik, alat, lain-lain.
4. Hubungan jam belajar dan skor ujian.
5. Urutan proses pengolahan sampah.

<details>
<summary>Kunci</summary>

1. Bar (perbandingan antar kategori).
2. Line (perubahan waktu).
3. Stacked bar atau pie hanya jika kategorinya sedikit (4 masih bisa).
4. Scatterplot (hubungan dua variabel numerik).
5. Flowchart (proses).

</details>

### Latihan 4: Minta dikritik, bukan dibuatkan

Pakai prompt:

```text
Tugas: kritik slide saya, jangan buat ulang.
Konteks: audiens siswa; proyektor; 1 menit per slide.
Format: (1) pesan yang tertangkap, (2) 3 masalah,
        (3) 1 perbaikan konkret per masalah.
Batasan: fokus pada hierarki, kontras, dan kepadatan.
[tempel teks slide atau deskripsi visual]
```

Setelah mendapat kritik, perbaiki sendiri. Bandingkan hasilnya dengan versi awal.

## Miskonsepsi umum

| Miskonsepsi | Kenyataannya |
|---|---|
| "AI bisa membuat presentasi yang benar tanpa saya" | AI mempercepat draf; akurasi dan pesan tetap tanggung jawabmu |
| "Semakin banyak slide, semakin lengkap" | Audiens mengingat pesan, bukan jumlah halaman |
| "Infografis harus penuh ikon dan warna" | Kejelasan lebih penting daripada hiasan |
| "Chart apa pun bisa, yang penting ada angka" | Jenis chart menentukan apakah pola terlihat atau tersembunyi |
| "Kalau AI yang membuat, tidak perlu sumber" | Justru sebaliknya: sumber harus lebih teliti |
| "Data valid, jadi visual pasti jujur" | Skala, warna, dan potongan sumbu bisa menyesatkan |
| "Alt text cukup ditulis 'gambar'" | Alt text harus menyampaikan isi dan fungsi gambar |

## Ringkasan

- Mulai dari pesan, lalu data, baru visual. Jangan mulai dari "buatkan slide".
- AI membantu merangkum, menyusun outline, memilih visual, membuat variasi, dan mengkritik.
- Manusia tetap memutuskan akurasi, konteks, etika, dan penyampaian.
- Pilih chart sesuai tujuan: perbandingan, tren, proporsi, hubungan, distribusi, proses.
- Satu slide satu pesan; hierarki, kontras, label langsung, dan sumber lebih penting daripada dekorasi.
- Verifikasi angka dan kutipan; beri atribusi; lindungi data pribadi.
- Uji ke pembaca lain: jika mereka tidak menangkap pesanmu, visualnya belum berhasil.

## Referensi

- Google Workspace. *Slides*. https://workspace.google.com/products/slides/ (akses 2026-12-23).
- Napkin AI. https://www.napkin.ai/ (akses 2026-12-23).
- Financial Times Visual Journalism Team. *Visual Vocabulary*. https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary (akses 2026-12-23).
- W3C. *How to Meet WCAG 2.2*. https://www.w3.org/WAI/WCAG22/quickref/ (akses 2026-12-23).
- OpenAI. *Prompt engineering*. https://platform.openai.com/docs/guides/prompt-engineering (akses 2026-12-23).
