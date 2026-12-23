---
title: "Membuat Classifier Sederhana dengan Teachable Machine (Praktik Kelas)"
date: 2026-12-22
publishedAt: "2026-12-22T13:17:50Z"
description: "Tutorial langkah demi langkah membuat classifier gambar, suara, atau pose dengan Teachable Machine, plus ide proyek, lembar kerja, rubrik, dan tips untuk kelas X–XI."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "machine-learning", "literasi-ai", "teachable-machine"]
tags: ["ai", "machine-learning", "teachable-machine", "kelas-x", "kelas-xi", "informatika-sma", "literasi-digital"]
sumber:
  - nama: "Teachable Machine - GitHub README (Google Creative Lab)"
    url: "https://github.com/googlecreativelab/teachablemachine-community"
    catatan: "dokumentasi resmi proyek; akses 2026-12-22"
  - nama: "Experiments with Google - Teachable Machine"
    url: "https://experiments.withgoogle.com/teachable-machine"
    catatan: "halaman resmi eksperimen; akses 2026-12-22"
  - nama: "TensorFlow.js"
    url: "https://www.tensorflow.org/js"
    catatan: "dokumentasi resmi; akses 2026-12-22"
  - nama: "Google - Machine Learning Crash Course"
    url: "https://developers.google.com/machine-learning/crash-course"
    catatan: "kursus resmi dasar machine learning; akses 2026-12-22"
image: "/images/artikel/membuat-classifier-teachable-machine/cover.svg"
draft: false
---

Kamu bisa melatih model untuk mengenali sampah organik vs anorganik, membaca gerakan tangan, atau membedakan suara tepuk dan bel — tanpa menulis satu baris kode machine learning. Dalam satu sesi praktik, siswa sudah bisa punya model yang berjalan dan bisa diuji.

Alatnya: **Teachable Machine**, alat web gratis dari Google Creative Lab untuk melatih model gambar, suara, dan pose langsung di browser. Di baliknya ada TensorFlow.js, library machine learning untuk JavaScript.

Tetapi hasil yang bagus bukan soal "klik tombol Train". Kuncinya ada di kualitas data, cara menguji, dan kemampuan menjelaskan mengapa model bisa salah. Artikel ini memandu langkah demi langkah, lengkap dengan ide proyek, lembar kerja, rubrik, dan tips untuk kelas X–XI.

![Ilustrasi: antarmuka Teachable Machine dengan kamera menangkap apel dan botol, panel kelas organik, anorganik, lainnya, serta tombol latih dan ekspor](/images/artikel/membuat-classifier-teachable-machine/cover.svg)

## Tujuan belajar

Setelah praktik ini, siswa diharapkan dapat:

- Menjelaskan apa itu classifier dan komponennya: kelas, contoh, label, skor.
- Melatih model gambar, suara, atau pose dengan Teachable Machine.
- Menguji model dengan contoh baru yang belum pernah dilihat model.
- Menjelaskan mengapa kualitas dan variasi data menentukan hasil.
- Merancang dan mempresentasikan proyek klasifikasi kecil.
- Memakai AI secara aman, jujur, dan etis.

## Konsep inti

### 1. Apa itu classifier?

**Classifier** adalah model yang memilih satu kategori dari beberapa pilihan. Input-nya bisa gambar, suara, atau pose; output-nya label dan skor keyakinan.

Contoh:

- Email: spam atau bukan spam.
- Foto: masker atau tanpa masker.
- Pose: batu, gunting, atau kertas.
- Suara: tepuk, bel, atau diam.

Classifier tidak "tahu" arti sampah atau gunting. Ia belajar dari contoh yang diberi label, lalu mencari pola yang membedakan kelas-kelas itu.

### 2. Teachable Machine itu apa?

Menurut dokumentasi proyeknya, Teachable Machine adalah alat berbasis web yang membuat pembuatan model machine learning menjadi cepat dan mudah untuk semua orang. Kamu melatih komputer mengenali gambar, suara, dan pose tanpa menulis kode ML. Model yang dibuat bisa dipakai di proyek, situs, atau aplikasi sendiri.

Catatan penting: ini eksperimen Google Creative Lab, bukan produk resmi Google. Fitur dan tampilannya bisa berubah. Karena itu, artikel ini memberi prinsip yang tetap berlaku, bukan hafalan tombol.

<video controls muted loop playsinline preload="metadata" poster="/images/artikel/membuat-classifier-teachable-machine/demo-gather.webp" style="width:100%; max-width:720px; display:block; border-radius:12px; margin:0 auto;">
  <source src="/images/artikel/membuat-classifier-teachable-machine/demo-teachable-machine.mp4" type="video/mp4">
  Browser kamu tidak mendukung pemutar video HTML5. <a href="/images/artikel/membuat-classifier-teachable-machine/demo-teachable-machine.mp4">Unduh video demo</a>.
</video>

*Video demo: antarmuka Teachable Machine, dikonversi dari animasi resmi di repo [Teachable Machine Community](https://github.com/googlecreativelab/teachablemachine-community). Sumber: Google Creative Lab · lisensi repo: Apache-2.0 · diakses 2026-12-22.*

### 3. Tiga jenis proyek

| Jenis | Input | Cocok untuk | Catatan praktik |
|---|---|---|---|
| **Image** | Kamera atau file gambar | Benda, sampah, daun, buah | Latar dan cahaya harus bervariasi |
| **Audio** | Mikrofon atau file suara | Tepuk, bel, kata, alat musik | Rekam di lingkungan yang cukup tenang |
| **Pose** | Kamera | Gerakan tangan, postur, olahraga | Satu orang, jarak kamera stabil |

Pilih jenis yang paling sesuai dengan pertanyaan, bukan yang paling canggih.

### 4. Kosakata praktik

| Istilah | Arti sederhana |
|---|---|
| **Kelas (class)** | Kategori yang ingin dibedakan, mis. "organik" |
| **Sampel** | Satu contoh yang diunggah atau direkam |
| **Label** | Nama kelas untuk sebuah contoh |
| **Training** | Proses model belajar dari contoh |
| **Testing** | Menguji model dengan contoh baru |
| **Confidence** | Skor keyakinan model, bukan jaminan benar |
| **Bias data** | Contoh yang tidak mewakili kenyataan |
| **Overfitting** | Model hafal contoh latihan tetapi gagal di data baru |

### 5. Kenapa kualitas data lebih penting daripada jumlah data

Menambah 100 foto yang sama persis tidak banyak menolong. Yang menolong adalah **variasi**:

- Objek berbeda dalam kelas yang sama.
- Latar berbeda.
- Jarak, sudut, dan pencahayaan berbeda.
- Tangan atau orang yang berbeda.

Jika semua foto "masker" diambil di satu ruangan, model bisa saja belajar mengenali ruangan itu, bukan masker. Jika kelas "bukan sampah" tidak pernah ada, model akan memaksa setiap benda masuk ke salah satu kelas.

Aturan praktis:

- Mulai dari 30–50 contoh per kelas untuk demo; 100+ jika ingin lebih stabil.
- Jumlah contoh antar kelas sebaiknya tidak terlalu jauh berbeda.
- Sertakan kelas "lainnya" atau "tidak ada" untuk hal yang bukan objek.
- Simpan **10–20 contoh uji di luar Teachable Machine** (jangan diunggah) untuk menguji kejujuran model nanti.

![Perbandingan: data jelek memakai latar dan sudut sama sehingga model menghafal latar; data bagus bervariasi, seimbang, dan punya kelas lainnya](/images/artikel/membuat-classifier-teachable-machine/data-bagus-vs-jelek.svg)

### 6. Alur praktik

1. **Tetapkan pertanyaan**: apa yang mau dibedakan?
2. **Kumpulkan data**: variasi, seimbang, berlabel benar.
3. **Latih**: klik Train dan amati.
4. **Uji**: contoh baru, kondisi sulit.
5. **Perbaiki atau ekspor**: tambah data, lalu pakai.

![Diagram lima langkah praktik 60 menit: pertanyaan, data, latih, uji, perbaiki dan ekspor](/images/artikel/membuat-classifier-teachable-machine/alur-praktik.svg)

## Praktik: tutorial langkah demi langkah

> Nama tombol bisa sedikit berubah seiring pembaruan. Cari fungsi yang sama jika tampilannya berbeda.

[Teachable Machine 2.0: Making AI easier for everyone](https://www.youtube.com/watch?v=T2qQGqZxkD0)

*Video pengantar resmi: Google via YouTube, 2:09 (bahasa Inggris). Diakses 2026-12-22. Tampilan di video bisa berbeda dari versi saat ini.*

### Persiapan

- Laptop/Chromebook + kamera dan mikrofon (atau file gambar/suara yang sudah ada).
- Browser modern terbaru.
- Koneksi internet untuk membuka alat.
- Objek 3–5 jenis, beberapa latar, dan cahaya yang cukup.
- Izin orang tua/sekolah jika merekam siswa. Sebaiknya rekam **objek atau tangan**, bukan wajah.
- Lembar kerja (ada di bawah) dan pembagian kelompok 3–4 orang.

### Langkah 1: Buka Teachable Machine

Buka `https://teachablemachine.withgoogle.com/`, lalu pilih **Get Started**.

### Langkah 2: Pilih jenis proyek

Pilih **Image Project**, **Audio Project**, atau **Pose Project** sesuai tujuan. Untuk kelas yang baru pertama kali, **Image Project** paling mudah.

Jika muncul pilihan jenis model gambar, pilih yang standar terlebih dahulu. Eksperimen dengan opsi lain bisa dilakukan setelah model pertama berhasil.

### Langkah 3: Tentukan kelas

Ganti nama **Class 1**, **Class 2**, dan seterusnya. Contoh untuk proyek sampah:

- `organik`
- `anorganik`
- `lainnya`

Aturan nama kelas:

- Spesifik dan saling eksklusif.
- Jangan memakai "bukan X" sebagai satu-satunya pembeda.
- Maksimal 3–4 kelas untuk praktik pertama.

### Langkah 4: Kumpulkan sampel

Gunakan **Webcam** untuk merekam langsung atau **Upload** untuk mengunggah file.

Untuk setiap kelas:

- Rekam 5–10 detik sambil memutar objek, mengubah jarak, dan mengganti latar.
- Ulangi di beberapa kondisi cahaya.
- Pastikan objek yang sama muncul dengan variasi yang cukup.

Hindari:

- Semua sampel dari satu latar.
- Satu kelas jauh lebih sedikit dari kelas lain.
- Merekam teman tanpa izin.
- Mengunggah foto pribadi atau dokumen rahasia.

![Cuplikan antarmuka Teachable Machine: panel sampel gambar dua kelas, tombol Hold to Record, serta panel Training dan Preview](/images/artikel/membuat-classifier-teachable-machine/demo-gather.webp)

*Cuplikan demo resmi: langkah 1, mengumpulkan sampel gambar. Sumber: [Teachable Machine Community](https://github.com/googlecreativelab/teachablemachine-community), Google Creative Lab · lisensi repo: Apache-2.0 · diakses 2026-12-22.*

### Langkah 5: Latih model

Klik **Train Model**. Tunggu sampai selesai dan jangan mengganti tab. Jika ada error, periksa apakah setiap kelas punya cukup sampel.

![Cuplikan antarmuka Teachable Machine saat model dilatih: tombol Training berjalan dengan progres, dua kelas berisi puluhan sampel gambar](/images/artikel/membuat-classifier-teachable-machine/demo-train.webp)

*Cuplikan demo resmi: langkah 2, melatih model. Sumber: [Teachable Machine Community](https://github.com/googlecreativelab/teachablemachine-community), Google Creative Lab · lisensi repo: Apache-2.0 · diakses 2026-12-22.*

### Langkah 6: Uji di preview

Ini bagian yang paling sering dilewatkan. Uji dengan objek baru, bukan yang tadi dipakai melatih.

Catat dalam tabel:

| Objek uji | Kelas sebenarnya | Prediksi model | Skor | Benar? |
|---|---|---|---|---|
|  |  |  |  |  |

Uji juga kondisi sulit: cahaya redup, jarak jauh, latar baru, objek yang mirip.

### Langkah 7: Perbaiki

Jika model salah:

- Tambah variasi untuk kelas yang sering salah.
- Kurangi kelas yang terlalu mirip.
- Tambahkan kelas "lainnya".
- Jangan hanya menambah contoh yang sama berulang-ulang.

Ulangi latih dan uji. Satu perbaikan yang terarah lebih berguna daripada sepuluh sampel acak.

### Langkah 8: Ekspor model

Klik **Export Model**. Pilih **TensorFlow.js**, lalu ikuti petunjuk untuk mengunggah dan mendapatkan tautan model. Simpan tautannya di lembar kerja.

Untuk pemakaian lanjutan, model bisa diunduh dan dijalankan sendiri dengan TensorFlow.js. Untuk praktik kelas, tautan dibagikan agar bisa diuji teman.

![Cuplikan antarmuka Teachable Machine setelah model terlatih: panel Preview dengan kamera dan skor keluaran, serta tombol Export Model](/images/artikel/membuat-classifier-teachable-machine/demo-export.webp)

*Cuplikan demo resmi: langkah 3, pratinjau dan ekspor model. Sumber: [Teachable Machine Community](https://github.com/googlecreativelab/teachablemachine-community), Google Creative Lab · lisensi repo: Apache-2.0 · diakses 2026-12-22.*

### Langkah 9 (opsional): Pakai di halaman web

Snippet dari panel ekspor bisa ditempel ke file HTML sederhana. Ini cocok untuk guru yang ingin menunjukkan bahwa model bisa dipakai di luar Teachable Machine.

### Langkah 10: Presentasi 1 menit

Setiap kelompok menyampaikan:

1. Pertanyaan yang mau dijawab.
2. Kelas dan jumlah data.
3. Hasil uji: berapa benar, berapa salah.
4. Kesalahan paling sering dan perbaikannya.
5. Satu pertanyaan etika yang muncul.

### Jika tidak ada kamera

Gunakan **Upload** dengan kumpulan gambar yang sudah disiapkan guru (misalnya kartu bergambar buah, daun, atau sampah). Untuk audio, gunakan file suara yang direkam dengan HP. Untuk pose, gunakan satu video pendek yang diputar ulang. Praktik tetap bisa berjalan tanpa webcam.

## Ide proyek

### 10 ide cepat

| Proyek | Jenis | Level | Pertanyaan kritis |
|---|---|---|---|
| Pemilah sampah | Image | Pemula | Apakah model membedakan benda atau latar belakang? |
| Batu-gunting-kertas | Pose | Pemula | Apakah tangan kiri dan kanan dikenali sama? |
| Detektor tepuk vs bel | Audio | Pemula | Seberapa jauh mikrofon bisa mendengar? |
| Pengenal daun | Image | Menengah | Apakah kelasnya cukup jelas tanpa nama ilmiah? |
| Buah matang vs mentah | Image | Menengah | Apakah warna cahaya memengaruhi hasil? |
| Sinyal kelas: fokus vs ramai | Audio | Menengah | Apakah ini nyaman bagi semua siswa? |
| Postur duduk | Pose | Menengah | Apakah kamera merekam wajah? Bisakah tanpa wajah? |
| Isyarat tangan untuk volume | Pose | Menengah | Apakah model adil untuk berbagai orang? |
| Detektor halaman buku | Image | Pemula | Apakah cukup membaca teks, bukan mengingat meja? |
| Alat musik virtual | Audio | Menengah | Apakah suara latar mengganggu? |

![Enam kartu ide proyek: pemilah sampah, batu-gunting-kertas, sinyal kelas, pengenal daun, buah matang, dan postur duduk](/images/artikel/membuat-classifier-teachable-machine/ide-proyek.svg)

### Resep proyek A: Pemilah sampah

- **Pertanyaan**: bisakah model membedakan sampah organik, anorganik, dan bukan sampah?
- **Kelas**: `organik`, `anorganik`, `lainnya`.
- **Data**: 60 contoh per kelas, latar meja/kantin/tempat sampah berbeda.
- **Uji**: benda baru, plastik bening, kertas basah, latar gelap.
- **Pengembangan**: hubungkan ke aplikasi web sederhana yang memberi saran tempat sampah.
- **Etika**: jangan jadikan model sebagai satu-satunya penentu; jelaskan keterbatasannya.

### Resep proyek B: Batu-gunting-kertas

- **Pertanyaan**: bisakah model mengenali tiga gerakan tangan dan "tidak ada tangan"?
- **Kelas**: `batu`, `gunting`, `kertas`, `tidak-ada`.
- **Data**: 50 contoh per kelas, dua orang berbeda, jarak 1–2 meter, latar berbeda.
- **Uji**: tangan kiri, lengan baju panjang, cahaya redup.
- **Pengembangan**: buat aturan skor di halaman HTML; model hanya menjadi input.
- **Etika**: permainan ini harus adil untuk semua warna kulit dan ukuran tangan. Uji dan catat biasnya.

### Resep proyek C: Sinyal kelas dengan suara

- **Pertanyaan**: bisakah model membedakan tepuk, bel, dan suara kelas biasa?
- **Kelas**: `tepuk`, `bel`, `suara-kelas`.
- **Data**: rekam di ruang yang sama pada kondisi ramai dan tenang.
- **Uji**: ruangan lain, jumlah siswa berbeda.
- **Pengembangan**: tampilkan sinyal visual, bukan suara koreksi yang mempermalukan.
- **Etika**: jangan merekam percakapan; rekam hanya potongan pendek dan hapus setelah praktik.

## Lembar kerja praktik

```text
LEMBAR KERJA TEACHABLE MACHINE
Nama: ____________________  Kelompok: ____________________
Kelas: ____________________  Tanggal: ____________________

1. PERTANYAAN
   Apa yang ingin dibedakan?

2. KELAS
   - ____________________  jumlah sampel: ____
   - ____________________  jumlah sampel: ____
   - ____________________  jumlah sampel: ____

3. DATA UJI DI LUAR TM (10–20 contoh)
   - Kondisi khusus yang diuji: _____________________________

4. HASIL UJI
   Benar: ____   Salah: ____
   Kesalahan paling sering: ________________________________

5. PERBAIKAN
   Apa yang diubah? _______________________________________
   Hasil setelah perbaikan: _______________________________

6. ETIKA
   Apakah ada orang di kamera? Apakah ada izin? ______________
   Data apa yang tidak boleh direkam? ______________________

7. KESIMPULAN
   Model ini bisa dipakai untuk ______________________________
   Tetapi belum bisa dipakai untuk __________________________
```

## Rubrik penilaian

| Kriteria | Berkembang | Cakap | Mahir |
|---|---|---|---|
| **Kualitas data** | Sedikit contoh, tidak bervariasi | Kelas cukup seimbang, ada variasi | Variasi sengaja direncanakan dan didokumentasikan |
| **Fungsi model** | Model sering salah / tidak bisa diuji | Model berjalan dan diuji | Diuji dengan data baru, hasil dicatat per kelas |
| **Penjelasan konsep** | Menyebut fitur tanpa alasan | Menjelaskan kelas, data, dan prediksi | Menjelaskan kesalahan, bias data, dan batas model |
| **Perbaikan** | Tidak ada iterasi | Satu perbaikan | Perbaikan berdasarkan bukti kesalahan |
| **Etika & kolaborasi** | Mengabaikan izin atau pembagian tugas | Ada izin dan pembagian tugas | Mempertimbangkan privasi, keadilan, dan dampak |
| **Presentasi** | Tidak lengkap | Menyampaikan hasil | Menyampaikan hasil, batas, dan pertanyaan berikutnya |

## Troubleshooting

| Gejala | Kemungkinan penyebab | Perbaikan |
|---|---|---|
| Semua prediksi jatuh ke satu kelas | Data tidak seimbang / kelas terlalu mirip | Seimbangkan data, bedakan kelas |
| Akurasi latihan tinggi, dipakai gagal | Overfitting / latar sama | Tambah variasi latar dan objek |
| Model mengenali latar, bukan objek | Semua sampel satu latar | Ganti latar secara sengaja |
| Kamera tidak muncul | Izin browser / situs tidak aman | Izinkan kamera; buka lewat HTTPS |
| Suara selalu salah | Berisik / jarak mikrofon berubah | Rekam lebih variatif, kurangi noise |
| Pose sering hilang | Jarak terlalu jauh, cahaya kurang | Dekatkan kamera, terangkan ruangan |
| Prediksi terlalu yakin padahal salah | Skor bukan jaminan | Uji lebih banyak, jangan percaya skor saja |

## Etika, privasi, dan keamanan

- **Izin**: jangan merekam wajah atau suara teman tanpa izin. Lebih baik merekam objek atau tangan.
- **Data minimal**: rekam seperlunya, hapus setelah praktik.
- **Jangan upload** dokumen sekolah, KTP, nilai, atau foto orang lain.
- **Jangan klaim**: model sederhana ini bukan alat medis, bukan penilai orang, dan bukan bukti ilmiah.
- **Bias**: model bisa bekerja lebih baik untuk warna kulit, cahaya, atau latar tertentu. Uji dan catat.
- **Keputusan manusia**: model hanya memberi sinyal; guru dan siswa tetap memutuskan.
- **Hak cipta**: gunakan gambar milik sendiri atau yang berlisensi jelas.

## Latihan dan refleksi

1. Sebutkan satu hal yang bisa dilakukan classifier tetapi tidak bisa dilakukan chatbot.
2. Sebutkan satu hal yang bisa dilakukan chatbot tetapi tidak bisa dilakukan classifier.
3. Mengapa model yang akurat di data latihan bisa gagal di kelas asli?
4. Bagaimana kamu menguji model tanpa menambah data ke Teachable Machine?
5. Apa satu keputusan di proyekmu yang tidak boleh diserahkan ke model?

## Ringkasan

- Classifier memilih kategori; Teachable Machine melatihnya dari contoh, tanpa kode ML.
- Gambar, suara, dan pose punya tantangan data yang berbeda.
- Variasi data, keseimbangan kelas, dan kelas "lainnya" lebih penting daripada sekadar menambah sampel.
- Uji dengan data baru di luar alat, bukan hanya dengan data latihan.
- Catat kesalahan, perbaiki berdasarkan bukti, lalu ulangi.
- Model sederhana bukan bukti ilmiah dan bukan pengganti keputusan manusia.

## Referensi

- Google Creative Lab. *Teachable Machine Community* (README). https://github.com/googlecreativelab/teachablemachine-community (akses 2026-12-22).
- Experiments with Google. *Teachable Machine*. https://experiments.withgoogle.com/teachable-machine (akses 2026-12-22).
- Google. *TensorFlow.js*. https://www.tensorflow.org/js (akses 2026-12-22).
- Google. *Machine Learning Crash Course*. https://developers.google.com/machine-learning/crash-course (akses 2026-12-22).
