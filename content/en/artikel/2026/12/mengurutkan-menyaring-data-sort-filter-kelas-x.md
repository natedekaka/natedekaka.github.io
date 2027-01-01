---
title: "Sorting and Filtering Data with Sort and Filter (Grade 10)"
date: 2026-12-28
publishedAt: "2026-12-28T01:00:00Z"
description: "Learn how to sort and filter data in a spreadsheet to find information faster. Practice: filter students with scores above the minimum passing grade (KKM) and sort them."
kelas: "X"
elemen: "AD"
topik: ["analisis-data", "spreadsheet", "sort-filter"]
tags: ["informatika-sma", "kelas-x", "ad", "analisis-data", "spreadsheet", "sort", "filter", "kkm"]
seri:
  id: spreadsheet-dasar-kelas-x
  judul: "Grade 10 Spreadsheet Basics"
  bagian: 2
  total: 4
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase E (SMA Kelas X) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "official curriculum/CP reference for Informatics; the Data Analysis (AD) element covers data processing with tools such as spreadsheets. Check the latest applicable CP version/document; accessed 2026-12-28."
  - nama: "Microsoft Support - Sort data in a range or table"
    url: "https://support.microsoft.com/en-us/office/sort-data-in-a-range-or-table-62d0b95d-2a90-4610-a6ae-2e545c4a4654"
    catatan: "official documentation for the Sort feature in Excel; accessed 2026-12-28."
  - nama: "Microsoft Support - Filter data in a range or table"
    url: "https://support.microsoft.com/en-us/office/filter-data-in-a-range-or-table-01832226-31b5-4568-8806-38c37dcc180e"
    catatan: "official documentation for the Filter feature in Excel; accessed 2026-12-28."
  - nama: "Google Docs Editors Help - Sort & filter your data"
    url: "https://support.google.com/docs/answer/3540681"
    catatan: "official documentation for Sort & filter in Google Sheets; accessed 2026-12-28."
image: "/images/artikel/mengurutkan-menyaring-data-sort-filter-kelas-x/cover.svg"
lang: en
draft: false
---

When a homeroom teacher asks for a list of students whose scores are above the minimum passing grade (KKM), would you check them one by one? With only 5 students, that's easy. But with 36 students and many scores, doing it manually is slow and error-prone.

This is where two basic spreadsheet features help a lot: **Sort** and **Filter**. With both, you can organize data and show only the data you need in seconds.

![Sort and Filter diagram: initial data is filtered by scores above 75 then sorted from highest to lowest score](/images/artikel/mengurutkan-menyaring-data-sort-filter-kelas-x/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After studying this material, you should be able to:

- Explain the difference between sorting and filtering data.
- Sort data by a single column in ascending (A–Z / smallest–largest) or descending (Z–A / largest–smallest) order.
- Filter data based on a specific criterion (for example, scores above the KKM).
- Combine Sort and Filter to answer a simple question from a data table.

## Core concepts

### What is Sort?

**Sort** is the process of ordering data based on values in one column (or more). The goal is to make data easier to read and compare.

Example orders:
- **Ascending:** A to Z, or smallest to largest number (e.g., 60, 72, 80, 95).
- **Descending:** Z to A, or largest to smallest number (e.g., 95, 80, 72, 60).

> Important: when sorting a table, make sure the **entire rows move together** (not just one column). If only one column shifts, names and scores can get mismatched — and the result becomes wrong.

### What is Filter?

**Filter** is the process of showing only rows that match a specific criterion, while other rows are temporarily hidden (not deleted).

Example criteria:
- Score **greater than** 75 (above the KKM).
- Class **equals** "X-3".
- Status **contains** the word "Passed".

Filters are useful when you want to focus on part of the data without deleting the original data.

### Sort vs Filter

| Aspect | Sort | Filter |
|---|---|---|
| Purpose | Arrange the order of data | Show data that matches criteria |
| Non-matching data | Still visible, only position changes | Temporarily hidden |
| Example | Sort scores from highest to lowest | Show students with score > 75 |
| Deletes data? | No | No |

They are often used together: **filter** first to pick relevant data, then **sort** to tidy up the order.

## Sample data

Imagine the following Grade 10 Informatics score data. The minimum passing grade (KKM) is set to **75**.

| No | Name | Class | Score |
|---:|---|---|---:|
| 1 | Adit | X-1 | 82 |
| 2 | Bima | X-1 | 70 |
| 3 | Citra | X-2 | 90 |
| 4 | Dena | X-1 | 75 |
| 5 | Eka | X-2 | 68 |
| 6 | Farah | X-2 | 88 |
| 7 | Galih | X-1 | 95 |
| 8 | Hana | X-2 | 74 |

From this table, we want to answer: *Which students scored above the KKM, and sort them from highest to lowest score?*

![A laptop displaying a spreadsheet program on screen with a lab notebook beside it](/images/artikel/mengurutkan-menyaring-data-sort-filter-kelas-x/foto-laptop-spreadsheet-lab-notebook.jpg)
*Photo: MikeRun (Wikimedia Commons) · [Lab-notebook-spreadsheet-simulation.jpg](https://commons.wikimedia.org/wiki/File:Lab-notebook-spreadsheet-simulation.jpg) · license: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · accessed 2026-12-28. (modified: resized to 1280px width).*

## Practice: filter scores above the KKM, then sort them

This practice works in **Microsoft Excel** or **Google Sheets**. The basic steps are the same; menu names differ slightly.

### Step 1 — Prepare the data table

1. Open a spreadsheet app (Excel / Google Sheets).
2. Enter the data like the sample table above (columns: No, Name, Class, Score).
3. Make sure the first row is the **column header** and each column contains the same data type (the Score column contains numbers).

**Expected result:** a neat table with 4 columns and 8 rows of data.

### Step 2 — Turn on Filter

**In Microsoft Excel:**
1. Click any cell inside the table (e.g., cell `B2`).
2. Open the **Data** tab → click **Filter**.
3. Small dropdown arrows will appear on each header.

**In Google Sheets:**
1. Select the whole table (including headers).
2. Click **Data** → **Create a filter** (or the filter icon).
3. Filter icons will appear on the headers.

**Expected result:** every header column has a filter dropdown button.

### Step 3 — Filter students with scores above the KKM

Criterion: score **greater than 75** (above KKM 75).

**In Microsoft Excel:**
1. Click the dropdown on the **Score** header.
2. Choose **Number Filters** → **Greater Than...**
3. Enter `75` → click **OK**.

**In Google Sheets:**
1. Click the filter icon on the **Score** header.
2. Choose **Filter by condition** → **Greater than**.
3. Enter `75` → click **OK**.

**Expected result:** only students with scores above 75 are shown (Adit 82, Citra 90, Farah 88, Galih 95). Dena (75) is **not** shown because 75 is not greater than 75 (it is equal to the KKM, not above it). Bima, Eka, and Hana are also hidden.

### Step 4 — Sort from highest to lowest score

With the filter still active:

**In Microsoft Excel:**
1. Click the dropdown on the **Score** header.
2. Choose **Sort Largest to Smallest**.

**In Google Sheets:**
1. Click the filter icon on the **Score** header.
2. Choose **Sort Z → A** (for numbers, this means largest to smallest).

**Expected result:** the filtered data appears in order: Galih (95), Citra (90), Farah (88), Adit (82).

### Step 5 — Restore the data (optional)

To show all data again:
- **Excel:** Data → **Clear** (in the Sort & Filter group), or turn off Filter.
- **Google Sheets:** Data → **Remove filter** / turn off the filter.

The original data is fully visible again (nothing was deleted).

## Check your result

Check your work with these questions:

- [ ] Are only students with scores **> 75** shown? (Dena, whose score is exactly 75, should **not** be included.)
- [ ] Are the scores ordered from **highest to lowest**?
- [ ] Do names and scores still match correctly (no column shifted on its own)?
- [ ] Can the hidden data be shown again without being lost?

If all answers are "yes", your practice is successful.

## Common mistakes

- **Sorting only one column.** This makes names no longer match scores. Solution: select the whole table before sorting, or use a Sort that recognizes the table range.
- **Wrong criterion for "above KKM".** "Above 75" means **> 75** (75 is not included). If you want to include 75, use **>= 75** (greater than or equal to).
- **Forgetting to clear an old filter.** Data looks "missing" but is only filtered. Check the filter icon and use Clear/Remove filter.
- **The header gets sorted as data.** Make sure "My data has headers" (Excel) is enabled, or do not include the header as data.

## Learning video

[Penggunaan SORT dan FILTER Pada Microsoft Excel | Tutorial FAB - KURSUS KOMPUTER YP FITRI AL BAASITU](https://www.youtube.com/watch?v=gGQFeI-lKmc)

> Access note: the video is embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-28. Title/channel/availability may change. The video was selected because it is relevant to Sort and Filter in spreadsheets; it is not a substitute for this article's explanation.

## Quick practice

Use the same data table, then do the following:

1. Show only students in class **X-2** (use Filter on the Class column). How many appear?
2. Sort the **entire data** (without filter) by **Name** from A to Z.
3. Show students with scores **below 75** (remedial). Who are they?
4. Challenge: show **X-1** students with scores **>= 80**, then sort their scores from highest to lowest.

## Summary

- **Sort** orders data (ascending/descending) to make it easier to read; entire rows must move together.
- **Filter** shows data matching criteria without deleting the original data.
- For the "above KKM 75" case, use the criterion **Greater Than 75** (> 75), not >= 75.
- Sort and Filter can be combined: filter relevant data first, then sort the results.

