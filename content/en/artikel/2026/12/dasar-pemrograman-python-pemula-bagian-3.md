---
title: "Python Programming Basics for Beginners (Part 3: Loops and Lists)"
date: 2026-12-24
publishedAt: "2026-12-23T20:34:46Z"
description: "A light Python tutorial part 3: for, range, while, break, lists, indexing, append, and the accumulator pattern, plus interactive exercises in Google Colab."
kelas: "XI"
elemen: "AP"
topik: ["python", "pemrograman", "perulangan", "list"]
tags: ["informatika-sma", "kelas-xi", "python", "pemrograman"]
seri:
  id: python-dasar-pemula
  judul: "Python Programming Basics for Beginners"
  bagian: 3
  total: 8
sumber:
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/index.html"
    catatan: "official documentation; accessed 2026-12-24"
  - nama: "Python Documentation - More Control Flow Tools"
    url: "https://docs.python.org/3/tutorial/controlflow.html"
    catatan: "for, while, range reference; accessed 2026-12-24"
  - nama: "Python Documentation - Data Structures"
    url: "https://docs.python.org/3/tutorial/datastructures.html"
    catatan: "list reference; accessed 2026-12-24"
  - nama: "Python Documentation - Built-in Functions"
    url: "https://docs.python.org/3/library/functions.html"
    catatan: "len, range, sum, max, min reference; accessed 2026-12-24"
  - nama: "Google Colab"
    url: "https://colab.research.google.com/"
    catatan: "interactive practice platform; accessed 2026-12-24"
image: "/images/artikel/dasar-pemrograman-python-pemula-bagian-3/cover.svg"
draft: false
lang: en
---

In Part 1 you stored data, in Part 2 your programs could decide. Now we learn to make programs **repeat work** and **store many values**.

Two main tools:

1. **Loops** (`for`, `while`) so you do not copy the same line ten times.
2. **Lists** so you can store many values in one variable.

Both are simple but appear everywhere in real work: adding scores, computing averages, finding the highest value, or checking every item.

## Why does this matter?

Without loops and lists, a program can only handle 1-2 pieces of data. With these two tools, your program can process many values at once (a class of scores, a shopping list, or survey results).

![Illustration: for and while code in an editor, a circular loop diagram, and a list of three numbers with its final total](/images/artikel/dasar-pemrograman-python-pemula-bagian-3/cover.svg)

> Note: code comments and sample strings stay in Indonesian (for example `print(f"Siswa {i}")`). The logic is the same; translate them if you prefer.

## Learning goals

After this practice, you should be able to:

- Explain when to use `for` and when to use `while`.
- Use `range()` with correct bounds.
- Create a list, access indexes, and add items with `append()`.
- Compute total, average, count, and maximum from a list.
- Use the accumulator pattern confidently.
- Stop a loop with `break` or skip one round with `continue`.
- Avoid infinite loops and index errors.

## Core concepts

### 1. Why loops?

Without a loop:

```python
print("Siswa 1")
print("Siswa 2")
print("Siswa 3")
```

With a loop:

```python
for i in range(1, 4):
    print(f"Siswa {i}")
```

The output is the same, but the loop version is easy to change to 100 or 1,000 lines.

### 2. for and range()

```python
for i in range(5):
    print(i)
```

Output:

```text
0
1
2
3
4
```

`range(5)` produces 0, 1, 2, 3, 4. **The stop value is excluded.**

```python
for i in range(1, 6):
    print(i, end=" ")
```

Output:

```text
1 2 3 4 5
```

| Form | Produces |
|---|---|
| `range(5)` | 0, 1, 2, 3, 4 |
| `range(1, 6)` | 1, 2, 3, 4, 5 |
| `range(2, 11, 2)` | 2, 4, 6, 8, 10 |
| `range(5, 0, -1)` | 5, 4, 3, 2, 1 |

### 3. Lists: many values in one variable

```python
nama = ["Alya", "Budi", "Citra"]
nilai = [80, 90, 70]
campur = ["Alya", 16, 80.5, True]
```

Access with an index, starting at 0:

```python
print(nama[0])    # Alya
print(nama[1])    # Budi
print(nama[-1])   # Citra (from the end)
```

```python
nama.append("Dewi")
print(nama)       # ['Alya', 'Budi', 'Citra', 'Dewi']
```

```python
print(len(nama))  # 4
nama[0] = "Alya P."
print(nama[0])    # Alya P.
```

Useful operations:

```python
nilai = [80, 90, 70]
print(sum(nilai))   # 240
print(max(nilai))   # 90
print(min(nilai))   # 70
print(len(nilai))   # 3
print(sum(nilai) / len(nilai))  # 80.0
```

![List diagram: four items Alya, Budi, Citra, Dewi with indexes 0–3 and negative indexes, plus access, append, update, and loop operations](/images/artikel/dasar-pemrograman-python-pemula-bagian-3/list-visual.svg)

### 4. Looping over a list

```python
nama = ["Alya", "Budi", "Citra"]

for n in nama:
    print(f"Halo, {n}!")
```

```python
nilai = [80, 90, 70]

for n in nilai:
    if n >= 75:
        print(n, "lulus")
    else:
        print(n, "remedial")
```

### 5. while: repeat while the condition is true

```python
n = 1

while n <= 5:
    print(n)
    n += 1
```

Output: 1 to 5.

**Mandatory:** change a variable inside the loop (`n += 1`). Without it, the condition stays true and the program runs forever (infinite loop). In Colab, press the stop button.

`break` stops the loop:

```python
n = 1
while True:
    print(n)
    if n == 3:
        break
    n += 1
```

`continue` skips one round:

```python
for n in range(1, 6):
    if n == 3:
        continue
    print(n)
```

Output: 1, 2, 4, 5.

![for versus while comparison, plus loop anatomy: initialization, condition, body, update, repeat or stop](/images/artikel/dasar-pemrograman-python-pemula-bagian-3/for-vs-while.svg)

### 6. The accumulator pattern

This pattern appears in many problems:

```python
total = 0
for n in [3, 1, 2]:
    total += n
    print(f"n={n} total={total}")
```

Output:

```text
n=3 total=3
n=1 total=4
n=2 total=6
```

Variations:

```python
angka = [4, 8, 2]
tertinggi = angka[0]
for n in angka:
    if n > tertinggi:
        tertinggi = n
print(tertinggi)   # 8
```

```python
kalimat = "Halo Dunia"
vokal = 0
for huruf in kalimat.lower():
    if huruf in "aeiou":
        vokal += 1
print(vokal)       # 5
```

### 7. Trace table: track it by hand

Fill the table as the loop runs. It is the best way to find bugs.

| Round | n | total before | total after |
|---|---|---|---|
| 1 | 3 | 0 | 3 |
| 2 | 1 | 3 | 4 |
| 3 | 2 | 4 | 6 |

![Loop trace table showing n, total before, total after, and output for 3, 1, 2](/images/artikel/dasar-pemrograman-python-pemula-bagian-3/loop-trace.svg)

## Practice in Google Colab

1. Open `https://colab.research.google.com/` → **New notebook**.
2. Paste an example and press **Shift + Enter**.
3. Change it slightly (values, count), run again, and observe.

**Try this first (expected result):**

```python
nilai = [80, 90, 70]
total = 0
for n in nilai:
    total += n
print(total)
```

Expected output: `240`.

**If a `while` never stops:** press **Stop** in Colab, then check the loop condition.

## Small example programs

**Average score:**

```python
nilai = [80, 90, 70, 60]
rata = sum(nilai) / len(nilai)
print(f"Rata-rata: {rata:.2f}")
```

**Count passing students:**

```python
nilai = [80, 90, 70, 60]
lulus = 0
for n in nilai:
    if n >= 75:
        lulus += 1
print(f"{lulus} dari {len(nilai)} siswa lulus")
```

**Guess the number:**

```python
rahasia = 7
tebak = int(input("Tebak 1-10: "))

while tebak != rahasia:
    if tebak < rahasia:
        print("Terlalu kecil")
    else:
        print("Terlalu besar")
    tebak = int(input("Coba lagi: "))

print("Benar!")
```

## Interactive exercises

### Exercise 1: print 1 to 10

Use `for` and `range()`.

### Exercise 2: sum 1 to 10

Compute `1 + 2 + ... + 10` with a loop (not a formula).

### Exercise 3: list average

Given `[70, 85, 90, 60]`, show the average.

### Exercise 4: count evens

From `[3, 4, 7, 8, 10, 11]`, count how many numbers are even.

### Exercise 5: highest score

Find the largest value in `[82, 75, 91, 68]` without `max()`. Then compare with `max()`.

### Exercise 6: vowels

Count the vowels in a sentence typed by the user.

### Exercise 7: fix the error

```python
i = 1
while i <= 5:
    print(i)
```

Explain why it never stops, then fix it.

<details>
<summary>Answer key</summary>

```python
# Exercise 1
for i in range(1, 11):
    print(i)

# Exercise 2
total = 0
for i in range(1, 11):
    total += i
print(total)        # 55

# Exercise 3
nilai = [70, 85, 90, 60]
print(sum(nilai) / len(nilai))

# Exercise 4
angka = [3, 4, 7, 8, 10, 11]
hitung = 0
for n in angka:
    if n % 2 == 0:
        hitung += 1
print(hitung)       # 3

# Exercise 5
angka = [82, 75, 91, 68]
tertinggi = angka[0]
for n in angka:
    if n > tertinggi:
        tertinggi = n
print(tertinggi)    # 91

# Exercise 6
kalimat = input("Kalimat: ").lower()
vokal = 0
for huruf in kalimat:
    if huruf in "aeiou":
        vokal += 1
print(vokal)

# Exercise 7
i = 1
while i <= 5:
    print(i)
    i += 1          # without this, i stays 1
```

</details>

[Download the exercises + key (Markdown)](/files/python-dasar/latihan-python-3-en.md)

## Mini project: mini report card

Given one class's score list:

```python
nilai = [80, 90, 70, 60, 100, 85]
```

Show:

- the average,
- the highest and lowest scores,
- how many students passed (>= 75),
- how many need remediation,
- an average grade: A >= 85, B >= 75, C >= 65, D otherwise.

Use loops and `if` from the earlier parts.

## Common errors

| Message / symptom | Cause | Fix |
|---|---|---|
| Program never stops | `while` without changing the condition | Add `i += 1` |
| `IndexError` | Index beyond list length | Check `len()` and start at 0 |
| `TypeError` | Mixing text and numbers in a list | Convert or separate data |
| Strange repeated output | Wrong indentation | Make sure the loop body is indented |
| Loop skips the last item | `range()` stops before the bound | Use `range(1, n + 1)` |
| Wrong total | Accumulator not initialized | `total = 0` before the loop |

## Common misconceptions

| Misconception | Reality |
|---|---|
| "`range(5)` goes to 5" | It goes to 4; the stop value is excluded |
| "List indexes start at 1" | They start at 0 |
| "`while` is the same as `for`" | `while` fits when the number of rounds is unknown |
| "A loop must always finish" | It can run forever; use `break` or change the condition |
| "Adding items while looping is always safe" | It can skip items; building a new list is safer |
| "AI must know why my loop never stops" | AI can be wrong; trace it by hand |

## Ethics of using AI

AI may be used to explain errors or ask for hints. AI must not be used to copy a solution without understanding. My rule: **be able to explain every line, or it is not finished.**

## Learning videos

[Python For Loops - Python Tutorial for Absolute Beginners](https://www.youtube.com/watch?v=94UHCEmprCY)

*Video: Programming with Mosh via YouTube, 14:41. Accessed 2026-12-24.*

[Python Tutorial for Beginners 4: Lists, Tuples, and Sets](https://www.youtube.com/watch?v=W8KRzm-HUcc)

*Video: Corey Schafer via YouTube, 29:04. Accessed 2026-12-24.*

## Check your understanding

- [ ] I can explain the difference between `for` and `while`.
- [ ] I understand `range(a, b)` stops at `b-1`.
- [ ] I can sum a list using the accumulator pattern.
- [ ] I can stop a `while` correctly (no infinite loop).

## Summary

- `for` repeats over a collection or range; `while` repeats while a condition is true.
- `range(a, b)` goes from `a` to `b − 1`.
- Lists store many values; indexes start at 0; `append()` adds at the end.
- Accumulators: `total`, `count`, `highest` are initialized before the loop.
- A trace table helps find logic bugs.
- Stop a `while` by changing the condition or using `break`.
- Test with small data before large data.
