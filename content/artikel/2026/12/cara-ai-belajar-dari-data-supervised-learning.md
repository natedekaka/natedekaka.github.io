---
title: "Cara AI Belajar dari Data: Supervised Learning Sederhana untuk Siswa SMA"
date: 2026-12-22
publishedAt: "2026-12-21T22:49:05Z"
description: "Memahami bagaimana AI belajar dari contoh berlabel: konsep supervised learning, data latih dan uji, klasifikasi vs regresi, plus praktik dengan Teachable Machine dan Google Colab."
kelas: "Umum"
elemen: "AD"
topik: ["ai", "machine-learning", "supervised-learning"]
tags: ["informatika-sma", "ai", "machine-learning"]
sumber:
  - nama: "Kemendikdasmen - Buku Teks Informatika SMA"
    url: "https://buku.kemdikbud.go.id/"
    catatan: "Sumber resmi; verifikasi bab AI/Analisis Data di buku kelas XI/XII"
  - nama: "Google - Machine Learning Crash Course"
    url: "https://developers.google.com/machine-learning/crash-course"
    catatan: "Akses 2026-12-22; konsep supervised learning dasar"
  - nama: "Google - Teachable Machine"
    url: "https://teachablemachine.withgoogle.com/"
    catatan: "Akses 2026-12-22; alat praktik tanpa kode"
  - nama: "Google - Colab"
    url: "https://colab.research.google.com/"
    catatan: "Akses 2026-12-22; notebook Python online"
  - nama: "scikit-learn - dokumentasi resmi"
    url: "https://scikit-learn.org/"
    catatan: "Akses 2026-12-22; contoh di artikel diverifikasi dengan scikit-learn 1.10.0"
image: "/images/artikel/cara-ai-belajar-dari-data-supervised-learning/cover.svg"
draft: false
---

Di artikel sebelumnya, *Memahami AI Generatif*, kita melihat AI yang bisa membuat teks dan gambar. Sekarang pertanyaannya lebih mendasar: **bagaimana sebenarnya AI "belajar"?** Artikel ini masuk ke salah satu gagasan paling fundamental di bidang AI, yaitu *supervised learning*, dengan contoh dataset kecil dan praktik yang bisa dicoba di sekolah.

![Ilustrasi: contoh berlabel masuk ke model, model menemukan pola, lalu memberi prediksi untuk data baru](/images/artikel/cara-ai-belajar-dari-data-supervised-learning/cover.svg)

## Tujuan belajar

Setelah membaca artikel ini, siswa diharapkan dapat:

- Menjelaskan arti **belajar** dalam konteks AI: menemukan pola dari data, bukan menghafal aturan yang ditulis tangan.
- Menjelaskan prinsip **supervised learning** dengan istilah **fitur** dan **label**.
- Membedakan **data latih** dan **data uji**, serta mengapa pemisahan ini penting.
- Membedakan **klasifikasi** dan **regresi** dengan contoh sehari-hari.
- Menjelaskan arti **akurasi** dan keterbatasannya pada data uji yang kecil.
- Mencoba membuat model sederhana dengan **Teachable Machine** (tanpa kode) dan **Google Colab** (dengan kode Python singkat).

## Konsep inti

### 1. "Belajar" bagi AI: mencari pola, bukan menghafal aturan

Pemrograman biasa bekerja dengan **aturan yang ditulis manusia**:

```text
jika kehadiran < 70% maka belum lulus
jika jam belajar > 4 maka prediksi nilai tinggi
```

AI pendekatan berbeda: kita **memberikan contoh**, lalu algoritma **mencari aturan sendiri** dari contoh itu. Ini disebut *machine learning* (pembelajaran mesin).

> Analogi: daripada memberi guru rumus "buah matang jika warna merah DAN sedikit lembek", kita tunjukkan 100 foto buah matang dan 100 foto buah mentah. Model belajar sendiri ciri-ciri yang membedakan keduanya.

### 2. Supervised learning: belajar dari contoh berlabel

**Supervised learning** adalah jenis pembelajaran yang paling umum. Setiap contoh latih terdiri dari:

- **Fitur** (input): hal yang diukur. Contoh: lama belajar, persentase kehadiran, nilai rata-rata.
- **Label** (output yang diinginkan): jawaban benar dari ahli. Contoh: `lulus` / `belum lulus`.

Model diberi ribuan pasangan (fitur, label) lalu diminta menebak label untuk fitur yang belum pernah dilihat. Jika tebakannya salah, bobot modelnya disesuaikan sedikit demi sedikit, berulang-ulang, sampai tebakannya membaik.

"Nama *supervised* (terawasi) karena proses belajar dipandu oleh kunci jawaban, seperti latihan soal yang punya pembahasan."

### 3. Dataset: data latih, validasi, dan uji

Satu kumpulan data tidak dihabiskan untuk melatih. Praktik standarnya dibagi:

| Bagian | Fungsi | Porsi umum |
|---|---|---|
| **Data latih** (train) | Dipakai model untuk belajar pola | 60–80% |
| **Data validasi** (validation) | Memilih pengaturan model, mengontrol *overfitting* | 10–20% |
| **Data uji** (test) | Ujian akhir pada data yang **tidak pernah dilihat** model | 10–20% |

Mengapa dipisah? Karena model bisa "menghafal" data latih. Kalau model hanya diuji pada data latih, hasilnya bisa terlihat sempurna padahal gagal pada data baru. Data uji adalah simulasi "dunia nyata".

### 4. Klasifikasi vs regresi

Dua jenis masalah supervised learning yang paling sering ditemui:

| Aspek | **Klasifikasi** | **Regresi** |
|---|---|---|
| Output | Kategori/label diskrit | Angka kontinu |
| Contoh | Spam/tidak spam, buah matang/mentah, lulus/belum | Harga rumah, suhu besok, nilai ujian |
| Pertanyaan | "Termasuk kelas apa?" | "Berapa nilainya?" |

Teachable Machine dengan gambar adalah contoh **klasifikasi** (kategori gambar). Sedangkan prediksi harga misalnya akan menjadi **regresi**.

### 5. Alur kerja model supervised learning

```text
1. Kumpulkan data berlabel  →  2. Bersihkan & periksa  →  3. Pisahkan latih/uji
        ↓
4. Latih model  →  5. Prediksi pada data uji  →  6. Ukur akurasi
        ↓
7. Perbaiki (fitur/data/pengaturan)  →  ulangi  →  8. Pakai jika cukup baik
```

### 6. Akurasi dan keterbatasannya

**Akurasi** = persentase prediksi yang benar.

```text
akurasi = jumlah prediksi benar ÷ jumlah seluruh data uji
```

Peringatan penting: akurasi tinggi pada **3 data uji** belum membuktikan model bagus. Bisa jadi kebetulan. Semakin banyak dan beragam data uji, semakin bisa dipercaya. Selain itu, pada kasus tidak seimbang (misalnya 95% transaksi normal, 5% penipuan), akurasi bisa menipu: model yang selalu menjawab "normal" sudah mendapat akurasi 95% tapi sama sekali tidak bisa mendeteksi penipuan.

## Contoh: dataset sederhana

Bayangkan kita punya catatan 10 siswa dengan dua fitur dan satu label. `1` = lulus, `0` = belum:

| Jam belajar | Kehadiran (%) | Lulus? |
|---|---|---|
| 1 | 50 | 0 |
| 2 | 55 | 0 |
| 2 | 65 | 0 |
| 3 | 60 | 0 |
| 3 | 75 | 1 |
| 3 | 80 | 1 |
| 4 | 70 | 1 |
| 4 | 85 | 1 |
| 5 | 90 | 1 |
| 6 | 95 | 1 |

Dari tabel ini model bisa menemukan pola kasar seperti "kehadiran di atas 70% cenderung lulus". Pola itu **ditemukan**, bukan ditulis tangan.

## Praktik 1: Teachable Machine (tanpa kode)

1. Buka https://teachablemachine.withgoogle.com/ lalu klik **Get Started**.
2. Pilih **Image Project** → **Standard image model**.
3. Siapkan dua kelas, misalnya `Matang` dan `Mentah` (bisa diganti `Wajah senyum` dan `Wajah serius`, atau objek lain).
4. Ambil sampel tiap kelas lewat webcam atau unggah foto. Semakin banyak dan beragam contoh, semakin baik.
5. Klik **Train Model**. Proses ini belajar dari contoh yang kamu berikan.
6. Uji di panel preview: tunjukkan gambar baru dan lihat skor keyakinan (confidence) tiap kelas.
7. Ekspor model bila perlu (**Export Model**) untuk dipakai di aplikasi sendiri.

**Pertanyaan diskusi:** apa yang terjadi bila semua foto "Matang" diambil dari satu sudut yang sama, lalu diuji dari sudut berbeda? Ini contoh data yang tidak beragam.

## Praktik 2: Google Colab (dengan kode)

Buka https://colab.research.google.com/ → **New notebook** → salin kode berikut → jalankan (**Shift+Enter**):

```python
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score

# 1. Data: [jam belajar, kehadiran (%)] -> 1 = lulus, 0 = belum
X = [[1, 50], [2, 55], [2, 65], [3, 60], [3, 75],
     [3, 80], [4, 70], [4, 85], [5, 90], [6, 95]]
y = [0, 0, 0, 0, 1, 1, 1, 1, 1, 1]

# 2. Pisahkan data latih dan data uji
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42)

# 3. Latih model
model = DecisionTreeClassifier(random_state=42)
model.fit(X_train, y_train)

# 4. Uji pada data yang belum pernah dilihat model
prediksi = model.predict(X_test)
print("Prediksi :", prediksi)
print("Jawaban  :", y_test)
print("Akurasi  :", accuracy_score(y_test, prediksi))

# 5. Coba tebak siswa baru
print("Siswa baru [4 jam belajar, 60% kehadiran] ->", model.predict([[4, 60]]))
```

Hasil yang terlihat saat kode ini dijalankan (diverifikasi dengan scikit-learn 1.10.0):

```text
Prediksi : [1 0 1]
Jawaban  : [1, 0, 1]
Akurasi  : 1.0
Siswa baru [4 jam belajar, 60% kehadiran] -> [0]
```

**Bacalah hasilnya dengan kritis:**

- `Prediksi : [1 0 1]` artinya model menebak siswa ke-1 lulus, ke-2 belum, ke-3 lulus pada **tiga** siswa uji.
- `Jawaban : [1, 0, 1]` adalah kunci jawaban aslinya. Cocok semua → akurasi `1.0`.
- **Tapi** akurasi 1.0 pada hanya 3 data uji **bukan bukti model sempurna**. Coba ganti `random_state` (misalnya menjadi `7`) atau `test_size`, jalankan ulang, dan bandingkan hasilnya. Kamu akan melihat akurasi bisa berubah.
- Siswa baru dengan 4 jam belajar dan 60% kehadiran diprediksi `0` (belum lulus) oleh model ini. Setujukah kamu? Model hanya sebaik data yang melatihnya.

> Catatan Colab: scikit-learn biasanya sudah tersedia. Jika muncul error `ModuleNotFoundError`, jalankan sel pertama berisi `!pip install scikit-learn` lalu ulangi.

![Diagram: alur supervised learning dari data berlabel, pemisahan data latih/uji, pelatihan model, prediksi, hingga evaluasi akurasi](/images/artikel/cara-ai-belajar-dari-data-supervised-learning/alur-supervised-learning.svg)

## Kesalahan umum

- **Menguji model dengan data latih.** Hasilnya tampak bagus tetapi menipu. Selalu gunakan data uji yang terpisah.
- **"Model akurat 100%, berarti sempurna."** Pada data kecil, angka ini bisa kebetulan. Perbesar dan variasikan data.
- **Data tidak beragam.** Model foto buah dari satu latar akan gagal di latar lain.
- **Label yang salah.** Contoh berlabel keliru mengajarkan pola yang keliru ("garbage in, garbage out").
- **Menyimpulkan sebab-akibat dari korelasi.** Model menemukan korelasi, belum tentu hubungan sebab-akibat.
- **Dataset tidak seimbang.** 90% contoh kelas A dan 10% kelas B membuat model cenderung selalu menebak A.

## Latihan singkat

1. Untuk kasus berikut, tentukan **klasifikasi** atau **regresi**: (a) mendeteksi email spam, (b) memperkirakan harga sepeda bekas, (c) mendeteksi apakah daun tanaman sakit, (d) memperkirakan suhu besok.
2. Tulis 5 baris dataset mainanmu sendiri (3 fitur + 1 label) untuk kasus "apakah saya perlu membawa payung?"
3. Jalankan kode Colab di atas dengan `random_state=7`. Apakah akurasinya masih 1.0? Mengapa berbeda?
4. **Diskusi kelas:** aplikasi apa di ponselmu yang menurutmu memakai supervised learning? Apa fitur dan labelnya?


## Video pendukung

[Jenis Machine Learning #1 - Mengenal Supervised Learning | Episode AI #2](https://www.youtube.com/watch?v=dSY3DEFgnwk)

*Catatan akses: Video pengantar supervised learning dalam Bahasa Indonesia (konsep dasar yang sesuai dengan topik artikel). Video diperiksa 2026-12-29, dapat diputar lewat pemutar YouTube (domain privasi `youtube-nocookie`). Judul/kanal bisa berubah.*

## Cek hasil

- [ ] Aku bisa membedakan data, label, model, dan prediksi.
- [ ] Aku paham contoh supervised learning dalam kehidupan sehari-hari.
- [ ] Aku tahu bahwa kualitas data memengaruhi hasil model.

## Ringkasan

- AI *belajar* dengan menemukan pola dari data, bukan dari aturan yang ditulis manusia.
- **Supervised learning** belajar dari pasangan **fitur** (input) dan **label** (jawaban benar).
- Dataset dipisah menjadi **data latih**, **validasi**, dan **data uji** agar evaluasi jujur.
- **Klasifikasi** memprediksi kategori; **regresi** memprediksi angka.
- **Akurasi** mengukur persentase prediksi benar, tetapi harus dibaca dengan kritis, apalagi pada data uji kecil.
- Praktiknya bisa dimulai tanpa kode (Teachable Machine) maupun dengan kode sederhana (Colab + scikit-learn).
