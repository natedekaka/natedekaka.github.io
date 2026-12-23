# Latihan Python 1: Variabel, Tipe Data, Input-Output

Dari artikel "Dasar Pemrograman Python untuk Pemula (Bagian 1)".

Jalankan di Google Colab: https://colab.research.google.com/

## Latihan 1 - Sapaan

```python
nama = input("Nama: ")
# tulis kode di sini
```

Target: `Halo, <nama>!`

## Latihan 2 - Umur tahun depan

```python
umur = input("Umur: ")
# tulis kode di sini
```

Target: hasil berupa angka, bukan teks.

## Latihan 3 - Luas persegi panjang

Minta panjang dan lebar (boleh desimal), lalu tampilkan luas.

## Latihan 4 - Tebak output

Tanpa menjalankan, tebak output:

```python
print("5" + "3")
print(5 + 3)
print("5" * 2)
print(int("5") + 3)
```

## Latihan 5 - Perbaiki error

```python
umur = input("Umur: ")
print(umur + 1)
```

Jelaskan penyebabnya, lalu perbaiki.

## Latihan 6 - Menit ke jam

Minta jumlah menit, lalu tampilkan `X jam Y menit`. Gunakan `//` dan `%`.

## Kunci

```python
# Latihan 1
nama = input("Nama: ")
print(f"Halo, {nama}!")

# Latihan 2
umur = int(input("Umur: "))
print(f"Tahun depan: {umur + 1}")

# Latihan 3
panjang = float(input("Panjang: "))
lebar = float(input("Lebar: "))
print(f"Luas: {panjang * lebar}")

# Latihan 4
# 53
# 8
# 55
# 8

# Latihan 5
# input() menghasilkan str, jadi "16" + 1 memicu TypeError.
umur = int(input("Umur: "))
print(umur + 1)

# Latihan 6
total = int(input("Menit: "))
jam = total // 60
menit = total % 60
print(f"{jam} jam {menit} menit")
```

## Tantangan tambahan

Buat program "kartu perkenalan" yang meminta nama, kelas, dan hobi, lalu menampilkan kotak rapi dengan f-string.
