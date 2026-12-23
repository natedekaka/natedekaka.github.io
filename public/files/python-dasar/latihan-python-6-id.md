# Latihan Python 6: Error Handling & File

Dari artikel "Dasar Pemrograman Python untuk Pemula (Bagian 6)".

Jalankan di Google Colab: https://colab.research.google.com/

## 1. Validasi angka

Minta angka. Jika pengguna mengetik huruf, tampilkan "bukan angka" dengan `try/except`.

## 2. Pembagian aman

Minta dua angka, tampilkan `a / b`. Tangani pembagian nol.

## 3. Baca file

Buat file `daftar.txt` berisi tiga nama. Baca dan tampilkan setiap nama.

## 4. Tambah ke file

Tambahkan satu nama lagi dengan mode `"a"`, lalu baca kembali.

## 5. Jumlahkan nilai dari file

Tulis 5 nilai ke `nilai.txt`, baca kembali, tampilkan rata-rata.

## 6. Perbaiki error

```python
try:
    print(10 / 0)
except ValueError:
    print("salah")
```

Apa yang terjadi? Perbaiki.

## Kunci

```python
# 1
try:
    angka = int(input("Angka: "))
    print(angka)
except ValueError:
    print("bukan angka")

# 2
try:
    a = int(input("a: "))
    b = int(input("b: "))
    print(a / b)
except ValueError:
    print("harus angka")
except ZeroDivisionError:
    print("tidak bisa dibagi nol")

# 3
with open("daftar.txt", "w", encoding="utf-8") as f:
    f.write("Alya\nBudi\nCitra\n")
with open("daftar.txt", "r", encoding="utf-8") as f:
    for nama in f:
        print(nama.strip())

# 4
with open("daftar.txt", "a", encoding="utf-8") as f:
    f.write("Dewi\n")

# 5
with open("nilai.txt", "w", encoding="utf-8") as f:
    for n in [80, 90, 70, 60, 85]:
        f.write(f"{n}\n")
nilai = []
with open("nilai.txt", "r", encoding="utf-8") as f:
    for baris in f:
        nilai.append(int(baris.strip()))
print(sum(nilai) / len(nilai))

# 6
try:
    print(10 / 0)
except ZeroDivisionError:
    print("tidak bisa dibagi nol")
```

## Tantangan

Buat program yang menyimpan daftar tugas (todo) ke `tugas.txt` dan bisa membacanya kembali.
