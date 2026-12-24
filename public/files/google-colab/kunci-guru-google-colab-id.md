# Kunci Guru: Google Colab untuk Pembelajaran Python & AI di Kelas (Kelas XI)

**Untuk:** guru Informatika SMA · **Kelas:** XI · **Elemen:** Algoritma dan Pemrograman (AP)
**Pendamping artikel:** *Cara Menggunakan Google Colab untuk Pembelajaran Python & AI di Kelas* (ID/EN)
**Bahan pendukung:** [`template-notebook-python-ai-id.ipynb`](/files/google-colab/template-notebook-python-ai-id.ipynb), [`data-belajar-dummy.csv`](/files/google-colab/data-belajar-dummy.csv)

> **Catatan untuk guru:** seluruh angka di bawah dihitung dari `data-belajar-dummy.csv` (120 baris) dan notebook template dengan `random_state=42`. Angka model (akurasi, confusion matrix, koefisien, prediksi profil baru) dapat sedikit berbeda bila versi pandas/scikit-learn di Colab berubah; nilai yang diharapkan umumnya: akurasi 0,917 (22/24), baseline 0,625, confusion matrix `[[9, 0], [2, 13]]`, dan prediksi `[1, 0, 1]`.

## 1. Ringkasan angka kunci

| Ukuran | Nilai |
|---|---|
| Jumlah baris data | 120 |
| Jumlah kolom | 5 (`siswa_id`, `jam_belajar`, `kehadiran`, `tugas_selesai`, `lulus`) |
| Nilai kosong | 0 |
| Distribusi kelas | 61 untuk `0`, 59 untuk `1` |
| Latih / uji (test_size=0.2) | 96 / 24 (latih: 44 lulus, 52 tidak; uji: 15 lulus, 9 tidak) |
| Akurasi model | 22 dari 24 benar → 0,917 (0,917) |
| Baseline | 0,625 (15 dari 24) |
| Confusion matrix | `[[9, 0], [2, 13]]` → TN 9, FP 0, FN 2, TP 13 |
| Precision/Recall/F1 | Kelas 0: 0,82 / 1,00 / 0,90; kelas 1: 1,00 / 0,87 / 0,93 |
| Koefisien `LogisticRegression` | `jam_belajar` 1,661; `kehadiran` 0,098; `tugas_selesai` 1,578; intercept −27,554 |
| Prediksi profil baru | (6, 90, 8) → Lulus (peluang lulus ≈ 0,979); (4, 80, 4) → Belum lulus (≈ 0,001); (8, 95, 9) → Lulus (≈ 1,000) |

## 2. Rencana pembelajaran (2 JP = 90–135 menit)

| Waktu | Kegiatan | Kegasan |
|---|---|---|
| 0–10 menit | Persiapan | Jelaskan alur: cek lingkungan → muat data → periksa → eksplorasi → split → latih → evaluasi → prediksi → refleksi. Tunjuk sel kode vs sel teks. |
| 10–25 menit | Kegiatan 1–3 (lembar kerja) | Siswa jalankan notebook template di Colab, muat data dummy, periksa kualitas, dan eksplorasi singkat. |
| 25–55 menit | Kegiatan 4 | Pisahkan 96/24, latih model `LogisticRegression`, evaluasi akurasi 0,917 (22/24), baseline 0,625, confusion matrix `[[9, 0], [2, 13]]`. |
| 55–70 menit | Kegiatan 5 | Uji tiga profil baru, catat prediksi dan peluang lulus, jawab refleksi dan etika. |
| 70–90 menit | Diskusi | Bandingkan akurasi dengan baseline; diskusikan apa yang boleh disimpulkan dari prediksi; pastikan data tetap dummy. |
| 90–135 menit | Penilaian | Lihat daftar periksa lembar kerja, minta siswa menjelaskan dua angka kunci, dan kumpulkan refleksi etika. |

Catatan: tidak perlu mengamankan GPU untuk latihan ini; runtime CPU sudah cukup untuk model pada 120 baris.

## 3. Kunci jawaban per kegiatan

### Kegiatan 1

| No | Jawaban |
|---|---|
| 1 | Sel cek lingkungan adalah sel kode (bengkok); sel teks tidak perlu dijalankan untuk memuat data. |
| 2 | Output seperti `Python: 3.x`, `pandas: 2.x`, `scikit-learn: 1.x`. |
| 3 | `(120, 5)`. |

### Kegiatan 2

| No | Jawaban |
|---|---|
| 1 | 120 baris × 5 kolom |
| 2 | `siswa_id`, `jam_belajar`, `kehadiran`, `tugas_selesai`, `lulus` |
| 3 | 0 |
| 4 | 61 untuk `0`, 59 untuk `1` |

### Kegiatan 3

| No | Jawaban |
|---|---|
| 1 | ±5.09 |
| 2 | ±85.69 |
| 3 | ±6.43 |
| 4 | ±5.62 |
| 5 | ±7.64 |

### Kegiatan 4

| No | Jawaban |
|---|---|
| 1 | 96 baris latih, 24 baris uji |
| 2 | `LogisticRegression(max_iter=1000)` setelah `fit(X_train, y_train)` |
| 3 | Akurasi 0.917 (22/24); baseline 0.625 (15/24) |
| 4 | Lulus; peluang lulus ≈ 0.979 |
| 5 | Belum lulus; peluang lulus ≈ 0.001 |
| 6 | Lulus; peluang lulus ≈ 1.000 |

### Kegiatan 5

| No | Jawaban yang diharapkan |
|---|---|
| 1 | Data latih dipakai untuk melatih model; data uji hanya untuk menilai model dan tidak boleh diakses model saat training. |
| 2 | Akurasi 0,917 (22/24) dan baseline 0,625 (15/24); baseline menjawab "selalu menebak kelas mayoritas". |
| 3 | Peluang lulus untuk profil baru; bukan kepastian bahwa profil tersebut "beraslin" siswa. |
| 4 | Jangan memasukkan nama, NISN, atau nilai siswa nyata; gunakan data dummy/anonim; batasi akses link; hapus data latihan setelah selesai. |

## 4. Miskonsepsi yang perlu ditanyakan

| Miskonsepatan | Tanyaan |
|---|---|
| "Akurasi 0,917 berarti model benar 91,7% dari semua siswa" | Akurasi dihitung pada 24 data uji, bukan pada seluruh 120 data. |
| "Baseline 0,625 berarti model tidak lebih baik" | Baseline adalah angka tertinggi tanpa model; model 0,917 jauh di atasnya. |
| "Confusion matrix `[[9, 0], [2, 13]]` berarti 13 kesalahan" | Angka adalah TN=9, FP=0, FN=2, TP=13; hanya 2 data uji yang benar-benar "terlambat". |
| "Peluang lulus 1,000 berarti pasti lulus" | Peluang adalah output model dari fitur; masih perlu interpretasi dengan data latih dan aturan kelas. |
| "Data uji boleh dipakai untuk melatih" | Tidak; jika dipakai, angka akurasi menjadi tidak valid sebagai estimasi independen. |

## 5. Diferensiasi

| Tipe siswa | Tugas tambahan |
|---|---|
| Cepat | Tambah uji perbandingan: ubah `test_size` menjadi 0,5 dan catat perubahan akurasi serta overfitting. |
| Ragu | Tanyakan alasan pemilihan `random_state=42` dan mengapa hasil bisa berbeda bila diubah. |
| Butuh dukungan | Beri lembar kerja dengan tabel hasil kosong; siswa cukup mengisi angka yang sudah diketahui (120, 5, 0, 61/59, 96/24, 22/24, 0,625, `[[9,0],[2,13]]`). |

## 6. Catatan verifikasi

- Data: `data-belajar-dummy.csv` (120 baris, 5 kolom, 0 kosong).
- Notebook template: `template-notebook-python-ai-id.ipynb` (ID) dan `template-notebook-python-ai-en.ipynb` (EN), masing-masing 18 sel (9 teks + 9 kode).
- Klaim model: akurasi 0,917 (22/24), baseline 0,625, confusion matrix `[[9, 0], [2, 13]]`, koefisien `jam_belajar` 1,661; `kehadiran` 0,098; `tugas_selesai` 1,578; intercept −27,554 (dengan scikit-learn 1.9.1). Nilai dapat berubah bila versi pustaka berubah; jika siswa menemukan angka berbeda, bantu mereka memahami bahwa angka berasal dari data dummy dan seed tetap `random_state=42`.
