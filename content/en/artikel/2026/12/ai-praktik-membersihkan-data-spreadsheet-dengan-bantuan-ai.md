---
title: "AI Practice: Clean Spreadsheet Data with AI"
date: 2026-12-31
publishedAt: "2026-12-31T10:00:00Z"
lang: en
description: "A hands-on practice for cleaning spreadsheet data with AI: tidy names, fix date formats, and remove duplicates using the right formulas/features, then verify the result."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "spreadsheet", "excel", "google-sheets", "data"]
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "official source; clear instructions, context, output format, and iteration; accessed 2026-12-31. Guidance may change."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "official source; prompt strategies (clear instructions, output structure/format, iteration); accessed 2026-12-31. Guidance may change."
  - nama: "Microsoft Support - Top ten ways to clean your data"
    url: "https://support.microsoft.com/en-us/office/top-ten-ways-to-clean-your-data-2844b620-677c-47a7-ac3e-c2e157d1db19"
    catatan: "official source; Excel data cleaning guidance (e.g., TRIM, formatting, duplicates); accessed 2026-12-31. Features/UI may vary by version."
  - nama: "Google Docs Editors Help - Clean up data in Google Sheets"
    url: "https://support.google.com/docs/answer/10098582"
    catatan: "official source; Google Sheets data cleanup features (e.g., remove duplicates/trim whitespace); accessed 2026-12-31. Features may change."
  - nama: "Simon Sez IT (YouTube) - Excel Crash Course: Data Cleaning in Excel"
    url: "https://www.youtube.com/watch?v=EwmuaqnoaKs"
    catatan: "educational video source (not an official Microsoft channel); relevant for Excel data-cleaning examples; checked 2026-12-31 (oEmbed title/channel available); content may change."
image: "/images/artikel/ai-praktik-membersihkan-data-spreadsheet-dengan-bantuan-ai/cover.svg"
draft: false
---

Spreadsheet data is often messy: names written as "  ani   SARI ", mixed date formats, and duplicate rows. Cleaning it manually row by row is slow and error-prone.

In this practice, you'll use AI as a formula assistant. You explain the data problem, AI writes formulas/cleanup steps, then you **verify the result** before overwriting the original data.

![Diagram of cleaning spreadsheet data with AI help](/images/artikel/ai-praktik-membersihkan-data-spreadsheet-dengan-bantuan-ai/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this practice, you can:

- Explain a data problem clearly when asking AI for help.
- Use AI to create formulas for cleaning names, dates, and duplicates.
- Choose the right formula/feature (Excel or Google Sheets).
- Verify results so data doesn't get damaged.

## Before you start: safety rules

- **Back up first.** Duplicate the sheet/file before cleaning data.
- **Don't overwrite original data directly.** Use helper columns first (e.g., "Clean Name").
- **Don't send sensitive data to AI.** Mask names, IDs, phone numbers, addresses, or personal data.
- **Check a few rows.** AI formulas can be wrong or mismatched to your spreadsheet version/locale.

## Example data problem

![Before and after spreadsheet data cleaning example](/images/artikel/ai-praktik-membersihkan-data-spreadsheet-dengan-bantuan-ai/diagram-alur-bersihkan-data.svg)
*Image: original diagram by Catatan AI dan Informatika Nate (example).*

Messy example:

| Name | Date | Class |
|---|---|---|
|   ani   SARI  | 31/12/2026 | x-1 |
| BUDI  pratama | 2026-12-31 | X-1 |
| Ani Sari | 31/12/2026 | X-1 |
|   budi pratama | 31-12-2026 | x- 1 |

Problems: extra spaces, inconsistent capitalization, mixed date formats, and duplicates.

## Steps

### Step 1 — Give AI the context

A good prompt states the app and data structure.

**Prompt:**

```text
I use Google Sheets (or Excel).
My data columns are:
A = Name, B = Date, C = Class.
Problems: names have extra spaces and inconsistent capitalization,
date formats are mixed, and there are duplicate rows.

Please give formulas/steps to clean the data.
Don't overwrite original data directly; use helper columns.
Explain the formulas briefly.
```

### Step 2 — Clean names (spaces + capitalization)

Ask for a specific formula.

**Follow-up prompt:**

```text
Create a formula to clean the Name column in A2.
I want extra spaces removed and each word capitalized.
```

**Common formula example:**

```text
=TRIM(PROPER(A2))
```

- `TRIM` removes extra spaces.
- `PROPER` capitalizes words like "Ani Sari".
- If there are non-printable characters, you may need `CLEAN`: `=TRIM(CLEAN(PROPER(A2)))`.

**Note:** `PROPER` is not always right for every name (some names have special capitalization rules). Check the result.

### Step 3 — Clean dates

Dates are tricky because formats/locales differ (DD/MM/YYYY vs MM/DD/YYYY).

**Follow-up prompt:**

```text
Column B has mixed date formats (31/12/2026, 2026-12-31, 31-12-2026).
I use Google Sheets with local date format.
How can I normalize to YYYY-MM-DD?
If there is a risk of date misinterpretation, give a warning.
```

**Safe approach:**

- Make sure the date column is recognized as dates (not text).
- In Google Sheets, check *Format > Number > Date*.
- In Excel, check *Number Format* and use *Text to Columns* / Power Query for complex cases.
- If formats are badly mixed, ask AI for a formula based on your exact patterns, then test a few rows first.

> Note: date cleanup can differ across Excel/Google Sheets and locale settings. Don't trust the result without checking.

### Step 4 — Remove duplicates

Ask for two methods: menu and formula.

**Follow-up prompt:**

```text
How do I remove duplicates based on Name, Date, and Class?
Give 2 methods: menu and formula.
Mention both Excel and Google Sheets.
```

**Expected answer examples:**

- **Google Sheets (menu):** select data range → *Data* → *Data cleanup* → *Remove duplicates*.
- **Excel (menu):** select data range → *Data* → *Remove Duplicates*.
- **Formula (unique list):** `=UNIQUE(A2:C100)` (available in Google Sheets and supported Excel versions).

**Important:** before removing duplicates, confirm which columns define a duplicate.

### Step 5 — Verify the result

Don't use the final result right away.

Quick checklist:

- Check 5-10 rows manually.
- Compare row count before/after duplicate removal.
- Make sure dates didn't swap day/month.
- Keep original data in a separate sheet.

If something is wrong, send it back to AI:

```text
This formula is wrong for row 5 (result is ... but should be ...).
Fix the formula. I use Google Sheets with Indonesian locale.
```

## Ready-to-use prompt template

```text
I use [Excel/Google Sheets].
My data columns are: [explain columns].
Data problems: [extra spaces/capitalization/mixed dates/duplicates/etc.].

Please help with:
1. A formula to clean [column].
2. How to handle [date/duplicate issue].
3. Steps to verify the result.

Rules:
- Don't overwrite original data directly, use helper columns.
- Explain formulas briefly.
- If there is risk of error (e.g., date format/locale), give a warning.
```

## Common mistakes

- **Overwriting original data.** Always use helper columns/backup.
- **Not naming the app.** Excel and Google Sheets formulas can differ.
- **Misread dates.** 01/02 can mean Feb 1 or Jan 2 depending on locale.
- **Removing duplicates without checking criteria.** Make sure comparison columns are correct.
- **Trusting formulas without testing.** AI can give formulas that don't fit your data structure.

## Quick exercise

1. Make a small table (10 rows) with messy names, mixed dates, and 2 duplicates.
2. Ask AI for a formula to clean names.
3. Ask AI how to normalize dates for your app.
4. Remove duplicates using menu or formula.
5. Check 3 rows manually before using the result.

## Real photo example

![Closeup of an Excel spreadsheet on screen](/images/artikel/ai-praktik-membersihkan-data-spreadsheet-dengan-bantuan-ai/foto-closeup-spreadsheet-excel.jpg)
*Photo: Texas State Library and Archives Commission (Flickr) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Closeup_of_Excel_Spreadsheet_template_to_track_printouts_(29911005444).jpg) · license: [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) · accessed 2026-12-31. (changed: resized to 1280px width, JPG compression). Real-world context of a spreadsheet used for data-cleaning practice.*

## Learning video

[Excel Crash Course - Data Cleaning in Excel - Microsoft Excel Tutorial (Simon Sez IT)](https://www.youtube.com/watch?v=EwmuaqnoaKs)

> Access note: video embedded from YouTube (`youtube-nocookie` privacy domain), checked 2026-12-31. Title/channel: "Excel Crash Course - Data Cleaning in Excel - Microsoft Excel Tutorial" - Simon Sez IT (verified via oEmbed). Relevant as an Excel data-cleaning example (not an official Microsoft channel). Title/provider/availability may change.

## Check your result

- [ ] Duplicates/blanks/formats were fixed by the agreed rules.
- [ ] Changes were checked on a copy (original data is safe).
- [ ] The cleanup formula/steps can be reused.

## Summary

- AI is very helpful for writing data-cleaning formulas when you explain the context clearly.
- Common issues: messy names, mixed date formats, and duplicates.
- Always use helper columns/backups, then verify results.
- Formulas can differ between Excel and Google Sheets, so specify app and locale.
