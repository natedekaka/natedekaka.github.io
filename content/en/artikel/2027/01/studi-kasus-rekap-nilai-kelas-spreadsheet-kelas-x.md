---
title: "Spreadsheet Case Study: Class Grade Recap from Raw Data to Summary (Grade 10)"
date: 2027-01-02
publishedAt: "2027-01-02T02:00:00Z"
description: "A Grade 10 hands-on case study: turn raw class grade data into a clean summary. Clean the data, calculate AVERAGE/MAX/MIN, add pass/remedial status, then sort and filter."
kelas: "X"
elemen: "TIK"
topik: ["aplikasi-perkantoran", "spreadsheet", "analisis-data"]
tags: ["informatika-sma", "kelas-x", "tik", "spreadsheet", "google-sheets", "microsoft-excel", "tutorial", "case-study"]
seri:
  id: spreadsheet-dasar-kelas-x
  judul: "Grade 10 Spreadsheet Basics"
  bagian: 5
  total: 5
sumber:
  - nama: "Microsoft Support - AVERAGE function"
    url: "https://support.microsoft.com/en-us/office/average-function-047bac88-d466-426c-a32b-8f33eb960cf6"
    catatan: "official AVERAGE function reference; accessed 2027-01-02"
  - nama: "Microsoft Support - MAX function"
    url: "https://support.microsoft.com/en-us/office/max-function-e0012414-9ac8-4b34-9a47-73e662c08098"
    catatan: "official MAX function reference; accessed 2027-01-02"
  - nama: "Microsoft Support - MIN function"
    url: "https://support.microsoft.com/en-us/office/min-function-61635d12-920f-4ce2-a70f-96f202dcc152"
    catatan: "official MIN function reference; accessed 2027-01-02"
  - nama: "Microsoft Support - Sort data in a range or table"
    url: "https://support.microsoft.com/en-us/office/sort-data-in-a-range-or-table-62d0b95d-2a90-4610-a6ae-2e545c4a4654"
    catatan: "official Excel sort reference; accessed 2027-01-02"
  - nama: "Microsoft Support - Filter data in a range or table"
    url: "https://support.microsoft.com/en-us/office/filter-data-in-a-range-or-table-01832226-31b5-4568-8806-38c37dcc180e"
    catatan: "official Excel filter reference; accessed 2027-01-02"
image: "/images/artikel/studi-kasus-rekap-nilai-kelas-spreadsheet-kelas-x/cover.svg"
draft: false
lang: en
---

You've learned basic functions, sorting/filtering, cleaning data, and IF formulas. Now it's time to combine them in one **real case study**: turning raw class grade data into a summary you can actually read.

This is Part 5 (the final step) of the [Spreadsheet Basics path in Start Here](/en/mulai/). If you need a refresher, see [AVERAGE, MAX, MIN](/en/artikel/2026/12/fungsi-average-max-min-nilai-ulangan-kelas-x/), [Sort & Filter](/en/artikel/2026/12/mengurutkan-menyaring-data-sort-filter-kelas-x/), and [Cleaning Messy Data](/en/artikel/2026/12/membersihkan-data-kotor-di-spreadsheet-hapus-duplikat-kelas-x/).

![Illustration of a class grade recap case study in a spreadsheet](/images/artikel/studi-kasus-rekap-nilai-kelas-spreadsheet-kelas-x/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this case study, you should be able to:

- Turn raw grade data into a clean table.
- Calculate class average, highest, and lowest scores.
- Add a pass/remedial status with a simple formula.
- Filter and sort data to answer specific questions.
- Build a small summary you can use for class decisions.

## Prerequisites

- You've tried basic spreadsheet work (filling tables, `=` formulas, cell ranges).
- You know AVERAGE/MAX/MIN, Sort & Filter, and the idea of clean data.

## Tools & materials

- Google Sheets or Microsoft Excel (either one).
- The sample data in this article (you can retype it).
- A browser/internet (if using Google Sheets).

## Estimated time

- 30–45 minutes.

## Sample data (raw)

Imagine you're asked to recap an Informatics quiz. The raw data looks like this (there's a blank row and one duplicate name):

| Name | Class | Score |
|---|---|---:|
| Adit | X-1 | 78 |
| Sinta | X-1 | 92 |
| Bima | X-1 | 65 |
|  |  |  |
| Rani | X-1 | 88 |
| Adit | X-1 | 78 |
| Dewa | X-1 | 74 |
| Lala | X-1 | 95 |
| Gilang | X-1 | 60 |

> This is dummy data. Don't put real personal data into public examples.

## Steps

![Workflow diagram for the class grade recap case study](/images/artikel/studi-kasus-rekap-nilai-kelas-spreadsheet-kelas-x/diagram-alur-rekap-nilai.svg)

*Image: workflow diagram (author-created).*

### Step 1 — Copy the data and clean it

**Do:**
1. Create a new sheet and type the sample data above (column A: Name, B: Class, C: Score).
2. Delete the blank row.
3. Check for duplicates (same name+class+score). In this example, **Adit** appears twice — remove one.

**Expected result:** a table with 7 unique student rows, no blank rows.

### Step 2 — Calculate class summary (AVERAGE, MAX, MIN)

Below the table (for example in a summary row), enter:

```text
=AVERAGE(C2:C8)
=MAX(C2:C8)
=MIN(C2:C8)
```

(Adjust the `C2:C8` range to match your data position.)

**Expected result:**
- Average = **78.86** (rounded by display)
- Highest = **95** (Lala)
- Lowest = **60** (Gilang)

### Step 3 — Add a Status column (Pass/Remedial)

Add column **D** named `Status`. With a passing score (KKM) of 75, enter in D2:

```text
=IF(C2>=75,"Pass","Remedial")
```

Fill down.

**Expected result:** students with score >= 75 show *Pass*, the rest *Remedial* (Bima 65, Dewa 74, Gilang 60).

### Step 4 — Sort and filter to answer questions

**Do:**
1. Sort the **Score** column from largest to smallest (descending) to see ranking.
2. Turn on **Filter**, then filter **Status = Remedial**.

**Expected result:** when filtered to Remedial, only Bima, Dewa, Gilang appear. You immediately know who needs follow-up.

### Step 5 — Build a small summary

Create a summary block next to/below the table, for example:

| Summary | Value |
|---|---:|
| Class average | 78.86 |
| Highest score | 95 |
| Lowest score | 60 |
| Student count | 7 |
| Remedial count | 3 |

For counts you can use `COUNTA`/`COUNTIF` (optional, depending on your level).

**Expected result:** one summary block a teacher/homeroom teacher can read without scanning every row.

## Check your result

Quick check:

- [ ] No blank/duplicate rows.
- [ ] AVERAGE/MAX/MIN formulas point to the correct range.
- [ ] Pass/Remedial status matches the passing score.
- [ ] Remedial filter shows the right students.
- [ ] The summary matches the data.

## Troubleshooting

- **Average looks wrong:** make sure the range doesn't include the header/text row.
- **Status is all Pass/Remedial:** check the operator (`>=`) and the passing score.
- **Filter doesn't show all rows:** turn filter off, then reapply it to the whole table.
- **Numbers aren't counted:** they may be stored as text; change to number format.

## Extension challenge

1. Add a **Score 2** column and calculate each student's average.
2. Use `COUNTIF` to count Pass/Remedial automatically.
3. Add Conditional Formatting (red for Remedial) (see [Basic Spreadsheet Automation](/en/artikel/2026/12/otomasi-spreadsheet-dasar-if-xlookup-conditional-formatting-kelas-x/)).

## Context photo

![Laptop with a spreadsheet shown in a notebook](/images/artikel/studi-kasus-rekap-nilai-kelas-spreadsheet-kelas-x/foto-lab-notebook-spreadsheet.jpg)

*Photo: a lab notebook showing a spreadsheet program on screen. MikeRun (own work), via Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), https://commons.wikimedia.org/wiki/File:Lab-notebook-spreadsheet-simulation.jpg (accessed 2027-01-02; resized).*

## Supporting video

The following video (official Google, in English) shows how to sort and filter data in Google Sheets — the same step you use in this case study:

https://www.youtube.com/watch?v=zQrPZvednYA

*Access note: YouTube video, requires internet. If blocked on your network, open it directly on YouTube with an appropriate account.*

## Summary

- A good case study follows the flow: **clean → calculate → label status → sort/filter → summarize**.
- Basic formulas (AVERAGE/MAX/MIN/IF) become useful when they answer a real question.
- A tidy spreadsheet helps make decisions, not just store numbers.
