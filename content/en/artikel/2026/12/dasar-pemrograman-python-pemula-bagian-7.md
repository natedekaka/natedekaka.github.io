---
title: "Python Programming Basics for Beginners (Part 7: Mini Project - Grade App)"
date: 2026-12-24
publishedAt: "2026-12-23T21:28:12Z"
description: "The final Python project: a class grade app with a menu, list of dicts, functions, input validation, and file save/load, plus a grading rubric."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "proyek", "file"]
tags: ["informatika-sma", "kelas-xi", "python", "proyek"]
seri:
  id: python-dasar-pemula
  judul: "Python Programming Basics for Beginners"
  bagian: 7
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "official documentation; accessed 2026-12-24"
  - nama: "Python Documentation - Data Structures"
    url: "https://docs.python.org/3/tutorial/datastructures.html"
    catatan: "list and dictionary reference; accessed 2026-12-24"
  - nama: "Python Documentation - Errors and Exceptions"
    url: "https://docs.python.org/3/tutorial/errors.html"
    catatan: "try/except reference; accessed 2026-12-24"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "interactive practice platform; accessed 2026-12-24"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-7/cover.svg"
draft: false
lang: en
---

You now have all the building blocks: variables, data types, conditionals, loops, lists, dictionaries, functions, and error handling. Time to combine them into one genuinely useful program.

This project: a **simple class grade app** in the terminal. It can add students, show data, compute the average and highest score, save to a file, and load it again next time.

Small, but it covers the entire series.

## Why this project matters

This is the "put it together" exercise. The goal is not only that it runs, but that you understand the data structure, the functions, and how to handle input/errors.

![Illustration of the grade app in a terminal with a menu, student data for Alya and Budi, and an average and highest-score summary](/images/artikel/dasar-pemrograman-python-pemula-bagian-7/cover.svg)

> Note: code comments and sample strings stay in Indonesian. The logic is the same; translate them if you prefer.

## Learning goals

After this practice, you should be able to:

- Design a data structure for a simple app.
- Split a program into clear functions.
- Validate user input.
- Handle errors without crashing.
- Save and load data from a text file.
- Build a repeating menu with `while`.
- Test the app with several cases.
- Explain the design and its limits.

## How to work (recommended)

1. Start with the simplest version (add + show).
2. Add input validation (score 0–100).
3. Add average/highest calculation.
4. Add save/load file.
5. Test with wrong input (letters, out of range, empty/corrupted file).

**Expected result at each stage:** the program does not crash and the menu still works.

## Project specification

The app must:

1. Show a menu 1–5.
2. Add a student: name and score 0–100.
3. Show all students.
4. Compute the average and highest score.
5. Save data to `nilai.txt`.
6. Load data when the program starts.
7. Exit with menu 5.
8. Handle bad input without crashing.

[Download the project starter (Python)](/files/python-dasar/proyek-nilai-starter-en.py)

## Design

### Data structure

```python
data = [
    {"nama": "Alya", "nilai": 80},
    {"nama": "Budi", "nilai": 90},
]
```

The list keeps student order; the dictionary stores each student's attributes.

![Three student cards, each a dictionary with name and score, arranged in one list with indexes 0, 1, 2](/images/artikel/dasar-pemrograman-python-pemula-bagian-7/struktur-data.svg)

![Three student dictionaries with name and score inside one list, indexed 0, 1, 2](/images/artikel/dasar-pemrograman-python-pemula-bagian-7/struktur-data.svg)

### Functions

| Function | Job |
|---|---|
| `rata_rata(data)` | Compute the average score |
| `tertinggi(data)` | Find the student with the highest score |
| `tambah(data)` | Validate input, then add |
| `tampilkan(data)` | Print all students with numbers |
| `simpan(data)` | Write to the file |
| `muat()` | Read the file at startup |
| `main()` | Menu and main flow |

### App flow

```text
load file → show menu → choose
  ├─ 1: add → repeat
  ├─ 2: show → repeat
  ├─ 3: compute → repeat
  ├─ 4: save → repeat
  └─ 5: exit
```

![Flow diagram: load data, show menu, options 1-4 return to the menu, option 5 exits](/images/artikel/dasar-pemrograman-python-pemula-bagian-7/alur-aplikasi.svg)

![App flow diagram: load data, show menu, actions 1-4 return to the menu, option 5 exits](/images/artikel/dasar-pemrograman-python-pemula-bagian-7/alur-aplikasi.svg)

## Step by step

### Step 1: initial data

```python
data = [
    {"nama": "Alya", "nilai": 80},
    {"nama": "Budi", "nilai": 90},
]
```

### Step 2: calculation functions

```python
def rata_rata(data):
    if not data:
        return 0
    total = 0
    for s in data:
        total += s["nilai"]
    return total / len(data)

def tertinggi(data):
    if not data:
        return None
    hasil = data[0]
    for s in data:
        if s["nilai"] > hasil["nilai"]:
            hasil = s
    return hasil
```

`if not data` handles an empty list so there is no division by zero or `IndexError`.

### Step 3: add with validation

```python
def tambah(data):
    nama = input("Nama: ").strip()
    if not nama:
        print("Nama tidak boleh kosong.")
        return
    try:
        nilai = int(input("Nilai 0-100: "))
    except ValueError:
        print("Nilai harus angka.")
        return
    if not 0 <= nilai <= 100:
        print("Nilai harus 0-100.")
        return
    data.append({"nama": nama, "nilai": nilai})
    print(f"{nama} ditambahkan.")
```

Notice: three checks (empty name, not a number, out of range), none of which stop the program.

### Step 4: display

```python
def tampilkan(data):
    if not data:
        print("Belum ada data.")
        return
    for i, s in enumerate(data, start=1):
        print(f"{i}. {s['nama']}: {s['nilai']}")
```

### Step 5: save and load

```python
def simpan(data, path="nilai.txt"):
    with open(path, "w", encoding="utf-8") as f:
        for s in data:
            f.write(f"{s['nama']};{s['nilai']}\n")
    print(f"Disimpan ke {path}.")

def muat(path="nilai.txt"):
    data = []
    try:
        with open(path, "r", encoding="utf-8") as f:
            for baris in f:
                nama, nilai = baris.strip().split(";")
                data.append({"nama": nama, "nilai": int(nilai)})
    except FileNotFoundError:
        print("Belum ada file data. Mulai kosong.")
    return data
```

### Step 6: main menu

```python
def main():
    data = muat()
    while True:
        print("\n=== APLIKASI NILAI ===")
        print("1. Tambah siswa")
        print("2. Tampilkan semua")
        print("3. Rata-rata & tertinggi")
        print("4. Simpan")
        print("5. Keluar")
        pilih = input("Pilih (1-5): ").strip()

        if pilih == "1":
            tambah(data)
        elif pilih == "2":
            tampilkan(data)
        elif pilih == "3":
            print(f"Rata-rata: {rata_rata(data):.2f}")
            top = tertinggi(data)
            print(f"Tertinggi: {top['nama']} ({top['nilai']})" if top else "Belum ada data.")
        elif pilih == "4":
            simpan(data)
        elif pilih == "5":
            print("Sampai jumpa.")
            break
        else:
            print("Pilihan tidak valid.")

if __name__ == "__main__":
    main()
```

`if __name__ == "__main__":` means `main()` runs only when the file is executed directly, not when imported.

## Full code

```python
def rata_rata(data):
    if not data:
        return 0
    total = 0
    for s in data:
        total += s["nilai"]
    return total / len(data)

def tertinggi(data):
    if not data:
        return None
    hasil = data[0]
    for s in data:
        if s["nilai"] > hasil["nilai"]:
            hasil = s
    return hasil

def tambah(data):
    nama = input("Nama: ").strip()
    if not nama:
        print("Nama tidak boleh kosong.")
        return
    try:
        nilai = int(input("Nilai 0-100: "))
    except ValueError:
        print("Nilai harus angka.")
        return
    if not 0 <= nilai <= 100:
        print("Nilai harus 0-100.")
        return
    data.append({"nama": nama, "nilai": nilai})
    print(f"{nama} ditambahkan.")

def tampilkan(data):
    if not data:
        print("Belum ada data.")
        return
    for i, s in enumerate(data, start=1):
        print(f"{i}. {s['nama']}: {s['nilai']}")

def simpan(data, path="nilai.txt"):
    with open(path, "w", encoding="utf-8") as f:
        for s in data:
            f.write(f"{s['nama']};{s['nilai']}\n")
    print(f"Disimpan ke {path}.")

def muat(path="nilai.txt"):
    data = []
    try:
        with open(path, "r", encoding="utf-8") as f:
            for baris in f:
                nama, nilai = baris.strip().split(";")
                data.append({"nama": nama, "nilai": int(nilai)})
    except FileNotFoundError:
        print("Belum ada file data. Mulai kosong.")
    return data

def main():
    data = muat()
    while True:
        print("\n=== APLIKASI NILAI ===")
        print("1. Tambah siswa")
        print("2. Tampilkan semua")
        print("3. Rata-rata & tertinggi")
        print("4. Simpan")
        print("5. Keluar")
        pilih = input("Pilih (1-5): ").strip()

        if pilih == "1":
            tambah(data)
        elif pilih == "2":
            tampilkan(data)
        elif pilih == "3":
            print(f"Rata-rata: {rata_rata(data):.2f}")
            top = tertinggi(data)
            print(f"Tertinggi: {top['nama']} ({top['nilai']})" if top else "Belum ada data.")
        elif pilih == "4":
            simpan(data)
        elif pilih == "5":
            print("Sampai jumpa.")
            break
        else:
            print("Pilihan tidak valid.")

if __name__ == "__main__":
    main()
```

## Sample output

```text
=== APLIKASI NILAI ===
1. Tambah siswa
2. Tampilkan semua
3. Rata-rata & tertinggi
4. Simpan
5. Keluar
Pilih (1-5): 2
1. Alya: 80
2. Budi: 90

Pilih (1-5): 3
Rata-rata: 85.00
Tertinggi: Budi (90)
```

## Test cases

| Case | Input | Expected result |
|---|---|---|
| Valid add | name + 80 | Enters the list |
| Empty name | spaces | Rejected with a message |
| Not a number | "abc" | Rejected, no crash |
| Out of range | 120 | Rejected |
| Save then load | 4 then reopen | Data appears again |
| Wrong menu | 9 | "Pilihan tidak valid", menu keeps running |

## Extensions

1. Change the data: edit and delete menu.
2. Add an A/B/C/D grade.
3. Save to CSV and open it in a spreadsheet.
4. Sort by highest score.
5. Show pass/remediation counts.
6. Make a per-subject file version.

## Grading rubric

| Criterion | Developing | Proficient | Advanced |
|---|---|---|---|
| Functions and structure | All in one block | Several functions | Clear functions, one job each |
| Validation | Crashes on bad input | Handles some | Handles every test case |
| Data & files | Data is lost | Saves or loads | Saves + loads + tidy format |
| Menu | Runs once | Repeats | Repeats, all options work |
| Explanation | Cannot explain | Explains some | Explains design and limits |

## Practice and reflection

1. Run the program, then add one student. Where is the data stored before menu 4?
2. Add test cases for scores 0 and 100.
3. What happens if `nilai.txt` is corrupted (a line without a semicolon)? Try it and explain.
4. Fix it so a corrupted file does not stop the program.
5. Write 3 sentences: what was hardest, what you changed, what comes next.

## Learning videos

[3 Mini Python Projects - For Beginners](https://www.youtube.com/watch?v=21FnnGKSRZo)

*Video: Tech With Tim via YouTube, 53:53. Accessed 2026-12-24.*

[Build an Expense Tracking App](https://www.youtube.com/watch?v=HTD86h69PtE)

*Video: pixegami via YouTube, 59:59. Accessed 2026-12-24.*

## Check your understanding

- [ ] The app can add, show, calculate, save, and load data.
- [ ] Wrong input does not crash the program.
- [ ] I can explain which function does what.
- [ ] I tested at least 3 cases (normal, wrong input, missing/corrupted file).

## Summary

- A small project combines lists, dictionaries, functions, loops, conditionals, and files.
- Input validation prevents crashes.
- Save and load make data persistent.
- A `while` menu with `break` is the simple console app pattern.
- Test edge cases: empty, typo, out of range, corrupted file.
- A good program can be explained by its author, not just run.
