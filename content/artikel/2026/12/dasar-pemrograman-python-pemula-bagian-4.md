---
title: "Dasar Pemrograman Python untuk Pemula (Bagian 4: Fungsi)"
date: 2026-12-24
publishedAt: "2026-12-23T21:28:06Z"
description: "Tutorial Python ringan bagian 4: def, parameter, return, scope, docstring, dan fungsi untuk list, plus latihan interaktif di Google Colab."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "fungsi"]
tags: ["informatika-sma", "kelas-xi", "python", "pemrograman"]
seri:
  id: python-dasar-pemula
  judul: "Dasar Pemrograman Python untuk Pemula"
  bagian: 4
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "dokumentasi resmi; akses 2026-12-24"
  - nama: "Python Documentation - More Control Flow Tools"
    url: "https://docs.python.org/3/tutorial/controlflow.html"
    catatan: "referensi definisi fungsi; akses 2026-12-24"
  - nama: "Python Documentation - Built-in Functions"
    url: "https://docs.python.org/3/library/functions.html"
    catatan: "referensi fungsi bawaan; akses 2026-12-24"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "platform latihan interaktif; akses 2026-12-24"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-4/cover.svg"
draft: false
---

Sampai Bagian 3, programmu sudah bisa mengulang dan menyimpan banyak data. Tetapi saat program makin panjang, satu masalah muncul: kode yang sama ditulis berkali-kali, dan sulit ditemukan saat ada bug.

**Fungsi** menyelesaikan itu. Fungsi adalah blok kode bernama yang bisa dipanggil ulang, diberi input, dan mengembalikan hasil.

Contoh kecil:

```python
def luas_persegi(sisi):
    return sisi * sisi

print(luas_persegi(5))   # 25
```

Kamu menulis rumusnya sekali, lalu memakainya untuk angka berapa pun.

## Kenapa ini penting?

Fungsi membuat kode lebih rapi, mudah dibaca, mudah diuji, dan mudah diperbaiki. Ini bekal penting sebelum masuk ke proyek Python yang lebih besar.

![Ilustrasi fungsi sebagai mesin: argumen 5 masuk, kode luas persegi diproses, lalu hasil 25 keluar](/images/artikel/dasar-pemrograman-python-pemula-bagian-4/cover.svg)

## Tujuan belajar

Setelah praktik ini, kamu diharapkan dapat:

- Mendefinisikan dan memanggil fungsi dengan `def`.
- Membedakan parameter dan argumen.
- Menjelaskan perbedaan `print()` dan `return`.
- Memakai fungsi untuk mengolah list.
- Memberi nilai default pada parameter.
- Menjelaskan variabel lokal dan global secara sederhana.
- Menulis docstring singkat.
- Memecah program panjang menjadi fungsi yang jelas.

## Konsep inti

### 1. Kenapa fungsi?

```python
# tanpa fungsi
sisi1 = 4
luas1 = sisi1 * sisi1

sisi2 = 7
luas2 = sisi2 * sisi2

# dengan fungsi
def luas_persegi(sisi):
    return sisi * sisi

luas1 = luas_persegi(4)
luas2 = luas_persegi(7)
```

Keuntungan:

- Ditulis sekali, dipakai berkali-kali.
- Kalau rumus salah, diperbaiki di satu tempat.
- Nama fungsi menjelaskan maksudnya.
- Lebih mudah diuji.

### 2. Mendefinisikan dan memanggil

```python
def sapa():
    print("Halo!")

sapa()
sapa()
```

Aturan:

- `def` diikuti nama fungsi, tanda kurung, dan titik dua.
- Badan fungsi menjorok (4 spasi).
- Fungsi tidak berjalan sampai dipanggil.
- Nama fungsi sebaiknya kata kerja: `hitung_luas`, `rata_rata`.

![Anatomi fungsi: def, nama fungsi, parameter, titik dua, badan menjorok, dan return](/images/artikel/dasar-pemrograman-python-pemula-bagian-4/anatomi-fungsi.svg)

### 3. Parameter dan argumen

```python
def sapa(nama):
    print(f"Halo, {nama}!")

sapa("Alya")
sapa("Budi")
```

- `nama` adalah **parameter** (variabel di definisi).
- `"Alya"` adalah **argumen** (nilai saat pemanggilan).

Lebih dari satu:

```python
def tambah(a, b):
    return a + b

print(tambah(3, 5))   # 8
```

### 4. return vs print (penting!)

```python
def sapa(nama):
    print(f"Halo, {nama}!")

hasil = sapa("Alya")
print(hasil)
```

Output:

```text
Halo, Alya!
None
```

`print()` hanya **menampilkan**. `sapa()` tidak mengembalikan apa pun, jadi hasilnya `None`.

Bandingkan:

```python
def tambah(a, b):
    return a + b

hasil = tambah(3, 5)
print(hasil)        # 8
print(hasil * 2)    # 16
```

`return` **mengembalikan nilai** yang bisa disimpan, dihitung lagi, atau dikirim ke fungsi lain.

| | `print()` | `return` |
|---|---|---|
| Efek | Menampilkan ke layar | Mengirim nilai kembali |
| Bisa disimpan? | Tidak (hasilnya `None`) | Ya |
| Dipakai di dalam ekspresi? | Tidak | Ya |
| Kapan | Untuk menampilkan hasil akhir | Untuk diolah lebih lanjut |

Fungsi tanpa `return` otomatis mengembalikan `None`.

![Perbandingan print yang hanya menampilkan dan variabelnya None, dengan return yang memberi nilai 8 lalu bisa diolah menjadi 16](/images/artikel/dasar-pemrograman-python-pemula-bagian-4/return-vs-print.svg)

### 5. Fungsi dengan list

```python
def rata_rata(daftar):
    return sum(daftar) / len(daftar)

def tertinggi(daftar):
    hasil = daftar[0]
    for n in daftar:
        if n > hasil:
            hasil = n
    return hasil

nilai = [82, 75, 91, 68]
print(rata_rata(nilai))
print(tertinggi(nilai))
```

List dilewatkan sebagai argumen, dan fungsi bisa mengembalikan satu nilai.

### 6. Nilai default

```python
def lulus(nilai, batas=75):
    return nilai >= batas

print(lulus(80))        # True
print(lulus(60))        # False
print(lulus(70, 65))    # True
```

Parameter dengan default harus diletakkan setelah parameter wajib.

### 7. Scope: lokal dan global

```python
x = 10          # global

def hitung():
    x = 5       # lokal, hanya di dalam fungsi
    print(x)

hitung()        # 5
print(x)        # 10
```

```python
def hitung():
    y = 5

hitung()
print(y)        # NameError: y hanya ada di dalam fungsi
```

Aturan praktis: **hindari mengubah variabel global dari dalam fungsi**. Beri data lewat parameter dan kembalikan hasil lewat `return`.

```python
# lebih baik
def tambah_lima(n):
    return n + 5
```

![Diagram scope: x global 10 dan x lokal 5 di dalam fungsi, hasil print di dalam 5 dan di luar 10; y di luar fungsi NameError](/images/artikel/dasar-pemrograman-python-pemula-bagian-4/scope.svg)

### 8. Docstring

```python
def luas_persegi(sisi):
    """Kembalikan luas persegi dari panjang sisi."""
    return sisi * sisi
```

Docstring adalah teks dokumentasi singkat di awal badan fungsi. Membantu orang lain (dan dirimu 3 bulan nanti) memahami fungsi.

### 9. Fungsi memanggil fungsi

```python
def kuadrat(n):
    return n * n

def jarak_kuadrat(a, b):
    selisih = a - b
    return kuadrat(selisih)

print(jarak_kuadrat(7, 4))   # 9
```

### 10. Kapan memecah menjadi fungsi?

Pecah jika:

- Blok itu melakukan satu tugas yang bisa diberi nama,
- Dipakai lebih dari sekali,
- Terlalu panjang untuk dibaca dalam satu layar,
- Sulit diuji karena tercampur dengan bagian lain.

Jangan memecah hanya supaya "terlihat canggih". Satu fungsi, satu tugas.

## Praktik di Google Colab

1. Buka `https://colab.research.google.com/` → **New notebook**.
2. Tulis definisi fungsi di satu sel, panggil di sel berikutnya.
3. Tekan **Shift + Enter**.

**Coba dulu (hasil yang diharapkan):**

```python
def luas_persegi(sisi):
    return sisi * sisi

print(luas_persegi(4))
print(luas_persegi(7))
```

Output yang diharapkan: `16` lalu `49`.

**Kalau hasilnya `None`:** cek apakah fungsi memakai `return` (bukan hanya `print`).

## Contoh program: rapor dengan fungsi

```python
def rata_rata(daftar):
    return sum(daftar) / len(daftar)

def tertinggi(daftar):
    hasil = daftar[0]
    for n in daftar:
        if n > hasil:
            hasil = n
    return hasil

def predikat(nilai):
    if nilai >= 85:
        return "A"
    elif nilai >= 75:
        return "B"
    elif nilai >= 65:
        return "C"
    return "D"

nilai = [80, 90, 70, 60, 100, 85]
print(f"Rata-rata: {rata_rata(nilai):.2f}")
print(f"Tertinggi: {tertinggi(nilai)}")
print(f"Predikat: {predikat(rata_rata(nilai))}")
```

Output:

```text
Rata-rata: 80.83
Tertinggi: 100
Predikat: B
```

## Latihan interaktif

### Latihan 1: fungsi sapa

Buat `sapa(nama)` yang mencetak `Halo, <nama>!`. Panggil untuk tiga nama.

### Latihan 2: luas dan keliling

Buat `luas_persegi_panjang(p, l)` dan `keliling_persegi_panjang(p, l)` yang **mengembalikan** nilai.

### Latihan 3: bilangan genap

Buat `apakah_genap(n)` yang mengembalikan `True`/`False`.

### Latihan 4: rata-rata

Buat `rata_rata(daftar)` dan uji dengan `[70, 85, 90]`.

### Latihan 5: nilai tertinggi

Buat `tertinggi(daftar)` tanpa `max()`. Uji dengan `[82, 75, 91, 68]`.

### Latihan 6: predikat

Buat `predikat(nilai)` dengan aturan A >= 85, B >= 75, C >= 65, D lainnya.

### Latihan 7: perbaiki error

```python
def luas(sisi)
    hasil = sisi * sisi

print(luas(5))
```

Ada dua kesalahan. Temukan dan perbaiki.

<details>
<summary>Kunci</summary>

```python
# Latihan 1
def sapa(nama):
    print(f"Halo, {nama}!")

sapa("Alya")
sapa("Budi")
sapa("Citra")

# Latihan 2
def luas_persegi_panjang(p, l):
    return p * l

def keliling_persegi_panjang(p, l):
    return 2 * (p + l)

# Latihan 3
def apakah_genap(n):
    return n % 2 == 0

# Latihan 4
def rata_rata(daftar):
    return sum(daftar) / len(daftar)

# Latihan 5
def tertinggi(daftar):
    hasil = daftar[0]
    for n in daftar:
        if n > hasil:
            hasil = n
    return hasil

# Latihan 6
def predikat(nilai):
    if nilai >= 85:
        return "A"
    elif nilai >= 75:
        return "B"
    elif nilai >= 65:
        return "C"
    return "D"

# Latihan 7
def luas(sisi):          # tambah titik dua
    hasil = sisi * sisi
    return hasil         # tambah return

print(luas(5))
```

</details>

[Unduh latihan + kunci (Markdown)](/files/python-dasar/latihan-python-4-id.md)

## Error umum

| Pesan / gejala | Penyebab | Perbaikan |
|---|---|---|
| `SyntaxError` | Lupa `:` setelah `def` | `def nama():` |
| `IndentationError` | Badan fungsi tidak menjorok | 4 spasi konsisten |
| Hasil `None` | Fungsi tidak `return` | Tambahkan `return` |
| `NameError` | Memakai variabel lokal di luar fungsi | Kembalikan lewat `return` |
| `TypeError` | Jumlah argumen salah | Cek parameter dan pemanggilan |
| Fungsi tidak berjalan | Hanya didefinisikan, belum dipanggil | Panggil `nama()` |

## Miskonsepsi umum

| Miskonsepsi | Kenyataannya |
|---|---|
| "`print` sama dengan `return`" | `print` menampilkan; `return` mengembalikan nilai |
| "Fungsi otomatis berjalan saat didefinisikan" | Harus dipanggil |
| "Variabel di fungsi bisa dipakai di luar" | Tidak; itu scope lokal |
| "Parameter harus banyak" | Satu atau dua parameter yang jelas lebih baik |
| "Fungsi harus panjang" | Fungsi pendek dengan satu tugas lebih mudah diuji |
| "AI pasti bisa memperbaiki fungsi saya" | AI bisa salah; uji hasilnya |

## Etika memakai AI

AI boleh dipakai untuk menjelaskan error atau meminta contoh fungsi. AI tidak boleh dipakai untuk menyalin solusi tanpa memahami. Aturan saya: **bisa jelaskan tiap baris, atau belum selesai.**

## Video belajar

[Python Tutorial for Beginners 8: Functions](https://www.youtube.com/watch?v=9Os0o3wzS_I)

*Video: Corey Schafer via YouTube, 21:47. Diakses 2026-12-24.*

[Python return statement](https://www.youtube.com/watch?v=ZnBQfF5JFDM)

*Video: Bro Code via YouTube, 3:30. Diakses 2026-12-24.*

## Cek hasil belajarmu

- [ ] Aku bisa membuat fungsi dengan `def` dan memanggilnya.
- [ ] Aku bisa menjelaskan beda `print()` dan `return`.
- [ ] Aku bisa membuat fungsi yang menerima list dan mengembalikan hasil.
- [ ] Aku tahu kenapa variabel di dalam fungsi bersifat lokal.

## Ringkasan

- `def` membuat fungsi; panggil dengan `nama()`.
- Parameter ada di definisi; argumen diberikan saat memanggil.
- `print()` menampilkan, `return` mengembalikan nilai yang bisa dipakai lagi.
- Fungsi tanpa `return` menghasilkan `None`.
- Variabel di dalam fungsi bersifat lokal.
- Beri fungsi satu tugas dan nama yang jelas.
- Fungsi membuat program lebih pendek, mudah diuji, dan mudah diperbaiki.
