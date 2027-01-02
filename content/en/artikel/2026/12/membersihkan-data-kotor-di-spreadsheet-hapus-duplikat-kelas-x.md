---
title: "Clean Dirty Spreadsheet Data: Remove Duplicates and Fix Typos"
date: 2026-12-28
publishedAt: "2026-12-28T00:00:00Z"
description: "A Grade X hands-on tutorial to clean dirty data in Google Sheets/Excel: data cleaning basics, then trim spaces, fix typos, and remove duplicates."
kelas: "X"
elemen: "AD"
topik: ["analisis-data", "spreadsheet", "literasi-digital"]
tags: ["informatika-sma", "kelas-x", "spreadsheet", "google-sheets", "excel", "data-cleaning", "analisis-data", "tutorial"]
seri:
  id: spreadsheet-dasar-kelas-x
  judul: "Grade 10 Spreadsheet Basics"
  bagian: 3
  total: 5
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase E"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-e/"
    catatan: "official source; Phase E (Grade X) includes data analysis; accessed 2026-12-28"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-28"
  - nama: "Google Docs Editors Help - Clean up data in Google Sheets"
    url: "https://support.google.com/docs/answer/10098582"
    catatan: "official Google Sheets guide; data cleanup features; accessed 2026-12-28"
  - nama: "Microsoft Support - Find and remove duplicates"
    url: "https://support.microsoft.com/en-us/office/find-and-remove-duplicates-00e35bea-b46a-4d5d-b28e-66a552dc138d"
    catatan: "official Microsoft Excel guide; removing duplicates; accessed 2026-12-28"
image: "/images/artikel/membersihkan-data-kotor-di-spreadsheet-hapus-duplikat-kelas-x/cover.svg"
draft: false
lang: en
---

"Dirty" data makes results wrong: duplicate names get counted twice, typos split one category into two, extra spaces break matching. Before analysis, data needs to be **cleaned** first.

This tutorial practices cleaning a messy student name list in Google Sheets / Excel: tidy text, fix typos, then remove duplicates.

![Illustration of dirty data becoming clean data](/images/artikel/membersihkan-data-kotor-di-spreadsheet-hapus-duplikat-kelas-x/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Explain what dirty data is and give examples.
- Clean up spaces and text capitalization in a spreadsheet.
- Fix simple typos.
- Remove duplicate data safely.
- Recheck data after cleaning.

## Prerequisites

- Basic Google Sheets or Microsoft Excel use.
- Understand simple rows/columns.

## Tools & materials

- Laptop/PC.
- Google Sheets (browser) or Microsoft Excel.
- Sample student name list data (you can create it).

## Estimated time & difficulty

- Estimated time: 30–40 minutes.
- Level: beginner (Grade X).

## Basic concepts

**Dirty data** is messy/inconsistent data that is hard to use or can mislead analysis.

Common problems:

| Problem | Example | Impact |
|---|---|---|
| **Extra/hidden spaces** | `  Andi  Saputra  ` | hard to match/sort |
| **Inconsistent capitalization** | `aNDi saputra` | messy, can split in analysis |
| **Typos** | `Budi Santsoo` | name becomes different category |
| **Duplicates** | same name appears twice | student count becomes wrong |
| **Inconsistent format** | `X1`, `X-1`, `10-1` | hard to group |

**Safe data cleaning principles:**
- Always **make a copy** of original data before cleaning.
- Clean step by step, then check results.
- Don't delete data you're not sure about.

![Dirty-to-clean data flow](/images/artikel/membersihkan-data-kotor-di-spreadsheet-hapus-duplikat-kelas-x/diagram-data-kotor-ke-bersih.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

![Photo of a student using a laptop](/images/artikel/membersihkan-data-kotor-di-spreadsheet-hapus-duplikat-kelas-x/foto-siswa-laptop.jpg)

*Photo: student using a laptop (illustration of digital/data work activity). Source: techsrc2371 (Flickr)/Wikimedia Commons, [Student_using_Laptop.jpg](https://commons.wikimedia.org/wiki/File:Student_using_Laptop.jpg), license [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), accessed 2026-12-28.*

## Steps

### Step 1 — Prepare messy data

**Do:**
1. Create a new sheet named `Data Siswa`.
2. Make columns: `No`, `Nama Siswa`, `Kelas`.
3. Enter sample data that is intentionally "dirty" (spaces, random caps, duplicates, typos).
4. Duplicate the sheet/tab as backup (`Data Asli`).

Sample data:

| No | Nama Siswa | Kelas |
|---:|---|---|
| 1 | `  aNDi  Saputra ` | X-1 |
| 2 | Siti Nurhaliza | X-1 |
| 3 | `Budi  Santoso` | X-1 |
| 4 | Siti Nurhaliza | X-1 |
| 5 | `Andi Saputra` | X-1 |
| 6 | `Rina  Putri` | X-1 |
| 7 | `Budi Santsoo` | X-1 |

**Expected result:** Practice data and original backup are ready.

### Step 2 — Clean spaces and capitalization

**Do (choose your tool):**

**Google Sheets / Excel (formula):**
- Remove extra spaces: `=TRIM(A2)`
- Normalize name capitalization: `=PROPER(TRIM(A2))`

Example: use `=PROPER(TRIM(B2))` in a helper column, then copy results (Paste values) back to main column.

**Google Sheets (menu):**
- *Data > Data cleanup > Trim whitespace*.

**Expected result:** Extra spaces removed, names consistently capitalized.

### Step 3 — Fix typos

**Do:**
1. Use **Find and Replace** (Ctrl+H / Cmd+H).
2. Example: find `Santsoo` replace with `Santoso`.
3. Also check class format variations (`X1` → `X-1`) if any.
4. For larger data, use filter/sort to spot typos.

**Expected result:** Common typos corrected.

### Step 4 — Remove duplicates

**Do:**
- **Google Sheets:** select data → *Data > Data cleanup > Remove duplicates* → choose columns to check → Remove duplicates.
- **Excel:** select data → *Data > Remove Duplicates* → choose columns → OK.

Tip: for student names, check `Nama Siswa` column (and `Kelas` if needed).

**Expected result:** Duplicate rows removed, unique data remains.

### Step 5 — Recheck results

**Do:**
1. Sort names A–Z.
2. Use Filter to inspect value variations.
3. Count rows before and after.
4. Make sure no valid name was removed by mistake.

**Expected result:** Data is clean, unique, and ready to use.

![Before and after data cleaning example](/images/artikel/membersihkan-data-kotor-di-spreadsheet-hapus-duplikat-kelas-x/screenshot-data-sebelum-sesudah.png)

*Image: screenshot of before/after data cleaning example (author-created capture, taken 2026-12-28). Google Sheets/Excel appearance may vary.*

## Verification

- [ ] Original data backup exists.
- [ ] Extra spaces cleaned.
- [ ] Name capitalization consistent.
- [ ] Main typos fixed.
- [ ] Duplicates removed.
- [ ] Final row count makes sense.

## Troubleshooting / common mistakes

- **Symptom:** Duplicates still remain. → **Cause:** spaces/capitalization differences. → **Fix:** TRIM/normalize first, then Remove duplicates.
- **Symptom:** Name becomes wrong after Replace. → **Cause:** replace too broad. → **Fix:** use "Match case"/review one by one, or undo.
- **Symptom:** Important data deleted. → **Cause:** wrong columns selected during remove duplicates. → **Fix:** use original backup, repeat with correct columns.
- **Symptom:** Formula doesn't change values. → **Cause:** still formulas, not values. → **Fix:** Copy → Paste values.

## Extension challenge

1. Add `NIS` column and remove duplicates based on NIS.
2. Use Data Validation to limit class values to `X-1` through `X-6`.
3. Create a summary count of students per class after cleaning.
4. Try "Cleanup suggestions" (Google Sheets) and evaluate suggestions.

## Learning videos

[How to Remove Duplicates in Google Sheets (Coupler.io Academy)](https://www.youtube.com/watch?v=_tpSUAJnlV0)

[How to Remove Duplicates in Excel (Kevin Stratvert)](https://www.youtube.com/watch?v=7hJstN44pTE)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-28. Titles/providers/availability may change. Videos are in English as practice supplements.

## Check your result

- [ ] Duplicates/blanks/formats were fixed.
- [ ] I worked on a copy (original data is safe).
- [ ] The table is clean and ready for calculations/charts.

## Summary

- Dirty data (duplicates, typos, spaces, inconsistent formats) can break analysis results.
- Clean step by step: tidy text → fix typos → remove duplicates → recheck.
- Always keep a backup of original data before cleaning.
- Google Sheets and Excel have built-in tools for fast data cleaning.
