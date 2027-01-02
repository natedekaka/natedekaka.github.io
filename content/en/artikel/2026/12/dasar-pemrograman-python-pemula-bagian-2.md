---
title: "Python Programming Basics for Beginners (Part 2: Operators, Conditionals, and Boolean Logic)"
date: 2026-12-24
publishedAt: "2026-12-23T20:23:51Z"
description: "A light Python tutorial part 2: arithmetic and comparison operators, if/elif/else, Boolean logic, input validation, and interactive exercises in Google Colab."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "percabangan", "boolean"]
tags: ["informatika-sma", "kelas-xi", "python", "pemrograman"]
seri:
  id: python-dasar-pemula
  judul: "Python Programming Basics for Beginners"
  bagian: 2
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "official documentation; accessed 2026-12-24"
  - nama: "Python Documentation - More Control Flow Tools"
    url: "https://docs.python.org/3/tutorial/controlflow.html"
    catatan: "official if/elif/else reference; accessed 2026-12-24"
  - nama: "Python Language Reference - Expressions"
    url: "https://docs.python.org/3/reference/expressions.html"
    catatan: "operator and precedence reference; accessed 2026-12-24"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "interactive practice platform; accessed 2026-12-24"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-2/cover.svg"
draft: false
lang: en
---

In Part 1, our programs only stored and displayed data. Now we make programs that can **decide**: assign a grade, check age, calculate a discount, or reject odd input.

That needs three things:

1. **Operators** to calculate and compare.
2. **Conditionals** (`if / elif / else`) to choose a path.
3. **Boolean logic** to combine conditions.

All exercises run in **Google Colab**, just like Part 1. There are no loops (`for`/`while`) in this part; those come in Part 3.

## Why does this matter?

Almost every program needs decisions: pass/fail, discount/normal price, valid/invalid input. With `if/elif/else` and Boolean logic, your program starts to "think" based on conditions.

![Illustration: if/elif/else code in an editor and the decision path beside it, ending at grade B](/images/artikel/dasar-pemrograman-python-pemula-bagian-2/cover.svg)

> Note: code comments and sample strings stay in Indonesian (for example `print("genap")`). The logic is the same; translate them if you prefer.

## Learning goals

After this practice, you should be able to:

- Use the arithmetic operators `+ - * / // % **`.
- Explain the difference between `/`, `//`, and `%`.
- Use comparison operators and produce `True`/`False`.
- Combine conditions with `and`, `or`, and `not`.
- Explain which values are "truthy" and "falsy".
- Write `if / elif / else` with correct indentation.
- Validate numeric input against a sensible range.
- Fix common mistakes: `=` vs `==`, a missing colon, and indentation.

## Core concepts

### 1. Arithmetic operators

```python
a = 7
b = 2

print(a + b)    # 9
print(a - b)    # 5
print(a * b)    # 14
print(a / b)    # 3.5
print(a // b)   # 3  (floor division)
print(a % b)    # 1  (remainder)
print(a ** b)   # 49 (power)
```

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `+` | add | `7 + 2` | `9` |
| `-` | subtract | `7 - 2` | `5` |
| `*` | multiply | `7 * 2` | `14` |
| `/` | divide (decimal result) | `7 / 2` | `3.5` |
| `//` | floor divide | `7 // 2` | `3` |
| `%` | remainder | `7 % 2` | `1` |
| `**` | power | `7 ** 2` | `49` |

`//` and `%` often go together: `135 // 60` = 2 hours, `135 % 60` = 15 minutes.

### 2. Comparison operators

Comparisons produce `True` or `False`.

```python
nilai = 82
print(nilai >= 75)    # True
print(nilai == 100)   # False
print(nilai != 0)     # True
```

| Operator | Meaning |
|---|---|
| `==` | equal to |
| `!=` | not equal to |
| `>` | greater than |
| `<` | less than |
| `>=` | greater than or equal |
| `<=` | less than or equal |

**Remember:** `=` assigns, `==` compares.

```python
x = 5      # assign
x == 5     # compare -> True
```

### 3. Logical operators

```python
print(5 > 3 and 2 < 4)   # True
print(5 > 3 or 2 > 4)    # True
print(not (5 > 3))       # False
```

| Expression | Result | When True |
|---|---|---|
| `A and B` | True if **both** are True | Both correct |
| `A or B` | True if **either** is True | At least one correct |
| `not A` | Opposite of A | A is false |

A real example:

```python
umur = 16
punya_izin = True

if umur >= 17 or punya_izin:
    print("Boleh ikut kegiatan ini.")
else:
    print("Belum boleh.")
```

### 4. Truthy and falsy

Not every value has to be `True`/`False` to be used in an `if`. Some values count as false:

```python
print(bool(0))      # False
print(bool(""))     # False
print(bool(None))   # False
print(bool("0"))    # True  <- the text "0" counts as true
print(bool("halo")) # True
```

This matters: `"0"` is not `0`. An empty text `""` is false, but the text `"0"` is true.

![Truth table for A/B with and, or, not, plus truthy and falsy examples including bool("0") which is True](/images/artikel/dasar-pemrograman-python-pemula-bagian-2/boolean-truth.svg)

### 5. Order of operations

Use parentheses when unsure.

```python
print(2 + 3 * 4)      # 14, not 20
print((2 + 3) * 4)    # 20
print(not 5 > 3)      # False; same as not (5 > 3)
```

Rough order: parentheses → arithmetic → comparison → `not` → `and` → `or`.

![Three operator groups: arithmetic, comparison, and logic, with example results](/images/artikel/dasar-pemrograman-python-pemula-bagian-2/operator-map.svg)

### 6. if / elif / else

```python
nilai = 82

if nilai >= 85:
    print("Predikat A")
elif nilai >= 75:
    print("Predikat B")
elif nilai >= 65:
    print("Predikat C")
else:
    print("Predikat D")
```

Output:

```text
Predikat B
```

Mandatory rules:

- Put a colon `:` after the condition.
- Lines inside the block must be indented (usually 4 spaces).
- `elif` handles the next condition.
- `else` handles everything that did not match.
- `elif` order matters: from strictest to loosest.

If the order were reversed (`>= 65` first), 82 would incorrectly land in C. Watch the order.

![if/elif/else flow diagram: condition A true, condition B true, then else as the final path](/images/artikel/dasar-pemrograman-python-pemula-bagian-2/if-elif-else.svg)

### 7. Input validation

```python
nilai = int(input("Nilai (0-100): "))

if 0 <= nilai <= 100:
    print("Nilai valid")
else:
    print("Nilai harus 0 sampai 100")
```

`0 <= nilai <= 100` is Python's short form for `nilai >= 0 and nilai <= 100`.

If the user types letters, `int()` raises `ValueError`. We will cover error handling with `try/except` later; for now, assume numeric input and focus on range logic.

### 8. Small example programs

**Even/odd checker:**

```python
angka = int(input("Angka: "))

if angka % 2 == 0:
    print(f"{angka} genap")
else:
    print(f"{angka} ganjil")
```

**Discount calculator:**

```python
total = float(input("Total belanja: "))

if total >= 100000:
    diskon = 0.10
else:
    diskon = 0

bayar = total * (1 - diskon)
print(f"Diskon {diskon:.0%}. Bayar: Rp{bayar:.0f}")
```

**Simple login check:**

```python
username = input("Username: ")
password = input("Password: ")

if username == "siswa" and password == "python123":
    print("Login berhasil")
else:
    print("Username atau password salah")
```

Notice: text comparison is **case-sensitive**. `"Siswa"` is not equal to `"siswa"`.

## Practice in Google Colab

### Quick steps
1. Open `https://colab.research.google.com/` → **New notebook**.
2. Paste an example into a cell and press **Shift + Enter**.
3. For `input()`, type a value then press Enter.

**Try this first (check the result):**

```python
nilai = int(input("Nilai: "))
if nilai >= 75:
    print("Lulus")
else:
    print("Belum lulus")
```

**Expected result:** entering `80` shows `Lulus`; entering `60` shows `Belum lulus`.

**If you get an error:** check that the input was converted with `int()` and indentation after `if/else` is correct.

## Interactive exercises

Try before checking the key.

### Exercise 1: predict the output

```python
print(7 // 2)
print(7 % 2)
print(2 ** 3)
print(5 > 3 and 2 > 4)
print(not (5 > 3))
```

### Exercise 2: age category

Ask for age, then show:

- `< 13` → "child"
- `13–17` → "teen"
- `18–59` → "adult"
- `>= 60` → "senior"

Use `int(input(...))`.

### Exercise 3: odd/even

Ask for one number and show whether it is even or odd. Use `%`.

### Exercise 4: valid score

Ask for a score 0–100. If out of range, show an error message.

### Exercise 5: tiered discount

- `>= 200000` → 20% discount
- `>= 100000` → 10% discount
- otherwise → 0%

Show the discount and the amount to pay.

### Exercise 6: fix the errors

```python
nilai = int(input("Nilai: "))

if nilai = 100:
    print("Sempurna")
elif nilai > 80
    print("Bagus")
else:
    print("Lanjut belajar")
```

<details>
<summary>Answer key</summary>

```python
# Exercise 1
# 3
# 1
# 8
# False
# False

# Exercise 2
umur = int(input("Umur: "))
if umur < 13:
    print("anak")
elif umur <= 17:
    print("remaja")
elif umur <= 59:
    print("dewasa")
else:
    print("senior")

# Exercise 3
angka = int(input("Angka: "))
if angka % 2 == 0:
    print("genap")
else:
    print("ganjil")

# Exercise 4
nilai = int(input("Nilai (0-100): "))
if 0 <= nilai <= 100:
    print("Valid")
else:
    print("Harus 0 sampai 100")

# Exercise 5
total = float(input("Total: "))
if total >= 200000:
    diskon = 0.20
elif total >= 100000:
    diskon = 0.10
else:
    diskon = 0
print(f"Diskon: {diskon:.0%} · Bayar: {total * (1 - diskon):.0f}")

# Exercise 6
nilai = int(input("Nilai: "))
if nilai == 100:          # = -> ==
    print("Sempurna")
elif nilai > 80:          # add colon
    print("Bagus")
else:
    print("Lanjut belajar")
```

</details>

[Download the exercises + key (Markdown)](/files/python-dasar/latihan-python-2-en.md)

## Common errors

| Error message | Cause | Fix |
|---|---|---|
| `SyntaxError: invalid syntax` | Missing `:` or using `=` in a condition | `if x == 5:` |
| `IndentationError` | Line inside `if` is not indented | Use 4 consistent spaces |
| `TypeError` | Comparing text with a number | Convert with `int()`/`float()` |
| `ValueError` | `int("hello")` | Make sure input is numeric |
| Wrong logic | Wrong `elif` order | Start from the strictest condition |

## Common misconceptions

| Misconception | Reality |
|---|---|
| "`=` and `==` are the same" | `=` assigns; `==` compares |
| "`elif` can be written `else if`" | In Python, use `elif` |
| "Spaces do not matter" | Indentation is part of Python's syntax |
| "`bool('0')` must be False" | The text `"0"` is true; only the number `0` is false |
| "`elif` order does not matter" | Order matters a lot |
| "AI can immediately confirm my logic" | AI can be wrong; test with different cases |

## Ethics of using AI

AI may be used to explain errors, request examples, or generate questions. AI must not replace your attempt. Practical rule: **test every AI answer yourself** with at least three different inputs.

## Learning videos

[Python Tutorial for Beginners 6: Conditionals and Booleans](https://www.youtube.com/watch?v=DZwmZ8Usvnk)

*Video: Corey Schafer via YouTube, 16:28. Accessed 2026-12-24.*

[Python Booleans](https://www.youtube.com/watch?v=9OK32jb_TdI)

*Video: Socratica via YouTube, 4:39. Accessed 2026-12-24.*

## Check your understanding

- [ ] I can explain the difference between `/`, `//`, and `%`.
- [ ] I can write `if/elif/else` with correct indentation.
- [ ] I can combine conditions with `and`/`or`/`not`.
- [ ] I test the program with at least 3 different inputs (including edge cases).

## Summary

- Arithmetic operators calculate; `//` and `%` are useful for hours/minutes and odd/even.
- Comparison operators produce `True`/`False`.
- `and` needs both true; `or` needs one; `not` flips.
- `if / elif / else` chooses a path; `elif` order and indentation must be right.
- `input()` returns text; convert first for numbers.
- Validate ranges with `0 <= nilai <= 100`.
- Test logic with several cases, not just one.
