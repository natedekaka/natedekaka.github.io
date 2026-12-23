# Lembar Kerja: Mengelompokkan Tanpa Label (Clustering)

**Nama:** ______________________  **Kelas:** __________  **Tanggal:** __________

> Semua data di lembar ini **fiktif** untuk latihan. Jangan memasukkan nama, NISN, nilai asli, atau data pribadi teman ke aplikasi mana pun.

## A. Amati data (sebelum ada gugus)

Tabel di bawah berisi 12 siswa fiktif. Kolomnya hanya `id`, `jam_belajar_per_minggu`, dan `kehadiran_persen`. **Tidak ada kolom label.**

| ID | Jam belajar/minggu | Kehadiran (%) |
|---|---|---|
| S1 | 1 | 55 |
| S2 | 2 | 60 |
| S3 | 1 | 65 |
| S4 | 2 | 70 |
| S5 | 5 | 80 |
| S6 | 6 | 85 |
| S7 | 5 | 90 |
| S8 | 6 | 95 |
| S9 | 10 | 92 |
| S10 | 11 | 95 |
| S11 | 10 | 98 |
| S12 | 12 | 100 |

1. Tanpa menggunakan komputer, coba kelompokkan 12 titik ini menjadi 2, 3, atau 4 gugus berdasarkan kemiripan. Tulis anggota tiap gugus:
   - Gugus 1: ________________________________________
   - Gugus 2: ________________________________________
   - Gugus 3: ________________________________________
2. Apa alasanmu memisahkan gugus tersebut? ________________________________________
3. Apakah ada satu titik yang "di tengah" dan sulit dimasukkan? Mandi mana? ______________

## B. Praktik dengan Orange (Interactive k-Means)

Buka [orangedatamining.com](https://orangedatamining.com/) → unduh & instal → jalankan Orange.

1. Widget **File** → muat `data-siswa-fiktif.csv`.
2. Hubungkan ke widget **Educational → Interactive k-Means**.
3. Pilih `X = jam_belajar_per_minggu`, `Y = kehadiran_persen`, *Number of centroids* = **3**.
4. Tekan **Recompute centroids**, lalu **Reassign membership** berulang kali sampai tidak ada titik yang berpindah.
5. Catat hasilnya:

| Gugus | Anggota | Pusat (centroid) perkiraan | Nama yang kamu berikan |
|---|---|---|---|
| C0 |  | ( , ) |  |
| C1 |  | ( , ) |  |
| C2 |  | ( , ) |  |

6. Ulangi dengan *Number of centroids* = **2**, **4**, dan **5**. Apa yang berubah? ___________________

## C. Praktik dengan widget k-Means + Silhouette Plot

1. Widget **File** → **Unsupervised → k-Means**. Centang **Preprocessing** (normalisasi).
2. Pilih opsi **From X to Y** dari 2 sampai 5, lalu amati skor *silhouette*.
3. Hubungkan **k-Means → Silhouette Plot** dan **k-Means → Scatter Plot**.
4. Isi tabel:

| k | Silhouette | Jumlah anggota tiap gugus | Apakah masuk akal? |
|---|---|---|---|
| 2 |  |  |  |
| 3 |  |  |  |
| 4 |  |  |  |
| 5 |  |  |  |

5. k berapa yang kamu pilih? __________ Alasan: ______________________________________

## D. Interpretasi & etika (wajib diskusi)

1. Beri **nama yang tidak menghakimi** untuk tiap gugus (hindari "malas", "pintar", "gagal").
2. Apakah gugus ini berarti *sebab* (mis. belajar menyebabkan kehadiran naik)? Jelaskan: ___________
3. Seorang guru ingin memakai hasil ini untuk membagi kelas menjadi "grup remedial" permanen. Apa masalahnya? ________________________________________
4. Fitur apa lagi yang sebaiknya dikumpulkan sebelum mengambil keputusan? _____________________

## E. Refleksi singkat

- Satu hal yang kini lebih aku pahami tentang unsupervised learning: ______________________
- Satu pertanyaan yang masih ingin kutanyakan: _______________________________________

## Kunci guru (ringkas, untuk diskusi — bukan satu-satunya jawaban benar)

- Dengan inisialisasi yang sama dan standarisasi (rata-rata 0, simpangan baku 1), k=3 memisahkan S1–S4, S5–S8, S9–S12; pusat ≈ (1,5 jam; 62,5%), (5,5 jam; 87,5%), (10,75 jam; 96,25%). Skor silhouette ≈ 0,55 (k=2 ≈ 0,20; k=4 ≈ 0,53; k=5 ≈ 0,38). Angka dapat berbeda pada inisialisasi acak.
- Nama gugus bersifat interpretatif: mis. "belajar singkat & kehadiran rendah", "belajar sedang & kehadiran tinggi", "belajar intensif & kehadiran sangat tinggi" — **bukan** label karakter siswa.
- Poin etika: korelasi ≠ kausalitas; clustering deskriptif, bukan alat penilaian permanen; hindari data pribadi asli; periksa bias fitur dan konteks tiap siswa.

*Disusun untuk Catatan AI dan Informatika Nate · natedekaka.github.io · data fiktif, 2026-12-24.*
