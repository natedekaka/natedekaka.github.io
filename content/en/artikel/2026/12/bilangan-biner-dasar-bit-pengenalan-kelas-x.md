---
title: "Binary Numbers: Basic Bit and Conversion"
date: 2026-12-25
publishedAt: "2026-12-25T04:36:00Z"
description: "A practical guide for Grade X Informatics (TIK): understand binary numbers as base 2, read each bit's value as 2^i, and convert between decimal and binary with DEC2BIN and BIN2DEC in Google Sheets and Microsoft Excel. Includes examples and pitfalls."
kelas: "X"
elemen: "TIK"
topik: ["bilangan-biner"]
tags: ["informatika-sma", "kelas-x", "bilangan-biner"]
sumber:
  - nama: "Wikipedia - Binary number"
    url: "https://en.wikipedia.org/wiki/Binary_number"
    catatan: "explanation of binary numbers as base 2; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - Google Sheets function list"
    url: "https://support.google.com/docs/table/25273"
    catatan: "Google Sheets function list, including DEC2BIN and BIN2DEC; accessed 2026-12-25"
  - nama: "Microsoft Support - DEC2BIN function"
    url: "https://support.microsoft.com/en-us/excel/functions/dec2bin-function"
    catatan: "convert decimal to binary; accessed 2026-12-25"
  - nama: "Microsoft Support - BIN2DEC function"
    url: "https://support.microsoft.com/en-us/excel/functions/bin2dec-function"
    catatan: "convert binary to decimal; accessed 2026-12-25"
image: "/images/artikel/bilangan-biner-dasar-bit-pengenalan-kelas-x/cover.svg"
draft: false
lang: en
---

Picture yourself reading the number **5** and mapping each digit to binary digits (0 or 1). The result is **101**. The number **13** becomes **1101**. Binary is not used because the number is base 10; binary is another way to write a number using only two symbols: **0** and **1**.

This article explains the basics of binary, how to read each bit's value, and how to convert between decimal and binary with DEC2BIN and BIN2DEC in Google Sheets and Microsoft Excel.

![Binary Numbers: basic bit and conversion from decimal to binary](/images/artikel/bilangan-biner-dasar-bit-pengenalan-kelas-x/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After reading and trying this article, you can:

- Explain binary numbers as a base-2 system.
- Read the value of each binary digit (2^i).
- Convert between decimal and binary.
- Use DEC2BIN and BIN2DEC in Google Sheets and Microsoft Excel.

## Core concepts

### 1. Binary: base 2

A binary number is written with only two digits: **0** and **1**. Each position counts as a power of 2:

| Digit | Value |
|---|---|
| 2^0 | 1 |
| 2^1 | 2 |
| 2^2 | 4 |
| 2^3 | 8 |
| 2^4 | 16 |

Example: the number **13** = 8 + 4 + 1 = 2^3 + 2^2 + 2^0 → written as **1101**.

### 2. Examples of conversion

| Decimal | Binary | How |
|---|---|---|
| 5 | 101 | 4 + 1 |
| 6 | 110 | 4 + 2 |
| 9 | 1001 | 8 + 1 |
| 10 | 1010 | 8 + 2 |

| Binary | Decimal | How |
|---|---|---|
| 101 | 5 | 4 + 1 |
| 110 | 6 | 4 + 2 |
| 1001 | 9 | 8 + 1 |
| 1010 | 10 | 8 + 2 |

![Binary conversion example: decimal-to-binary table and DEC2BIN and BIN2DEC function examples](/images/artikel/bilangan-biner-dasar-bit-pengenalan-kelas-x/contoh-konversi.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

### 3. Conversion functions in spreadsheets

Google Sheets and Microsoft Excel provide dedicated functions:

- **DEC2BIN(number, [places])** — converts a decimal to binary.
- **BIN2DEC(number)** — converts binary (such as `1010`) to decimal.

Examples:

| Formula | Result |
|---|---|
| `=DEC2BIN(9)` | `1001` |
| `=BIN2DEC("1010")` | `10` |

## 4. Common pitfalls

| Pitfall | Consequence | Solution |
|---|---|---|
| Entering a digit other than 0/1 | The binary result is wrong or an error appears | Only use 0 and 1 |
| A number outside the supported range | DEC2BIN returns `#NUM!` | Use a value within the supported range |
| Reversing the arguments of DEC2BIN | Wrong result | Syntax: `DEC2BIN(number, [places])` |

## 5. Exercises

1. Convert 7 to binary manually, then check it against the DEC2BIN result.
2. Convert binary `1111` to decimal, then check it against the BIN2DEC result.
3. Use DEC2BIN on two different numbers and notice whether the digits match.


## Supporting video

[Konversi Bilangan Biner](https://www.youtube.com/watch?v=zHPwFkeK9VA)

*Access note: An Indonesian Informatics learning video about binary number conversion (introductory material relevant to Grade 10). The video is in Indonesian but the concept matches. Video checked 2026-12-29, playable via the YouTube player (`youtube-nocookie` privacy domain). Title/channel may change.*

## Summary

A binary number is written with two digits, 0 and 1, where each digit represents a power of 2^i. Conversion between decimal and binary can be done manually or automatically with DEC2BIN and BIN2DEC in Google Sheets and Microsoft Excel.
