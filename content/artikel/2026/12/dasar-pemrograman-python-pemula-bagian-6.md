---
title: "Dasar Pemrograman Python untuk Pemula (Bagian 6: Error Handling & File)"
date: 2026-12-24
publishedAt: "2026-12-23T21:28:10Z"
description: "Tutorial Python ringan bagian 6: try/except/else/finally, jenis error umum, membaca dan menulis file dengan with open, dan latihan di Google Colab."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "error-handling", "file"]
tags: ["informatika-sma", "kelas-xi", "python", "pemrograman"]
seri:
  id: python-dasar-pemula
  judul: "Dasar Pemrograman Python untuk Pemula"
  bagian: 6
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "dokumentasi resmi; akses 2026-12-24"
  - nama: "Python Documentation - Errors and Exceptions"
    url: "https://docs.python.org/3/tutorial/errors.html"
    catatan: "referensi try/except; akses 2026-12-24"
  - nama: "Python Documentation - Input and Output"
    url: "https://docs.python.org/3/tutorial/inputoutput.html"
    catatan: "referensi file I/O; akses 2026-12-24"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "platform latihan interaktif; akses 2026-12-24"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-6/cover.svg"
draft: false
---

Program pemula biasanya berhenti mendadak saat pengguna mengetik huruf padahal diminta angka, atau saat file yang dicari tidak ada. Program yang lebih baik tidak hanya benar ketika semuanya lancar; ia juga menangani hal yang tidak terduga.

Di bagian ini kita belajar dua hal yang saling terkait:

1. **Error handling**: menangkap kesalahan agar program tidak berhenti.
2. **File**: menyimpan data agar tidak hilang saat program ditutup.

## Kenapa ini penting?

Program yang baik bukan cuma “jalan saat input benar”, tapi juga tetap aman saat input salah atau file tidak ada. Menyimpan ke file juga membuat datamu tidak hilang saat program ditutup.

![Ilustrasi kode try except dan with open untuk menyimpan nilai, di samping ikon file nilai.txt yang tersimpan](/images/artikel/dasar-pemrograman-python-pemula-bagian-6/cover.svg)

## Tujuan belajar

Setelah praktik ini, kamu diharapkan dapat:

- Membedakan kesalahan sintaks dan exception saat program berjalan.
- Membaca pesan traceback.
- Memakai `try`, `except`, `else`, dan `finally`.
- Menangkap jenis exception yang spesifik.
- Menjelaskan enam exception yang sering muncul.
- Membaca dan menulis file teks dengan `with open()`.
- Menangani file yang tidak ada.
- Menyimpan dan membaca data sederhana.
- Menjaga keamanan data saat menulis file.

## Konsep inti

### 1. SyntaxError vs exception

```python
print("Halo"     # SyntaxError: kurung tidak ditutup
```

Kesalahan sintaks ditemukan **sebelum** program berjalan.

```python
angka = int("abc")   # ValueError saat berjalan
```

Kesalahan saat berjalan disebut **exception**. Sebagian bisa ditangani.

### 2. Membaca traceback

```text
Traceback (most recent call last):
  File "main.py", line 2, in <module>
    angka = int("abc")
ValueError: invalid literal for int() with base 10: 'abc'
```

Baca dari **baris terakhir**: nama exception dan penjelasannya. Lalu lihat nama file dan nomor baris.

### 3. try / except

```python
try:
    angka = int(input("Angka: "))
    print(angka * 2)
except ValueError:
    print("Itu bukan angka.")
```

Blok `try` dicoba. Jika muncul `ValueError`, blok `except` dijalankan. Jika tidak, `except` dilewati.

```python
try:
    angka = int("abc")
except ValueError as e:
    print("Bukan angka:", e)
```

`as e` menyimpan objek exception untuk dilihat pesannya.

### 4. Tangkap yang spesifik

```python
# kurang baik: menelan semua kesalahan
try:
    proses()
except:
    pass
```

```python
# lebih baik
try:
    proses()
except FileNotFoundError:
    print("File tidak ditemukan.")
except ValueError:
    print("Data tidak valid.")
```

Menangkap semua tanpa alasan membuat bug sulit ditemukan. Tangkap yang kamu tahu cara menanganinya.

### 5. else dan finally

```python
try:
    angka = int("5")
except ValueError:
    print("error")
else:
    print("berhasil", angka)
finally:
    print("selesai")
```

Output:

```text
berhasil 5
selesai
```

- `else`: dijalankan jika tidak ada exception.
- `finally`: selalu dijalankan, cocok untuk menutup resource.

![Empat blok try: jalankan, except menangkap error tertentu, else jika tidak ada error, finally selalu dijalankan](/images/artikel/dasar-pemrograman-python-pemula-bagian-6/alur-try-except.svg)

### 6. Exception yang sering muncul

| Exception | Contoh | Arti |
|---|---|---|
| `ValueError` | `int("abc")` | Nilai tidak cocok |
| `ZeroDivisionError` | `10 / 0` | Pembagian nol |
| `FileNotFoundError` | `open("tidak-ada.txt")` | File tidak ditemukan |
| `KeyError` | `d["tidak-ada"]` | Kunci tidak ada |
| `IndexError` | `[1, 2][5]` | Indeks di luar batas |
| `TypeError` | `"5" + 5` | Tipe tidak cocok |

### 7. Membaca file

```python
with open("catatan.txt", "r", encoding="utf-8") as f:
    isi = f.read()

print(isi)
```

`with open()` menutup file otomatis setelah blok selesai.

Membaca baris per baris:

```python
with open("catatan.txt", "r", encoding="utf-8") as f:
    for baris in f:
        print(baris.strip())
```

### 8. Menulis file

```python
with open("catatan.txt", "w", encoding="utf-8") as f:
    f.write("baris 1\n")
    f.write("baris 2\n")
```

| Mode | Arti |
|---|---|
| `"r"` | Baca (default) |
| `"w"` | Tulis, **menimpa** isi lama |
| `"a"` | Tambah di akhir |
| `"x"` | Buat baru; gagal jika sudah ada |

```python
with open("catatan.txt", "a", encoding="utf-8") as f:
    f.write("baris 3\n")
```

![Dua kartu baca dan tulis file, dengan mode r, w, a, x dan catatan bahwa with menutup file otomatis](/images/artikel/dasar-pemrograman-python-pemula-bagian-6/file-baca-tulis.svg)

### 9. File tidak ada

```python
try:
    with open("data.txt", "r", encoding="utf-8") as f:
        isi = f.read()
except FileNotFoundError:
    print("File belum ada. Mulai dengan data kosong.")
    isi = ""
```

### 10. Data sederhana: baca dan tulis nilai

```python
# tulis
nilai = [80, 90, 70]
with open("nilai.txt", "w", encoding="utf-8") as f:
    for n in nilai:
        f.write(f"{n}\n")

# baca
nilai_baru = []
with open("nilai.txt", "r", encoding="utf-8") as f:
    for baris in f:
        nilai_baru.append(int(baris.strip()))

print(nilai_baru)
print(sum(nilai_baru) / len(nilai_baru))
```

### 11. Praktik aman

- Jangan menyimpan data pribadi di file yang akan dibagikan.
- Jangan menimpa file penting dengan mode `"w"` tanpa backup.
- Pakai `encoding="utf-8"` agar huruf Indonesia aman.
- Tutup file dengan `with`.
- Saat mengunggah ke Colab, file hanya hidup selama runtime; unduh jika perlu disimpan.

## Praktik di Google Colab

1. Buka `https://colab.research.google.com/` → **New notebook**.
2. Coba contoh `try/except` untuk input angka.
3. Coba contoh `with open()` untuk menulis lalu membaca file.

**Coba dulu (hasil yang diharapkan):**

```python
try:
    angka = int("abc")
except ValueError:
    print("Input harus angka")
```

Output yang diharapkan: `Input harus angka` (program tidak crash).

```python
with open("contoh.txt", "w", encoding="utf-8") as f:
    f.write("halo\n dunia\n")

with open("contoh.txt", "r", encoding="utf-8") as f:
    print(f.read())
```

File akan muncul di panel **Files** di sebelah kiri Colab. Runtime yang di-reset akan menghapus file sementara.

## Latihan interaktif

### Latihan 1: validasi angka

Minta angka. Jika pengguna mengetik huruf, tampilkan "bukan angka" dengan `try/except`.

### Latihan 2: pembagian aman

Minta dua angka, tampilkan `a / b`. Tangani pembagian nol.

### Latihan 3: baca file

Buat file `daftar.txt` berisi tiga nama. Baca dan tampilkan setiap nama.

### Latihan 4: tambah ke file

Tambahkan satu nama lagi dengan mode `"a"`, lalu baca kembali.

### Latihan 5: jumlahkan nilai dari file

Tulis 5 nilai ke `nilai.txt`, baca kembali, tampilkan rata-rata.

### Latihan 6: perbaiki error

```python
try:
    print(10 / 0)
except ValueError:
    print("salah")
```

Apa yang terjadi? Perbaiki agar menangkap error yang benar.

<details>
<summary>Kunci</summary>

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

</details>

[Unduh latihan + kunci (Markdown)](/files/python-dasar/latihan-python-6-id.md)

## Miskonsepsi umum

| Miskonsepsi | Kenyataannya |
|---|---|
| "`except:` adalah cara paling aman" | Menelan semua bug; tangkap yang spesifik |
| "File otomatis tertutup" | Hanya jika memakai `with` atau ditutup manual |
| "Mode `w` menambah isi" | `w` menimpa; `a` menambah |
| "Path file sama di semua tempat" | Tergantung direktori kerja |
| "Error berarti program harus berhenti" | Banyak error bisa ditangani |
| "AI bisa menjamin kode error-free" | AI bisa salah; uji kasusnya |

## Video belajar

[Using Try/Except Blocks for Error Handling](https://www.youtube.com/watch?v=NIWwJbo-9_8)

*Video: Corey Schafer via YouTube, 10:34. Diakses 2026-12-24.*

[File Objects - Reading and Writing to Files](https://www.youtube.com/watch?v=Uh2ebFW8OYM)

*Video: Corey Schafer via YouTube, 24:33. Diakses 2026-12-24.*

## Cek hasil belajarmu

- [ ] Aku bisa menjelaskan beda syntax error dan exception.
- [ ] Aku bisa memakai `try/except` untuk input yang salah.
- [ ] Aku bisa membaca/menulis file dengan `with open()`.
- [ ] Aku tahu risiko mode `"w"` (menimpa file).

## Ringkasan

- Exception terjadi saat program berjalan; tangani yang spesifik.
- `try/except/else/finally` memberi kontrol.
- `with open()` menutup file otomatis.
- Mode `r` membaca, `w` menimpa, `a` menambah.
- Pakai `encoding="utf-8"`.
- Selalu uji dengan file yang ada dan tidak ada.
- Jangan simpan atau bagikan data pribadi.
