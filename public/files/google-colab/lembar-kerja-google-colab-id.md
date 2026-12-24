# Lembar Kerja: Google Colab untuk Pembelajaran Python & AI di Kelas (Kelas XI)

**Mata pelajaran:** Informatika · **Kelas:** XI · **Elemen:** Algoritma dan Pemrograman (AP)
**Alokasi waktu:** 2 JP (90–135 menit) · **Bentuk:** individu atau kelompok 2–3 orang
**Nama:** ______________________________  **Kelas:** __________  **Kelompok:** __________

> **Aturan data:** semua data dalam lembar kerja ini adalah **data dummy/fiktif**. Jangan mengganti data dummy dengan nama, NISN, nilai, atau kehadiran siswa nyata. Untuk praktik di sekolah, gunakan data agregat atau anonim, dan ikuti kebijakan pelindungan data pribadi.

## Tujuan

Setelah menyelesaikan lembar kerja ini, kamu diharapkan dapat:

1. Membuka dan menjalankan notebook template di Google Colab tanpa instalasi Python di komputer.
2. Memuat data dummy 120 baris dari URL publik (atau mengunggah file `data-belajar-dummy.csv`).
3. Menilai kualitas data: ukuran, nama kolom, nilai kosong, dan distribusi kelas.
4. Membuat ulang alur kerja: pisahkan data latih/uji (80/20), latih model `LogisticRegression`, dan evaluasi akurasi.
5. Menguji model pada tiga profil baru dan menilai apakah prediksi masuk akal.
6. Menjelaskan dua angka penting—akurasi model dan baseline—serta menjaga etika data.

## Berkas yang kamu perlukan

Unduh berkas berikut dari artikel (folder `/files/google-colab/`):

- [`template-notebook-python-ai-id.ipynb`](/files/google-colab/template-notebook-python-ai-id.ipynb) — template notebook (ID).
- [`template-notebook-python-ai-en.ipynb`](/files/google-colab/template-notebook-python-ai-en.ipynb) — versi bahasa Inggris dari template yang sama.
- [`data-belajar-dummy.csv`](/files/google-colab/data-belajar-dummy.csv) — 120 baris data dummy.

Cara membuka template:

1. Buka [colab.research.google.com](https://colab.research.google.com) dan masuk dengan akun Google yang disetujui sekolah.
2. Pilih **File → Upload notebook** (atau **New notebook**), lalu pilih file `template-notebook-python-ai-id.ipynb`.
3. Tunggu status **Runtime: CPU** aktif (ikon koneksi hijau di bilah atas).
4. Jalankan sel dari atas ke bawah dengan tombol **▶** di sebelah sel, atau `Command/Ctrl+Enter`.

Jika akun kamu belum mengaktifkan Colab (mis. di Workspace for Education), minta guru atau administrator sekolah mengaktifkannya.

### Kamus data `data-belajar-dummy.csv`

| Kolom | Isi | Contoh | Keterangan |
|---|---|---|---|
| `siswa_id` | Kode siswa anonim (bukan nama/NISN) | S001 | Teks |
| `jam_belajar` | Jam belajar (desimal) | 5.7 | Angka |
| `kehadiran` | Kehadiran (periode, desimal) | 79 | Angka |
| `tugas_selesai` | Jumlah tugas yang selesai (bilangan) | 4 | Angka |
| `lulus` | Target kelas (0 = belum lulus, 1 = lulus) | 1 | Kelas biner |

**Fakta data:** 120 baris, 5 kolom, 0 nilai kosong. Distribusi kelas: 61 siswa lulus = 0, 59 siswa lulus = 1.

---

## Kegiatan 1 — Jalankan notebook template (±10 menit)

Dalam notebook, periksa sel pertama (cek lingkungan) dan sel kedua (muat data).

| No | Yang dicari | Hasil yang harus kamu temukan |
|---|---|---|
| 1 | Tipe sel cek lingkungan | Kode Python (sel bengkok), bukan teks |
| 2 | Output sel cek lingkungan | Versi Python, pandas, dan scikit-learn tercetak |
| 3 | Output sel muat data | Baris data (120, 5) tercetak |

**Pertanyaan:**

1. Mengapa sel teks tidak perlu dijalankan untuk memuat data?
2. Apa arti output `(120, 5)`?

---

## Kegiatan 2 — Periksa kualitas data (±10 menit)

Jalankan sel periksa kualitas data, lalu tulis hasil di kolom "Hasilmu".

| No | Yang dicari | Hasil yang harus kamu temukan |
|---|---|---|
| 1 | Ukuran data | 120 baris × 5 kolom |
| 2 | Nama kolom | `siswa_id`, `jam_belajar`, `kehadiran`, `tugas_selesai`, `lulus` |
| 3 | Jumlah nilai kosong | 0 |
| 4 | Distribusi kelas | 61 untuk `0`, 59 untuk `1` |

**Pertanyaan:** Apa arti memeriksa kualitas data sebelum model dilatih?

---

## Kegiatan 3 — Eksplorasi singkat (±10 menit)

Jalankan sel eksplorasi, lalu isi tabel hasil.

| No | Yang dicari | Hasil yang harus kamu temukan |
|---|---|---|
| 1 | Rata-rata `jam_belajar` seluruh siswa | ±5.09 |
| 2 | Rata-rata `kehadiran` seluruh siswa | ±85.69 |
| 3 | Rata-rata `tugas_selesai` seluruh siswa | ±6.43 |
| 4 | Rata-rata `jam_belajar` untuk siswa lulus | ±5.62 |
| 5 | Rata-rata `tugas_selesai` untuk siswa lulus | ±7.64 |

**Pertanyaan:** Apa perbedaan rata-rata fitur antara kelas lulus dan tidak lulus?

---

## Kegiatan 4 — Pisahkan data, latih model, evaluasi (±35 menit)

1. Jalankan sel pisahkan data, lalu catat: banyak baris latih (96) dan banyak baris uji (24).
2. Jalankan sel latih model, lalu catat model yang terbentuk (`LogisticRegression`).
3. Jalankan sel evaluasi, lalu isi tabel hasil.

| No | Yang dicari | Hasil yang harus kamu temukan |
|---|---|---|
| 1 | Akurasi model | 22 dari 24 benar → 0.917 (0,917) |
| 2 | Baseline (menebak kelas mayoritas) | 0,625 (15 dari 24) |
| 3 | Confusion matrix | `[[9, 0], [2, 13]]` |
| 4 | Prediksi untuk profil (6 jam, 90 kehadiran, 8 tugas) | Lulus; peluang lulus ≈ 0,979 |
| 5 | Prediksi untuk profil (4 jam, 80 kehadiran, 4 tugas) | Belum lulus; peluang lulus ≈ 0,001 |
| 6 | Prediksi untuk profil (8 jam, 95 kehadiran, 9 tugas) | Lulus; peluang lulus ≈ 1,000 |

**Pertanyaan:**

1. Mengapa baseline 0,625 tidak berarti model tidak berguna?
2. Apa arti angka `[[9, 0], [2, 13]]` dalam konteks 24 data uji?

---

## Kegiatan 5 — Refleksi dan etika (±10 menit)

Jawab empat pertanyaan berikut dalam notebook (tambah sel teks di sel terakhir).

1. Jelaskan perbedaan antara data latih dan data uji. Mengapa data uji tidak boleh dipakai saat melatih model?
2. Jelaskan dua cara memeriksa bahwa model benar-benar berguna: akurasi dan baseline.
3. Apa arti peluang lulus pada tiga profil baru? Apakah itu kesimpulan pasti tentang "siswa baru"?
4. Sebut dua hal yang harus dilakukan sebelum mengunggah data berisi nama, NISN, atau nilai siswa nyata.

---

## Daftar periksa

- [ ] Notebook terbuka, runtime CPU aktif.
- [ ] Sel cek lingkungan, muat data, periksa data, eksplorasi, split, latih, evaluasi, prediksi, dan ekspor semua berjalan tanpa error.
- [ ] Data yang dipakai adalah dummy (120 baris, 5 kolom, 0 kosong).
- [ ] Hasil evaluasi: akurasi 0,917 (22/24), baseline 0,625, confusion matrix `[[9, 0], [2, 13]]`.
- [ ] Refleksi menjelaskan data uji, baseline, dan etika data.
