---
title: "Python Programming Basics for Beginners (Part 4: Functions)"
date: 2026-12-24
publishedAt: "2026-12-23T21:28:06Z"
description: "A light Python tutorial part 4: def, parameters, return, scope, docstrings, and functions for lists, plus interactive exercises in Google Colab."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "fungsi"]
tags: ["informatika-sma", "kelas-xi", "python", "pemrograman"]
seri:
  id: python-dasar-pemula
  judul: "Python Programming Basics for Beginners"
  bagian: 4
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "official documentation; accessed 2026-12-24"
  - nama: "Python Documentation - More Control Flow Tools"
    url: "https://docs.python.org/3/tutorial/controlflow.html"
    catatan: "function definition reference; accessed 2026-12-24"
  - nama: "Python Documentation - Built-in Functions"
    url: "https://docs.python.org/3/library/functions.html"
    catatan: "built-in function reference; accessed 2026-12-24"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "interactive practice platform; accessed 2026-12-24"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-4/cover.svg"
draft: false
lang: en
---

By Part 3, your programs could repeat work and store many values. But as programs grow, one problem appears: the same code is written over and over, and bugs are hard to find.

**Functions** solve that. A function is a named code block that can be called again, given input, and return a result.

A small example:

```python
def luas_persegi(sisi):
    return sisi * sisi

print(luas_persegi(5))   # 25
```

You write the formula once, then use it for any number.

## Why does this matter?

Functions make code cleaner, easier to read, easier to test, and easier to fix. This is an important foundation before larger Python projects.

![Illustration of a function as a machine: argument 5 goes in, the square-area code runs, and result 25 comes out](/images/artikel/dasar-pemrograman-python-pemula-bagian-4/cover.svg)

> Note: code comments and sample strings stay in Indonesian. The logic is the same; translate them if you prefer.

## Learning goals

After this practice, you should be able to:

- Define and call a function with `def`.
- Distinguish parameters and arguments.
- Explain the difference between `print()` and `return`.
- Use functions to process lists.
- Give a parameter a default value.
- Explain local and global variables simply.
- Write a short docstring.
- Break a long program into clear functions.

## Core concepts

### 1. Why functions?

```python
# without functions
sisi1 = 4
luas1 = sisi1 * sisi1

sisi2 = 7
luas2 = sisi2 * sisi2

# with a function
def luas_persegi(sisi):
    return sisi * sisi

luas1 = luas_persegi(4)
luas2 = luas_persegi(7)
```

Benefits:

- Written once, used many times.
- If the formula is wrong, it is fixed in one place.
- The function name explains the intent.
- Easier to test.

### 2. Defining and calling

```python
def sapa():
    print("Halo!")

sapa()
sapa()
```

Rules:

- `def` is followed by the function name, parentheses, and a colon.
- The function body is indented (4 spaces).
- A function does not run until it is called.
- Function names should be verbs: `hitung_luas`, `rata_rata`.

![Function anatomy: def, function name, parameter, colon, indented body, and return](/images/artikel/dasar-pemrograman-python-pemula-bagian-4/anatomi-fungsi.svg)

### 3. Parameters and arguments

```python
def sapa(nama):
    print(f"Halo, {nama}!")

sapa("Alya")
sapa("Budi")
```

- `nama` is a **parameter** (a variable in the definition).
- `"Alya"` is an **argument** (a value at the call).

More than one:

```python
def tambah(a, b):
    return a + b

print(tambah(3, 5))   # 8
```

### 4. return vs print (important!)

```python
def sapa(nama):
    print(f"Halo, {nama}!")

hasil = sapa("Alya")
print(hasil)
```

Output:

```text
Halo, Alya!
None
```

`print()` only **displays**. `sapa()` returns nothing, so the result is `None`.

Compare:

```python
def tambah(a, b):
    return a + b

hasil = tambah(3, 5)
print(hasil)        # 8
print(hasil * 2)    # 16
```

`return` **gives a value back** that can be stored, calculated again, or passed to another function.

| | `print()` | `return` |
|---|---|---|
| Effect | Shows on screen | Sends a value back |
| Can be stored? | No (result is `None`) | Yes |
| Usable in an expression? | No | Yes |
| When | To display the final result | To process further |

A function without `return` automatically returns `None`.

![Comparison of print, which only displays and leaves the variable None, with return, which gives 8 and can be processed into 16](/images/artikel/dasar-pemrograman-python-pemula-bagian-4/return-vs-print.svg)

### 5. Functions with lists

```python
def rata_rata(daftar):
    return sum(daftar) / len(daftar)

def tertinggi(daftar):
    hasil = daftar[0]
    for n in daftar:
        if n > hasil:
            hasil = n
    return hasil

nilai = [82, 75, 91, 68]
print(rata_rata(nilai))
print(tertinggi(nilai))
```

A list is passed as an argument, and the function can return one value.

### 6. Default values

```python
def lulus(nilai, batas=75):
    return nilai >= batas

print(lulus(80))        # True
print(lulus(60))        # False
print(lulus(70, 65))    # True
```

Parameters with defaults must come after required parameters.

### 7. Scope: local and global

```python
x = 10          # global

def hitung():
    x = 5       # local, only inside the function
    print(x)

hitung()        # 5
print(x)        # 10
```

```python
def hitung():
    y = 5

hitung()
print(y)        # NameError: y exists only inside the function
```

Practical rule: **avoid changing global variables inside functions**. Pass data through parameters and return results through `return`.

```python
# better
def tambah_lima(n):
    return n + 5
```

![Scope diagram: global x 10 and local x 5 inside a function, print inside gives 5 and outside 10; y outside the function is a NameError](/images/artikel/dasar-pemrograman-python-pemula-bagian-4/scope.svg)

### 8. Docstrings

```python
def luas_persegi(sisi):
    """Return the area of a square from its side length."""
    return sisi * sisi
```

A docstring is short documentation at the start of the function body. It helps others (and you three months later) understand the function.

### 9. Functions calling functions

```python
def kuadrat(n):
    return n * n

def jarak_kuadrat(a, b):
    selisih = a - b
    return kuadrat(selisih)

print(jarak_kuadrat(7, 4))   # 9
```

### 10. When to split into functions

Split when:

- The block does one task that can be named,
- It is used more than once,
- It is too long to read on one screen,
- It is hard to test because it is mixed with other parts.

Do not split just to look clever. One function, one job.

## Practice in Google Colab

1. Open `https://colab.research.google.com/` → **New notebook**.
2. Write a function definition in one cell, call it in the next.
3. Press **Shift + Enter**.

**Try this first (expected result):**

```python
def luas_persegi(sisi):
    return sisi * sisi

print(luas_persegi(4))
print(luas_persegi(7))
```

Expected output: `16` then `49`.

**If you get `None`:** check whether the function uses `return` (not just `print`).

## Example program: report card with functions

```python
def rata_rata(daftar):
    return sum(daftar) / len(daftar)

def tertinggi(daftar):
    hasil = daftar[0]
    for n in daftar:
        if n > hasil:
            hasil = n
    return hasil

def predikat(nilai):
    if nilai >= 85:
        return "A"
    elif nilai >= 75:
        return "B"
    elif nilai >= 65:
        return "C"
    return "D"

nilai = [80, 90, 70, 60, 100, 85]
print(f"Rata-rata: {rata_rata(nilai):.2f}")
print(f"Tertinggi: {tertinggi(nilai)}")
print(f"Predikat: {predikat(rata_rata(nilai))}")
```

Output:

```text
Rata-rata: 80.83
Tertinggi: 100
Predikat: B
```

## Interactive exercises

### Exercise 1: greeting function

Create `sapa(nama)` that prints `Halo, <nama>!`. Call it for three names.

### Exercise 2: area and perimeter

Create `luas_persegi_panjang(p, l)` and `keliling_persegi_panjang(p, l)` that **return** values.

### Exercise 3: even number

Create `apakah_genap(n)` that returns `True`/`False`.

### Exercise 4: average

Create `rata_rata(daftar)` and test with `[70, 85, 90]`.

### Exercise 5: highest score

Create `tertinggi(daftar)` without `max()`. Test with `[82, 75, 91, 68]`.

### Exercise 6: grade

Create `predikat(nilai)` with A >= 85, B >= 75, C >= 65, D otherwise.

### Exercise 7: fix the error

```python
def luas(sisi)
    hasil = sisi * sisi

print(luas(5))
```

There are two mistakes. Find and fix them.

<details>
<summary>Answer key</summary>

```python
# Exercise 1
def sapa(nama):
    print(f"Halo, {nama}!")

sapa("Alya")
sapa("Budi")
sapa("Citra")

# Exercise 2
def luas_persegi_panjang(p, l):
    return p * l

def keliling_persegi_panjang(p, l):
    return 2 * (p + l)

# Exercise 3
def apakah_genap(n):
    return n % 2 == 0

# Exercise 4
def rata_rata(daftar):
    return sum(daftar) / len(daftar)

# Exercise 5
def tertinggi(daftar):
    hasil = daftar[0]
    for n in daftar:
        if n > hasil:
            hasil = n
    return hasil

# Exercise 6
def predikat(nilai):
    if nilai >= 85:
        return "A"
    elif nilai >= 75:
        return "B"
    elif nilai >= 65:
        return "C"
    return "D"

# Exercise 7
def luas(sisi):          # add colon
    hasil = sisi * sisi
    return hasil         # add return

print(luas(5))
```

</details>

[Download the exercises + key (Markdown)](/files/python-dasar/latihan-python-4-en.md)

## Common errors

| Message / symptom | Cause | Fix |
|---|---|---|
| `SyntaxError` | Missing `:` after `def` | `def nama():` |
| `IndentationError` | Function body not indented | 4 consistent spaces |
| Result is `None` | Function has no `return` | Add `return` |
| `NameError` | Using a local variable outside | Return it with `return` |
| `TypeError` | Wrong number of arguments | Check parameters and calls |
| Function does not run | Only defined, never called | Call `nama()` |

## Common misconceptions

| Misconception | Reality |
|---|---|
| "`print` is the same as `return`" | `print` displays; `return` gives a value back |
| "A function runs automatically when defined" | It must be called |
| "A variable inside a function is usable outside" | No; it is local scope |
| "Parameters must be many" | One or two clear parameters are better |
| "Functions must be long" | Short, single-purpose functions are easier to test |
| "AI can always fix my function" | AI can be wrong; test the result |

## Ethics of using AI

AI may be used to explain errors or ask for function examples. AI must not be used to copy a solution without understanding. My rule: **be able to explain every line, or it is not finished.**

## Learning videos

[Python Tutorial for Beginners 8: Functions](https://www.youtube.com/watch?v=9Os0o3wzS_I)

*Video: Corey Schafer via YouTube, 21:47. Accessed 2026-12-24.*

[Python return statement](https://www.youtube.com/watch?v=ZnBQfF5JFDM)

*Video: Bro Code via YouTube, 3:30. Accessed 2026-12-24.*

## Check your understanding

- [ ] I can create a function with `def` and call it.
- [ ] I can explain the difference between `print()` and `return`.
- [ ] I can make a function that takes a list and returns a result.
- [ ] I know why variables inside a function are local.

## Summary

- `def` creates a function; call it with `nama()`.
- Parameters are in the definition; arguments are given at the call.
- `print()` displays, `return` gives back a value that can be reused.
- A function without `return` produces `None`.
- Variables inside a function are local.
- Give each function one job and a clear name.
- Functions make programs shorter, easier to test, and easier to fix.
