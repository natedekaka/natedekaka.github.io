---
title: "Python Logic Practice: From Word Problems to Code"
date: 2027-01-01
publishedAt: "2027-01-01T11:00:00Z"
lang: en
description: "Grade 11 practice turning word problems into Python code: input-process-output pattern, step-by-step if/elif/else examples, test cases, and common mistakes."
kelas: "XI"
elemen: "AP"
topik: ["python", "algoritma", "pemrograman", "logika"]
tags: ["python", "algorithms", "programming", "grade-11", "logic", "practice"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F (Grades 11-12), Algorithms and Programming reference; accessed 2027-01-01"
  - nama: "BSKAP Kemendikbudristek - Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes, PDF)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2027-01-01"
  - nama: "Python Documentation - The Python Tutorial"
    url: "https://docs.python.org/3/tutorial/"
    catatan: "official Python documentation; accessed 2027-01-01"
  - nama: "Python Documentation - More Control Flow Tools"
    url: "https://docs.python.org/3/tutorial/controlflow.html"
    catatan: "official Python documentation (if/elif/else, for, while); accessed 2027-01-01"
image: "/images/artikel/latihan-logika-python-dari-soal-cerita-ke-kode/diagram-soal-cerita-ke-kode.svg"
draft: false
---

Many students understand Python syntax but get stuck when facing a word problem: *"If the purchase is more than 100,000, give a 10% discount..."* or *"If the score is below 75, the student must retake..."*. The problem is usually not Python itself, but the step of translating the problem into logic.

This article practices a simple pattern: **word problem → input/process/output → code → test**. If you're still new to Python basics, start with [Basic Python Programming for Beginners (Part 1)](/en/artikel/2026/12/dasar-pemrograman-python-pemula-bagian-1/).

![Diagram of the flow from word problem to Python code: understand the problem, design input-process-output, write code, then test](/images/artikel/latihan-logika-python-dari-soal-cerita-ke-kode/diagram-soal-cerita-ke-kode.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning goals

After this practice, you should be able to:

- Identify **input, process, and output** from a word problem.
- Translate everyday rules into `if`, `elif`, and `else` conditions.
- Write simple Python code from a word problem.
- Test code with several cases (including boundary values).

## The 4-step pattern

Use this pattern before writing code:

1. **Understand the problem** — What is known? What is being asked?
2. **Design the logic** — Define input, process (rules/formula), output.
3. **Write the code** — Turn the logic into Python.
4. **Test** — Try several inputs, including boundary values.

Quick example:

> "If the total purchase is more than 100,000, the buyer gets a 10% discount."

- Input: `total_purchase`
- Process: if `total_purchase > 100000`, calculate 10% discount
- Output: `total_to_pay`

## Example 1: Shopping discount

**Word problem:** A store gives a 10% discount if the total purchase is more than Rp100,000. Otherwise, there is no discount. Show the total to pay.

**Design the logic:**

| Input | Process | Output |
|---|---|---|
| `total` (number) | If `total > 100000`, pay = `total * 0.9` | total to pay |

**Code:**

```python
total = int(input("Enter total purchase: "))

if total > 100000:
    pay = total * 0.9
    print("10% discount applied")
else:
    pay = total
    print("No discount")

print("Total to pay:", pay)
```

**Test:**

| Input | Expected result | Why |
|---|---:|---|
| 120000 | 108000.0 | more than 100000 |
| 80000 | 80000 | not more than 100000 |
| 100000 | 100000 | boundary: the rule says "more than 100000" |

Notice the boundary case `100000`: because the condition is `> 100000`, 100000 does **not** get a discount.

## Example 2: Pass or remedial

**Word problem:** A student passes if their score is at least 75. If it is less than 75, the student must take remedial.

**Design the logic:**

- Input: `score`
- Process: check whether `score >= 75`
- Output: "Pass" or "Remedial"

**Code:**

```python
score = int(input("Enter score: "))

if score >= 75:
    print("Pass")
else:
    print("Remedial")
```

**Test:** `75` → Pass, `74` → Remedial, `90` → Pass.

Here we use `>=` because "at least 75" means 75 is included as passing.

## Example 3: Tiered shipping cost

**Word problem:** Shipping cost is based on package weight:
- up to 1 kg: Rp10,000
- more than 1 kg up to 5 kg: Rp20,000
- more than 5 kg: Rp35,000

**Design the logic:** there are more than two choices, so use `if/elif/else`.

```python
weight = float(input("Enter package weight (kg): "))

if weight <= 1:
    shipping = 10000
elif weight <= 5:
    shipping = 20000
else:
    shipping = 35000

print("Shipping cost: Rp", shipping)
```

**Test:**

| Weight | Shipping | Check |
|---:|---:|---|
| 0.5 | 10000 | <= 1 kg |
| 1 | 10000 | boundary |
| 3 | 20000 | between 1 and 5 |
| 5 | 20000 | boundary |
| 6 | 35000 | more than 5 |

Note: condition order matters. Python checks from top to bottom and stops at the first true condition.

## Example 4: Ticket category

**Word problem:** Ticket price is based on age:
- under 5 years old: free
- age 5 to 12: Rp20,000
- age 13 to 59: Rp40,000
- age 60 and above: Rp25,000

```python
age = int(input("Enter age: "))

if age < 5:
    price = 0
elif age <= 12:
    price = 20000
elif age <= 59:
    price = 40000
else:
    price = 25000

print("Ticket price: Rp", price)
```

**Boundary test:** `4` → 0, `5` → 20000, `12` → 20000, `13` → 40000, `59` → 40000, `60` → 25000.

Boundary cases like these matter because logic bugs often appear at edge values.

## Self-practice

Try solving these yourself using the 4-step pattern:

1. **Letter grade:** A (>= 90), B (>= 80), C (>= 70), D (>= 60), E (otherwise).
2. **Parking:** first 2 hours Rp5,000, each additional hour Rp2,000. (Hint: think about the hour input, then calculate step by step.)
3. **Simple login:** if username is `"siswa"` and password is `"12345"`, show "Login successful"; otherwise "Failed".

For problem 3, remember not to use real passwords/sensitive data during practice.

## Common mistakes

- **Writing code immediately** without understanding the problem.
- **Wrong boundary operator**: `>` vs `>=` (different result at the boundary value).
- **Wrong `elif` order**: checking a large condition first can swallow a smaller one.
- **Not testing boundary cases**: only trying one "normal" input.
- **Wrong data type**: forgetting `int()`/`float()` when reading numeric input.

## Supporting video

[Belajar Python [Dasar] - 12 - Latihan Komparasi dan Logika (Indonesian)](https://www.youtube.com/watch?v=-FqgZRDRuIM)

*Access note: checked 2027-01-01. Video by Kelas Terbuka channel (Indonesian), covering Python comparison and logic practice. It complements the word-problem exercises in this article. Embed uses the `youtube-nocookie` privacy domain.*

## Summary

Turning word problems into code is a logic skill, not syntax memorization. Use the pattern: **understand the problem → define input/process/output → write code → test normal and boundary cases**. The more you practice, the faster you'll recognize problem patterns.

*Author note: Needs verification: no real photo added yet (abstract programming-logic practice topic, no relevant physical object/device to photograph). If a relevant, permission-cleared photo of your own class/coding activity is available, it can be added later.*
