---
title: "Dasar Pemrograman Python untuk Pemula (Bagian 1: Variabel, Tipe Data, Input-Output)"
date: 2026-12-24
publishedAt: "2026-12-23T17:26:37Z"
description: "Tutorial Python ringan untuk kelas XI: variabel, tipe data, input, output, f-string, konversi, error umum, dan latihan interaktif di Google Colab."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "variabel", "input-output"]
tags: ["informatika-sma", "kelas-xi", "python", "pemrograman"]
seri:
  id: python-dasar-pemula
  judul: "Dasar Pemrograman Python untuk Pemula"
  bagian: 1
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "dokumentasi resmi; akses 2026-12-24"
  - nama: "Python Documentation - Built-in Types"
    url: "https://docs.python.org/3/library/stdtypes.html"
    catatan: "referensi tipe data resmi; akses 2026-12-24"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "platform latihan interaktif; akses 2026-12-24"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-1/cover.svg"
draft: false
---

Python adalah salah satu bahasa pemrograman yang paling ramah untuk pemula. Kodenya pendek, mudah dibaca, dan langsung bisa dijalankan di browser.

Di bagian 1 ini kita akan mempelajari tiga hal dasar:

1. **Variabel**: menyimpan nilai dengan nama.
2. **Tipe data**: mengenali apakah nilai itu teks, angka, atau benar/salah.
3. **Input dan output**: menerima ketikan pengguna dan menampilkan hasil.

Semuanya lewat latihan kecil yang bisa langsung dicoba. Tidak perlu instalasi: kita akan memakai **Google Colab**, notebook Python yang berjalan di browser. Ini bagian 1 dari jalur [Python Dasar di Mulai di Sini](/mulai/); setelah ini lanjut ke [Bagian 2: Operator, Percabangan, dan Logika Boolean](/artikel/2026/12/dasar-pemrograman-python-pemula-bagian-2/).

## Kenapa mulai dari sini?

Kalau variabel, tipe data, dan input/output sudah paham, kamu akan lebih mudah memahami materi Python berikutnya (percabangan, perulangan, fungsi). Kesalahan pemula paling sering terjadi di sini, jadi kita rapikan dari awal.

![Ilustrasi: editor kode Python berisi variabel dan f-string, di samping panel output yang menampilkan sapaan dan tipe data](/images/artikel/dasar-pemrograman-python-pemula-bagian-1/cover.svg)

## Persiapan

- Akun Google (untuk Colab).
- Browser modern.
- Koneksi internet.

## Tujuan belajar

Setelah praktik ini, kamu diharapkan dapat:

- Membuat variabel dan menjelaskan aturan penamaannya.
- Membedakan tipe data `str`, `int`, `float`, dan `bool`.
- Memakai `print()` dan `input()` dengan benar.
- Mengubah tipe data dengan `int()`, `float()`, dan `str()`.
- Menjelaskan mengapa `"5" + "3"` berbeda dari `5 + 3`.
- Memperbaiki empat error umum pemula.
- Membuat program kecil yang menerima input dan menampilkan hasil.

## Konsep inti

### 1. Variabel: nama untuk sebuah nilai

```python
nama = "Alya"
umur = 16
tinggi = 160.5
aktif = True
```

Tanda `=` berarti **memberi nilai**, bukan "sama dengan". Untuk membandingkan, nanti kita memakai `==`.

Aturan nama variabel:

- Huruf kecil, angka, dan garis bawah: `nama_siswa`, `nilai1`.
- Tidak boleh diawali angka: `1nilai` salah.
- Tidak boleh ada spasi: `nama siswa` salah.
- Peka huruf besar-kecil: `Nama` dan `nama` berbeda.
- Jangan memakai kata kunci Python seperti `if`, `for`, `class`.
- Gunakan nama yang menjelaskan isi: `suhu_celsius` lebih baik daripada `x`.

Gaya yang lazim di Python: **snake_case** (`rata_rata`, `jumlah_siswa`).

### 2. Tipe data dasar

```python
nama = "Alya"        # str  (teks)
umur = 16            # int  (bilangan bulat)
tinggi = 160.5       # float (bilangan desimal)
aktif = True         # bool (benar/salah)
kosong = None        # NoneType (belum ada nilai)
```

Cek tipe dengan `type()`:

```python
print(type(nama))
print(type(umur))
```

Output:

```text
<class 'str'>
<class 'int'>
```

Kenapa penting? Karena operasi bergantung pada tipe:

```python
print(5 + 3)       # 8
print("5" + "3")   # 53 (teks disambung)
print("5" * 3)     # 555 (teks diulang)
```

![Diagram empat kotak variabel: nama berisi teks, umur berisi bilangan bulat, tinggi berisi desimal, aktif berisi boolean, masing-masing dengan tipe datanya](/images/artikel/dasar-pemrograman-python-pemula-bagian-1/variabel-tipe.svg)

### 3. Output: print()

```python
nama = "Alya"
umur = 16

print("Halo!")
print("Nama:", nama)
print("Umur:", umur)
print("Nama:", nama, "Umur:", umur)
```

- `print("Halo!")` menampilkan teks.
- `print("Nama:", nama)` menampilkan dua nilai dipisah spasi.
- Koma menambahkan pemisah otomatis.

Atur pemisah dan akhir baris:

```python
print("A", "B", sep="-")      # A-B
print("Baris ini", end=" ")
print("nyambung")             # Baris ini nyambung
```

### 4. f-string: cara modern menyusun teks

```python
nama = "Alya"
umur = 16
print(f"Halo, {nama}! Umurmu {umur} tahun.")
```

Output:

```text
Halo, Alya! Umurmu 16 tahun.
```

Isi `{...}` diganti dengan nilai variabel. f-string lebih mudah dibaca daripada menambahkan banyak `+`.

```python
print(f"Tahun depan umurmu {umur + 1} tahun.")
```

### 5. Input: menerima ketikan pengguna

```python
nama = input("Siapa namamu? ")
print(f"Halo, {nama}!")
```

Saat dijalankan, program menunggu kamu mengetik, lalu menekan Enter.

**Penting:** `input()` selalu mengembalikan **teks** (`str`), walaupun kamu mengetik angka.

```python
umur = input("Umurmu? ")
print(type(umur))   # <class 'str'>
```

Jika langsung ditambah:

```python
umur = input("Umurmu? ")
print(umur + 1)
```

Muncul `TypeError`, karena teks tidak bisa ditambah angka.

### 6. Konversi tipe

```python
umur_teks = input("Umurmu? ")
umur = int(umur_teks)
print(f"Tahun depan: {umur + 1}")
```

| Fungsi | Mengubah menjadi | Contoh | Hasil |
|---|---|---|---|
| `int()` | bilangan bulat | `int("42")` | `42` |
| `float()` | bilangan desimal | `float("3.14")` | `3.14` |
| `str()` | teks | `str(17)` | `"17"` |

Versi ringkasnya:

```python
umur = int(input("Umurmu? "))
```

```python
nilai = float(input("Nilai: "))
```

```python
jumlah = int(input("Jumlah: "))
```

### 7. Alur input → proses → output

```text
input()  →  teks (str)  →  konversi (int/float)  →  proses  →  print()
```

Contoh lengkap:

```python
panjang = float(input("Panjang: "))
lebar = float(input("Lebar: "))
luas = panjang * lebar
print(f"Luas: {luas}")
```

![Diagram alur input, konversi tipe, proses, dan output: input selalu menghasilkan teks, lalu int atau float dikonversi sebelum dihitung](/images/artikel/dasar-pemrograman-python-pemula-bagian-1/input-proses-output.svg)

## Praktik di Google Colab

### Langkah 1 — Buka notebook baru
1. Buka `https://colab.research.google.com/`.
2. Klik **New notebook**.
3. Klik sel kode.

**Hasil yang diharapkan:** kamu melihat satu sel kode kosong.

### Langkah 2 — Jalankan kode pertama
Ketik kode ini, lalu tekan **Shift + Enter**:

```python
nama = "Alya"
umur = 16
tinggi = 160.5
aktif = True

print(type(nama), type(umur), type(tinggi), type(aktif))
print(f"Halo, {nama}! Umur {umur} tahun, tinggi {tinggi} cm.")
```

**Output yang diharapkan:**

```text
<class 'str'> <class 'int'> <class 'float'> <class 'bool'>
Halo, Alya! Umur 16 tahun, tinggi 160.5 cm.
```

**Kalau belum sama:** cek tanda kutip, kurung, dan pastikan tidak ada typo nama variabel.

### Langkah 3 — Coba input
Buat sel baru, lalu jalankan:

```python
nama = input("Nama: ")
print(f"Halo, {nama}!")
```

Saat diminta, ketik namamu lalu tekan Enter.

**Hasil yang diharapkan:** program menyapa nama yang kamu ketik.

> Tips: Colab menyimpan otomatis ke Google Drive. Kamu juga bisa unduh file `.ipynb`.

## Contoh program kecil

### Contoh 1: kartu perkenalan

```python
nama = input("Nama: ")
kelas = input("Kelas: ")
hobi = input("Hobi: ")

print("=" * 30)
print(f"Nama : {nama}")
print(f"Kelas: {kelas}")
print(f"Hobi : {hobi}")
print("=" * 30)
```

`"=" * 30` membuat 30 karakter `=`.

### Contoh 2: rata-rata tiga nilai

```python
n1 = float(input("Nilai 1: "))
n2 = float(input("Nilai 2: "))
n3 = float(input("Nilai 3: "))

rata = (n1 + n2 + n3) / 3
print(f"Rata-rata: {rata:.2f}")
```

`:.2f` menampilkan dua angka di belakang koma.

### Contoh 3: konversi suhu

```python
celsius = float(input("Suhu Celsius: "))
fahrenheit = (celsius * 9 / 5) + 32
print(f"{celsius} °C = {fahrenheit:.1f} °F")
```

## Error umum pemula

| Pesan error | Artinya | Contoh | Perbaikan |
|---|---|---|---|
| `SyntaxError` | Penulisan tidak valid | `print("Halo)` | Lengkapi tanda kutip: `print("Halo")` |
| `NameError` | Nama belum didefinisikan | `print(nama)` sebelum `nama = ...` | Buat variabel dulu |
| `TypeError` | Operasi tidak cocok untuk tipe itu | `"16" + 1` | `int("16") + 1` |
| `ValueError` | Nilai tidak bisa dikonversi | `int("enam belas")` | Pastikan input berupa angka |
| `IndentationError` | Spasi/indentasi tidak konsisten | Campuran tab dan spasi | Pakai 4 spasi konsisten |

Cara membaca error: lihat **baris terakhir** yang berisi nama error dan penjelasannya, lalu lihat nomor baris di atasnya.

![Empat kartu error umum: SyntaxError, NameError, TypeError, ValueError, masing-masing dengan contoh kode dan perbaikannya](/images/artikel/dasar-pemrograman-python-pemula-bagian-1/error-map.svg)

## Latihan interaktif

Kerjakan di Colab. Jangan melihat kunci sebelum mencoba.

### Latihan 1: sapaan

Minta nama pengguna, lalu tampilkan `Halo, <nama>!`.

```python
nama = input("Nama: ")
# tulis kode di sini
```

### Latihan 2: umur tahun depan

Minta umur, lalu tampilkan umur tahun depan. Pastikan hasilnya angka, bukan teks.

```python
umur = input("Umur: ")
# tulis kode di sini
```

### Latihan 3: luas persegi panjang

Minta panjang dan lebar (boleh desimal), lalu tampilkan luasnya.

### Latihan 4: tebak hasil

Tanpa menjalankan, tebak output baris berikut. Lalu cek di Colab.

```python
print("5" + "3")
print(5 + 3)
print("5" * 2)
print(int("5") + 3)
```

### Latihan 5: perbaiki error

```python
umur = input("Umur: ")
print(umur + 1)
```

Jelaskan mengapa error, lalu perbaiki.

### Latihan 6 (bonus): menit ke jam

Minta jumlah menit, lalu tampilkan dalam bentuk `X jam Y menit`. Gunakan `//` (pembagian bulat) dan `%` (sisa bagi).

```python
total = int(input("Menit: "))
# 135 menit -> 2 jam 15 menit
```

<details>
<summary>Kunci</summary>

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
# 53, 8, 55, 8

# Latihan 5
# input() menghasilkan str; "16" + 1 -> TypeError
umur = int(input("Umur: "))
print(umur + 1)

# Latihan 6
total = int(input("Menit: "))
jam = total // 60
menit = total % 60
print(f"{jam} jam {menit} menit")
```

</details>

[Unduh latihan + kunci (Markdown)](/files/python-dasar/latihan-python-1-id.md)

## Tips menulis kode pemula

- Satu baris, satu ide. Jangan menumpuk semuanya dalam satu baris.
- Beri nama yang jelas: `nilai_akhir`, bukan `x`.
- `print()` nilai di tengah program untuk melihat isi variabel.
- Ubah satu hal, jalankan, lalu lihat hasilnya.
- Baca error dari baris terakhir ke atas.
- Jika error membingungkan, coba potongan kode yang lebih kecil.

## Etika memakai AI saat belajar

AI boleh dipakai untuk:

- menjelaskan pesan error,
- meminta contoh tambahan,
- mengoreksi kode yang sudah kamu tulis,
- membuat soal latihan.

AI tidak boleh dipakai untuk:

- menyerahkan kode yang tidak kamu pahami,
- menghindari percobaan pertama,
- menyalin jawaban tanpa menguji.

Aturan praktisnya: **kalau kamu tidak bisa menjelaskan kodenya, itu belum kodenya kamu**.

## Miskonsepsi umum

| Miskonsepsi | Kenyataannya |
|---|---|
| "Variabel harus diawali `$`" | Python tidak memakai `$`; cukup nama biasa |
| "`=` berarti sama dengan" | `=` memberi nilai; `==` membandingkan |
| "Angka yang diketik otomatis jadi angka" | `input()` selalu menghasilkan teks |
| "Python butuh titik koma di akhir baris" | Tidak; baris baru sudah cukup |
| "Error berarti komputer rusak" | Error biasanya berarti ada kesalahan kecil di kode |
| "AI selalu tahu kenapa kode saya error" | AI bisa salah; uji perbaikannya sendiri |

## Video belajar

[Python for Beginners – Full Course](https://www.youtube.com/watch?v=eWRfhZUzrAc)

*Video: freeCodeCamp.org via YouTube, 4:39:59. Diakses 2026-12-24.*

[Google Colab for Python Beginners](https://www.youtube.com/watch?v=5sgJsCah9bs)

*Video: Visually Explained via YouTube, 7:45. Diakses 2026-12-24.*

## Cek hasil belajarmu

Kamu sudah paham bagian 1 ini kalau kamu bisa:

- [ ] Membuat variabel dengan nama yang jelas (snake_case).
- [ ] Menjelaskan beda `str`, `int`, `float`, `bool`.
- [ ] Memakai `input()` lalu mengubahnya ke `int()`/`float()` saat perlu hitung.
- [ ] Menjelaskan kenapa `"5" + "3"` hasilnya `"53"`.
- [ ] Memperbaiki error sederhana seperti `TypeError` atau `NameError`.

## Ringkasan

- Variabel adalah nama untuk nilai; gunakan `snake_case` dan nama yang jelas.
- Tipe dasar: `str`, `int`, `float`, `bool`, `None`; cek dengan `type()`.
- `print()` menampilkan; f-string menyusun teks dengan rapi.
- `input()` selalu menghasilkan teks; konversi dengan `int()` atau `float()`.
- Operasi bergantung pada tipe: `"5" + "3"` berbeda dari `5 + 3`.
- Error umum: `SyntaxError`, `NameError`, `TypeError`, `ValueError`.
- Cara belajar yang aman: ubah satu hal kecil, jalankan, lalu baca hasil/error-nya.
