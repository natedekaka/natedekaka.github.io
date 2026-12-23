# Python Exercise 1: Variables, Data Types, Input-Output

From the article "Python Programming Basics for Beginners (Part 1)".

Run it in Google Colab: https://colab.research.google.com/

## Exercise 1 - Greeting

```python
nama = input("Nama: ")
# write your code here
```

Target: `Halo, <nama>!`

## Exercise 2 - Age next year

```python
umur = input("Umur: ")
# write your code here
```

Target: the result must be a number, not text.

## Exercise 3 - Rectangle area

Ask for length and width (decimals allowed), then show the area.

## Exercise 4 - Predict the output

Without running, predict the output:

```python
print("5" + "3")
print(5 + 3)
print("5" * 2)
print(int("5") + 3)
```

## Exercise 5 - Fix the error

```python
umur = input("Umur: ")
print(umur + 1)
```

Explain the cause, then fix it.

## Exercise 6 - Minutes to hours

Ask for a number of minutes, then show `X jam Y menit`. Use `//` and `%`.

## Answer key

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
# 53
# 8
# 55
# 8

# Exercise 5
# input() returns str, so "16" + 1 raises TypeError.
umur = int(input("Umur: "))
print(umur + 1)

# Exercise 6
total = int(input("Menit: "))
jam = total // 60
menit = total % 60
print(f"{jam} jam {menit} menit")
```

## Extra challenge

Build an "introduction card" program that asks for name, grade, and hobby, then prints a tidy box with f-strings.
