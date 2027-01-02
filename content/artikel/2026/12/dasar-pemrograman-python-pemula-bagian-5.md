---
title: "Dasar Pemrograman Python untuk Pemula (Bagian 5: String Lanjutan & Dictionary)"
date: 2026-12-24
publishedAt: "2026-12-23T21:28:08Z"
description: "Tutorial Python ringan bagian 5: indeks dan slice string, metode teks, dictionary key-value, get, items, dan latihan interaktif di Google Colab."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "string", "dictionary"]
tags: ["informatika-sma", "kelas-xi", "python", "pemrograman"]
seri:
  id: python-dasar-pemula
  judul: "Dasar Pemrograman Python untuk Pemula"
  bagian: 5
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "dokumentasi resmi; akses 2026-12-24"
  - nama: "Python Documentation - Data Structures"
    url: "https://docs.python.org/3/tutorial/datastructures.html"
    catatan: "referensi dictionary; akses 2026-12-24"
  - nama: "Python Documentation - Built-in Types (str)"
    url: "https://docs.python.org/3/library/stdtypes.html"
    catatan: "referensi metode string; akses 2026-12-24"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "platform latihan interaktif; akses 2026-12-24"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-5/cover.svg"
draft: false
---

Di Bagian 3 kita menyimpan banyak nilai dalam **list**. Tetapi list memakai nomor indeks: `data[0]`, `data[1]`. Sering kali kita ingin menyimpan data berdasarkan **nama**, bukan nomor.

Contohnya:

```python
nilai = {"Alya": 80, "Budi": 90}
print(nilai["Alya"])   # 80
```

Itu **dictionary**: pasangan kunci-nilai.

Di artikel ini kita juga memperdalam **string** (teks): mengambil potongan, mengubah huruf, memecah kata, dan menggabungkan kembali. Keduanya sering dipakai bersama, misalnya saat menghitung kata dalam teks.

## Kenapa ini penting?

Banyak data nyata berbentuk teks (nama, jawaban, kalimat) atau data berlabel (nama→nilai, barang→harga). String dan dictionary membantu kamu mengolah data seperti itu dengan rapi.

![Ilustrasi string HALO DUNIA dengan indeks dan potongan DUNIA, di samping dictionary nilai siswa berisi pasangan kunci-nilai](/images/artikel/dasar-pemrograman-python-pemula-bagian-5/cover.svg)

## Tujuan belajar

Setelah praktik ini, kamu diharapkan dapat:

- Mengakses karakter dengan indeks dan potongan (slice).
- Menjelaskan mengapa string tidak bisa diubah langsung.
- Memakai metode string yang umum.
- Membuat, mengakses, menambah, dan menghapus item dictionary.
- Membedakan `d["k"]` dan `d.get("k")`.
- Mengulang dictionary dengan `keys()`, `values()`, dan `items()`.
- Memilih list atau dictionary sesuai bentuk data.
- Membuat program kecil penghitung kata.

## Konsep inti

### 1. Indeks dan slice string

```python
s = "Halo Dunia"

print(s[0])      # H
print(s[-1])     # a
print(s[1:4])    # alo
print(s[:4])     # Halo
print(s[5:])     # Dunia
```

Aturan slice `s[mulai:selesai]`:

- Mulai dari indeks `mulai`.
- Berhenti **sebelum** indeks `selesai`.
- Jika `mulai` kosong, mulai dari 0.
- Jika `selesai` kosong, sampai akhir.

```python
print(s[::2])    # Hl ui  (tiap 2 karakter)
print(s[::-1])   # ainuD olaH (dibalik)
```

![String HALO DUNIA dengan indeks 0–9 dan contoh slice 5:10 menghasilkan DUNIA, 0:4 menghasilkan HALO](/images/artikel/dasar-pemrograman-python-pemula-bagian-5/string-index.svg)

### 2. String tidak bisa diubah (immutable)

```python
s = "Halo"
s[0] = "J"      # TypeError
```

Yang bisa dilakukan: membuat string baru.

```python
s = "Halo"
s = "J" + s[1:]
print(s)        # Jalo
```

### 3. Metode string yang sering dipakai

```python
s = "  Halo Dunia  "

print(s.strip())                 # "Halo Dunia"
print(s.lower())                 # "  halo dunia  "
print(s.upper())                 # "  HALO DUNIA  "
print(s.replace("Dunia", "Python"))  # "  Halo Python  "
print("Alya Budi".split())       # ['Alya', 'Budi']
print("-".join(["Alya", "Budi"])) # Alya-Budi
print("Halo".startswith("Ha"))   # True
print("Halo".endswith("lo"))     # True
print("Halo Dunia".find("Dunia")) # 5
print("Halo Dunia".count("a"))    # 2
print("Dunia" in "Halo Dunia")    # True
```

| Metode | Kegunaan |
|---|---|
| `.strip()` | Hapus spasi di awal/akhir |
| `.lower()` / `.upper()` | Ubah huruf |
| `.replace(a, b)` | Ganti bagian teks |
| `.split()` | Pecah menjadi list kata |
| `.join(list)` | Gabung list menjadi teks |
| `.startswith()` / `.endswith()` | Cek awal/akhir |
| `.find()` | Posisi pertama (atau -1) |
| `.count()` | Hitung kemunculan |

Semua metode string **mengembalikan string baru**; string asli tidak berubah.

### 4. Dictionary: pasangan kunci-nilai

```python
nilai = {"Alya": 80, "Budi": 90}
```

- `"Alya"` adalah **kunci** (key).
- `80` adalah **nilai** (value).

```python
print(nilai["Alya"])        # 80
nilai["Citra"] = 70         # tambah
nilai["Budi"] = 95          # ubah
print(nilai)
del nilai["Citra"]          # hapus
print(nilai)
```

Kunci harus unik dan bertipe yang tidak bisa diubah (`str`, `int`, `tuple`). List tidak bisa menjadi kunci.

![Dictionary nilai berisi Alya 80, Budi 90, Citra 70, dengan operasi akses, tambah, ubah, hapus, get, dan items](/images/artikel/dasar-pemrograman-python-pemula-bagian-5/dict-visual.svg)

### 5. get: akses aman

```python
nilai = {"Alya": 80}

print(nilai["Dewi"])          # KeyError
print(nilai.get("Dewi"))      # None
print(nilai.get("Dewi", 0))   # 0
```

`get()` berguna saat kunci mungkin belum ada.

### 6. Mengulang dictionary

```python
nilai = {"Alya": 80, "Budi": 90, "Citra": 70}

for nama in nilai.keys():
    print(nama)

for n in nilai.values():
    print(n)

for nama, n in nilai.items():
    print(f"{nama}: {n}")
```

`items()` memberi pasangan kunci dan nilai sekaligus.

### 7. Cek kunci, panjang, dan konversi

```python
nilai = {"Alya": 80, "Budi": 90}

print("Alya" in nilai)     # True
print("Dewi" in nilai)     # False
print(len(nilai))          # 2
print(list(nilai))         # ['Alya', 'Budi']
```

### 8. List atau dictionary?

| Kebutuhan | Pilihan |
|---|---|
| Urutan item, banyak data sejenis | List |
| Data dengan label/nama | Dictionary |
| Akses cepat berdasarkan nama | Dictionary |
| Akses berdasarkan posisi | List |
| Daftar nama siswa | List |
| Nilai tiap siswa berdasarkan nama | Dictionary |

Bisa juga digabung: list berisi dictionary.

```python
siswa = [
    {"nama": "Alya", "nilai": 80},
    {"nama": "Budi", "nilai": 90},
]
print(siswa[0]["nama"])   # Alya
```

### 9. Contoh: menghitung kata

```python
teks = "halo dunia halo"
hitung = {}

for kata in teks.split():
    hitung[kata] = hitung.get(kata, 0) + 1

print(hitung)   # {'halo': 2, 'dunia': 1}
```

Ini pola dictionary yang sangat berguna: **hitung kemunculan dengan `get(kunci, 0) + 1`**.

## Praktik di Google Colab

1. Buka `https://colab.research.google.com/` → **New notebook**.
2. Jalankan contoh satu per satu, lalu ubah nilainya.

**Coba dulu (hasil yang diharapkan):**

```python
siswa = {"Alya": 80, "Budi": 90}
siswa["Cici"] = 85
print(siswa["Alya"])
print(siswa.get("Doni", 0))
```

Output yang diharapkan: `80` lalu `0`.

**Kalau error `KeyError`:** kunci belum ada. Gunakan `get()` atau cek dulu dengan `in`.

## Latihan interaktif

### Latihan 1: potong teks

Diberikan `kalimat = "Informatika itu menyenangkan"`, tampilkan:

- karakter pertama dan terakhir,
- 3 karakter pertama,
- kata "menyenangkan" dengan slice (hitung indeksnya dulu atau pakai `split`).

### Latihan 2: rapikan nama

Diberikan `"   alya putri   "`, tampilkan versi rapi: tanpa spasi berlebih dan berawalan huruf besar.

### Latihan 3: hitung huruf

Hitung jumlah huruf `a` dalam `"Haloo aku sukaaaa"`.

### Latihan 4: data siswa

Buat dictionary berisi 3 siswa dan nilainya. Tampilkan:

- semua nama,
- rata-rata nilai,
- siswa dengan nilai tertinggi.

### Latihan 5: hitung kata

Dari kalimat `"saya suka python saya suka belajar"`, buat dictionary jumlah setiap kata.

### Latihan 6: buku kontak

Buat dictionary kontak (`nama` → nomor HP). Tambah satu kontak, ubah satu, hapus satu, lalu tampilkan semua dengan `items()`.

### Latihan 7: perbaiki error

```python
data = {"Alya": 80}
print(data["Budi"])
```

Jelaskan penyebabnya dan perbaiki dengan dua cara (cek `in` dan `get`).

<details>
<summary>Kunci</summary>

```python
# 1
kalimat = "Informatika itu menyenangkan"
print(kalimat[0], kalimat[-1])
print(kalimat[:3])
print(kalimat.split()[2])
print(kalimat[kalimat.find("menyenangkan"):])

# 2
nama = "   alya putri   ".strip().title()
print(nama)   # Alya Putri

# 3
teks = "Haloo aku sukaaaa"
print(teks.count("a"))   # 6

# 4
nilai = {"Alya": 80, "Budi": 90, "Citra": 70}
print(list(nilai))
print(sum(nilai.values()) / len(nilai))
tertinggi = max(nilai, key=nilai.get)
print(tertinggi, nilai[tertinggi])

# 5
teks = "saya suka python saya suka belajar"
hitung = {}
for kata in teks.split():
    hitung[kata] = hitung.get(kata, 0) + 1
print(hitung)

# 6
kontak = {"Alya": "0812", "Budi": "0813"}
kontak["Citra"] = "0814"
kontak["Alya"] = "0815"
del kontak["Budi"]
for nama, hp in kontak.items():
    print(nama, hp)

# 7
data = {"Alya": 80}
# cara 1
if "Budi" in data:
    print(data["Budi"])
else:
    print("tidak ada")
# cara 2
print(data.get("Budi", "tidak ada"))
```

</details>

[Unduh latihan + kunci (Markdown)](/files/python-dasar/latihan-python-5-id.md)

## Error umum

| Pesan / gejala | Penyebab | Perbaikan |
|---|---|---|
| `IndexError` | Indeks string/list terlalu besar | Cek `len()` |
| `KeyError` | Kunci tidak ada di dictionary | Cek `in` atau pakai `get()` |
| `TypeError` | String diubah langsung | Buat string baru |
| `AttributeError` | Memanggil metode string pada angka | Cek tipe dengan `type()` |
| `TypeError: unhashable` | List dipakai sebagai kunci dictionary | Pakai string/int/tuple |

## Miskonsepsi umum

| Miskonsepsi | Kenyataannya |
|---|---|
| "String bisa diubah per karakter" | Tidak; string immutable |
| "`d["x"]` dan `d.get("x")` sama" | `d["x"]` error jika tidak ada; `get` mengembalikan `None`/default |
| "Urutan dictionary tidak penting" | Sejak Python 3.7, urutan penyisipan dipertahankan |
| "`split()` mengubah string asli" | Ia mengembalikan list baru |
| "Dictionary bisa memakai list sebagai kunci" | Tidak; kunci harus immutable |
| "AI selalu benar soal metode string" | Cek dokumentasi resmi |

## Etika memakai AI

AI boleh dipakai untuk menjelaskan metode atau memberi contoh. AI tidak boleh dipakai untuk menyalin jawaban latihan. Uji setiap contoh di Colab.

## Video belajar

[Python Tutorial for Beginners 2: Strings](https://www.youtube.com/watch?v=k9TUPpGqYTo)

*Video: Corey Schafer via YouTube, 21:11. Diakses 2026-12-24.*

[Python Tutorial for Beginners 5: Dictionaries](https://www.youtube.com/watch?v=daefaLgNkw0)

*Video: Corey Schafer via YouTube, 9:59. Diakses 2026-12-24.*

## Cek hasil belajarmu

- [ ] Aku bisa mengambil potongan string dengan slice.
- [ ] Aku bisa menjelaskan kenapa string immutable.
- [ ] Aku bisa membuat dictionary dan mengambil nilai dengan aman (`get()`).
- [ ] Aku bisa memilih kapan pakai list dan kapan pakai dictionary.

## Ringkasan

- String diakses dengan indeks dan slice; string immutable.
- Metode string mengembalikan string baru.
- Dictionary menyimpan pasangan kunci-nilai; kunci harus unik dan immutable.
- `get()` aman untuk kunci yang mungkin belum ada.
- `items()` dipakai untuk mengulang kunci dan nilai.
- Pilih list untuk urutan, dictionary untuk data berlabel.
- Pola `hitung[k] = hitung.get(k, 0) + 1` berguna untuk menghitung kemunculan.
