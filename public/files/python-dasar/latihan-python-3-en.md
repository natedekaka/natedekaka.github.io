# Python Exercise 3: Loops and Lists

From the article "Python Programming Basics for Beginners (Part 3)".

Run it in Google Colab: https://colab.research.google.com/

## Exercise 1 - Print 1 to 10

Use `for` and `range()`.

## Exercise 2 - Sum 1 to 10

Compute `1 + 2 + ... + 10` with a loop, not a formula.

## Exercise 3 - List average

Given `[70, 85, 90, 60]`, show the average.

## Exercise 4 - Count evens

From `[3, 4, 7, 8, 10, 11]`, count how many numbers are even.

## Exercise 5 - Highest score

Find the largest value in `[82, 75, 91, 68]` without `max()`, then compare with `max()`.

## Exercise 6 - Vowels

Count the vowels in a sentence typed by the user.

## Exercise 7 - Fix the error

```python
i = 1
while i <= 5:
    print(i)
```

Why does it never stop? Fix it.

## Mini project - Mini report card

```python
nilai = [80, 90, 70, 60, 100, 85]
```

Show the average, highest, lowest, number passing (>=75), number needing remediation, and an average grade (A >= 85, B >= 75, C >= 65, D otherwise).

## Answer key

```python
# 1
for i in range(1, 11):
    print(i)

# 2
total = 0
for i in range(1, 11):
    total += i
print(total)          # 55

# 3
nilai = [70, 85, 90, 60]
print(sum(nilai) / len(nilai))

# 4
angka = [3, 4, 7, 8, 10, 11]
hitung = 0
for n in angka:
    if n % 2 == 0:
        hitung += 1
print(hitung)         # 3

# 5
angka = [82, 75, 91, 68]
tertinggi = angka[0]
for n in angka:
    if n > tertinggi:
        tertinggi = n
print(tertinggi)      # 91

# 6
kalimat = input("Kalimat: ").lower()
vokal = 0
for huruf in kalimat:
    if huruf in "aeiou":
        vokal += 1
print(vokal)

# 7
i = 1
while i <= 5:
    print(i)
    i += 1
```

## Challenge

Write a program that asks for 5 scores (one at a time), stores them in a list, then shows the average and the highest score.
