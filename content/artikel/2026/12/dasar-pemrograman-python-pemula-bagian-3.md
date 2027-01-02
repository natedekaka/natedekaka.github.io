---
title: "Dasar Pemrograman Python untuk Pemula (Bagian 3: Perulangan dan List)"
date: 2026-12-24
publishedAt: "2026-12-23T20:34:46Z"
description: "Tutorial Python ringan bagian 3: for, range, while, break, list, indeks, append, dan pola akumulator, plus latihan interaktif di Google Colab."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "perulangan", "list"]
tags: ["informatika-sma", "kelas-xi", "python", "pemrograman"]
seri:
  id: python-dasar-pemula
  judul: "Dasar Pemrograman Python untuk Pemula"
  bagian: 3
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "dokumentasi resmi; akses 2026-12-24"
  - nama: "Python Documentation - More Control Flow Tools"
    url: "https://docs.python.org/3/tutorial/controlflow.html"
    catatan: "referensi for, while, range; akses 2026-12-24"
  - nama: "Python Documentation - Data Structures"
    url: "https://docs.python.org/3/tutorial/datastructures.html"
    catatan: "referensi list; akses 2026-12-24"
  - nama: "Python Documentation - Built-in Functions"
    url: "https://docs.python.org/3/library/functions.html"
    catatan: "referensi len, range, sum, max, min; akses 2026-12-24"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "platform latihan interaktif; akses 2026-12-24"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-3/cover.svg"
draft: false
---

Di Bagian 1 kamu menyimpan data, di Bagian 2 programmu bisa memutuskan. Sekarang kita belajar membuat program **mengulang pekerjaan** dan **menyimpan banyak data**.

Dua alat utamanya:

1. **Perulangan** (`for`, `while`) agar tidak menyalin baris yang sama sepuluh kali.
2. **List** agar bisa menyimpan banyak nilai dalam satu variabel.

Keduanya sederhana, tetapi sangat sering muncul di dunia nyata: menjumlahkan nilai, menghitung rata-rata, mencari data tertinggi, atau memeriksa setiap item.

## Kenapa ini penting?

Tanpa perulangan dan list, program hanya bisa menangani 1-2 data. Dengan dua alat ini, programmu bisa memproses banyak data sekaligus (nilai satu kelas, daftar belanja, atau hasil survei).

![Ilustrasi: kode for dan while di editor, diagram loop melingkar, dan list berisi tiga angka dengan total akhirnya](/images/artikel/dasar-pemrograman-python-pemula-bagian-3/cover.svg)

## Tujuan belajar

Setelah praktik ini, kamu diharapkan dapat:

- Menjelaskan kapan memakai `for` dan kapan `while`.
- Memakai `range()` dengan batas yang benar.
- Membuat list, mengakses indeks, dan menambah item dengan `append()`.
- Menghitung total, rata-rata, jumlah, dan nilai tertinggi dari list.
- Memakai pola akumulator dengan percaya diri.
- Menghentikan loop dengan `break` atau melewati satu putaran dengan `continue`.
- Menghindari infinite loop dan kesalahan indeks.

## Konsep inti

### 1. Kenapa perulangan?

Tanpa loop:

```python
print("Siswa 1")
print("Siswa 2")
print("Siswa 3")
```

Dengan loop:

```python
for i in range(1, 4):
    print(f"Siswa {i}")
```

Keduanya menghasilkan hal yang sama, tetapi versi loop mudah diubah menjadi 100 atau 1.000 baris.

### 2. for dan range()

```python
for i in range(5):
    print(i)
```

Output:

```text
0
1
2
3
4
```

`range(5)` menghasilkan 0, 1, 2, 3, 4. **Batas akhir tidak ikut.**

```python
for i in range(1, 6):
    print(i, end=" ")
```

Output:

```text
1 2 3 4 5
```

| Bentuk | Menghasilkan |
|---|---|
| `range(5)` | 0, 1, 2, 3, 4 |
| `range(1, 6)` | 1, 2, 3, 4, 5 |
| `range(2, 11, 2)` | 2, 4, 6, 8, 10 |
| `range(5, 0, -1)` | 5, 4, 3, 2, 1 |

### 3. List: banyak nilai dalam satu variabel

```python
nama = ["Alya", "Budi", "Citra"]
nilai = [80, 90, 70]
campur = ["Alya", 16, 80.5, True]
```

Akses dengan indeks, mulai dari 0:

```python
print(nama[0])    # Alya
print(nama[1])    # Budi
print(nama[-1])   # Citra (dari belakang)
```

```python
nama.append("Dewi")
print(nama)       # ['Alya', 'Budi', 'Citra', 'Dewi']
```

```python
print(len(nama))  # 4
nama[0] = "Alya P."
print(nama[0])    # Alya P.
```

Operasi berguna:

```python
nilai = [80, 90, 70]
print(sum(nilai))   # 240
print(max(nilai))   # 90
print(min(nilai))   # 70
print(len(nilai))   # 3
print(sum(nilai) / len(nilai))  # 80.0
```

![Diagram list: empat item Alya, Budi, Citra, Dewi dengan indeks 0–3 dan indeks negatif, plus operasi akses, tambah, ubah, dan loop](/images/artikel/dasar-pemrograman-python-pemula-bagian-3/list-visual.svg)

### 4. Loop atas list

```python
nama = ["Alya", "Budi", "Citra"]

for n in nama:
    print(f"Halo, {n}!")
```

```python
nilai = [80, 90, 70]

for n in nilai:
    if n >= 75:
        print(n, "lulus")
    else:
        print(n, "remedial")
```

### 5. while: ulangi selama kondisi benar

```python
n = 1

while n <= 5:
    print(n)
    n += 1
```

Keluaran: 1 sampai 5.

**Wajib:** ubah variabel di dalam loop (`n += 1`). Tanpa itu, kondisi selalu benar dan program berjalan selamanya (infinite loop). Di Colab, hentikan dengan tombol stop.

`break` menghentikan loop:

```python
n = 1
while True:
    print(n)
    if n == 3:
        break
    n += 1
```

`continue` melewati satu putaran:

```python
for n in range(1, 6):
    if n == 3:
        continue
    print(n)
```

Keluaran: 1, 2, 4, 5.

![Perbandingan for dan while, plus anatomi loop: inisialisasi, kondisi, badan, update, ulangi atau berhenti](/images/artikel/dasar-pemrograman-python-pemula-bagian-3/for-vs-while.svg)

### 6. Pola akumulator

Pola ini muncul di banyak soal:

```python
total = 0
for n in [3, 1, 2]:
    total += n
    print(f"n={n} total={total}")
```

Output:

```text
n=3 total=3
n=1 total=4
n=2 total=6
```

Variasi:

```python
angka = [4, 8, 2]
tertinggi = angka[0]
for n in angka:
    if n > tertinggi:
        tertinggi = n
print(tertinggi)   # 8
```

```python
kalimat = "Halo Dunia"
vokal = 0
for huruf in kalimat.lower():
    if huruf in "aeiou":
        vokal += 1
print(vokal)       # 5
```

### 7. Trace table: lacak manual

Isi tabel saat loop berjalan. Ini cara terbaik menemukan bug.

| Putaran | n | total sebelum | total sesudah |
|---|---|---|---|
| 1 | 3 | 0 | 3 |
| 2 | 1 | 3 | 4 |
| 3 | 2 | 4 | 6 |

![Tabel jejak loop menampilkan n, total sebelum, total sesudah, dan output untuk 3, 1, 2](/images/artikel/dasar-pemrograman-python-pemula-bagian-3/loop-trace.svg)

## Praktik di Google Colab

1. Buka `https://colab.research.google.com/` → **New notebook**.
2. Salin contoh, tekan **Shift + Enter**.
3. Ubah sedikit (nilai, jumlah), jalankan lagi, dan amati.

**Coba dulu (hasil yang diharapkan):**

```python
nilai = [80, 90, 70]
total = 0
for n in nilai:
    total += n
print(total)
```

Output yang diharapkan: `240`.

**Kalau `while` tidak berhenti:** tekan tombol **Stop** di Colab, lalu cek kondisi loop-nya.

## Contoh program kecil

**Tetapkan rata-rata nilai:**

```python
nilai = [80, 90, 70, 60]
rata = sum(nilai) / len(nilai)
print(f"Rata-rata: {rata:.2f}")
```

**Hitung yang lulus:**

```python
nilai = [80, 90, 70, 60]
lulus = 0
for n in nilai:
    if n >= 75:
        lulus += 1
print(f"{lulus} dari {len(nilai)} siswa lulus")
```

**Tebak angka:**

```python
rahasia = 7
tebak = int(input("Tebak 1-10: "))

while tebak != rahasia:
    if tebak < rahasia:
        print("Terlalu kecil")
    else:
        print("Terlalu besar")
    tebak = int(input("Coba lagi: "))

print("Benar!")
```

## Latihan interaktif

### Latihan 1: cetak 1 sampai 10

Gunakan `for` dan `range()`.

### Latihan 2: jumlah 1 sampai 10

Hitung `1 + 2 + ... + 10` dengan loop (bukan rumus).

### Latihan 3: rata-rata list

Diberikan `[70, 85, 90, 60]`, tampilkan rata-ratanya.

### Latihan 4: hitung genap

Dari `[3, 4, 7, 8, 10, 11]`, hitung berapa angka genap.

### Latihan 5: nilai tertinggi

Cari nilai terbesar dari `[82, 75, 91, 68]` tanpa memakai `max()`. Setelah itu, bandingkan hasilnya dengan `max()`.

### Latihan 6: vokal

Hitung jumlah huruf vokal dalam kalimat yang diketik pengguna.

### Latihan 7: perbaiki error

```python
i = 1
while i <= 5:
    print(i)
```

Jelaskan mengapa program tidak berhenti, lalu perbaiki.

<details>
<summary>Kunci</summary>

```python
# Latihan 1
for i in range(1, 11):
    print(i)

# Latihan 2
total = 0
for i in range(1, 11):
    total += i
print(total)        # 55

# Latihan 3
nilai = [70, 85, 90, 60]
print(sum(nilai) / len(nilai))

# Latihan 4
angka = [3, 4, 7, 8, 10, 11]
hitung = 0
for n in angka:
    if n % 2 == 0:
        hitung += 1
print(hitung)       # 3

# Latihan 5
angka = [82, 75, 91, 68]
tertinggi = angka[0]
for n in angka:
    if n > tertinggi:
        tertinggi = n
print(tertinggi)    # 91

# Latihan 6
kalimat = input("Kalimat: ").lower()
vokal = 0
for huruf in kalimat:
    if huruf in "aeiou":
        vokal += 1
print(vokal)

# Latihan 7
i = 1
while i <= 5:
    print(i)
    i += 1          # tanpa ini, i selalu 1
```

</details>

[Unduh latihan + kunci (Markdown)](/files/python-dasar/latihan-python-3-id.md)

## Mini proyek: rapor mini

Diberikan daftar nilai satu kelas:

```python
nilai = [80, 90, 70, 60, 100, 85]
```

Tampilkan:

- rata-rata,
- nilai tertinggi dan terendah,
- jumlah siswa lulus (>= 75),
- jumlah siswa remedial,
- predikat rata-rata: A >= 85, B >= 75, C >= 65, D lainnya.

Gunakan loop dan `if` yang sudah dipelajari.

## Error umum

| Pesan / gejala | Penyebab | Perbaikan |
|---|---|---|
| Program tidak berhenti | `while` tanpa mengubah kondisi | Tambah `i += 1` |
| `IndexError` | Indeks melebihi panjang list | Cek `len()` dan mulai dari 0 |
| `TypeError` | Mencampur teks dan angka di list | Konversi atau pisahkan data |
| Output berulang aneh | Indentasi salah | Pastikan badan loop menjorok |
| Loop melewati item terakhir | `range()` berhenti sebelum batas | Gunakan `range(1, n + 1)` |
| Hasil total salah | Akumulator tidak diinisialisasi | `total = 0` sebelum loop |

## Miskonsepsi umum

| Miskonsepsi | Kenyataannya |
|---|---|
| "`range(5)` sampai 5" | Sampai 4; batas akhir tidak ikut |
| "Indeks list mulai dari 1" | Mulai dari 0 |
| "`while` sama saja dengan `for`" | `while` cocok saat jumlah putaran tidak diketahui |
| "Loop harus selalu selesai" | Bisa tak berhenti; gunakan `break` atau ubah kondisi |
| "Menambah item saat loop selalu aman" | Bisa melewatkan item; lebih aman membuat list baru |
| "AI pasti tahu kenapa loop saya tak berhenti" | AI bisa salah; lacak manual dengan trace table |

## Etika memakai AI

AI boleh dipakai untuk menjelaskan error atau meminta petunjuk. AI tidak boleh dipakai untuk menyalin solusi tanpa memahami. Aturan saya: **bisa jelaskan tiap baris, atau belum selesai.**

## Video belajar

[Python For Loops - Python Tutorial for Absolute Beginners](https://www.youtube.com/watch?v=94UHCEmprCY)

*Video: Programming with Mosh via YouTube, 14:41. Diakses 2026-12-24.*

[Python Tutorial for Beginners 4: Lists, Tuples, and Sets](https://www.youtube.com/watch?v=W8KRzm-HUcc)

*Video: Corey Schafer via YouTube, 29:04. Diakses 2026-12-24.*

## Cek hasil belajarmu

- [ ] Aku bisa menjelaskan beda `for` dan `while`.
- [ ] Aku paham `range(a, b)` berhenti di `b-1`.
- [ ] Aku bisa menjumlahkan isi list dengan pola akumulator.
- [ ] Aku bisa menghentikan `while` dengan benar (tidak infinite loop).

## Ringkasan

- `for` untuk mengulang sekumpulan item atau rentang; `while` selama kondisi benar.
- `range(a, b)` dari `a` sampai `b − 1`.
- List menyimpan banyak nilai; indeks mulai 0; `append()` menambah di akhir.
- Akumulator: `total`, `hitung`, `tertinggi` diinisialisasi sebelum loop.
- Trace table membantu menemukan bug logika.
- Hentikan `while` dengan mengubah kondisi atau `break`.
- Uji dengan data kecil sebelum data besar.
