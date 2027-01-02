---
title: "Dasar Pemrograman Python untuk Pemula (Bagian 7: Mini Proyek Aplikasi Nilai)"
date: 2026-12-24
publishedAt: "2026-12-23T21:28:12Z"
description: "Proyek akhir Python: aplikasi nilai kelas dengan menu, list of dict, fungsi, validasi input, dan simpan/baca file, plus rubrik penilaian."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "proyek", "file"]
tags: ["informatika-sma", "kelas-xi", "python", "proyek"]
seri:
  id: python-dasar-pemula
  judul: "Dasar Pemrograman Python untuk Pemula"
  bagian: 7
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "dokumentasi resmi; akses 2026-12-24"
  - nama: "Python Documentation - Data Structures"
    url: "https://docs.python.org/3/tutorial/datastructures.html"
    catatan: "referensi list dan dictionary; akses 2026-12-24"
  - nama: "Python Documentation - Errors and Exceptions"
    url: "https://docs.python.org/3/tutorial/errors.html"
    catatan: "referensi try/except; akses 2026-12-24"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "platform latihan interaktif; akses 2026-12-24"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-7/cover.svg"
draft: false
---

Kamu sudah punya semua bahannya: variabel, tipe data, percabangan, perulangan, list, dictionary, fungsi, dan penanganan error. Sekarang saatnya menggabungkannya menjadi satu program yang benar-benar berguna.

Proyek ini: **aplikasi nilai kelas sederhana** di terminal. Bisa menambah siswa, menampilkan data, menghitung rata-rata dan nilai tertinggi, menyimpan ke file, dan memuat kembali saat dibuka lagi.

Kecil, tetapi mencakup seluruh materi seri ini.

## Kenapa proyek ini penting?

Ini latihan “menggabungkan” semua materi jadi satu program nyata. Tujuannya bukan cuma jalan, tapi kamu paham struktur datanya, fungsi-fungsinya, dan cara menangani input/error.

![Ilustrasi aplikasi nilai di terminal dengan menu, data siswa Alya dan Budi, serta ringkasan rata-rata dan nilai tertinggi](/images/artikel/dasar-pemrograman-python-pemula-bagian-7/cover.svg)

## Tujuan belajar

Setelah praktik ini, kamu diharapkan dapat:

- Merancang struktur data untuk aplikasi sederhana.
- Memecah program menjadi fungsi yang jelas.
- Memvalidasi input pengguna.
- Menangani error tanpa membuat program berhenti.
- Menyimpan dan memuat data dari file teks.
- Membuat menu berulang dengan `while`.
- Menguji aplikasi dengan beberapa kasus.
- Menjelaskan desain dan batasannya.

## Spesifikasi proyek

Aplikasi harus:

1. Menampilkan menu 1–5.
2. Menambah siswa: nama dan nilai 0–100.
3. Menampilkan semua siswa.
4. Menghitung rata-rata dan nilai tertinggi.
5. Menyimpan data ke `nilai.txt`.
6. Memuat data saat program dimulai.
7. Keluar dengan menu 5.
8. Menangani input salah tanpa crash.

[Unduh starter proyek (Python)](/files/python-dasar/proyek-nilai-starter-id.py)

## Cara mengerjakan (disarankan)

1. Jalankan dulu versi paling sederhana (tambah + tampilkan).
2. Tambahkan validasi input (nilai 0–100).
3. Tambahkan hitung rata-rata/tertinggi.
4. Tambahkan simpan/muat file.
5. Uji dengan input salah (huruf, angka di luar rentang, file kosong/rusak).

**Hasil yang diharapkan tiap tahap:** program tidak crash dan menu tetap bisa dipakai.

## Rancangan

### Struktur data

```python
data = [
    {"nama": "Alya", "nilai": 80},
    {"nama": "Budi", "nilai": 90},
]
```

List menyimpan urutan siswa; dictionary menyimpan atribut tiap siswa.

![Tiga kartu siswa berisi dictionary nama dan nilai, disusun dalam satu list, dengan indeks 0, 1, 2](/images/artikel/dasar-pemrograman-python-pemula-bagian-7/struktur-data.svg)

![Tiga dictionary siswa berisi nama dan nilai dalam satu list dengan indeks 0, 1, 2](/images/artikel/dasar-pemrograman-python-pemula-bagian-7/struktur-data.svg)

### Fungsi

| Fungsi | Tugas |
|---|---|
| `rata_rata(data)` | Hitung rata-rata nilai |
| `tertinggi(data)` | Cari siswa dengan nilai tertinggi |
| `tambah(data)` | Validasi input, lalu tambah |
| `tampilkan(data)` | Cetak semua siswa bernomor |
| `simpan(data)` | Tulis ke file |
| `muat()` | Baca file saat mulai |
| `main()` | Menu dan alur utama |

### Alur aplikasi

```text
muat file → tampilkan menu → pilih
  ├─ 1: tambah → ulangi
  ├─ 2: tampilkan → ulangi
  ├─ 3: hitung → ulangi
  ├─ 4: simpan → ulangi
  └─ 5: keluar
```

![Diagram alur: muat data, tampilkan menu, pilihan 1-4 kembali ke menu, pilihan 5 keluar](/images/artikel/dasar-pemrograman-python-pemula-bagian-7/alur-aplikasi.svg)

![Diagram alur aplikasi: muat data, tampilkan menu, aksi 1-4 kembali ke menu, pilihan 5 keluar](/images/artikel/dasar-pemrograman-python-pemula-bagian-7/alur-aplikasi.svg)

## Langkah demi langkah

### Langkah 1: data awal

```python
data = [
    {"nama": "Alya", "nilai": 80},
    {"nama": "Budi", "nilai": 90},
]
```

### Langkah 2: fungsi hitung

```python
def rata_rata(data):
    if not data:
        return 0
    total = 0
    for s in data:
        total += s["nilai"]
    return total / len(data)

def tertinggi(data):
    if not data:
        return None
    hasil = data[0]
    for s in data:
        if s["nilai"] > hasil["nilai"]:
            hasil = s
    return hasil
```

`if not data` menangani list kosong agar tidak terjadi pembagian nol atau `IndexError`.

### Langkah 3: tambah dengan validasi

```python
def tambah(data):
    nama = input("Nama: ").strip()
    if not nama:
        print("Nama tidak boleh kosong.")
        return
    try:
        nilai = int(input("Nilai 0-100: "))
    except ValueError:
        print("Nilai harus angka.")
        return
    if not 0 <= nilai <= 100:
        print("Nilai harus 0-100.")
        return
    data.append({"nama": nama, "nilai": nilai})
    print(f"{nama} ditambahkan.")
```

Perhatikan: tiga pemeriksaan (nama kosong, bukan angka, di luar rentang), semua tanpa menghentikan program.

### Langkah 4: tampilkan

```python
def tampilkan(data):
    if not data:
        print("Belum ada data.")
        return
    for i, s in enumerate(data, start=1):
        print(f"{i}. {s['nama']}: {s['nilai']}")
```

### Langkah 5: simpan dan muat

```python
def simpan(data, path="nilai.txt"):
    with open(path, "w", encoding="utf-8") as f:
        for s in data:
            f.write(f"{s['nama']};{s['nilai']}\n")
    print(f"Disimpan ke {path}.")

def muat(path="nilai.txt"):
    data = []
    try:
        with open(path, "r", encoding="utf-8") as f:
            for baris in f:
                nama, nilai = baris.strip().split(";")
                data.append({"nama": nama, "nilai": int(nilai)})
    except FileNotFoundError:
        print("Belum ada file data. Mulai kosong.")
    return data
```

### Langkah 6: menu utama

```python
def main():
    data = muat()
    while True:
        print("\n=== APLIKASI NILAI ===")
        print("1. Tambah siswa")
        print("2. Tampilkan semua")
        print("3. Rata-rata & tertinggi")
        print("4. Simpan")
        print("5. Keluar")
        pilih = input("Pilih (1-5): ").strip()

        if pilih == "1":
            tambah(data)
        elif pilih == "2":
            tampilkan(data)
        elif pilih == "3":
            print(f"Rata-rata: {rata_rata(data):.2f}")
            top = tertinggi(data)
            print(f"Tertinggi: {top['nama']} ({top['nilai']})" if top else "Belum ada data.")
        elif pilih == "4":
            simpan(data)
        elif pilih == "5":
            print("Sampai jumpa.")
            break
        else:
            print("Pilihan tidak valid.")

if __name__ == "__main__":
    main()
```

`if __name__ == "__main__":` berarti `main()` hanya berjalan jika file dijalankan langsung, bukan saat diimpor.

## Kode lengkap

```python
def rata_rata(data):
    if not data:
        return 0
    total = 0
    for s in data:
        total += s["nilai"]
    return total / len(data)

def tertinggi(data):
    if not data:
        return None
    hasil = data[0]
    for s in data:
        if s["nilai"] > hasil["nilai"]:
            hasil = s
    return hasil

def tambah(data):
    nama = input("Nama: ").strip()
    if not nama:
        print("Nama tidak boleh kosong.")
        return
    try:
        nilai = int(input("Nilai 0-100: "))
    except ValueError:
        print("Nilai harus angka.")
        return
    if not 0 <= nilai <= 100:
        print("Nilai harus 0-100.")
        return
    data.append({"nama": nama, "nilai": nilai})
    print(f"{nama} ditambahkan.")

def tampilkan(data):
    if not data:
        print("Belum ada data.")
        return
    for i, s in enumerate(data, start=1):
        print(f"{i}. {s['nama']}: {s['nilai']}")

def simpan(data, path="nilai.txt"):
    with open(path, "w", encoding="utf-8") as f:
        for s in data:
            f.write(f"{s['nama']};{s['nilai']}\n")
    print(f"Disimpan ke {path}.")

def muat(path="nilai.txt"):
    data = []
    try:
        with open(path, "r", encoding="utf-8") as f:
            for baris in f:
                nama, nilai = baris.strip().split(";")
                data.append({"nama": nama, "nilai": int(nilai)})
    except FileNotFoundError:
        print("Belum ada file data. Mulai kosong.")
    return data

def main():
    data = muat()
    while True:
        print("\n=== APLIKASI NILAI ===")
        print("1. Tambah siswa")
        print("2. Tampilkan semua")
        print("3. Rata-rata & tertinggi")
        print("4. Simpan")
        print("5. Keluar")
        pilih = input("Pilih (1-5): ").strip()

        if pilih == "1":
            tambah(data)
        elif pilih == "2":
            tampilkan(data)
        elif pilih == "3":
            print(f"Rata-rata: {rata_rata(data):.2f}")
            top = tertinggi(data)
            print(f"Tertinggi: {top['nama']} ({top['nilai']})" if top else "Belum ada data.")
        elif pilih == "4":
            simpan(data)
        elif pilih == "5":
            print("Sampai jumpa.")
            break
        else:
            print("Pilihan tidak valid.")

if __name__ == "__main__":
    main()
```

## Contoh output

```text
=== APLIKASI NILAI ===
1. Tambah siswa
2. Tampilkan semua
3. Rata-rata & tertinggi
4. Simpan
5. Keluar
Pilih (1-5): 2
1. Alya: 80
2. Budi: 90

Pilih (1-5): 3
Rata-rata: 85.00
Tertinggi: Budi (90)
```

## Uji kasus

| Kasus | Input | Hasil yang diharapkan |
|---|---|---|
| Tambah valid | nama + 80 | Masuk ke daftar |
| Nama kosong | spasi | Ditolak dengan pesan |
| Bukan angka | "abc" | Ditolak, tidak crash |
| Di luar rentang | 120 | Ditolak |
| Simpan lalu muat | 4 lalu buka ulang | Data muncul lagi |
| Menu salah | 9 | "Pilihan tidak valid", menu tetap jalan |

## Pengembangan

1. Ubah data saat ini: menu edit dan hapus.
2. Tambahkan predikat A/B/C/D.
3. Simpan ke CSV dan buka di spreadsheet.
4. Urutkan dari nilai tertinggi.
5. Tampilkan jumlah lulus/remedial.
6. Buat versi file-per-mapel.

## Rubrik penilaian

| Kriteria | Berkembang | Cakap | Mahir |
|---|---|---|---|
| Fungsi dan struktur | Semua di satu blok | Ada beberapa fungsi | Fungsi jelas, satu tugas |
| Validasi | Crash pada input salah | Menangani sebagian | Menangani semua kasus uji |
| Data & file | Data hilang | Simpan atau muat | Simpan + muat + format rapi |
| Menu | Sekali jalan | Berulang | Berulang, semua opsi berfungsi |
| Penjelasan | Tidak bisa menjelaskan | Bisa menjelaskan sebagian | Bisa menjelaskan desain & batasan |

## Latihan dan refleksi

1. Jalankan program, lalu tambahkan satu siswa. Di mana data disimpan sebelum menu 4?
2. Tambahkan kasus uji untuk nilai 0 dan 100.
3. Apa yang terjadi jika file `nilai.txt` rusak (baris tanpa titik koma)? Coba dan jelaskan.
4. Perbaiki agar file rusak tidak menghentikan program.
5. Tulis 3 kalimat: apa yang paling sulit, apa yang kamu ubah, apa berikutnya.

## Video belajar

[3 Mini Python Projects - For Beginners](https://www.youtube.com/watch?v=21FnnGKSRZo)

*Video: Tech With Tim via YouTube, 53:53. Diakses 2026-12-24.*

[Build an Expense Tracking App](https://www.youtube.com/watch?v=HTD86h69PtE)

*Video: pixegami via YouTube, 59:59. Diakses 2026-12-24.*

## Cek hasil belajarmu

- [ ] Program bisa menambah, menampilkan, menghitung, menyimpan, dan memuat data.
- [ ] Input salah tidak membuat program berhenti.
- [ ] Aku bisa menjelaskan fungsi mana yang melakukan apa.
- [ ] Aku sudah menguji minimal 3 kasus (normal, salah input, file tidak ada/rusak).

## Ringkasan

- Proyek kecil menggabungkan list, dictionary, fungsi, loop, kondisi, dan file.
- Validasi input mencegah crash.
- Simpan dan muat membuat data bertahan.
- Menu `while` dengan `break` adalah pola aplikasi console sederhana.
- Uji kasus tepi: kosong, salah ketik, di luar rentang, file rusak.
- Program yang baik bisa dijelaskan pembuatnya, bukan hanya berjalan.
