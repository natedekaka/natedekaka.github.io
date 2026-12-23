# Latihan Python 2: Operator, Percabangan, Boolean

Dari artikel "Dasar Pemrograman Python untuk Pemula (Bagian 2)".

Jalankan di Google Colab: https://colab.research.google.com/

## Latihan 1 - Tebak hasil

```python
print(7 // 2)
print(7 % 2)
print(2 ** 3)
print(5 > 3 and 2 > 4)
print(not (5 > 3))
```

## Latihan 2 - Kategori umur

Minta umur, lalu tampilkan: anak (<13), remaja (13-17), dewasa (18-59), senior (>=60).

## Latihan 3 - Ganjil/genap

Minta satu angka, tampilkan genap atau ganjil.

## Latihan 4 - Nilai valid

Minta nilai 0-100. Jika di luar rentang, tampilkan pesan error.

## Latihan 5 - Diskon bertingkat

- >= 200000: 20%
- >= 100000: 10%
- selain itu: 0%

Tampilkan diskon dan total bayar.

## Latihan 6 - Perbaiki error

```python
nilai = int(input("Nilai: "))

if nilai = 100:
    print("Sempurna")
elif nilai > 80
    print("Bagus")
else:
    print("Lanjut belajar")
```

## Kunci

```python
# 1: 3, 1, 8, False, False

# 2
umur = int(input("Umur: "))
if umur < 13:
    print("anak")
elif umur <= 17:
    print("remaja")
elif umur <= 59:
    print("dewasa")
else:
    print("senior")

# 3
angka = int(input("Angka: "))
if angka % 2 == 0:
    print("genap")
else:
    print("ganjil")

# 4
nilai = int(input("Nilai (0-100): "))
if 0 <= nilai <= 100:
    print("Valid")
else:
    print("Harus 0 sampai 100")

# 5
total = float(input("Total: "))
if total >= 200000:
    diskon = 0.20
elif total >= 100000:
    diskon = 0.10
else:
    diskon = 0
print(f"Diskon: {diskon:.0%} · Bayar: {total * (1 - diskon):.0f}")

# 6
nilai = int(input("Nilai: "))
if nilai == 100:
    print("Sempurna")
elif nilai > 80:
    print("Bagus")
else:
    print("Lanjut belajar")
```

## Tantangan

Buat program "penentu predikat" yang juga menampilkan pesan berbeda untuk nilai di bawah 65, dan menolak nilai di luar 0-100.
