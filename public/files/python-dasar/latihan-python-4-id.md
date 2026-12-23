# Latihan Python 4: Fungsi

Dari artikel "Dasar Pemrograman Python untuk Pemula (Bagian 4)".

Jalankan di Google Colab: https://colab.research.google.com/

## 1. Fungsi sapa

Buat `sapa(nama)` yang mencetak `Halo, <nama>!`. Panggil untuk tiga nama.

## 2. Luas dan keliling

Buat `luas_persegi_panjang(p, l)` dan `keliling_persegi_panjang(p, l)` yang **mengembalikan** nilai.

## 3. Bilangan genap

Buat `apakah_genap(n)` yang mengembalikan `True`/`False`.

## 4. Rata-rata

Buat `rata_rata(daftar)` dan uji dengan `[70, 85, 90]`.

## 5. Nilai tertinggi

Buat `tertinggi(daftar)` tanpa `max()`. Uji dengan `[82, 75, 91, 68]`.

## 6. Predikat

Buat `predikat(nilai)` dengan aturan A >= 85, B >= 75, C >= 65, D lainnya.

## 7. Perbaiki error

```python
def luas(sisi)
    hasil = sisi * sisi

print(luas(5))
```

Ada dua kesalahan. Temukan dan perbaiki.

## Kunci

```python
# 1
def sapa(nama):
    print(f"Halo, {nama}!")

sapa("Alya")
sapa("Budi")
sapa("Citra")

# 2
def luas_persegi_panjang(p, l):
    return p * l

def keliling_persegi_panjang(p, l):
    return 2 * (p + l)

# 3
def apakah_genap(n):
    return n % 2 == 0

# 4
def rata_rata(daftar):
    return sum(daftar) / len(daftar)

# 5
def tertinggi(daftar):
    hasil = daftar[0]
    for n in daftar:
        if n > hasil:
            hasil = n
    return hasil

# 6
def predikat(nilai):
    if nilai >= 85:
        return "A"
    elif nilai >= 75:
        return "B"
    elif nilai >= 65:
        return "C"
    return "D"

# 7
def luas(sisi):
    hasil = sisi * sisi
    return hasil

print(luas(5))
```

## Tantangan

Buat `statistik(daftar)` yang mengembalikan tiga nilai sekaligus: rata-rata, tertinggi, dan terendah.

```python
rata, tinggi, rendah = statistik([80, 90, 70])
```
