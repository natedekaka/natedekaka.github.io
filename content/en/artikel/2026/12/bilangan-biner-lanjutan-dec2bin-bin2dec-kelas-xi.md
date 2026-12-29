---
title: "Advanced Binary Numbers: DEC2BIN, BIN2DEC, and Bit Padding"
date: 2026-12-25
publishedAt: "2026-12-25T04:37:00Z"
description: "A practical guide for Grade XI Informatics (TIK): use DEC2BIN and BIN2DEC more deeply in Google Sheets and Microsoft Excel—places argument (padding), -512 to 511 range, 10-bit limit, and how to read negative binary results (two's complement) with dummy data."
kelas: "XI"
elemen: "TIK"
topik: ["bilangan-biner"]
tags: ["informatika-sma", "kelas-xi", "bilangan-biner", "dec2bin", "bin2dec", "google-sheets", "microsoft-excel"]
sumber:
  - nama: "Wikipedia - Binary number"
    url: "https://en.wikipedia.org/wiki/Binary_number"
    catatan: "binary concept and value representation; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - Google Sheets function list"
    url: "https://support.google.com/docs/table/25273"
    catatan: "Google Sheets function list, including DEC2BIN and BIN2DEC; accessed 2026-12-25"
  - nama: "Microsoft Support - DEC2BIN function"
    url: "https://support.microsoft.com/en-us/excel/functions/dec2bin-function"
    catatan: "DEC2BIN(number, [places]) syntax, -512..511 range, 10 characters for negatives, #NUM!/#VALUE!; accessed 2026-12-25"
  - nama: "Microsoft Support - BIN2DEC function"
    url: "https://support.microsoft.com/en-us/excel/functions/bin2dec-function"
    catatan: "BIN2DEC(number) syntax, max 10 characters (10 bits), most significant bit as sign bit, two's complement; accessed 2026-12-25"
image: "/images/artikel/bilangan-biner-lanjutan-dec2bin-bin2dec-kelas-xi/cover.svg"
draft: false
lang: en
---

In [Grade X](/en/artikel/2026/12/bilangan-biner-dasar-bit-pengenalan-kelas-x/) we learned binary as base 2 and used `DEC2BIN`/`BIN2DEC` for simple conversions. In real practice, two things show up often: we want a tidy bit width (for example, always 8 bits), and we need to know the numeric range that can still be converted.

This article goes deeper into `DEC2BIN` and `BIN2DEC`: the `places` argument (leading-zero padding), the supported value range, and how to read negative binary results. Examples use **Google Sheets** and **Microsoft Excel** with dummy data.

![Advanced binary numbers: DEC2BIN with padding, value range, and BIN2DEC](/images/artikel/bilangan-biner-lanjutan-dec2bin-bin2dec-kelas-xi/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After reading and trying this article, you can:

- Use `DEC2BIN` with the `places` argument to tidy up bit width (zero padding).
- Explain the `DEC2BIN` value range (-512 to 511) and what `#NUM!`/`#VALUE!` mean.
- Use `BIN2DEC` and understand the 10-character (10-bit) limit.
- Recognize that negative numbers are represented as 10-bit two's complement.

## 1. DEC2BIN in more depth

### 1.1 Syntax

```text
DEC2BIN(number, [places])
```

- **number** (required): the decimal integer to convert. If `number` is negative, `places` is ignored and the result is always 10 characters (10 bits).
- **places** (optional): the number of characters to use. If provided, the result is padded with leading zeros. If omitted, `DEC2BIN` uses the minimum number of characters.

### 1.2 Padding with `places`

Padding is useful when you want a uniform binary display, for example 8 bits:

| Formula | Result | Note |
|---|---|---|
| `=DEC2BIN(5)` | `101` | minimum length |
| `=DEC2BIN(5, 4)` | `0101` | 4 bits |
| `=DEC2BIN(5, 8)` | `00000101` | 8 bits |
| `=DEC2BIN(13, 8)` | `00001101` | 8 bits |

An important rule from the documentation: if `places` is smaller than the number of characters needed, `DEC2BIN` returns `#NUM!`.

```text
=DEC2BIN(13, 2)   → #NUM! (because 13 needs 4 bits: 1101)
```

### 1.3 Range and errors

According to Microsoft documentation, `DEC2BIN` accepts `number` from **-512 to 511**.

| Case | Example | Result |
|---|---|---|
| Within range | `=DEC2BIN(511)` | `111111111` (9 magnitude bits) |
| Out of range | `=DEC2BIN(512)` | `#NUM!` |
| Out of range | `=DEC2BIN(-513)` | `#NUM!` |
| Not numeric | `=DEC2BIN("teks")` | `#VALUE!` |
| `places` not numeric | `=DEC2BIN(5, "a")` | `#VALUE!` |
| `places` negative | `=DEC2BIN(5, -1)` | `#NUM!` |

### 1.4 Negative numbers (10-bit two's complement)

For negative numbers, `DEC2BIN` ignores `places` and returns **10 characters**. The leftmost bit is the sign bit; the remaining 9 bits are magnitude bits. Negative values use **two's complement**.

| Formula | Result |
|---|---|
| `=DEC2BIN(-1)` | `1111111111` |
| `=DEC2BIN(-2)` | `1111111110` |
| `=DEC2BIN(-512)` | `1000000000` |

Note: you do not need to compute two's complement manually at this stage. The key point: recognize that a 10-character binary starting with `1` can represent a negative number.

![DEC2BIN examples with 8-bit padding and BIN2DEC examples](/images/artikel/bilangan-biner-lanjutan-dec2bin-bin2dec-kelas-xi/contoh-dec2bin.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## 2. BIN2DEC in more depth

### 2.1 Syntax

```text
BIN2DEC(number)
```

- **number** (required): the binary number to convert. Maximum **10 characters** (10 bits). The most significant bit is the sign bit; the remaining 9 bits are magnitude. Negative values use two's complement.
- If `number` is not valid binary, or has more than 10 characters, `BIN2DEC` returns `#NUM!`.

### 2.2 Examples

| Formula | Result | Note |
|---|---|---|
| `=BIN2DEC("101")` | `5` | positive binary |
| `=BIN2DEC("00001101")` | `13` | leading zeros do not change the value |
| `=BIN2DEC("1111111111")` | `-1` | 10 bits, two's complement |
| `=BIN2DEC("1000000000")` | `-512` | lower bound |

Because `BIN2DEC` reads at most 10 bits, the largest positive binary written as 9 magnitude bits is `111111111` = 511.

## 3. Case study: a tidy conversion table (dummy data)

Create a sheet named `Konversi` with the following dummy data:

| | A (Desimal) | B (Biner 8-bit) | C (Cek Desimal) | D (Keterangan) |
|---|---|---|---|---|
| **1** | Desimal | Biner 8-bit | Cek Desimal | Keterangan |
| **2** | 5 | *formula* | *formula* | *formula* |
| **3** | 13 | *formula* | *formula* | *formula* |
| **4** | 42 | *formula* | *formula* | *formula* |
| **5** | 255 | *formula* | *formula* | *formula* |
| **6** | 0 | *formula* | *formula* | *formula* |

Formulas in row 2 (copy down):

- **B2** — 8-bit binary:
  ```text
  =DEC2BIN(A2, 8)
  ```
- **C2** — check back to decimal:
  ```text
  =BIN2DEC(B2)
  ```
- **D2** — match status:
  ```text
  =IF(A2=C2, "Cocok", "Cek lagi")
  ```

Expected result:

| Desimal | Biner 8-bit | Cek Desimal | Keterangan |
|---|---|---|---|
| 5 | 00000101 | 5 | Cocok |
| 13 | 00001101 | 13 | Cocok |
| 42 | 00101010 | 42 | Cocok |
| 255 | 11111111 | 255 | Cocok |
| 0 | 00000000 | 0 | Cocok |

Boundary test: change A5 to `512`. Column B will show `#NUM!` because 512 is outside the `DEC2BIN` range. This is an example of why input validation matters.

## 4. Google Sheets vs Microsoft Excel comparison

| Aspect | Google Sheets | Microsoft Excel |
|---|---|---|
| `DEC2BIN` | Available | Available |
| `BIN2DEC` | Available | Available |
| Syntax | `DEC2BIN(number, [places])`, `BIN2DEC(number)` | Same |
| `DEC2BIN` range | Follows function behavior (test in your file) | -512 to 511 (Microsoft documentation) |
| Negative `DEC2BIN` | 10-bit two's complement result | 10-bit two's complement result |
| `BIN2DEC` limit | Max 10 characters | Max 10 characters (10 bits) |

Note: Microsoft documentation states error/range details explicitly. For Google Sheets, behavior is generally the same; still test in the file you use.

## 5. Common pitfalls

| Pitfall | Consequence | Solution |
|---|---|---|
| `places` smaller than required bits | `#NUM!` | Increase `places` or calculate bit width first |
| Input outside -512..511 | `#NUM!` | Limit input with data validation |
| Treating negative binary as a minus sign in front | Misread | For negatives, `DEC2BIN` returns 10-bit two's complement |
| `BIN2DEC` given more than 10 characters | `#NUM!` | Split into 10-bit blocks or limit input |
| Binary text contains spaces/other characters | `#NUM!` | Clean input (e.g. `TRIM`) |

## 6. Checklist

- [ ] `DEC2BIN` uses `places` when a fixed bit width is needed.
- [ ] Decimal input is within -512 to 511 (or validated).
- [ ] `BIN2DEC` receives binary with at most 10 characters.
- [ ] There is a check-back column (`BIN2DEC` of the `DEC2BIN` result) to confirm conversion.
- [ ] Errors (`#NUM!`, `#VALUE!`) are understood, not hidden without reason.

## 7. Exercises

1. Change all `DEC2BIN` results in the table to 8 bits using `places = 8`.
2. Try `=DEC2BIN(300, 8)` and explain why the result is not a normal 8-character value.
3. Enter `-1`, `-2`, and `-512` into `DEC2BIN`, then convert back with `BIN2DEC`. Note the pattern.
4. Add data validation so the Desimal column only accepts integers from -512 to 511.
5. (Extension) Split 700 into two parts (e.g. 512 + 188) and explain why a single `DEC2BIN` cell is not enough.


## Supporting video

[Cara Mudah Konversi Bilangan Biner, Oktal dan Desimal](https://www.youtube.com/watch?v=6EGYnFxG0as)

*Access note: A video on binary/decimal conversion concepts (relevant as an introduction). This article focuses on DEC2BIN/BIN2DEC functions in spreadsheets. The video is in Indonesian but the concept matches. Video checked 2026-12-29, playable via the YouTube player (`youtube-nocookie` privacy domain). Title/channel may change.*

## Summary

`DEC2BIN` and `BIN2DEC` are a practical binary conversion pair in Google Sheets and Excel. The keys: understand `places` for padding, the -512..511 range, and the fact that negatives are represented as 10-bit two's complement. Always provide a check-back (`BIN2DEC(DEC2BIN(x))`) so the conversion can be trusted.

Continue to the [Binary Number Automation Project (Grade XII)](/en/artikel/2026/12/proyek-otomasi-bilangan-biner-konversi-dec2bin-bin2dec-kelas-xii/) to turn this conversion into a mini spreadsheet project.
