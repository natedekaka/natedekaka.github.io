# Panduan Cepat: Clustering di Orange (tanpa kode)

**Cocok untuk:** siswa SMA / pemula yang ingin mencoba unsupervised learning secara visual.
**Kebutuhan:** Orange Data Mining (gratis, Windows / macOS / Linux) — https://orangedatamining.com/download/
**Akses sumber:** 2026-12-24.

## 1. Siapkan data

- Unduh `data-siswa-fiktif.csv` dari artikel ini.
- Colomnya: `id`, `jam_belajar_per_minggu`, `kehadiran_persen`. **Tidak ada label.**
- Pastikan untuk latihan memakai **data fiktif atau anonim**, bukan data teman yang bisa diidentifikasi.

## 2. Alur 1 — Pahami langkah K-Means (Educational → Interactive k-Means)

```
[File: data-siswa-fiktif.csv] ──▶ [Interactive k-Means] ──▶ [Data Table]
```

1. Seret widget **File** ke kanvas, buka CSV.
2. Seret **Educational → Interactive k-Means**, sambungkan dari **File**.
3. Pilih `X = jam_belajar_per_minggu` dan `Y = kehadiran_persen`.
4. Set *Number of centroids* = 3. Klik di kanvas untuk menaruh pusat awal, atau **Randomize**.
5. Centang **Show membership lines** agar garis ke centroid terlihat.
6. Klik bergantian **Recompute centroids** (geser centroid ke rata-rata anggota) dan **Reassign membership** (titik masuk ke centroid terdekat). Tombol **Step back** bisa mengulang, **Run** menjalankan otomatis.
7. Berhenti saat tidak ada titik berpindah gugus (*converged*). **Save Image** menyimpan diagram sebagai `.svg` atau `.png`.

## 3. Alur 2 — Uji jumlah gugus k (Unsupervised → k-Means + Silhouette Plot)

```
[File] ──▶ [k-Means] ──▶ [Scatter Plot]
                  └───▶ [Silhouette Plot]
```

1. Ganti ke widget **Unsupervised → k-Means**.
2. Centang **Preprocessing** agar dua fitur dengan satuan berbeda dinormalisasi (rata-rata 0, simpangan baku 1).
3. Pilih **From X to Y** dengan rentang 2–5 untuk melihat perbandingan skor *silhouette* tiap k. Atau **Fixed** bila k sudah diputuskan.
4. Inisialisasi **k-Means++** lebih stabil daripada *Random initialization*; naikkan **Re-runs** bila hasil terasa tidak konsisten.
5. Hubungkan ke **Silhouette Plot**: nilai positif tinggi = titik cocok dengan gugusnya; nilai negatif = calon *outlier*.
6. Hubungkan ke **Scatter Plot** lalu atur *Color* = `Cluster` untuk melihat warna gugus.

## 4. Cara menilai hasil (jangan hanya lihat satu angka)

| Pertanyaan | Alat / cara |
|---|---|
| Berapa k yang paling jelas? | *Elbow* pada inertia + puncak *silhouette* |
| Apakah tiap gugus rapat dan terpisah? | Silhouette Plot & Scatter Plot |
| Apakah hasil stabil? | **Randomize** / ganti *Re-runs*, bandingkan beberapa kali |
| Apakah nama gugus masuk akal? | Diskusi manusia: lihat rata-rata tiap fitur di **Data Table** |

## 5. Dari Orange ke contoh lain

- **Genre musik / foto:** fiturnya bukan lagi dua angka. Orange menyediakan **Image Analytics → Import Images → Image Embedding** yang mengubah foto menjadi vektor angka, lalu vektor itu bisa dikelompokkan dengan **k-Means**. Untuk lagu, fitur bisa berupa *tempo*, *energy*, *danceability* (mis. dari dataset publik), lalu langkahnya sama.
- **Teachable Machine bukan untuk clustering:** alat itu meminta kamu membuat kelas berlabel (mis. "batu", "kertas", "gunting") lalu melatih classifier. Itu **supervised learning**, bukan unsupervised.

## 6. Etika singkat

Cluster **tidak punya label benar dari alam**. Menamai gugus "siswa malas" atau "genre buruk" adalah keputusan manusia yang bisa bias. Jangan pakai clustering untuk menghukum, melabeli permanen, atau mengambil keputusan penting tanpa verifikasi dan konteks.

*Catatan AI dan Informatika Nate · natedekaka.github.io · dokumentasi widget Orange diakses 2026-12-24.*
