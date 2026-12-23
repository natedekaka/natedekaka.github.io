# Python Exercise 5: Strings & Dictionaries

From the article "Python Programming Basics for Beginners (Part 5)".

Run it in Google Colab: https://colab.research.google.com/

## 1. Slice text

`kalimat = "Informatika itu menyenangkan"` → show the first/last character, the first 3 characters, and the word "menyenangkan".

## 2. Tidy a name

`"   alya putri   "` → show the tidy version (no extra spaces, title case).

## 3. Count letters

Count the letter `a` in `"Haloo aku sukaaaa"`.

## 4. Student data

Create a dictionary with 3 students and scores. Show all names, the average, and the highest-scoring student.

## 5. Count words

From `"saya suka python saya suka belajar"`, create a dictionary counting each word.

## 6. Contact book

Create a contact dictionary, add one, update one, delete one, and display with `items()`.

## 7. Fix the error

```python
data = {"Alya": 80}
print(data["Budi"])
```

Explain the cause and fix it two ways.

## Answer key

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

## Challenge

Write a program that takes one sentence and shows the 3 most frequent words.
