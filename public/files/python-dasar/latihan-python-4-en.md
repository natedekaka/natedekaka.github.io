# Python Exercise 4: Functions

From the article "Python Programming Basics for Beginners (Part 4)".

Run it in Google Colab: https://colab.research.google.com/

## 1. Greeting function

Create `sapa(nama)` that prints `Halo, <nama>!`. Call it for three names.

## 2. Area and perimeter

Create `luas_persegi_panjang(p, l)` and `keliling_persegi_panjang(p, l)` that **return** values.

## 3. Even number

Create `apakah_genap(n)` that returns `True`/`False`.

## 4. Average

Create `rata_rata(daftar)` and test with `[70, 85, 90]`.

## 5. Highest score

Create `tertinggi(daftar)` without `max()`. Test with `[82, 75, 91, 68]`.

## 6. Grade

Create `predikat(nilai)` with A >= 85, B >= 75, C >= 65, D otherwise.

## 7. Fix the error

```python
def luas(sisi)
    hasil = sisi * sisi

print(luas(5))
```

There are two mistakes. Find and fix them.

## Answer key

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

## Challenge

Create `statistik(daftar)` that returns three values: average, highest, and lowest.

```python
rata, tinggi, rendah = statistik([80, 90, 70])
```
