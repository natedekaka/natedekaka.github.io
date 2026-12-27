---
title: "Simple Spreadsheet Dashboard: Key Numbers on One Screen (Grade 11)"
date: 2026-12-28
publishedAt: "2026-12-28T05:00:00Z"
description: "Learn to build a simple spreadsheet dashboard that shows key numbers on one screen. Practice: total, average, highest cards, and mini charts from class data."
kelas: "XI"
elemen: "AD"
topik: ["analisis-data", "spreadsheet", "dashboard", "visualisasi-data"]
tags: ["informatika-sma", "kelas-xi", "ad", "analisis-data", "spreadsheet", "dashboard", "chart", "sparkline"]
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "official curriculum/CP reference for Informatics; the Data Analysis (AD) element covers data processing, analysis, and visualization. Check the latest applicable CP version/document; accessed 2026-12-28."
  - nama: "Microsoft Support - Create a chart from start to finish"
    url: "https://support.microsoft.com/en-us/office/create-a-chart-from-start-to-finish-0baf399e-dd61-4e18-8a73-b3fd5d5680c2"
    catatan: "official documentation for creating charts in Excel; accessed 2026-12-28."
  - nama: "Microsoft Support - Use sparklines to show data trends"
    url: "https://support.microsoft.com/en-us/office/use-sparklines-to-show-data-trends-1474e169-008c-4783-926b-5c60e620f5ca"
    catatan: "official documentation for sparklines (mini charts in cells) in Excel; accessed 2026-12-28."
  - nama: "Google Docs Editors Help - Add & edit a chart or graph"
    url: "https://support.google.com/docs/answer/63824"
    catatan: "official documentation for creating and editing charts in Google Sheets; accessed 2026-12-28."
  - nama: "Google Docs Editors Help - SPARKLINE"
    url: "https://support.google.com/docs/answer/3093289"
    catatan: "official documentation for the SPARKLINE function in Google Sheets; accessed 2026-12-28."
image: "/images/artikel/dashboard-spreadsheet-sederhana-kelas-xi/cover.svg"
lang: en
draft: false
---

A homeroom teacher opens a grades spreadsheet and has to scroll around: "What's the average? Who got the highest score? What's the total?" When all key numbers are scattered across many cells, information is slow to read.

A **spreadsheet dashboard** solves this. On one screen, key numbers are visible right away: total, average, highest score, and a mini chart. Not a complicated business-app dashboard — just a simple one that is clean and useful.

![Example layout of a simple spreadsheet dashboard with KPI cards and a mini chart](/images/artikel/dashboard-spreadsheet-sederhana-kelas-xi/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After studying this material, you should be able to:

- Explain what a spreadsheet dashboard is and why it is useful.
- Decide which key numbers (KPIs) to show from class data.
- Create number cards (total, average, highest) using spreadsheet formulas.
- Create a mini chart to show data patterns quickly.
- Arrange a simple dashboard that can be read on one screen.

## Core concepts

### What is a spreadsheet dashboard?

A **dashboard** is a compact display that shows the most important information in one place. In a spreadsheet, a dashboard usually contains:
- **KPI cards**: key numbers such as total, average, highest score;
- **charts**: visualizations of trends/comparisons;
- **clean layout**: easy to read without long scrolling.

The goal is not to show all data, but to show **what matters most for quick decisions**.

### Principles of a good dashboard

1. **One screen, quick to read.** People should understand it in seconds.
2. **Key numbers on top.** Main KPIs are placed where they are most visible.
3. **Simple, not crowded.** Use only needed charts; avoid excessive colors/effects.
4. **Separate source data.** Raw data on its own sheet/tab, dashboard on another.
5. **Automatic updates.** Dashboard numbers come from formulas, not manual typing.

### KPI cards

A KPI (*Key Performance Indicator*) is a compact number that shows an important condition. For class score data, example KPIs:

| KPI | Formula | Meaning |
|---|---|---|
| Total | `=SUM(C2:C11)` | Sum of all scores |
| Average | `=AVERAGE(C2:C11)` | Class average score |
| Highest | `=MAX(C2:C11)` | Best score |
| Lowest | `=MIN(C2:C11)` | Lowest score |
| Student count | `=COUNT(C2:C11)` | Number of data points counted |

### Mini charts

A **mini chart** helps you see patterns without reading numbers one by one. Two easy options:

- **Regular column/bar chart** (small size): good for comparing scores per student.
- **Sparkline**: a very small chart in/near a cell to show a quick trend.
  - Excel: **Insert** tab → **Sparklines**.
  - Google Sheets: formula `=SPARKLINE(C2:C11)`.

Choose the chart that is easiest to read for your data.

## Sample class data

We use Informatics test scores for 10 students:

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

From this data, the dashboard will show: Total = 804, Average = 80.4, Highest = 95, Lowest = 68, Student count = 10.

![A laptop displaying statistics charts and data](/images/artikel/dashboard-spreadsheet-sederhana-kelas-xi/foto-laptop-statistik-dashboard.jpg)
*Photo: Carlos Muza (Unsplash), via Wikimedia Commons · [Statistics on a laptop (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Statistics_on_a_laptop_(Unsplash).jpg) · license: [Unsplash License](https://unsplash.com/license) · accessed 2026-12-28. (modified: resized to 1280px width).*

## Practice: build a one-screen dashboard from class data

### Step 1 — Prepare the source data

1. Open Excel / Google Sheets.
2. Create a sheet/tab named **Data**.
3. Enter the 10-student score table (No, Name, Score).
4. Make sure data is clean (clear headers, scores are numbers).

**Expected result:** source data is ready for formulas.

### Step 2 — Create a Dashboard sheet

1. Create a new sheet/tab named **Dashboard**.
2. Add a big title: "Class Score Dashboard".
3. Prepare 4-5 box areas for KPI cards (use cell borders/fill color).

**Expected result:** a blank page dedicated to the dashboard.

### Step 3 — Create KPI cards

In each KPI box, write the label and formula. Example (if data is in sheet `Data`, column `C2:C11`):

- **Total:** `=SUM(Data!C2:C11)`
- **Average:** `=AVERAGE(Data!C2:C11)`
- **Highest:** `=MAX(Data!C2:C11)`
- **Lowest:** `=MIN(Data!C2:C11)`

Format the average number for readability (e.g., 1 decimal place).

**Display tips:**
- enlarge the number font (e.g., 24-36 pt),
- put a small label above it ("AVERAGE"),
- use different soft colors per card.

**Expected result:** 4 cards show correct numbers and update automatically when data changes.

### Step 4 — Create a mini chart

Pick one (or both):

**Option A — Column chart (recommended for beginners):**
1. Go back to the **Data** sheet, select the Name and Score columns.
2. **Insert** → **Chart**.
3. Choose **Column chart**.
4. Move/position the chart to the **Dashboard** sheet.
5. Resize it to fit one screen.

**Option B — Sparkline (mini chart in a cell):**
- Google Sheets: in a dashboard cell, type `=SPARKLINE(Data!C2:C11,{"charttype","column"})`.
- Excel: select target cell → **Insert** → **Sparklines** → select data range.

**Expected result:** a visual shows score comparison across students quickly.

### Step 5 — Arrange a one-screen layout

1. Place KPI cards in the top row (side by side).
2. Place the chart below the cards.
3. Add small context: class name, subject, period/date.
4. Tidy up: align boxes, use consistent colors, avoid too many fonts.

**Expected result:** the dashboard looks clean and readable on one screen without excessive scrolling.

### Step 6 — Test automatic updates

1. Change one score in the **Data** sheet (e.g., Bima's score from 70 to 85).
2. Go back to Dashboard.
3. Make sure Total/Average/chart update.

**Expected result:** the dashboard is "alive" because it uses formulas, not manually typed numbers.

## Check your result

- [ ] All KPI cards show correct numbers for the data.
- [ ] Formulas reference the correct data sheet/range.
- [ ] The chart matches the data (names & scores match).
- [ ] The dashboard fits and is readable on one screen.
- [ ] When data changes, the dashboard updates automatically.

## Common mistakes

- **Typing numbers manually on the dashboard.** Then it won't update when data changes. Use formulas.
- **Wrong range.** KPIs calculate incomplete/extra data.
- **Overcrowded dashboard.** Too many colors/charts create confusion.
- **Messy source data.** Duplicate headers, numbers stored as text, or empty rows break formulas/charts.
- **Chart too big/small.** Make sure it remains readable.

## Extension (optional)

- Add a **Students passing KKM** card: `=COUNTIF(Data!C2:C11,">=75")`.
- Add a **Pass percentage** card: `=COUNTIF(Data!C2:C11,">=75")/COUNT(Data!C2:C11)`.
- Use **conditional formatting** on the data table (red for below KKM).
- Add a **slicer/filter** (Excel/Sheets) for an interactive dashboard (advanced).

## Learning video

[Tutorial membuat Dashboard Penjualan Google Sheets dari nol | Visualisasi data - Entrefine](https://www.youtube.com/watch?v=3gnKK2BOMbQ)

> Access note: the video is embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-28. Title/channel/availability may change. The video was selected because it is relevant to building a Google Sheets dashboard (KPI cards + compact charts). The video's example context is sales data, while this article's practice uses class score data — the dashboard concept is the same.

## Quick practice

1. Build a class score dashboard with 5 cards: Total, Average, Highest, Lowest, Student Count.
2. Add 1 column chart of scores per student.
3. Add a "Students Above Average" card (hint: `COUNTIF`).
4. Change 2 values in the source data and make sure the dashboard updates automatically.
5. Challenge: make a dashboard version for attendance or class cash data.

## Summary

- A **spreadsheet dashboard** shows key numbers on one screen so they can be read quickly.
- KPI cards (Total, Average, Highest, Lowest) use formulas so they **update automatically**.
- Mini charts (column chart/sparkline) help reveal data patterns quickly.
- A good dashboard is simple, clean, one-screen, and separates source data from the display.
