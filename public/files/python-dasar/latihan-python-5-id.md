# Latihan Python 5: String & Dictionary

Dari artikel "Dasar Pemrograman Python untuk Pemula (Bagian 5)".

Jalankan di Google Colab: https://colab.research.google.com/

## 1. Potong teks

`kalimat = "Informatika itu menyenangkan"` → tampilkan karakter pertama/terakhir, 3 karakter pertama, dan kata "menyenangkan".

## 2. Rapikan nama

`"   alya putri   "` → tampilkan versi rapi (tanpa spasi berlebih, Title Case).

## 3. Hitung huruf

Hitung jumlah huruf `a` dalam `"Haloo aku sukaaaa"`.

## 4. Data siswa

Buat dictionary 3 siswa + nilai. Tampilkan semua nama, rata-rata, dan siswa dengan nilai tertinggi.

## 5. Hitung kata

Dari `"saya suka python saya suka belajar"`, buat dictionary jumlah setiap kata.

## 6. Buku kontak

Buat dictionary kontak, tambah satu, ubah satu, hapus satu, tampilkan dengan `items()`.

## 7. Perbaiki error

```python
data = {"Alya": 80}
print(data["Budi"])
```

Jelaskan penyebab dan perbaiki dengan dua cara.

## Kunci

```python
# 1
kalimat = "Informatika itu menyenangkan"
print(kalimat[0], kalimat[-1])
print(kalimat[:3])
print(kalimat[kalimat.find("menyenangkan"):])

# 2
print("   alya putri   ".strip().title())

# 3
print("Haloo aku sukaaaa".count("a"))   # 6

# 4
nilai = {"Alya": 80, "Budi": 90, "Citra": 70}
print(list(nilai))
print(sum(nilai.values()) / len(nilai))
print(max(nilai, key=nilai.get))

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
print(data["Budi"] if "Budi" in data else "tidak ada")
print(data.get("Budi", "tidak ada"))
```

## Tantangan

Buat program yang menerima satu kalimat, lalu menampilkan 3 kata yang paling sering muncul.
