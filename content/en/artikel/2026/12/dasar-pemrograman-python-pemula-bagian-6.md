---
title: "Python Programming Basics for Beginners (Part 6: Error Handling & Files)"
date: 2026-12-24
publishedAt: "2026-12-23T21:28:10Z"
description: "A light Python tutorial part 6: try/except/else/finally, common exception types, reading and writing files with with open, and exercises in Google Colab."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "error-handling", "file"]
tags: ["informatika-sma", "kelas-xi", "python", "pemrograman"]
seri:
  id: python-dasar-pemula
  judul: "Python Programming Basics for Beginners"
  bagian: 6
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "official documentation; accessed 2026-12-24"
  - nama: "Python Documentation - Errors and Exceptions"
    url: "https://docs.python.org/3/tutorial/errors.html"
    catatan: "try/except reference; accessed 2026-12-24"
  - nama: "Python Documentation - Input and Output"
    url: "https://docs.python.org/3/tutorial/inputoutput.html"
    catatan: "file I/O reference; accessed 2026-12-24"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "interactive practice platform; accessed 2026-12-24"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-6/cover.svg"
draft: false
lang: en
---

Beginner programs often stop abruptly when a user types letters instead of a number, or when the file being searched for does not exist. A better program is not only correct when everything goes smoothly; it also handles the unexpected.

In this part we learn two related things:

1. **Error handling**: catch errors so the program does not crash.
2. **Files**: save data so it is not lost when the program closes.

## Why does this matter?

A good program does not only work when input is perfect; it also stays safe when input is wrong or a file is missing. Saving to files also keeps your data after the program closes.

![Illustration of try/except code and with open to save scores, next to a saved nilai.txt file icon](/images/artikel/dasar-pemrograman-python-pemula-bagian-6/cover.svg)

> Note: code comments and sample strings stay in Indonesian. The logic is the same; translate them if you prefer.

## Learning goals

After this practice, you should be able to:

- Distinguish syntax errors from exceptions at runtime.
- Read a traceback.
- Use `try`, `except`, `else`, and `finally`.
- Catch specific exception types.
- Explain six common exceptions.
- Read and write text files with `with open()`.
- Handle a missing file.
- Save and load simple data.
- Protect data while writing files.

## Core concepts

### 1. SyntaxError vs exception

```python
print("Halo"     # SyntaxError: the parenthesis is not closed
```

Syntax errors are found **before** the program runs.

```python
angka = int("abc")   # ValueError at runtime
```

Errors while running are called **exceptions**. Some can be handled.

### 2. Reading a traceback

```text
Traceback (most recent call last):
  File "main.py", line 2, in <module>
    angka = int("abc")
ValueError: invalid literal for int() with base 10: 'abc'
```

Read from the **last line**: the exception name and explanation. Then look at the file name and line number.

### 3. try / except

```python
try:
    angka = int(input("Angka: "))
    print(angka * 2)
except ValueError:
    print("Itu bukan angka.")
```

The `try` block is attempted. If a `ValueError` appears, the `except` block runs. Otherwise, `except` is skipped.

```python
try:
    angka = int("abc")
except ValueError as e:
    print("Bukan angka:", e)
```

`as e` stores the exception object so you can inspect its message.

### 4. Catch specific errors

```python
# not great: swallows every error
try:
    proses()
except:
    pass
```

```python
# better
try:
    proses()
except FileNotFoundError:
    print("File tidak ditemukan.")
except ValueError:
    print("Data tidak valid.")
```

Catching everything without a reason makes bugs hard to find. Catch what you know how to handle.

### 5. else and finally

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

- `else`: runs if there was no exception.
- `finally`: always runs, good for closing resources.

![Four try blocks: run, except catches specific errors, else when no error, finally always runs](/images/artikel/dasar-pemrograman-python-pemula-bagian-6/alur-try-except.svg)

### 6. Common exceptions

| Exception | Example | Meaning |
|---|---|---|
| `ValueError` | `int("abc")` | Value does not match |
| `ZeroDivisionError` | `10 / 0` | Division by zero |
| `FileNotFoundError` | `open("missing.txt")` | File not found |
| `KeyError` | `d["missing"]` | Key does not exist |
| `IndexError` | `[1, 2][5]` | Index out of range |
| `TypeError` | `"5" + 5` | Type mismatch |

### 7. Reading files

```python
with open("catatan.txt", "r", encoding="utf-8") as f:
    isi = f.read()

print(isi)
```

`with open()` closes the file automatically after the block.

Reading line by line:

```python
with open("catatan.txt", "r", encoding="utf-8") as f:
    for baris in f:
        print(baris.strip())
```

### 8. Writing files

```python
with open("catatan.txt", "w", encoding="utf-8") as f:
    f.write("baris 1\n")
    f.write("baris 2\n")
```

| Mode | Meaning |
|---|---|
| `"r"` | Read (default) |
| `"w"` | Write, **overwrites** old content |
| `"a"` | Append at the end |
| `"x"` | Create new; fails if it exists |

```python
with open("catatan.txt", "a", encoding="utf-8") as f:
    f.write("baris 3\n")
```

![Two cards for reading and writing files, with modes r, w, a, x and a note that with closes the file automatically](/images/artikel/dasar-pemrograman-python-pemula-bagian-6/file-baca-tulis.svg)

### 9. When the file is missing

```python
try:
    with open("data.txt", "r", encoding="utf-8") as f:
        isi = f.read()
except FileNotFoundError:
    print("File belum ada. Mulai dengan data kosong.")
    isi = ""
```

### 10. Simple data: read and write scores

```python
# write
nilai = [80, 90, 70]
with open("nilai.txt", "w", encoding="utf-8") as f:
    for n in nilai:
        f.write(f"{n}\n")

# read
nilai_baru = []
with open("nilai.txt", "r", encoding="utf-8") as f:
    for baris in f:
        nilai_baru.append(int(baris.strip()))

print(nilai_baru)
print(sum(nilai_baru) / len(nilai_baru))
```

### 11. Safe practice

- Do not store personal data in files you will share.
- Do not overwrite important files with mode `"w"` without a backup.
- Use `encoding="utf-8"` so Indonesian characters stay safe.
- Close files with `with`.
- In Colab, files live only for the runtime; download them if needed later.

## Practice in Google Colab

1. Open `https://colab.research.google.com/` → **New notebook**.
2. Try the `try/except` example for number input.
3. Try the `with open()` example to write then read a file.

**Try this first (expected result):**

```python
try:
    angka = int("abc")
except ValueError:
    print("Input harus angka")
```

Expected output: `Input harus angka` (the program does not crash).

```python
with open("contoh.txt", "w", encoding="utf-8") as f:
    f.write("halo\n dunia\n")

with open("contoh.txt", "r", encoding="utf-8") as f:
    print(f.read())
```

The file appears in the **Files** panel on the left of Colab. A reset runtime deletes temporary files.

## Interactive exercises

### Exercise 1: validate a number

Ask for a number. If the user types letters, show "bukan angka" with `try/except`.

### Exercise 2: safe division

Ask for two numbers, show `a / b`. Handle division by zero.

### Exercise 3: read a file

Create `daftar.txt` with three names. Read and show each name.

### Exercise 4: add to the file

Add one more name with mode `"a"`, then read it back.

### Exercise 5: sum scores from a file

Write 5 scores to `nilai.txt`, read them back, show the average.

### Exercise 6: fix the error

```python
try:
    print(10 / 0)
except ValueError:
    print("salah")
```

What happens? Fix it so it catches the right error.

<details>
<summary>Answer key</summary>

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

[Download the exercises + key (Markdown)](/files/python-dasar/latihan-python-6-en.md)

## Common misconceptions

| Misconception | Reality |
|---|---|
| "`except:` is the safest way" | It swallows every bug; catch specific errors |
| "Files close automatically" | Only with `with` or an explicit close |
| "Mode `w` adds content" | `w` overwrites; `a` appends |
| "A file path is the same everywhere" | It depends on the working directory |
| "An error means the program must stop" | Many errors can be handled |
| "AI can guarantee error-free code" | AI can be wrong; test the cases |

## Learning videos

[Using Try/Except Blocks for Error Handling](https://www.youtube.com/watch?v=NIWwJbo-9_8)

*Video: Corey Schafer via YouTube, 10:34. Accessed 2026-12-24.*

[File Objects - Reading and Writing to Files](https://www.youtube.com/watch?v=Uh2ebFW8OYM)

*Video: Corey Schafer via YouTube, 24:33. Accessed 2026-12-24.*

## Check your understanding

- [ ] I can explain the difference between a syntax error and an exception.
- [ ] I can use `try/except` for wrong input.
- [ ] I can read/write files with `with open()`.
- [ ] I know the risk of mode `"w"` (overwriting files).

## Summary

- Exceptions happen at runtime; handle them specifically.
- `try/except/else/finally` gives you control.
- `with open()` closes files automatically.
- Mode `r` reads, `w` overwrites, `a` appends.
- Use `encoding="utf-8"`.
- Always test with a file that exists and one that does not.
- Do not store or share personal data.
