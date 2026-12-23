# Python Exercise 2: Operators, Conditionals, Booleans

From the article "Python Programming Basics for Beginners (Part 2)".

Run it in Google Colab: https://colab.research.google.com/

## Exercise 1 - Predict the output

```python
print(7 // 2)
print(7 % 2)
print(2 ** 3)
print(5 > 3 and 2 > 4)
print(not (5 > 3))
```

## Exercise 2 - Age category

Ask for age, then show: child (<13), teen (13-17), adult (18-59), senior (>=60).

## Exercise 3 - Odd/even

Ask for one number and show whether it is even or odd.

## Exercise 4 - Valid score

Ask for a score 0-100. If out of range, show an error message.

## Exercise 5 - Tiered discount

- >= 200000: 20%
- >= 100000: 10%
- otherwise: 0%

Show the discount and the amount to pay.

## Exercise 6 - Fix the errors

```python
nilai = int(input("Nilai: "))

if nilai = 100:
    print("Sempurna")
elif nilai > 80
    print("Bagus")
else:
    print("Lanjut belajar")
```

## Answer key

```python
# 1: 3, 1, 8, False, False

# 2
umur = int(input("Umur: "))
if umur < 13:
    print("anak")
elif umur <= 17:
    print("remaja")
elif umur <= 59:
    print("dewasa")
else:
    print("senior")

# 3
angka = int(input("Angka: "))
if angka % 2 == 0:
    print("genap")
else:
    print("ganjil")

# 4
nilai = int(input("Nilai (0-100): "))
if 0 <= nilai <= 100:
    print("Valid")
else:
    print("Harus 0 sampai 100")

# 5
total = float(input("Total: "))
if total >= 200000:
    diskon = 0.20
elif total >= 100000:
    diskon = 0.10
else:
    diskon = 0
print(f"Diskon: {diskon:.0%} · Bayar: {total * (1 - diskon):.0f}")

# 6
nilai = int(input("Nilai: "))
if nilai == 100:
    print("Sempurna")
elif nilai > 80:
    print("Bagus")
else:
    print("Lanjut belajar")
```

## Challenge

Write a "grade decider" program that also shows a different message for scores below 65, and rejects scores outside 0-100.
