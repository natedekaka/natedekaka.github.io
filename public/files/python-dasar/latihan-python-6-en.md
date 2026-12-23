# Python Exercise 6: Error Handling & Files

From the article "Python Programming Basics for Beginners (Part 6)".

Run it in Google Colab: https://colab.research.google.com/

## 1. Validate a number

Ask for a number. If the user types letters, show "bukan angka" with `try/except`.

## 2. Safe division

Ask for two numbers, show `a / b`. Handle division by zero.

## 3. Read a file

Create `daftar.txt` with three names. Read and show each name.

## 4. Add to the file

Add one more name with mode `"a"`, then read it back.

## 5. Sum scores from a file

Write 5 scores to `nilai.txt`, read them back, show the average.

## 6. Fix the error

```python
try:
    print(10 / 0)
except ValueError:
    print("salah")
```

What happens? Fix it.

## Answer key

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

## Challenge

Write a program that saves a todo list to `tugas.txt` and can read it back.
