---
title: "Python Programming Basics for Beginners (Part 1: Variables, Data Types, Input-Output)"
date: 2026-12-24
publishedAt: "2026-12-23T17:26:37Z"
description: "A light Python tutorial for grade XI: variables, data types, input, output, f-strings, conversion, common errors, and interactive exercises in Google Colab."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "variabel", "input-output"]
tags: ["informatika-sma", "kelas-xi", "python", "pemrograman"]
seri:
  id: python-dasar-pemula
  judul: "Python Programming Basics for Beginners"
  bagian: 1
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "official documentation; accessed 2026-12-24"
  - nama: "Python Documentation - Built-in Types"
    url: "https://docs.python.org/3/library/stdtypes.html"
    catatan: "official data type reference; accessed 2026-12-24"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "interactive practice platform; accessed 2026-12-24"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-1/cover.svg"
draft: false
lang: en
---

Python is one of the friendliest programming languages for beginners. Code is short, readable, and can run right in the browser.

In Part 1 we cover three basics:

1. **Variables**: storing a value under a name.
2. **Data types**: recognizing whether a value is text, a number, or true/false.
3. **Input and output**: receiving what the user types and showing a result.

All through small exercises you can try immediately. No installation needed: we use **Google Colab**, a Python notebook that runs in the browser. This is Part 1 of the [Python Basics path in Start Here](/en/mulai/); continue to [Part 2: Operators, Conditionals, and Boolean Logic](/en/artikel/2026/12/dasar-pemrograman-python-pemula-bagian-2/).

## Why start here?

Once you understand variables, data types, and input/output, the next Python topics (conditionals, loops, functions) become much easier. Most beginner mistakes happen here, so we build a clean foundation first.

![Illustration: a Python code editor with variables and an f-string, next to an output panel showing a greeting and data types](/images/artikel/dasar-pemrograman-python-pemula-bagian-1/cover.svg)

> Note: the code examples keep Indonesian prompts and comments (for example `input("Nama: ")`). The logic is the same; translate them into English if you prefer.

## Preparation

- A Google account (for Colab).
- A modern browser.
- An internet connection.

## Learning goals

After this practice, you should be able to:

- Create variables and explain their naming rules.
- Distinguish `str`, `int`, `float`, and `bool`.
- Use `print()` and `input()` correctly.
- Convert data types with `int()`, `float()`, and `str()`.
- Explain why `"5" + "3"` differs from `5 + 3`.
- Fix four common beginner errors.
- Write a small program that takes input and shows a result.

## Core concepts

### 1. Variables: a name for a value

```python
nama = "Alya"
umur = 16
tinggi = 160.5
aktif = True
```

The `=` sign means **assign a value**, not "equals". To compare, we will use `==` later.

Variable naming rules:

- Lowercase letters, digits, and underscores: `nama_siswa`, `nilai1`.
- Cannot start with a digit: `1nilai` is invalid.
- No spaces: `nama siswa` is invalid.
- Case-sensitive: `Nama` and `nama` are different.
- Do not use Python keywords such as `if`, `for`, `class`.
- Use names that explain the content: `suhu_celsius` beats `x`.

Common Python style: **snake_case** (`rata_rata`, `jumlah_siswa`).

### 2. Basic data types

```python
nama = "Alya"        # str  (text)
umur = 16            # int  (whole number)
tinggi = 160.5       # float (decimal number)
aktif = True         # bool (true/false)
kosong = None        # NoneType (no value yet)
```

Check the type with `type()`:

```python
print(type(nama))
print(type(umur))
```

Output:

```text
<class 'str'>
<class 'int'>
```

Why it matters: operations depend on the type.

```python
print(5 + 3)       # 8
print("5" + "3")   # 53 (text joined)
print("5" * 3)     # 555 (text repeated)
```

![Diagram of four variable boxes: nama holds text, umur holds an integer, tinggi holds a decimal, aktif holds a boolean, each with its data type](/images/artikel/dasar-pemrograman-python-pemula-bagian-1/variabel-tipe.svg)

### 3. Output: print()

```python
nama = "Alya"
umur = 16

print("Halo!")
print("Nama:", nama)
print("Umur:", umur)
print("Nama:", nama, "Umur:", umur)
```

- `print("Halo!")` shows text.
- `print("Nama:", nama)` shows two values separated by a space.
- A comma adds the separator automatically.

Control the separator and line ending:

```python
print("A", "B", sep="-")      # A-B
print("Baris ini", end=" ")
print("nyambung")             # Baris ini nyambung
```

### 4. f-strings: the modern way to build text

```python
nama = "Alya"
umur = 16
print(f"Halo, {nama}! Umurmu {umur} tahun.")
```

Output:

```text
Halo, Alya! Umurmu 16 tahun.
```

Anything inside `{...}` is replaced by the variable's value. f-strings are easier to read than chaining many `+` signs.

```python
print(f"Tahun depan umurmu {umur + 1} tahun.")
```

### 5. Input: receiving what the user types

```python
nama = input("Siapa namamu? ")
print(f"Halo, {nama}!")
```

When run, the program waits for you to type and press Enter.

**Important:** `input()` always returns **text** (`str`), even when you type a number.

```python
umur = input("Umurmu? ")
print(type(umur))   # <class 'str'>
```

Trying to add directly:

```python
umur = input("Umurmu? ")
print(umur + 1)
```

This raises `TypeError`, because text cannot be added to a number.

### 6. Type conversion

```python
umur_teks = input("Umurmu? ")
umur = int(umur_teks)
print(f"Tahun depan: {umur + 1}")
```

| Function | Converts to | Example | Result |
|---|---|---|---|
| `int()` | integer | `int("42")` | `42` |
| `float()` | decimal | `float("3.14")` | `3.14` |
| `str()` | text | `str(17)` | `"17"` |

The short version:

```python
umur = int(input("Umurmu? "))
```

```python
nilai = float(input("Nilai: "))
```

```python
jumlah = int(input("Jumlah: "))
```

### 7. The input → process → output flow

```text
input()  →  text (str)  →  conversion (int/float)  →  process  →  print()
```

A complete example:

```python
panjang = float(input("Panjang: "))
lebar = float(input("Lebar: "))
luas = panjang * lebar
print(f"Luas: {luas}")
```

![Flow diagram of input, type conversion, process, and output: input always returns text, then int or float is converted before calculation](/images/artikel/dasar-pemrograman-python-pemula-bagian-1/input-proses-output.svg)

## Practice in Google Colab

### Step 1 — Open a new notebook
1. Open `https://colab.research.google.com/`.
2. Click **New notebook**.
3. Click a code cell.

**Expected result:** you see one empty code cell.

### Step 2 — Run your first code
Type this code, then press **Shift + Enter**:

```python
nama = "Alya"
umur = 16
tinggi = 160.5
aktif = True

print(type(nama), type(umur), type(tinggi), type(aktif))
print(f"Halo, {nama}! Umur {umur} tahun, tinggi {tinggi} cm.")
```

**Expected output:**

```text
<class 'str'> <class 'int'> <class 'float'> <class 'bool'>
Halo, Alya! Umur 16 tahun, tinggi 160.5 cm.
```

**If it doesn't match:** check quotes, parentheses, and make sure variable names have no typos.

### Step 3 — Try input
Create a new cell, then run:

```python
nama = input("Nama: ")
print(f"Halo, {nama}!")
```

When prompted, type your name and press Enter.

**Expected result:** the program greets the name you typed.

> Tip: Colab saves automatically to Google Drive. You can also download the `.ipynb` file.

## Small example programs

### Example 1: introduction card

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

`"=" * 30` creates 30 `=` characters.

### Example 2: average of three scores

```python
n1 = float(input("Nilai 1: "))
n2 = float(input("Nilai 2: "))
n3 = float(input("Nilai 3: "))

rata = (n1 + n2 + n3) / 3
print(f"Rata-rata: {rata:.2f}")
```

`:.2f` shows two digits after the decimal point.

### Example 3: temperature conversion

```python
celsius = float(input("Suhu Celsius: "))
fahrenheit = (celsius * 9 / 5) + 32
print(f"{celsius} °C = {fahrenheit:.1f} °F")
```

## Common beginner errors

| Error message | Meaning | Example | Fix |
|---|---|---|---|
| `SyntaxError` | Invalid syntax | `print("Halo)` | Close the quote: `print("Halo")` |
| `NameError` | Name not defined | `print(nama)` before `nama = ...` | Create the variable first |
| `TypeError` | Operation does not fit the type | `"16" + 1` | `int("16") + 1` |
| `ValueError` | Value cannot be converted | `int("sixteen")` | Make sure input is a number |
| `IndentationError` | Inconsistent spaces/indentation | Mixing tabs and spaces | Use 4 consistent spaces |

How to read an error: look at the **last line**, which holds the error name and explanation, then check the line number above it.

![Four common error cards: SyntaxError, NameError, TypeError, ValueError, each with an example and a fix](/images/artikel/dasar-pemrograman-python-pemula-bagian-1/error-map.svg)

## Interactive exercises

Do these in Colab. Do not peek at the key before trying.

### Exercise 1: greeting

Ask for a name, then show `Halo, <nama>!`.

```python
nama = input("Nama: ")
# tulis kode di sini
```

### Exercise 2: age next year

Ask for age, then show next year's age. Make sure the result is a number, not text.

```python
umur = input("Umur: ")
# tulis kode di sini
```

### Exercise 3: rectangle area

Ask for length and width (decimals allowed), then show the area.

### Exercise 4: predict the output

Without running, predict the output of these lines. Then check in Colab.

```python
print("5" + "3")
print(5 + 3)
print("5" * 2)
print(int("5") + 3)
```

### Exercise 5: fix the error

```python
umur = input("Umur: ")
print(umur + 1)
```

Explain why it fails, then fix it.

### Exercise 6 (bonus): minutes to hours

Ask for a number of minutes, then show it as `X jam Y menit`. Use `//` (integer division) and `%` (remainder).

```python
total = int(input("Menit: "))
# 135 menit -> 2 jam 15 menit
```

<details>
<summary>Answer key</summary>

```python
# Exercise 1
nama = input("Nama: ")
print(f"Halo, {nama}!")

# Exercise 2
umur = int(input("Umur: "))
print(f"Tahun depan: {umur + 1}")

# Exercise 3
panjang = float(input("Panjang: "))
lebar = float(input("Lebar: "))
print(f"Luas: {panjang * lebar}")

# Exercise 4
# 53, 8, 55, 8

# Exercise 5
# input() returns str; "16" + 1 -> TypeError
umur = int(input("Umur: "))
print(umur + 1)

# Exercise 6
total = int(input("Menit: "))
jam = total // 60
menit = total % 60
print(f"{jam} jam {menit} menit")
```

</details>

[Download the exercises + key (Markdown)](/files/python-dasar/latihan-python-1-en.md)

## Beginner coding tips

- One line, one idea. Do not cram everything into one line.
- Use clear names: `nilai_akhir`, not `x`.
- `print()` values mid-program to see what a variable holds.
- Change one thing, run it, then look at the result.
- Read errors from the last line upward.
- If an error is confusing, try a smaller piece of code.

## Ethics of using AI while learning

AI may be used to:

- explain an error message,
- ask for extra examples,
- review code you already wrote,
- generate practice questions.

AI should not be used to:

- submit code you do not understand,
- skip the first attempt,
- copy answers without testing.

The practical rule: **if you cannot explain the code, it is not yours yet**.

## Common misconceptions

| Misconception | Reality |
|---|---|
| "Variables must start with `$`" | Python does not use `$`; a plain name is enough |
| "`=` means equals" | `=` assigns; `==` compares |
| "Typed numbers automatically become numbers" | `input()` always returns text |
| "Python needs semicolons at the end" | No; a new line is enough |
| "An error means the computer is broken" | Errors usually mean a small mistake in the code |
| "AI always knows why my code fails" | AI can be wrong; test the fix yourself |

## Learning videos

[Python for Beginners – Full Course](https://www.youtube.com/watch?v=eWRfhZUzrAc)

*Video: freeCodeCamp.org via YouTube, 4:39:59. Accessed 2026-12-24.*

[Google Colab for Python Beginners](https://www.youtube.com/watch?v=5sgJsCah9bs)

*Video: Visually Explained via YouTube, 7:45. Accessed 2026-12-24.*

## Check your understanding

You understand this Part 1 if you can:

- [ ] Create variables with clear names (snake_case).
- [ ] Explain the difference between `str`, `int`, `float`, and `bool`.
- [ ] Use `input()` and convert it to `int()`/`float()` when you need to calculate.
- [ ] Explain why `"5" + "3"` gives `"53"`.
- [ ] Fix simple errors like `TypeError` or `NameError`.

## Summary

- A variable is a name for a value; use `snake_case` and clear names.
- Basic types: `str`, `int`, `float`, `bool`, `None`; inspect with `type()`.
- `print()` displays; an f-string builds text neatly.
- `input()` always returns text; convert with `int()` or `float()`.
- Operations depend on type: `"5" + "3"` differs from `5 + 3`.
- Common errors: `SyntaxError`, `NameError`, `TypeError`, `ValueError`.
- A safe learning habit: change one small thing, run it, then read the result/error.
