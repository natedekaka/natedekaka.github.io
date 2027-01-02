---
title: "Dasar Pemrograman Python untuk Pemula (Bagian 2: Operator, Percabangan, dan Logika Boolean)"
date: 2026-12-24
publishedAt: "2026-12-23T20:23:51Z"
description: "Tutorial Python ringan bagian 2: operator aritmatika dan perbandingan, if/elif/else, logika Boolean, validasi input, dan latihan interaktif di Google Colab."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "percabangan", "boolean"]
tags: ["informatika-sma", "kelas-xi", "python", "pemrograman"]
seri:
  id: python-dasar-pemula
  judul: "Dasar Pemrograman Python untuk Pemula"
  bagian: 2
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "dokumentasi resmi; akses 2026-12-24"
  - nama: "Python Documentation - More Control Flow Tools"
    url: "https://docs.python.org/3/tutorial/controlflow.html"
    catatan: "referensi if/elif/else resmi; akses 2026-12-24"
  - nama: "Python Language Reference - Expressions"
    url: "https://docs.python.org/3/reference/expressions.html"
    catatan: "referensi operator dan prioritas; akses 2026-12-24"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "platform latihan interaktif; akses 2026-12-24"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-2/cover.svg"
draft: false
---

Di Bagian 1, program kita hanya menyimpan data dan menampilkannya. Sekarang kita buat program yang bisa **memutuskan**: memberi predikat nilai, memeriksa umur, menghitung diskon, atau menolak input yang aneh.

Untuk itu kita butuh tiga hal:

1. **Operator** untuk menghitung dan membandingkan.
2. **Percabangan** (`if / elif / else`) untuk memilih jalur.
3. **Logika Boolean** untuk menggabungkan kondisi.

Semua latihan bisa dijalankan di **Google Colab**, sama seperti Bagian 1. Tidak ada perulangan (`for`/`while`) di bagian ini; itu kita bahas di Bagian 3.

## Kenapa ini penting?

Hampir semua program butuh keputusan: lulus/tidak, diskon/normal, input valid/tidak. Dengan `if/elif/else` dan logika Boolean, programmu mulai "berpikir" berdasarkan kondisi.

![Ilustrasi: kode if/elif/else di editor dan jalur keputusan di sampingnya, berakhir pada predikat B](/images/artikel/dasar-pemrograman-python-pemula-bagian-2/cover.svg)

## Tujuan belajar

Setelah praktik ini, kamu diharapkan dapat:

- Memakai operator aritmatika `+ - * / // % **`.
- Menjelaskan perbedaan `/`, `//`, dan `%`.
- Memakai operator perbandingan dan menghasilkan nilai `True`/`False`.
- Menggabungkan kondisi dengan `and`, `or`, dan `not`.
- Menjelaskan nilai mana yang dianggap "truthy" dan "falsy".
- Menulis `if / elif / else` dengan indentasi yang benar.
- Memvalidasi input angka dengan rentang yang wajar.
- Memperbaiki kesalahan umum: `=` vs `==`, lupa titik dua, dan indentasi.

## Konsep inti

### 1. Operator aritmatika

```python
a = 7
b = 2

print(a + b)    # 9
print(a - b)    # 5
print(a * b)    # 14
print(a / b)    # 3.5
print(a // b)   # 3  (pembagian bulat)
print(a % b)    # 1  (sisa bagi)
print(a ** b)   # 49 (pangkat)
```

| Operator | Arti | Contoh | Hasil |
|---|---|---|---|
| `+` | tambah | `7 + 2` | `9` |
| `-` | kurang | `7 - 2` | `5` |
| `*` | kali | `7 * 2` | `14` |
| `/` | bagi (hasil desimal) | `7 / 2` | `3.5` |
| `//` | bagi bulat | `7 // 2` | `3` |
| `%` | sisa bagi | `7 % 2` | `1` |
| `**` | pangkat | `7 ** 2` | `49` |

`//` dan `%` sering dipakai bersama: `135 // 60` = 2 jam, `135 % 60` = 15 menit.

### 2. Operator perbandingan

Perbandingan menghasilkan `True` atau `False`.

```python
nilai = 82
print(nilai >= 75)    # True
print(nilai == 100)   # False
print(nilai != 0)     # True
```

| Operator | Arti |
|---|---|
| `==` | sama dengan |
| `!=` | tidak sama dengan |
| `>` | lebih dari |
| `<` | kurang dari |
| `>=` | lebih dari atau sama |
| `<=` | kurang dari atau sama |

**Ingat:** `=` memberi nilai, `==` membandingkan.

```python
x = 5      # memberi nilai
x == 5     # membandingkan -> True
```

### 3. Operator logika

```python
print(5 > 3 and 2 < 4)   # True
print(5 > 3 or 2 > 4)    # True
print(not (5 > 3))       # False
```

| Ekspresi | Hasil | Kapan True |
|---|---|---|
| `A and B` | True jika **keduanya** True | Dua-duanya benar |
| `A or B` | True jika **salah satu** True | Minimal satu benar |
| `not A` | Kebalikan A | A salah |

Contoh nyata:

```python
umur = 16
punya_izin = True

if umur >= 17 or punya_izin:
    print("Boleh ikut kegiatan ini.")
else:
    print("Belum boleh.")
```

### 4. Truthy dan falsy

Tidak semua nilai harus `True`/`False` untuk dipakai di `if`. Beberapa nilai dianggap salah:

```python
print(bool(0))      # False
print(bool(""))     # False
print(bool(None))   # False
print(bool("0"))    # True  <- teks "0" dianggap benar
print(bool("halo")) # True
```

Ini penting: `"0"` bukan `0`. Teks kosong `""` salah, tetapi teks `"0"` benar.

![Tabel kebenaran A/B untuk and, or, not, plus contoh truthy dan falsy termasuk bool("0") yang True](/images/artikel/dasar-pemrograman-python-pemula-bagian-2/boolean-truth.svg)

### 5. Urutan operasi

Gunakan tanda kurung jika ragu.

```python
print(2 + 3 * 4)      # 14, bukan 20
print((2 + 3) * 4)    # 20
print(not 5 > 3)      # False; sama dengan not (5 > 3)
```

Urutan kasar: tanda kurung → aritmatika → perbandingan → `not` → `and` → `or`.

![Tiga kelompok operator: aritmatika, perbandingan, dan logika, dengan contoh hasil](/images/artikel/dasar-pemrograman-python-pemula-bagian-2/operator-map.svg)

### 6. if / elif / else

```python
nilai = 82

if nilai >= 85:
    print("Predikat A")
elif nilai >= 75:
    print("Predikat B")
elif nilai >= 65:
    print("Predikat C")
else:
    print("Predikat D")
```

Output:

```text
Predikat B
```

Aturan wajib:

- Setelah kondisi, tulis titik dua `:`.
- Baris di dalam blok harus menjorok (biasanya 4 spasi).
- `elif` dipakai untuk kondisi berikutnya.
- `else` untuk semua kasus yang tidak cocok.
- Urutan `elif` penting: dari yang paling ketat ke paling longgar.

Jika urutannya dibalik (`>= 65` lebih dulu), nilai 82 akan salah masuk ke C. Karena itu, perhatikan urutan.

![Diagram alur if/elif/else: kondisi A benar, kondisi B benar, lalu else sebagai jalur terakhir](/images/artikel/dasar-pemrograman-python-pemula-bagian-2/if-elif-else.svg)

### 7. Validasi input

```python
nilai = int(input("Nilai (0-100): "))

if 0 <= nilai <= 100:
    print("Nilai valid")
else:
    print("Nilai harus 0 sampai 100")
```

`0 <= nilai <= 100` adalah cara singkat Python untuk `nilai >= 0 and nilai <= 100`.

Jika pengguna mengetik huruf, `int()` akan menghasilkan `ValueError`. Penanganan error dengan `try/except` kita bahas nanti; untuk sekarang, asumsikan input berupa angka dan fokus pada logika rentang.

### 8. Contoh program kecil

**Penentu bilangan genap/ganjil:**

```python
angka = int(input("Angka: "))

if angka % 2 == 0:
    print(f"{angka} genap")
else:
    print(f"{angka} ganjil")
```

**Kalkulator diskon:**

```python
total = float(input("Total belanja: "))

if total >= 100000:
    diskon = 0.10
else:
    diskon = 0

bayar = total * (1 - diskon)
print(f"Diskon {diskon:.0%}. Bayar: Rp{bayar:.0f}")
```

**Cek login sederhana:**

```python
username = input("Username: ")
password = input("Password: ")

if username == "siswa" and password == "python123":
    print("Login berhasil")
else:
    print("Username atau password salah")
```

Perhatikan: perbandingan teks **peka huruf besar-kecil**. `"Siswa"` tidak sama dengan `"siswa"`.

## Praktik di Google Colab

### Langkah cepat
1. Buka `https://colab.research.google.com/` → **New notebook**.
2. Salin contoh ke sel, tekan **Shift + Enter**.
3. Untuk `input()`, ketik nilai lalu Enter.

**Coba dulu contoh ini (cek hasilnya):**

```python
nilai = int(input("Nilai: "))
if nilai >= 75:
    print("Lulus")
else:
    print("Belum lulus")
```

**Hasil yang diharapkan:** jika kamu isi `80` muncul `Lulus`; jika isi `60` muncul `Belum lulus`.

**Kalau error:** cek apakah input sudah diubah ke `int()` dan indentasi setelah `if/else` sudah benar.

## Latihan interaktif

Kerjakan sebelum melihat kunci.

### Latihan 1: tebak hasil

```python
print(7 // 2)
print(7 % 2)
print(2 ** 3)
print(5 > 3 and 2 > 4)
print(not (5 > 3))
```

### Latihan 2: kategori umur

Minta umur, lalu tampilkan:

- `< 13` → "anak"
- `13–17` → "remaja"
- `18–59` → "dewasa"
- `>= 60` → "senior"

Gunakan `int(input(...))`.

### Latihan 3: ganjil/genap

Minta satu angka, tampilkan apakah genap atau ganjil. Gunakan `%`.

### Latihan 4: nilai valid

Minta nilai 0–100. Jika di luar rentang, tampilkan pesan error.

### Latihan 5: diskon bertingkat

- `>= 200000` → diskon 20%
- `>= 100000` → diskon 10%
- selain itu → 0%

Tampilkan diskon dan total bayar.

### Latihan 6: perbaiki error

```python
nilai = int(input("Nilai: "))

if nilai = 100:
    print("Sempurna")
elif nilai > 80
    print("Bagus")
else:
    print("Lanjut belajar")
```

<details>
<summary>Kunci</summary>

```python
# Latihan 1
# 3
# 1
# 8
# False
# False

# Latihan 2
umur = int(input("Umur: "))
if umur < 13:
    print("anak")
elif umur <= 17:
    print("remaja")
elif umur <= 59:
    print("dewasa")
else:
    print("senior")

# Latihan 3
angka = int(input("Angka: "))
if angka % 2 == 0:
    print("genap")
else:
    print("ganjil")

# Latihan 4
nilai = int(input("Nilai (0-100): "))
if 0 <= nilai <= 100:
    print("Valid")
else:
    print("Harus 0 sampai 100")

# Latihan 5
total = float(input("Total: "))
if total >= 200000:
    diskon = 0.20
elif total >= 100000:
    diskon = 0.10
else:
    diskon = 0
print(f"Diskon: {diskon:.0%} · Bayar: {total * (1 - diskon):.0f}")

# Latihan 6
nilai = int(input("Nilai: "))
if nilai == 100:          # = -> ==
    print("Sempurna")
elif nilai > 80:          # tambah titik dua
    print("Bagus")
else:
    print("Lanjut belajar")
```

</details>

[Unduh latihan + kunci (Markdown)](/files/python-dasar/latihan-python-2-id.md)

## Error umum

| Pesan error | Penyebab | Perbaikan |
|---|---|---|
| `SyntaxError: invalid syntax` | Lupa `:` atau memakai `=` di kondisi | `if x == 5:` |
| `IndentationError` | Baris di dalam `if` tidak menjorok | Pakai 4 spasi konsisten |
| `TypeError` | Membandingkan teks dengan angka | Konversi dengan `int()`/`float()` |
| `ValueError` | `int("halo")` | Pastikan input angka |
| Logika salah | Urutan `elif` keliru | Mulai dari kondisi paling ketat |

## Miskonsepsi umum

| Miskonsepsi | Kenyataannya |
|---|---|
| "`=` dan `==` sama saja" | `=` memberi nilai; `==` membandingkan |
| "`elif` bisa ditulis `else if`" | Di Python, gunakan `elif` |
| "Spasi tidak penting" | Indentasi adalah bagian sintaks Python |
| "`bool('0')` pasti False" | Teks `"0"` dianggap True; hanya `0` angka yang False |
| "Urutan `elif` tidak berpengaruh" | Urutan berpengaruh besar |
| "AI bisa langsung memastikan logika saya benar" | AI bisa salah; uji dengan kasus yang berbeda |

## Etika memakai AI

AI boleh dipakai untuk menjelaskan error, meminta contoh, atau memberi soal. AI tidak boleh menggantikan percobaanmu. Aturan praktisnya: **uji sendiri setiap jawaban AI** dengan minimal tiga input berbeda.

## Video belajar

[Python Tutorial for Beginners 6: Conditionals and Booleans](https://www.youtube.com/watch?v=DZwmZ8Usvnk)

*Video: Corey Schafer via YouTube, 16:28. Diakses 2026-12-24.*

[Python Booleans](https://www.youtube.com/watch?v=9OK32jb_TdI)

*Video: Socratica via YouTube, 4:39. Diakses 2026-12-24.*

## Cek hasil belajarmu

- [ ] Aku bisa menjelaskan beda `/`, `//`, dan `%`.
- [ ] Aku bisa menulis `if/elif/else` dengan indentasi benar.
- [ ] Aku bisa menggabungkan kondisi dengan `and`/`or`/`not`.
- [ ] Aku menguji program dengan minimal 3 input berbeda (termasuk kasus batas).

## Ringkasan

- Operator aritmatika menghitung; `//` dan `%` berguna untuk jam/menit dan ganjil-genap.
- Operator perbandingan menghasilkan `True`/`False`.
- `and` butuh keduanya benar; `or` butuh salah satu; `not` membalik.
- `if / elif / else` memilih jalur; urutan `elif` dan indentasi harus benar.
- `input()` menghasilkan teks; konversi dulu untuk angka.
- Validasi rentang dengan `0 <= nilai <= 100`.
- Uji logika dengan beberapa kasus, bukan hanya satu.
