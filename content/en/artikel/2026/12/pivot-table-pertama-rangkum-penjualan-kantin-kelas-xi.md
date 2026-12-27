---
title: "Your First Pivot Table: Summarizing 100 Rows of Data into One Table (Grade 11)"
date: 2026-12-28
publishedAt: "2026-12-28T04:00:00Z"
description: "Learn Pivot Tables from scratch to summarize sales data in seconds. Practice: summarize canteen sales per menu and per day in Google Sheets or Excel."
kelas: "XI"
elemen: "AD"
topik: ["analisis-data", "spreadsheet", "pivot-table"]
tags: ["informatika-sma", "kelas-xi", "ad", "analisis-data", "spreadsheet", "pivot-table", "google-sheets", "excel"]
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "official curriculum/CP reference for Informatics; the Data Analysis (AD) element covers data processing and analysis. Check the latest applicable CP version/document; accessed 2026-12-28."
  - nama: "Microsoft Support - Create a PivotTable to analyze worksheet data"
    url: "https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576"
    catatan: "official documentation for creating a PivotTable in Excel; accessed 2026-12-28."
  - nama: "Google Docs Editors Help - Create & use pivot tables"
    url: "https://support.google.com/docs/answer/1272900"
    catatan: "official documentation for creating and using pivot tables in Google Sheets; accessed 2026-12-28."
image: "/images/artikel/pivot-table-pertama-rangkum-penjualan-kantin-kelas-xi/cover.svg"
lang: en
draft: false
---

Imagine you have a week's worth of canteen sales records. There are 100 transaction rows: date, menu name, quantity, price. Then your teacher asks, "Which menu sold the most? What's the total sales per day?"

If you count manually, you have to filter, add up, then copy results one by one. Slow and error-prone. A **Pivot Table** solves this in a few clicks: long raw data is summarized into a compact table.

![Pivot Table diagram summarizing raw canteen sales data into a summary per menu and per day](/images/artikel/pivot-table-pertama-rangkum-penjualan-kantin-kelas-xi/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After studying this material, you should be able to:

- Explain what a Pivot Table is and when to use it.
- Recognize the main parts of a Pivot Table: Rows, Columns, Values, and Filters.
- Prepare clean raw data so it can be pivoted.
- Create a Pivot Table to summarize canteen sales per menu and per day in Google Sheets or Excel.
- Read the summary result and draw a simple conclusion.

## Core concepts

### What is a Pivot Table?

A **Pivot Table** is a spreadsheet feature for summarizing, grouping, and calculating data from a large table automatically. "Pivot" means you can change the summary perspective by dragging columns to different positions.

Example: 100 rows of transaction data can be summarized instantly into:
- total sales per menu,
- total sales per day,
- or a combination of both (menu × day).

### When is a Pivot Table useful?

Use a Pivot Table when:
- your data is large (tens to thousands of rows);
- you need quick summaries (total, count, average);
- you want to view data from multiple perspectives without changing the original data.

Don't use a Pivot Table when the data is only 5 rows and can be calculated directly — that's overkill.

### Main parts of a Pivot Table

When creating a Pivot Table, you'll see these areas:

| Part | Function | Example (canteen sales) |
|---|---|---|
| **Rows** | Groups data downward | Menu (Fried Rice, Iced Tea, ...) |
| **Columns** | Groups data across | Day/Date |
| **Values** | The number being calculated | Quantity sold (SUM) |
| **Filters** | Filters which data is included | Only Monday, or only drinks |

The key idea: **Rows/Columns** define grouping, **Values** define what is calculated.

### Requirements for good raw data

Before creating a Pivot Table, make sure the data:

1. **Has headers** in the first row (Date, Menu, Quantity, Price).
2. **Has no empty rows** in the middle of the data.
3. **One column = one data type** (the Quantity column contains numbers, not mixed text).
4. **Uses consistent formatting** (same menu name written exactly the same: "Iced Tea" not sometimes "iced tea" or "Iced tea ").

Clean data = correct Pivot Table.

## Sample raw sales data

Below is a sample of transaction data (12 rows). In real practice, data like this can reach 100 rows or more — the Pivot Table steps stay the same.

| Date | Day | Menu | Qty | Price |
|---|---|---|---:|---:|
| 2026-07-01 | Monday | Fried Rice | 3 | 15000 |
| 2026-07-01 | Monday | Iced Tea | 5 | 5000 |
| 2026-07-01 | Monday | Chicken Noodles | 2 | 12000 |
| 2026-07-01 | Monday | Toast | 1 | 10000 |
| 2026-07-02 | Tuesday | Fried Rice | 4 | 15000 |
| 2026-07-02 | Tuesday | Iced Tea | 6 | 5000 |
| 2026-07-02 | Tuesday | Chicken Noodles | 3 | 12000 |
| 2026-07-02 | Tuesday | Toast | 2 | 10000 |
| 2026-07-03 | Wednesday | Fried Rice | 5 | 15000 |
| 2026-07-03 | Wednesday | Iced Tea | 4 | 5000 |
| 2026-07-03 | Wednesday | Chicken Noodles | 3 | 12000 |
| 2026-07-03 | Wednesday | Toast | 2 | 10000 |

Questions to answer:
- What is the total quantity sold per menu?
- What is the total per day?
- Which menu sold the most?

![Computer in an IT class used for data processing practice](/images/artikel/pivot-table-pertama-rangkum-penjualan-kantin-kelas-xi/foto-komputer-kelas-it.jpg)
*Photo: Santeri Viinamäki (Wikimedia Commons) · [Computer in IT class.jpg](https://commons.wikimedia.org/wiki/File:Computer_in_IT_class.jpg) · license: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · accessed 2026-12-28. (modified: resized to 1280px width).*

## Practice: summarize canteen sales per menu and per day

This practice works in **Google Sheets** or **Microsoft Excel**. The concept is the same; menu locations differ slightly.

### Step 1 — Prepare the raw data

1. Open Google Sheets / Excel.
2. Enter data like the table above (you can expand it to 100 rows by adding more dates/menus).
3. Make sure headers exist: `Date`, `Day`, `Menu`, `Qty`, `Price`.
4. Make sure there are no empty rows in the middle.

**Expected result:** a clean raw data table, ready to pivot.

### Step 2 — Create a Pivot Table

**In Google Sheets:**
1. Click any cell inside the data table.
2. Click **Insert** → **Pivot table**.
3. Choose **New sheet** (recommended) → click **Create**.

**In Microsoft Excel:**
1. Click any cell inside the data table.
2. Click the **Insert** tab → **PivotTable**.
3. Choose **New Worksheet** → click **OK**.

**Expected result:** a new sheet appears with an empty Pivot Table area and a settings panel (Pivot table editor / PivotTable Fields).

### Step 3 — Summarize total per menu (Rows + Values)

1. In the Pivot panel, add **Menu** to **Rows**.
2. Add **Qty** to **Values**.
3. Make sure the Values function is **SUM**. If not, change it to SUM.

**Expected result:**

| Menu | SUM of Qty |
|---|---:|
| Iced Tea | 15 |
| Chicken Noodles | 8 |
| Fried Rice | 12 |
| Toast | 5 |
| Grand Total | 40 |

Now you instantly know: Iced Tea sold the most (15).

### Step 4 — Add per day (Columns)

1. Add **Day** (or Date) to **Columns**.
2. Keep **Menu** in Rows and **Qty** (SUM) in Values.

**Expected result:** a cross table of menu × day, for example:

| Menu | Monday | Tuesday | Wednesday | Grand Total |
|---|---:|---:|---:|---:|
| Iced Tea | 5 | 6 | 4 | 15 |
| Chicken Noodles | 2 | 3 | 3 | 8 |
| Fried Rice | 3 | 4 | 5 | 12 |
| Toast | 1 | 2 | 2 | 5 |
| Grand Total | 11 | 15 | 14 | 40 |

This is the core power of Pivot Tables: 100 rows of raw data become one summary table you can read in 10 seconds.

### Step 5 — Try another perspective (optional but important)

A Pivot Table can be "pivoted":
- Move **Day** to Rows and **Menu** to Columns → the view changes, data stays the same.
- Want total rupiah revenue? Create a `Total = Qty*Price` column in the raw data first, then pivot that Total column.
- Add **Menu** to Filters to see only one specific menu.

**Expected result:** you understand that Pivot Tables are flexible without changing the original data.

### Step 6 — Refresh when data changes

If you add new transactions to the raw data:
- **Google Sheets:** the pivot table usually updates automatically (depending on range settings).
- **Excel:** click the PivotTable → **Refresh** (or right-click → Refresh).

**Expected result:** the summary updates to match the latest data.

## Check your result

- [ ] Does the Grand Total (40 in the example) match the manual total from the raw data?
- [ ] Does each menu appear once (not duplicated due to different spelling)?
- [ ] Is the Values function set to **SUM** (not COUNT), unless you actually want to count transactions?
- [ ] Does the Pivot data range cover all rows (including new ones if added)?

## Common mistakes

- **Empty rows in raw data.** The Pivot may stop reading or produce incomplete results.
- **Inconsistent category names.** "Iced Tea", "iced tea", and "Iced tea " will be treated as 3 different menus. Clean the data first.
- **Values using COUNT instead of SUM.** COUNT counts rows, not numeric totals. For total sold, use SUM.
- **Forgetting to refresh (Excel).** Raw data changed but the Pivot still shows old numbers.
- **Pivot range doesn't include new data.** Solution: use an Excel Table (`Ctrl+T`) or make sure the range is wide enough.

## Extension (optional)

- **Sort best sellers:** sort Values from largest to smallest.
- **Show percentage:** in Excel, change "Show Values As" to % of Grand Total.
- **Add a day filter:** drag Day to Filters to view one day only.
- **Create a Pivot Chart:** from the Pivot Table, insert a bar chart for presentation.

## Learning video

[Cara Membuat Pivot Table Excel (Latihan Laporan Penjualan) - Belajar Pivot Table Part 1 - Gelar Gunadi Putra](https://www.youtube.com/watch?v=X9v7-2zX3V4)

> Access note: the video is embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-28. Title/channel/availability may change. The video was selected because it is relevant to creating a Pivot Table for summarizing sales data (a context similar to the canteen practice); it is not a substitute for this article's explanation.

## Quick practice

1. Create canteen sales data with at least 30 rows (up to 100 rows) with columns: Date, Day, Menu, Qty, Price.
2. Create a Pivot Table: total **Qty** sold per **Menu**.
3. Add **Day** to Columns so you can see per day.
4. Answer: which menu sold the most? Which day had the highest sales?
5. Challenge: create a `Total = Qty*Price` column, then make a Pivot Table of total revenue (rupiah) per menu.

## Summary

- A **Pivot Table** summarizes large data (including 100+ rows) into a compact table without changing the original data.
- Four key parts: **Rows**, **Columns**, **Values**, **Filters**.
- The key to a correct Pivot: clean raw data (clear headers, no empty rows, consistent categories).
- For canteen sales, a Pivot Table can instantly answer "best-selling menu" and "sales per day" in a few clicks.
