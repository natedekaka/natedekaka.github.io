---
title: "Calculating Average, Highest, and Lowest Scores with AVERAGE, MAX, MIN (Grade 10)"
date: 2026-12-28
publishedAt: "2026-12-28T03:00:00Z"
description: "Learn the AVERAGE, MAX, and MIN functions to process test score data in a spreadsheet. A complete practice: calculate class average, highest score, lowest score, and a score summary."
kelas: "X"
elemen: "AD"
topik: ["analisis-data", "spreadsheet", "fungsi-spreadsheet"]
tags: ["informatika-sma", "kelas-x", "ad", "spreadsheet", "average", "max", "min", "rumus", "nilai-ulangan"]
seri:
  id: spreadsheet-dasar-kelas-x
  judul: "Grade 10 Spreadsheet Basics"
  bagian: 1
  total: 4
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase E (SMA Kelas X) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "official curriculum/CP reference for Informatics; the Data Analysis (AD) element covers data processing using ICT tools such as spreadsheets. Check the latest applicable CP version/document; accessed 2026-12-28."
  - nama: "Microsoft Support - AVERAGE function"
    url: "https://support.microsoft.com/en-us/office/average-function-047bac88-d466-426c-a32b-8f33eb960cf6"
    catatan: "official documentation for AVERAGE function syntax and behavior in Excel; accessed 2026-12-28."
  - nama: "Microsoft Support - MAX function"
    url: "https://support.microsoft.com/en-us/office/max-function-e0012414-9ac8-4b34-9a47-73e662c08098"
    catatan: "official documentation for the MAX function in Excel; accessed 2026-12-28."
  - nama: "Microsoft Support - MIN function"
    url: "https://support.microsoft.com/en-us/office/min-function-61635d12-920f-4ce2-a70f-96f202dcc152"
    catatan: "official documentation for the MIN function in Excel; accessed 2026-12-28."
  - nama: "Google Docs Editors Help - AVERAGE"
    url: "https://support.google.com/docs/answer/3093615"
    catatan: "official documentation for the AVERAGE function in Google Sheets; accessed 2026-12-28."
  - nama: "Google Docs Editors Help - MAX / MIN"
    url: "https://support.google.com/docs/answer/3093379"
    catatan: "official documentation for the MAX function in Google Sheets; MIN is similar (see https://support.google.com/docs/answer/3093378); accessed 2026-12-28."
image: "/images/artikel/fungsi-average-max-min-nilai-ulangan-kelas-x/cover.svg"
lang: en
draft: false
---

After a test is over, teachers usually need three quick numbers: the **class average**, the **highest score**, and the **lowest score**. If there are only 5 students, a calculator is enough. But with 36 students, or several tests, manual calculation is slow and error-prone.

Spreadsheets have built-in functions for this: **AVERAGE**, **MAX**, and **MIN**. These three functions are simple, but very commonly used for processing scores, recapping data, and making reports. This is Step 1 of the [Spreadsheet Basics path in Start Here](/en/mulai/); continue to [Sorting & Filtering Data (Sort & Filter)](/en/artikel/2026/12/mengurutkan-menyaring-data-sort-filter-kelas-x/).

![Diagram of AVERAGE, MAX, and MIN functions on test score data](/images/artikel/fungsi-average-max-min-nilai-ulangan-kelas-x/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After studying this material, you should be able to:

- Explain the AVERAGE, MAX, and MIN functions and when to use them.
- Write formulas with correct syntax (function name, parentheses, and cell range).
- Calculate the average, highest, and lowest score from one class's test data.
- Read calculation results to make a simple summary (e.g., who is above/below average).

## Core concepts

### What is a function in a spreadsheet?

A **function** is a built-in formula provided by a spreadsheet to perform a specific calculation. You just call the function name and provide the data to calculate.

General function structure:

```text
=FUNCTION_NAME(argument)
```

Example:

```text
=AVERAGE(B2:B9)
```

Meaning: calculate the average of cells `B2` through `B9`.

### What is a cell range?

A **cell range** is a group of adjacent cells, written as `start_cell:end_cell`.

- `B2:B9` = from B2 to B9 (one column, 8 cells).
- `B2:D2` = from B2 to D2 (one row).
- `B2:D9` = a rectangular block from B2 to D9.

Ranges keep formulas short so you don't have to type each cell one by one.

### 1) AVERAGE — calculating the mean

**AVERAGE** calculates the arithmetic mean of a set of numbers.

Syntax:

```text
=AVERAGE(value1, value2, ...)
=AVERAGE(B2:B9)
```

How it works: adds all numbers, then divides by how many numbers there are.

Example: scores `82, 70, 90, 75, 68, 88, 95, 74`
- Total = 642
- Count = 8
- Average = 642 / 8 = **80.25**

> Note: empty cells are usually ignored by AVERAGE, but the number `0` is still counted. So don't leave a value blank when it should actually be 0.

### 2) MAX — finding the highest value

**MAX** returns the largest value from a set of numbers.

Syntax:

```text
=MAX(B2:B9)
```

From the example above, the highest score is **95**.

Use case: finding the best score, highest mark, or maximum number in data.

### 3) MIN — finding the lowest value

**MIN** returns the smallest value from a set of numbers.

Syntax:

```text
=MIN(B2:B9)
```

From the example above, the lowest score is **68**.

Use case: finding scores that need improvement, the lowest mark, or a minimum boundary.

### Function summary

| Function | Purpose | Example formula | Result (sample data) |
|---|---|---|---:|
| `AVERAGE` | Average/mean | `=AVERAGE(B2:B9)` | 80.25 |
| `MAX` | Highest value | `=MAX(B2:B9)` | 95 |
| `MIN` | Lowest value | `=MIN(B2:B9)` | 68 |

## Prerequisites

- You can open Google Sheets or Microsoft Excel and enter data into a table.
- Familiar with basic formula writing (starting with `=`).

## Tools & materials

- Google Sheets or Microsoft Excel.
- Sample score data (you can use the table below).

## Sample data: one class's test scores

Imagine the following Grade 10 Informatics test scores:

| No | Name | Score |
|---:|---|---:|
| 1 | Adit | 82 |
| 2 | Bima | 70 |
| 3 | Citra | 90 |
| 4 | Dena | 75 |
| 5 | Eka | 68 |
| 6 | Farah | 88 |
| 7 | Galih | 95 |
| 8 | Hana | 74 |
| 9 | Indra | 83 |
| 10 | Joko | 79 |

We will turn this data into a useful summary.

![A student using a computer in class](/images/artikel/fungsi-average-max-min-nilai-ulangan-kelas-x/foto-siswa-komputer-kelas.jpg)
*Photo: Courtcourtwest (Wikimedia Commons) · [Student with computer.JPG](https://commons.wikimedia.org/wiki/File:Student_with_computer.JPG) · license: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · accessed 2026-12-28. (modified: resized to 1280px width).*

## Practice: processing one class's test scores

This practice works in **Microsoft Excel** or **Google Sheets**. The formulas are the same.

### Step 1 — Prepare the data table

1. Open Excel / Google Sheets.
2. Create columns: `No`, `Name`, `Score`.
3. Enter the 10 student records like the table above.
4. Make sure scores are in the same column (e.g., column `C`, rows 2 to 11).

**Expected result:** a neat score table, with the Score column containing numbers (not text).

### Step 2 — Create a summary area

Below or beside the table, create labels:

| Summary | Result |
|---|---|
| Class average | (formula) |
| Highest score | (formula) |
| Lowest score | (formula) |

This makes the report easy to read.

### Step 3 — Calculate the average with AVERAGE

Click the average result cell (e.g., `C13`), then type:

```text
=AVERAGE(C2:C11)
```

Press Enter.

**Expected result:** `80.4` (because total 804 / 10 students = 80.4).

### Step 4 — Calculate the highest score with MAX

Click the highest-score result cell (e.g., `C14`), then type:

```text
=MAX(C2:C11)
```

**Expected result:** `95` (Galih's score).

### Step 5 — Calculate the lowest score with MIN

Click the lowest-score result cell (e.g., `C15`), then type:

```text
=MIN(C2:C11)
```

**Expected result:** `68` (Eka's score).

### Step 6 — Read the results (simple analysis)

From the results:
- Average = **80.4**
- Highest = **95**
- Lowest = **68**
- Range (max-min difference) = 95 - 68 = **27**

You can conclude: the class average is fairly good (80.4), but there is a fairly wide score gap (27 points). Students below the average may need extra attention.

## Check your result

- [ ] Is the formula range correct (`C2:C11`, not including the header)?
- [ ] Does the average make sense? (it must be between the lowest and highest values).
- [ ] Is MAX greater than or equal to all scores?
- [ ] Is MIN less than or equal to all scores?
- [ ] Try calculating 2-3 values manually to make sure the range wasn't mistyped.

Quick tip: if the average is higher than the highest score, something is wrong (usually the range).

## Common mistakes

- **Wrong range.** For example `C2:C10` when data goes to `C11`, so one student is left out.
- **Header included in calculation.** `C1:C11` includes the "Score" text; this can produce unexpected results.
- **Numbers stored as text.** If numbers are typed in the wrong format, functions may ignore them. Make sure the data type is numeric.
- **Wrong argument separator.** In some Excel/Sheets regional settings, the separator is `;` instead of `,`. If the formula errors, check the separator.
- **Confusing AVERAGE with median.** AVERAGE is the mean, not the median (the middle value when sorted).

## Extension (optional)

Once you're comfortable, try going further:

1. **Count students:** `=COUNT(C2:C11)`
2. **Count students passing KKM 75:** `=COUNTIF(C2:C11,">=75")` (or `;` separator depending on locale)
3. **Count students below average:** `=COUNTIF(C2:C11,"<"&C13)` (referring to the average cell)
4. **Show Pass/Remedial label:** `=IF(C2>=75,"Pass","Remedial")` then copy down.

These functions complement AVERAGE/MAX/MIN for a more complete score analysis.

## Learning video

[Cara Menggunakan Rumus SUM, AVERAGE, MAX, MIN, dan COUNT di Excel | Belajar Excel Untuk Pemula - Hadinata Academy](https://www.youtube.com/watch?v=86hNCwd2-hM)

> Access note: the video is embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-28. Title/channel/availability may change. The video was selected because it is relevant to AVERAGE, MAX, MIN (it also covers SUM and COUNT as extra material); it is not a substitute for this article's explanation.

## Quick practice

1. Add 2 new students to the table (total 12 students), then make sure the formula range is updated.
2. Find the average, highest, and lowest scores for those 12 students.
3. Who scored below the average? (List names and scores.)
4. If KKM is 75, how many students need remedial? Use `COUNTIF`.
5. Challenge: write a formula that shows the difference between the highest and lowest score (`=MAX(...)-MIN(...)`).

## Summary

- **AVERAGE** calculates the mean of a set of numbers.
- **MAX** finds the highest value; **MIN** finds the lowest value.
- The key to using functions: write the function name correctly, use parentheses, and make sure the **cell range** is right.
- For test score data, these three functions help produce a class summary that is fast, accurate, and easy to update.
