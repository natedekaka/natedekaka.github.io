---
title: "Unsupervised Learning Sederhana: Clustering dengan Contoh Sehari-hari"
date: 2026-12-24
publishedAt: "2026-12-23T23:20:00Z"
description: "Lanjutan supervised learning: memahami unsupervised learning dan clustering lewat contoh pengelompokan siswa, genre musik, dan foto, plus praktik visual Orange, SVG, video, dan lembar kerja unduhan."
kelas: "Umum"
elemen: "AD"
topik: ["ai", "machine-learning", "unsupervised-learning", "clustering"]
tags: ["informatika-sma", "ai", "machine-learning", "unsupervised-learning", "clustering", "k-means", "orange", "teachable-machine"]
sumber:
  - nama: "Google for Developers - Clustering overview (Machine Learning)"
    url: "https://developers.google.com/machine-learning/clustering/overview"
    catatan: "definisi clustering sebagai unsupervised learning pada contoh tanpa label; akses 2026-12-24"
  - nama: "Google for Developers - Clustering algorithms"
    url: "https://developers.google.com/machine-learning/clustering/clustering-algorithms"
    catatan: "jenis-jenis clustering dan kompleksitas k-Means O(n); akses 2026-12-24"
  - nama: "Orange Data Mining - Widget Catalog: k-Means"
    url: "https://orangedatamining.com/widget-catalog/unsupervised/kmeans/"
    catatan: "opsi Fixed / From X to Y, Preprocessing, k-Means++, silhouette; akses 2026-12-24"
  - nama: "Orange Data Mining - Widget Catalog: Interactive k-Means"
    url: "https://orangedatamining.com/widget-catalog/educational/interactive-kmeans/"
    catatan: "widget edukatif langkah demi langkah; akses 2026-12-24"
  - nama: "Orange Data Mining - Widget Catalog: Image Embedding"
    url: "https://orangedatamining.com/widget-catalog/image-analytics/imageembedding/"
    catatan: "mengubah foto menjadi vektor angka sebelum dikelompokkan; akses 2026-12-24"
  - nama: "scikit-learn - Clustering documentation"
    url: "https://scikit-learn.org/stable/modules/clustering.html"
    catatan: "rujukan teknis k-Means, inisialisasi k-means++, dan metrik evaluasi; akses 2026-12-24"
  - nama: "Google - Teachable Machine"
    url: "https://teachablemachine.withgoogle.com/"
    catatan: "pembeda: butuh kelas berlabel sehingga termasuk supervised learning; akses 2026-12-24"
image: "/images/artikel/unsupervised-learning-clustering/cover.svg"
draft: false
---

Bayangkan kamu membuka folder berisi 200 foto liburan yang belum diberi nama, atau daftar 12 siswa yang hanya mencatat **jam belajar** dan **persentase kehadiran**—tanpa kolom "pintar", "rajin", atau "butuh bimbingan". Tidak ada kunci jawaban. Tidak ada yang memberi tahu: "ini kelompok A, itu kelompok B".

Tetapi mata kita tetap melihat pola: beberapa titik berdekatan, beberapa foto tampak serupa, beberapa lagu punya tempo dan suasana yang mirip. **Itulah unsupervised learning**: AI mencari struktur di dalam data yang tidak diberi label, lalu **kita** yang menamai arti gugusnya.

Artikel ini adalah lanjutan dari [Cara AI Belajar dari Data: Supervised Learning Sederhana](/artikel/2026/12/cara-ai-belajar-dari-data-supervised-learning/). Kalau di artikel sebelumnya AI belajar dari contoh yang sudah ada kunci jawabannya, sekarang kita masuk ke wilayah yang lebih terbuka—dan justru itu yang membuatnya menarik sekaligus perlu kehati-hatian.

![Titik-titik tanpa label dikelompokkan menjadi tiga gugus berwarna dengan tiga pusat gugus](/images/artikel/unsupervised-learning-clustering/cover.svg)

## Tujuan belajar

Setelah membaca dan mempraktikkan artikel ini, kamu diharapkan dapat:

- Membedakan **supervised** dan **unsupervised learning** hanya dengan melihat ada tidaknya label.
- Menjelaskan **clustering** dan kerja algoritma **K-Means** (centroid, jarak, iterasi, konvergen).
- Memilih jumlah gugus `k` dengan bantuan *inertia* dan *silhouette*, bukan sekadar menebak.
- Melakukan clustering visual pada data fiktif dengan **Orange**, serta memahami mengapa **Teachable Machine** bukan alat clustering.
- Menamai gugus secara jujur dan tidak menghakimi, serta mengenali batasan etisnya.

## 1. Lanjutan supervised learning: apa yang berubah tanpa label?

Di [supervised learning](/artikel/2026/12/cara-ai-belajar-dari-data-supervised-learning/), tiap contoh latih berpasangan: **fitur + label**. Model dilatih menebak label (`spam` / `bukan spam`, `lulus` / `belum lulus`, atau kelas gambar di Teachable Machine). Kunci jawaban membuat evaluasinya jelas: tebakan benar atau salah, lalu dihitung akurasinya.

Pada **unsupervised learning**, label **tidak ada**. Yang ada hanya fitur. Maka tugasnya bukan menebak jawaban, melainkan **menemukan pengelompokan alami** berdasarkan kemiripan. Proses ini disebut **clustering**.

![Perbandingan supervised learning dengan kunci jawaban dan unsupervised learning tanpa label](/images/artikel/unsupervised-learning-clustering/supervised-vs-unsupervised.svg)

| Aspek | Supervised learning | Unsupervised learning (clustering) |
|---|---|---|
| Data | Fitur **+ label** | **Fitur saja**, tanpa label |
| Pertanyaan utama | "Data baru ini masuk kelas apa?" | "Ada kelompok apa saja di dalam data ini?" |
| Contoh tugas | Klasifikasi spam, prediksi nilai, deteksi objek | Segmen siswa, gugus genre lagu, gugus foto |
| Cara menilai | Dibanding kunci jawaban (akurasi, F1) | Metrik internal (*silhouette*, inertia) + interpretasi manusia |
| Risiko utama | Model menghafal label / bias label | Gugus tidak punya "nama resmi"; mudah ditafsirkan berlebihan |

> **Istilah yang sering tertukar:** *Clustering* mengelompokkan **contoh/data** berdasarkan kemiripan. *Classification* memasukkan data baru ke **kelas yang sudah didefinisikan** sebelumnya. Keduanya menghasilkan "kelompok", tetapi beda pada ada tidaknya label sejak awal. Definisi ini mengikuti dokumentasi [Google for Developers: Clustering overview](https://developers.google.com/machine-learning/clustering/overview) (akses 2026-12-24).

## 2. Clustering ada di sekitar kita

Sebelum membuka aplikasi, coba lihat tiga contoh sehari-hari. Perhatikan satu hal yang sama: **tidak ada label, tetapi ada fitur yang bisa diukur**.

| Contoh | Objek | Fitur yang diukur | Kemungkinan gugus |
|---|---|---|---|
| **Pengelompokan siswa** | 12 siswa fiktif | Jam belajar per minggu, persentase kehadiran | Pola kebiasaan belajar & kehadiran |
| **Genre musik** | Lagu di daftar putar | *Tempo* (BPM), *energy*, *danceability*, durasi | Gugus lagu cepat-energik vs pelan-tenang |
| **Koleksi foto** | Foto di folder | Representasi angka (*image embedding*) dari warna, tekstur, bentuk | Gugus foto pantai, kota, atau close-up tanaman |

Pada ketiga contoh itu, komputer tidak tahu arti "pantai" atau "lagu santai". Komputer hanya melihat **titik-titik dalam ruang berdimensi banyak**: dua fitur mudah digambar di bidang, sedangkan puluhan atau ratusan fitur tetap bisa dihitung jaraknya dengan cara yang sama.

## 3. "Mirip" itu diukur bagaimana?

Clustering butuh definisi **jarak** (atau kemiripan). Cara paling umum untuk fitur angka adalah **jarak Euclidean**—jarak garis lurus seperti penggaris.

Misal dua siswa: `S1 = (1 jam, 55%)` dan `S2 = (2 jam, 60%)`.

$$d(S1, S2) = \sqrt{(1-2)^2 + (55-60)^2} = \sqrt{1 + 25} = \sqrt{26} \approx 5{,}10$$

Bandingkan dengan `S4 = (2 jam, 70%)`:

$$d(S1, S4) = \sqrt{(1-2)^2 + (55-70)^2} = \sqrt{1 + 225} = \sqrt{226} \approx 15{,}03$$

Jarak S1–S2 jauh lebih kecil, jadi S1 lebih "mirip" S2 daripada S4. Itu inti semua clustering.

### Kenapa fitur perlu dinormalisasi?

Di contoh di atas, satu satuan adalah **jam (1–12)** dan satuan lain adalah **persentase (55–100)**. Rentang persentase jauh lebih lebar, sehingga tanpa penyesuaian ia bisa mendominasi jarak. Karena itu praktik standarnya adalah **standarisasi** (rata-rata diubah ke 0, simpangan baku ke 1) sebelum menjalankan K-Means. Di Orange, ini ada di tombol **Preprocessing** pada widget *k-Means* ([dokumentasi widget k-Means](https://orangedatamining.com/widget-catalog/unsupervised/kmeans/), akses 2026-12-24).

## 4. K-Means: empat langkah yang bisa dijelaskan ke teman sebangku

**K-Means** adalah algoritma clustering paling populer di kelas pemula karena idenya sederhana dan skalanya linear, `O(n)` terhadap jumlah data ([Google: Clustering algorithms](https://developers.google.com/machine-learning/clustering/clustering-algorithms), akses 2026-12-24).

1. **Pilih `k`** (jumlah gugus yang diinginkan) dan taruh `k` titik pusat awal (*centroid*).
2. **Tetapkan anggota:** tiap titik masuk ke centroid **terdekat**.
3. **Geser centroid:** pindahkan tiap centroid ke **rata-rata koordinat** anggotanya.
4. **Ulangi langkah 2–3** sampai tidak ada titik yang berpindah gugus (*konvergen*).

![Empat langkah algoritma K-Means: pilih k, tetapkan anggota, geser centroid, ulangi sampai stabil](/images/artikel/unsupervised-learning-clustering/kmeans-langkah.svg)

Di Orange, widget **Educational → Interactive k-Means** membiarkan kamu menekan tombol **Recompute centroids** dan **Reassign membership** satu per satu, bahkan mundur dengan **Step back**—jadi kamu benar-benar bisa melihat setiap pergerakan, bukan hanya hasil akhirnya.

## 5. Contoh hitung penuh: 12 siswa fiktif

Kita pakai dataset fiktif berikut (bukan data kelas asli):

| ID | Jam belajar/minggu | Kehadiran (%) | ID | Jam belajar/minggu | Kehadiran (%) |
|---|---|---|---|---|---|
| S1 | 1 | 55 | S7 | 5 | 90 |
| S2 | 2 | 60 | S8 | 6 | 95 |
| S3 | 1 | 65 | S9 | 10 | 92 |
| S4 | 2 | 70 | S10 | 11 | 95 |
| S5 | 5 | 80 | S11 | 10 | 98 |
| S6 | 6 | 85 | S12 | 12 | 100 |

Setelah distandarisasi (rata-rata jam ≈ 5,92; simpangan baku ≈ 3,84; rata-rata kehadiran ≈ 82,08; simpangan baku ≈ 15,11) dan dijalankan dengan `k = 3` serta inisialisasi tetap, K-Means konvergen dalam **2 iterasi** menjadi tiga gugus berisi 4 siswa masing-masing:

| Gugus | Anggota | Pusat dalam satuan asli | Nama deskriptif (bukan penilaian!) |
|---|---|---|---|
| C0 | S1, S2, S3, S4 | ≈ (1,5 jam; 62,5%) | Belajar singkat & kehadiran lebih rendah |
| C1 | S5, S6, S7, S8 | ≈ (5,5 jam; 87,5%) | Belajar sedang & kehadiran tinggi |
| C2 | S9, S10, S11, S12 | ≈ (10,75 jam; 96,25%) | Belajar intensif & kehadiran sangat tinggi |

![Scatter plot 12 siswa fiktif dengan tiga gugus berwarna dan tiga centroid](/images/artikel/unsupervised-learning-clustering/dataset-siswa-scatter.svg)

Perhatikan dua hal penting:

- **Tidak ada yang salah atau benar di sini.** Ini bukan kunci jawaban "siswa baik / siswa buruk"; ini hanya tiga pola dalam dua kolom angka.
- **Hasil bisa berubah** bila titik pusat awal dipilih secara acak. Karena itu Orange menawarkan *k-Means++* dan **Re-runs** (mencoba beberapa inisialisasi lalu memilih hasil terbaik) serta dokumen scikit-learn menjelaskan hal yang sama ([scikit-learn: Clustering](https://scikit-learn.org/stable/modules/clustering.html), akses 2026-12-24).

## 6. Memilih jumlah gugus `k`: bukan sekadar menambah

Kalau `k` ditambah terus, gugus pasti makin kecil dan jarak titik ke pusatnya makin pendek. Jadi **inertia** (jumlah jarak kuadrat ke centroid) **selalu turun**—bukan berarti hasilnya makin bagus. Kita butuh ukuran lain: **silhouette**, yang membandingkan seberapa dekat titik dengan anggota gugusnya sendiri versus gugus terdekat lainnya. Nilainya mendekati `1` untuk pemisahan yang jelas, dekat `0` untuk gugus yang tumpang tindih, dan negatif untuk titik yang kemungkinan *outlier*.

Pada dataset 12 siswa ini (standarisasi + inisialisasi tetap), perbandingannya:

| k | Inertia | Silhouette | Catatan |
|---|---|---|---|
| 2 | ≈ 6,26 | ≈ 0,20 | Dua gugus terlalu kasar; S5–S8 "terjepit" |
| **3** | ≈ 1,58 | **≈ 0,55** | **Tiga pola paling jelas, tiap gugus 4 siswa** |
| 4 | ≈ 1,23 | ≈ 0,53 | Inertia turun, tapi satu gugus hanya berisi 1 titik |
| 5 | ≈ 0,92 | ≈ 0,38 | Gugus makin fragmentasi, silhouette turun |

![Grafik inertia yang selalu turun dan silhouette yang memuncak pada k=3](/images/artikel/unsupervised-learning-clustering/pilih-k.svg)

**Resep praktisnya:** gabungkan tiga hal—*elbow* pada inertia, puncak silhouette, **dan** apakah gugusnya punya makna yang masuk akal bagi manusia. Angka di atas dihitung untuk inisialisasi tertentu; pada inisialisasi acak, nilai dapat sedikit berbeda. Di Orange, widget *k-Means* dengan opsi **From X to Y** otomatis menampilkan skor silhouette untuk rentang `k` yang kamu pilih, lalu **Silhouette Plot** menunjukkan titik mana yang paling representatif dan mana yang *outlier*.

## 7. Praktik visual: Orange, bukan Teachable Machine

Salah satu kebingungan paling umum saat lanjut dari artikel Teachable Machine adalah: *"Bisakah Teachable Machine mengelompokkan foto tanpa label?"* **Tidak.** [Teachable Machine](https://teachablemachine.withgoogle.com/) memintamu membuat kelas terlebih dahulu (misalnya "batu", "kertas", "gunting"), mengumpulkan contoh untuk tiap kelas, lalu melatih model klasifikasi. Itu **supervised learning**.

Untuk **unsupervised**, gunakan [Orange Data Mining](https://orangedatamining.com/) (gratis, visual, tanpa kode). Alurnya:

```
[File: data-siswa-fiktif.csv] ──▶ [Interactive k-Means] ──▶ [Data Table / Scatter Plot]
[File] ──▶ [k-Means (Preprocessing, From X to Y: 2–5)] ──▶ [Silhouette Plot + Scatter Plot]
```

1. Unduh dataset fiktif dan panduan langkah demi langkah di bagian **Unduhan** bawah.
2. Di **Interactive k-Means**, set `X = jam_belajar_per_minggu`, `Y = kehadiran_persen`, *Number of centroids* = 3. Tekan **Recompute centroids** lalu **Reassign membership** berulang sampai stabil; centang **Show membership lines**.
3. Di **k-Means**, aktifkan **Preprocessing**, pilih **From X to Y** 2–5, bandingkan skor *silhouette*, lalu periksa **Silhouette Plot** dan **Scatter Plot** untuk melihat anggota tiap gugus.
4. Tantangan tambahan: klik **Randomize** beberapa kali. Apakah hasilnya selalu sama? Kalau tidak, itu pelajaran penting tentang inisialisasi.

> **Tampilan antarmuka resmi:** Orange menyediakan [halaman Screenshots](https://orangedatamining.com/screenshots/) dan [katalog widget dengan tangkapan layar setiap langkah](https://orangedatamining.com/widget-catalog/educational/interactive-kmeans/). Kami menautkan langsung ke dokumentasi resmi alih-alih menyimpan screenshot berhak cipta; tampilan dapat berubah mengikuti versi Orange. *(Akses 2026-12-24.)*

## 8. Dari 12 siswa ke genre musik dan foto

Ide yang sama bekerja untuk dua contoh lain yang lebih dekat dengan hobi kamu.

**Genre musik.** Kumpulkan lagu yang belum diberi label genre, lalu ekstrak fitur numerik seperti *tempo*, *energy*, *danceability*, dan durasi. Dua lagu dengan jarak kecil pada ruang fitur itu cenderung punya "rasa" yang mirip. Setelah K-Means selesai, kamu membuka tiap gugus dan menamainya sendiri: misalnya "cepat & padat" atau "pelan & santai". Nama genre itu **bukan** keluaran mesin, melainkan interpretasi manusia.

**Koleksi foto.** Foto tidak langsung berupa tabel angka. Orange menyediakan **Image Analytics → Import Images → Image Embedding**, yang memakai jaringan saraf untuk mengubah tiap foto menjadi vektor angka (*embedding*); vektor inilah yang kemudian dikelompokkan dengan **k-Means** ([dokumentasi Image Embedding](https://orangedatamining.com/widget-catalog/image-analytics/imageembedding/), akses 2026-12-24). Bayangkan 200 foto liburan terbagi sendiri menjadi gugus pemandangan, gugus makanan, dan gugus arsitektur—tanpa kamu mengetik satu label pun.

| Contoh | Fitur sebelum clustering | Yang dilakukan manusia sesudahnya |
|---|---|---|
| Siswa (fiktif) | Jam belajar, kehadiran | Menamai pola, memberi konteks, **tidak** menghakimi |
| Lagu | Tempo, energy, danceability, durasi | Mendengarkan sampel tiap gugus lalu memberi nama genre |
| Foto | Vektor *image embedding* | Meninjau isi tiap gugus, memberi nama folder |

## 9. Batasan dan etika: gugus bukan vonis

Ini bagian yang paling penting untuk dibawa ke kelas:

1. **Korelasi bukan kausalitas.** S1–S4 punya jam belajar rendah dan kehadiran rendah. Itu tidak membuktikan "belajar lebih lama menyebabkan kehadiran naik" apalagi sebaliknya; bisa ada faktor ketiga (transportasi, kesehatan, jadwal kerja keluarga).
2. **Nama gugus adalah keputusan manusia yang bisa bias.** Menamai gugus "malas" atau "bermasalah" mengubah deskripsi statistik menjadi vonis karakter. Pakai nama netral berbasis fitur.
3. **Clustering deskriptif, bukan alat penilaian permanen.** Jangan membagi siswa ke "grup remedial tetap" hanya dari dua fitur. Lengkapi dengan wawancara, konteks, dan data lain yang relevan—dan tetap pakai **data fiktif atau anonim** saat berlatih (lihat juga panduan [Data Privacy & AI](/artikel/2026/12/data-privacy-ai-apa-yang-boleh-diunggah-ke-chatgpt/)).
4. **Fitur menentukan hasil.** Kalau fitur yang dikumpulkan tidak lengkap atau bias, gugusnya ikut bias. Selalu tanya: *"Informasi apa yang belum kami ukur?"*
5. **Tidak ada "akurasi" absolut.** Karena tanpa kunci jawaban, kualitas gugus dinilai dari konsistensi metrik **dan** kebermanfaatan interpretasinya.

## Video belajar

[StatQuest: K-means clustering (Josh Starmer)](https://www.youtube.com/watch?v=4b5d3muPQmA)

*Penjelasan visual langkah K-Means yang sangat populer, cocok sebelum mencoba Orange. YouTube, diakses 2026-12-24.*

[Cara Melakukan Clustering K-Means Menggunakan Aplikasi Orange Data Mining (Muhammad Iqbal Fakhrizal)](https://www.youtube.com/watch?v=d_7wJs6LYfs)

*Tutorial praktik K-Means di Orange dalam Bahasa Indonesia. YouTube, diakses 2026-12-24.*

Tautan video tambahan: [Getting Started With Orange 05: Hierarchical Clustering — kanal resmi Orange Data Mining](https://www.youtube.com/watch?v=dJ5z2SRwzgs) (perbandingan dengan metode clustering lain) dan [Tutorial Orange #2: Supervised, Unsupervised, dan Reinforcement Learning (Fahmi Noor Fiqri)](https://www.youtube.com/watch?v=0JewtBmYEMg).

## Unduhan

| Berkas | Isi |
|---|---|
| [data-siswa-fiktif.csv](/files/clustering/data-siswa-fiktif.csv) | Dataset 12 siswa fiktif, tanpa label — siap dibuka di Orange |
| [Lembar kerja Clustering (ID, Markdown)](/files/clustering/lembar-kerja-clustering-id.md) | Latihan manual, praktik Orange, interpretasi etis, dan kunci guru |
| [Clustering Worksheet (EN, Markdown)](/files/clustering/clustering-worksheet-en.md) | Versi bahasa Inggris dari lembar kerja |
| [Panduan cepat Orange k-Means (ID, Markdown)](/files/clustering/panduan-orange-kmeans-id.md) | Alur widget langkah demi langkah + tips penilaian |
| [Orange k-Means Quick Guide (EN, Markdown)](/files/clustering/orange-kmeans-guide-en.md) | English quick-start guide |

## Latihan & diskusi kelas

1. **Tanpa komputer:** ambil 8 titik dari tabel 12 siswa, lalu buat 2 gugus versimu sendiri. Bandingkan dengan teman sebangku—apakah alasannya sama?
2. **Uji `k`:** di Orange, jalankan *k-Means* dengan `k = 2, 3, 4, 5`. Catat silhouette dan isi tabel pada lembar kerja. Mengapa `k = 5` tidak otomatis lebih baik?
3. **Jelaskan perbedaan:** dalam 3 kalimat, bedakan Teachable Machine dan Orange untuk kasus "mengelompokkan foto liburan tanpa label".
4. **Latihan bahasa:** ubah nama gugus C0 dari "siswa malas" menjadi deskripsi netral yang hanya memakai fitur yang diukur.
5. **Diskusi etika:** sekolah ingin memakai clustering nilai untuk membentuk grup belajar. Tulis 3 syarat yang harus dipenuhi agar hasilnya tidak merugikan siswa.

## Ringkasan

Unsupervised learning bekerja **tanpa kunci jawaban**: clustering mengelompokkan data berdasarkan kemiripan fitur, lalu manusia memberi makna pada gugusnya. K-Means melakukannya dengan mengulang dua gerakan—tetapkan titik ke centroid terdekat, lalu geser centroid ke rata-rata anggotanya—sampai stabil. Pilih `k` dengan menggabungkan *inertia*, *silhouette*, dan akal sehat; gunakan Orange untuk mempraktikkannya secara visual, dan ingat bahwa Teachable Machine justru termasuk supervised karena butuh label. Yang terakhir dan paling penting: **gugus adalah deskripsi, bukan vonis**.

## Referensi

- Google for Developers. *What is clustering? (Clustering overview)*. https://developers.google.com/machine-learning/clustering/overview (akses 2026-12-24).
- Google for Developers. *Clustering algorithms*. https://developers.google.com/machine-learning/clustering/clustering-algorithms (akses 2026-12-24).
- Orange Data Mining. *k-Means widget*. https://orangedatamining.com/widget-catalog/unsupervised/kmeans/ (akses 2026-12-24).
- Orange Data Mining. *Interactive k-Means widget*. https://orangedatamining.com/widget-catalog/educational/interactive-kmeans/ (akses 2026-12-24).
- Orange Data Mining. *Image Embedding widget*. https://orangedatamining.com/widget-catalog/image-analytics/imageembedding/ (akses 2026-12-24).
- scikit-learn. *Clustering*. https://scikit-learn.org/stable/modules/clustering.html (akses 2026-12-24).
- Google. *Teachable Machine*. https://teachablemachine.withgoogle.com/ (akses 2026-12-24).
