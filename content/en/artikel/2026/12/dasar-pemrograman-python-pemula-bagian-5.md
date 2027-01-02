---
title: "Python Programming Basics for Beginners (Part 5: Strings & Dictionaries)"
date: 2026-12-24
publishedAt: "2026-12-23T21:28:08Z"
description: "A light Python tutorial part 5: string indexes and slices, text methods, key-value dictionaries, get, items, and interactive exercises in Google Colab."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "string", "dictionary"]
tags: ["informatika-sma", "kelas-xi", "python", "pemrograman"]
seri:
  id: python-dasar-pemula
  judul: "Python Programming Basics for Beginners"
  bagian: 5
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "official documentation; accessed 2026-12-24"
  - nama: "Python Documentation - Data Structures"
    url: "https://docs.python.org/3/tutorial/datastructures.html"
    catatan: "dictionary reference; accessed 2026-12-24"
  - nama: "Python Documentation - Built-in Types (str)"
    url: "https://docs.python.org/3/library/stdtypes.html"
    catatan: "string method reference; accessed 2026-12-24"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "interactive practice platform; accessed 2026-12-24"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-5/cover.svg"
draft: false
lang: en
---

In Part 3 we stored many values in a **list**. But a list uses numeric indexes: `data[0]`, `data[1]`. Often we want to store data by **name**, not number.

For example:

```python
nilai = {"Alya": 80, "Budi": 90}
print(nilai["Alya"])   # 80
```

That is a **dictionary**: key-value pairs.

In this article we also go deeper into **strings** (text): taking slices, changing case, splitting words, and joining them back. The two are often used together, for example when counting words in text.

## Why does this matter?

A lot of real data is text (names, answers, sentences) or labeled data (name→score, item→price). Strings and dictionaries help you process that kind of data cleanly.

![Illustration of the string HALO DUNIA with indexes and the slice DUNIA, next to a student score dictionary of key-value pairs](/images/artikel/dasar-pemrograman-python-pemula-bagian-5/cover.svg)

> Note: code comments and sample strings stay in Indonesian. The logic is the same; translate them if you prefer.

## Learning goals

After this practice, you should be able to:

- Access characters with indexes and slices.
- Explain why strings cannot be changed directly.
- Use common string methods.
- Create, access, add, and delete dictionary items.
- Tell `d["k"]` apart from `d.get("k")`.
- Loop over a dictionary with `keys()`, `values()`, and `items()`.
- Choose a list or a dictionary for the data shape.
- Build a small word-count program.

## Core concepts

### 1. String indexes and slices

```python
s = "Halo Dunia"

print(s[0])      # H
print(s[-1])     # a
print(s[1:4])    # alo
print(s[:4])     # Halo
print(s[5:])     # Dunia
```

Slice rule `s[start:stop]`:

- Start at index `start`.
- Stop **before** index `stop`.
- Empty `start` means 0.
- Empty `stop` means the end.

```python
print(s[::2])    # Hl ui  (every 2nd character)
print(s[::-1])   # ainuD olaH (reversed)
```

![The string HALO DUNIA with indexes 0–9 and slice examples: 5:10 gives DUNIA, 0:4 gives HALO](/images/artikel/dasar-pemrograman-python-pemula-bagian-5/string-index.svg)

### 2. Strings are immutable

```python
s = "Halo"
s[0] = "J"      # TypeError
```

What you can do: create a new string.

```python
s = "Halo"
s = "J" + s[1:]
print(s)        # Jalo
```

### 3. Common string methods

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

| Method | Purpose |
|---|---|
| `.strip()` | Remove spaces at both ends |
| `.lower()` / `.upper()` | Change case |
| `.replace(a, b)` | Replace part of the text |
| `.split()` | Turn it into a list of words |
| `.join(list)` | Join a list into text |
| `.startswith()` / `.endswith()` | Check start/end |
| `.find()` | First position (or -1) |
| `.count()` | Count occurrences |

All string methods **return a new string**; the original does not change.

### 4. Dictionary: key-value pairs

```python
nilai = {"Alya": 80, "Budi": 90}
```

- `"Alya"` is the **key**.
- `80` is the **value**.

```python
print(nilai["Alya"])        # 80
nilai["Citra"] = 70         # add
nilai["Budi"] = 95          # update
print(nilai)
del nilai["Citra"]          # delete
print(nilai)
```

Keys must be unique and of an immutable type (`str`, `int`, `tuple`). A list cannot be a key.

![Score dictionary with Alya 80, Budi 90, Citra 70, with access, add, update, delete, get, and items operations](/images/artikel/dasar-pemrograman-python-pemula-bagian-5/dict-visual.svg)

### 5. get: safe access

```python
nilai = {"Alya": 80}

print(nilai["Dewi"])          # KeyError
print(nilai.get("Dewi"))      # None
print(nilai.get("Dewi", 0))   # 0
```

`get()` helps when a key may not exist yet.

### 6. Looping over a dictionary

```python
nilai = {"Alya": 80, "Budi": 90, "Citra": 70}

for nama in nilai.keys():
    print(nama)

for n in nilai.values():
    print(n)

for nama, n in nilai.items():
    print(f"{nama}: {n}")
```

`items()` gives the key and value together.

### 7. Check keys, length, and conversion

```python
nilai = {"Alya": 80, "Budi": 90}

print("Alya" in nilai)     # True
print("Dewi" in nilai)     # False
print(len(nilai))          # 2
print(list(nilai))         # ['Alya', 'Budi']
```

### 8. List or dictionary?

| Need | Choice |
|---|---|
| Ordered items, many similar values | List |
| Data with labels/names | Dictionary |
| Fast access by name | Dictionary |
| Access by position | List |
| A list of student names | List |
| Each student's score by name | Dictionary |

They can also be combined: a list of dictionaries.

```python
siswa = [
    {"nama": "Alya", "nilai": 80},
    {"nama": "Budi", "nilai": 90},
]
print(siswa[0]["nama"])   # Alya
```

### 9. Example: counting words

```python
teks = "halo dunia halo"
hitung = {}

for kata in teks.split():
    hitung[kata] = hitung.get(kata, 0) + 1

print(hitung)   # {'halo': 2, 'dunia': 1}
```

This is a very useful dictionary pattern: **count occurrences with `get(key, 0) + 1`**.

## Practice in Google Colab

1. Open `https://colab.research.google.com/` → **New notebook**.
2. Run examples one by one, then change the values.

**Try this first (expected result):**

```python
siswa = {"Alya": 80, "Budi": 90}
siswa["Cici"] = 85
print(siswa["Alya"])
print(siswa.get("Doni", 0))
```

Expected output: `80` then `0`.

**If you get `KeyError`:** the key does not exist. Use `get()` or check with `in` first.

## Interactive exercises

### Exercise 1: slice text

Given `kalimat = "Informatika itu menyenangkan"`, show:

- the first and last character,
- the first 3 characters,
- the word "menyenangkan" using a slice (calculate the index first or use `split`).

### Exercise 2: tidy a name

Given `"   alya putri   "`, show the tidy version: no extra spaces and title case.

### Exercise 3: count letters

Count the letter `a` in `"Haloo aku sukaaaa"`.

### Exercise 4: student data

Create a dictionary with 3 students and their scores. Show:

- all names,
- the average score,
- the student with the highest score.

### Exercise 5: count words

From `"saya suka python saya suka belajar"`, create a dictionary of counts per word.

### Exercise 6: contact book

Create a contact dictionary (`name` → phone number). Add one, update one, delete one, then show all with `items()`.

### Exercise 7: fix the error

```python
data = {"Alya": 80}
print(data["Budi"])
```

Explain the cause and fix it two ways (`in` check and `get`).

<details>
<summary>Answer key</summary>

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
# way 1
if "Budi" in data:
    print(data["Budi"])
else:
    print("tidak ada")
# way 2
print(data.get("Budi", "tidak ada"))
```

</details>

[Download the exercises + key (Markdown)](/files/python-dasar/latihan-python-5-en.md)

## Common errors

| Message / symptom | Cause | Fix |
|---|---|---|
| `IndexError` | String/list index too large | Check `len()` |
| `KeyError` | Key not in the dictionary | Check `in` or use `get()` |
| `TypeError` | Changing a string directly | Build a new string |
| `AttributeError` | Calling a string method on a number | Check the type with `type()` |
| `TypeError: unhashable` | A list used as a dictionary key | Use str/int/tuple |

## Common misconceptions

| Misconception | Reality |
|---|---|
| "A string can be changed character by character" | No; strings are immutable |
| "`d["x"]` and `d.get("x")` are the same" | `d["x"]` errors if missing; `get` returns `None`/default |
| "Dictionary order does not matter" | Since Python 3.7, insertion order is preserved |
| "`split()` changes the original string" | It returns a new list |
| "A dictionary can use a list as a key" | No; keys must be immutable |
| "AI is always right about string methods" | Check the official documentation |

## Ethics of using AI

AI may be used to explain methods or give examples. AI must not be used to copy exercise answers. Test every example in Colab.

## Learning videos

[Python Tutorial for Beginners 2: Strings](https://www.youtube.com/watch?v=k9TUPpGqYTo)

*Video: Corey Schafer via YouTube, 21:11. Accessed 2026-12-24.*

[Python Tutorial for Beginners 5: Dictionaries](https://www.youtube.com/watch?v=daefaLgNkw0)

*Video: Corey Schafer via YouTube, 9:59. Accessed 2026-12-24.*

## Check your understanding

- [ ] I can take a string slice.
- [ ] I can explain why strings are immutable.
- [ ] I can create a dictionary and access values safely (`get()`).
- [ ] I can choose when to use a list vs a dictionary.

## Summary

- Strings are accessed by index and slice; strings are immutable.
- String methods return new strings.
- A dictionary stores key-value pairs; keys are unique and immutable.
- `get()` is safe for keys that may not exist.
- `items()` loops over keys and values together.
- Choose a list for order, a dictionary for labeled data.
- `hitung[k] = hitung.get(k, 0) + 1` is the counting pattern.
