# Latihan Berpikir Komputasional: 4 Pilar

Dari artikel "Berpikir Komputasional: 4 Pilar Fondasi Informatika".

## 1. Sortir sampah

Pecah masalah "membuat program memilah sampah" dengan 4 pilar. Isi tabel:

| Pilar | Isi |
|---|---|
| Dekomposisi | |
| Pola | |
| Abstraksi | |
| Algoritma | |

## 2. Cari pola

Data nilai: `[70, 75, 80, 85, 90]`.

- Pola apa yang terlihat?
- Apa yang bisa diprediksi berikutnya?
- Apakah aman disimpulkan? Jelaskan.

## 3. Abstraksi

Tentukan 3 informasi penting dan 3 detail tidak penting untuk aplikasi "pengingat ujian":

- nama ujian
- jam tidur
- tanggal ujian
- warna sepatu
- ruang ujian
- jumlah halaman buku

## 4. Algoritma

Tulis algoritma langkah demi langkah untuk salah satu:

- menentukan angka genap/ganjil,
- mengurutkan tiga angka dari terkecil.

## 5. Cari kesalahan algoritma

```text
1. Mulai
2. Baca angka
3. Jika angka > 0: tampilkan "positif"
4. Selesai
```

Apa yang kurang untuk angka 0 dan negatif? Perbaiki.

## Kunci ringkas

1. Dekomposisi: input gambar, ciri warna/bentuk, aturan pemilahan, output. Pola: sampah plastik sering mengkilap, organik sering berwarna hijau/coklat. Abstraksi: fokus warna, bentuk, tekstur; abaikan latar meja. Algoritma: ambil gambar → hitung ciri → cocokkan aturan → tampilkan jenis.
2. Naik 5; prediksi 95 **jika** pola berlanjut, tetapi hanya 5 data, jadi belum pasti.
3. Penting: nama ujian, tanggal, ruang. Tidak penting: jam tidur, warna sepatu, jumlah halaman.
5. Tambahkan kasus 0 dan negatif:

```text
1. Mulai
2. Baca angka
3. Jika angka > 0: tampilkan "positif"
4. Jika angka < 0: tampilkan "negatif"
5. Jika angka == 0: tampilkan "nol"
6. Selesai
```

## Mini proyek

Buat algoritma mencari buku di perpustakaan: versi langkah biasa, pseudocode, dan uji 3 kasus (ada, tidak ada, judul mirip).
