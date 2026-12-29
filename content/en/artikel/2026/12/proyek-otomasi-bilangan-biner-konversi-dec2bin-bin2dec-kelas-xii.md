---
title: "Binary Number Automation Project: DEC2BIN/BIN2DEC Conversion in a Spreadsheet"
date: 2026-12-25
publishedAt: "2026-12-25T04:38:00Z"
description: "A Grade XII Informatics (TIK) project: build an automatic binary conversion sheet in Google Sheets/Microsoft Excel with DEC2BIN, BIN2DEC, IF, COUNTIF, input validation, and a check-back—using dummy data."
kelas: "XII"
elemen: "TIK"
topik: ["bilangan-biner"]
tags: ["informatika-sma", "kelas-xii", "bilangan-biner", "proyek", "dec2bin", "bin2dec", "google-sheets", "microsoft-excel"]
sumber:
  - nama: "Wikipedia - Binary number"
    url: "https://en.wikipedia.org/wiki/Binary_number"
    catatan: "binary number concept (base 2); accessed 2026-12-25"
  - nama: "Google Docs Editors Help - Google Sheets function list"
    url: "https://support.google.com/docs/table/25273"
    catatan: "Google Sheets function list, including DEC2BIN, BIN2DEC, IF, COUNTIF; accessed 2026-12-25"
  - nama: "Microsoft Support - DEC2BIN function"
    url: "https://support.microsoft.com/en-us/excel/functions/dec2bin-function"
    catatan: "DEC2BIN(number, [places]) syntax, -512..511 range; accessed 2026-12-25"
  - nama: "Microsoft Support - BIN2DEC function"
    url: "https://support.microsoft.com/en-us/excel/functions/bin2dec-function"
    catatan: "BIN2DEC(number) syntax, max 10 characters (10 bits); accessed 2026-12-25"
image: "/images/artikel/proyek-otomasi-bilangan-biner-konversi-dec2bin-bin2dec-kelas-xii/cover.svg"
draft: false
lang: en
---

After learning binary basics in [Grade X](/en/artikel/2026/12/bilangan-biner-dasar-bit-pengenalan-kelas-x/) and going deeper with `DEC2BIN`/`BIN2DEC` in [Grade XI](/en/artikel/2026/12/bilangan-biner-lanjutan-dec2bin-bin2dec-kelas-xi/), it is time to assemble them into a small project: an **automatic binary conversion sheet**.

The project is simple but real: you enter a decimal number, the spreadsheet produces an 8-bit binary, converts it back for verification, then summarizes how many conversions match. Everything works in **Google Sheets** or **Microsoft Excel**.

![Binary number automation project: decimal input, DEC2BIN, BIN2DEC check, and summary](/images/artikel/proyek-otomasi-bilangan-biner-konversi-dec2bin-bin2dec-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After completing this project, you can:

- Design a binary conversion sheet with separate input, process, and summary areas.
- Use `DEC2BIN` (with `places`) and `BIN2DEC` for round-trip conversion.
- Add automatic checks with `IF` and a summary with `COUNTIF`.
- Apply input validation and handle errors deliberately.

## 1. Project overview

We will build one spreadsheet file with 2 sheets:

| Sheet | Purpose |
|---|---|
| `Konversi` | Decimal input, binary result, check-back, status |
| `Ringkasan` | Recap of total rows, matches, and items to check |

**Workflow:**

1. User enters a decimal number (dummy data).
2. A formula produces 8-bit binary (`DEC2BIN`).
3. A formula converts back (`BIN2DEC`) for verification.
4. `IF` marks "Cocok" or "Cek lagi".
5. `Ringkasan` counts the results.

![Binary conversion project flow: input, DEC2BIN, BIN2DEC, IF check, COUNTIF summary](/images/artikel/proyek-otomasi-bilangan-biner-konversi-dec2bin-bin2dec-kelas-xii/alur-proyek.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## 2. Set up the `Konversi` sheet

Create headers in row 1:

| | A | B | C | D | E |
|---|---|---|---|---|---|
| **1** | No | Desimal | Biner (8-bit) | Cek Desimal | Status |

Enter dummy data (columns A and B only):

| No | Desimal |
|---|---|
| 1 | 5 |
| 2 | 13 |
| 3 | 42 |
| 4 | 100 |
| 5 | 255 |
| 6 | 0 |
| 7 | 73 |

## 3. Core formulas

Fill row 2, then copy down (rows 2-8):

- **C2 — Biner (8-bit)**:
  ```text
  =DEC2BIN(B2, 8)
  ```
- **D2 — Cek Desimal**:
  ```text
  =BIN2DEC(C2)
  ```
- **E2 — Status**:
  ```text
  =IF(B2=D2, "Cocok", "Cek lagi")
  ```

Expected result:

| No | Desimal | Biner (8-bit) | Cek Desimal | Status |
|---|---|---|---|---|
| 1 | 5 | 00000101 | 5 | Cocok |
| 2 | 13 | 00001101 | 13 | Cocok |
| 3 | 42 | 00101010 | 42 | Cocok |
| 4 | 100 | 01100100 | 100 | Cocok |
| 5 | 255 | 11111111 | 255 | Cocok |
| 6 | 0 | 00000000 | 0 | Cocok |
| 7 | 73 | 01001001 | 73 | Cocok |

## 4. Handle out-of-range input

`DEC2BIN` accepts -512 to 511 (per Microsoft documentation). If a user enters 512, column C becomes `#NUM!` and columns D/E break as well.

Two fixes:

**Option A — limit input (recommended):** use data validation on column B (whole number, minimum 0, maximum 255 for an 8-bit project). In Google Sheets: Data > Data validation. In Excel: Data > Data Validation.

**Option B — catch errors in formulas:** wrap with `IFERROR`.

```text
=IFERROR(DEC2BIN(B2, 8), "Di luar rentang")
```

And for status:

```text
=IF(C2="Di luar rentang", "Input tidak valid", IF(B2=D2, "Cocok", "Cek lagi"))
```

Pick one approach and explain why. For learning, Option A + B together is safest: validation prevents, `IFERROR` acts as a guard.

## 5. The `Ringkasan` sheet

Create the `Ringkasan` sheet:

| | A | B |
|---|---|---|
| **1** | Metrik | Nilai |
| **2** | Jumlah data | *formula* |
| **3** | Cocok | *formula* |
| **4** | Perlu cek | *formula* |
| **5** | Persentase cocok | *formula* |

Formulas:

- **B2**: `=COUNTA(Konversi!B2:B8)`
- **B3**: `=COUNTIF(Konversi!E2:E8, "Cocok")`
- **B4**: `=COUNTIF(Konversi!E2:E8, "Cek lagi")`
- **B5**: `=IFERROR(B3/B2, 0)` (percent format)

Expected result: Jumlah data 7, Cocok 7, Perlu cek 0, Persentase cocok 100%.

## 6. Test the project

Run quick tests:

1. Change B3 to `200` → Biner should become `11001000`, Status stays "Cocok".
2. Change B4 to `300` (still within -512..511 but needs 9 bits) → `DEC2BIN(300,8)` returns `#NUM!` because 300 needs 9 bits while `places` is 8. This is an important example: decimal range passes, but bit width is not enough.
3. Restore the dummy data.

From test #2 you learn that **value range** and **bit width (`places`)** are two different limits.

## 7. Common pitfalls

| Pitfall | Consequence | Solution |
|---|---|---|
| `places` too small for the value | `#NUM!` even though the number is within DEC2BIN range | Adjust `places` (e.g. 9 for 300) or limit input |
| No validation | User enters 999 or text | Add data validation |
| No check-back | Wrong conversion goes unnoticed | Always provide a `BIN2DEC` + `IF` column |
| Copied formula with wrong range | Summary misses rows | Make sure `B2:B8`/`E2:E8` ranges match |
| Mixing text numbers and numbers | `IF` comparison may fail | Keep the Desimal column as numeric |

## 8. Ethics & data privacy

This project uses **dummy data** (arbitrary numbers). If you develop a similar project with real data (for example ID codes), do not publish personal data. Use data minimization: store only the columns you need.

## 9. Checklist

- [ ] `Konversi` and `Ringkasan` sheets exist.
- [ ] The Biner column uses `DEC2BIN` with a clear `places`.
- [ ] There is a `BIN2DEC` check-back column.
- [ ] There is a `Status` column with `IF`.
- [ ] Input validation is set (or there is `IFERROR`).
- [ ] Summary uses `COUNTIF`/`COUNTA`.
- [ ] A boundary test was done (e.g. 300 with places 8).

## 10. Extensions (optional)

- Add a `Biner (4-bit)` column with `=DEC2BIN(B2,4)` and see which numbers fail.
- Make a `Lebar bit` dropdown (4/8) then use it in the `places` argument.
- Add conditional formatting: green for "Cocok", red for "Cek lagi"/error.
- Make a version for negative conversion (-1 to -8) and observe the 10-bit result.


## Supporting video

[Cara Mudah Konversi Bilangan Biner, Oktal dan Desimal](https://www.youtube.com/watch?v=6EGYnFxG0as)

*Access note: A video on binary/decimal conversion concepts (relevant as an introduction). This project focuses on DEC2BIN/BIN2DEC functions and validation in spreadsheets. The video is in Indonesian but the concept matches. Video checked 2026-12-29, playable via the YouTube player (`youtube-nocookie` privacy domain). Title/channel may change.*

## Summary

This project assembles `DEC2BIN`, `BIN2DEC`, `IF`, and `COUNTIF` into one flow: input → conversion → check-back → summary. The key lesson: good automation is not just "the formula works", but also has validation, a check-back, and boundary handling (value range and bit width).
