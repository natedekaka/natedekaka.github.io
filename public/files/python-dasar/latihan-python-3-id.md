# Latihan Python 3: Perulangan dan List

Dari artikel "Dasar Pemrograman Python untuk Pemula (Bagian 3)".

Jalankan di Google Colab: https://colab.research.google.com/

## Latihan 1 - Cetak 1 sampai 10

Gunakan `for` dan `range()`.

## Latihan 2 - Jumlah 1 sampai 10

Hitung `1 + 2 + ... + 10` dengan loop, bukan rumus.

## Latihan 3 - Rata-rata list

Diberikan `[70, 85, 90, 60]`, tampilkan rata-ratanya.

## Latihan 4 - Hitung genap

Dari `[3, 4, 7, 8, 10, 11]`, hitung berapa angka genap.

## Latihan 5 - Nilai tertinggi

Cari nilai terbesar dari `[82, 75, 91, 68]` tanpa `max()`, lalu bandingkan dengan `max()`.

## Latihan 6 - Vokal

Hitung jumlah huruf vokal dalam kalimat yang diketik pengguna.

## Latihan 7 - Perbaiki error

```python
i = 1
while i <= 5:
    print(i)
```

Mengapa tidak berhenti? Perbaiki.

## Mini proyek - Rapor mini

```python
nilai = [80, 90, 70, 60, 100, 85]
```

Tampilkan rata-rata, tertinggi, terendah, jumlah lulus (>=75), jumlah remedial, dan predikat rata-rata (A >= 85, B >= 75, C >= 65, D lainnya).

## Kunci

```python
# 1
for i in range(1, 11):
    print(i)

# 2
total = 0
for i in range(1, 11):
    total += i
print(total)          # 55

# 3
nilai = [70, 85, 90, 60]
print(sum(nilai) / len(nilai))

# 4
angka = [3, 4, 7, 8, 10, 11]
hitung = 0
for n in angka:
    if n % 2 == 0:
        hitung += 1
print(hitung)         # 3

# 5
angka = [82, 75, 91, 68]
tertinggi = angka[0]
for n in angka:
    if n > tertinggi:
        tertinggi = n
print(tertinggi)      # 91

# 6
kalimat = input("Kalimat: ").lower()
vokal = 0
for huruf in kalimat:
    if huruf in "aeiou":
        vokal += 1
print(vokal)

# 7
i = 1
while i <= 5:
    print(i)
    i += 1
```

## Tantangan

Buat program yang meminta 5 nilai (satu per satu), menyimpannya ke list, lalu menampilkan rata-rata dan nilai tertinggi.
