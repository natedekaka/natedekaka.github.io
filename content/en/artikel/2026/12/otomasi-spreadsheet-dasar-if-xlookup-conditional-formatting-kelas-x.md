---
title: "Spreadsheet Automation Basics: IF, XLOOKUP, and Conditional Formatting (Grade X)"
date: 2026-12-25
publishedAt: "2026-12-25T04:30:00Z"
description: "A practical guide for Grade X Informatics (TIK): use the IF formula for two-way decisions, XLOOKUP to pull data from another table, and conditional formatting to color cells automatically in Google Sheets and Microsoft Excel. Includes a dummy-data case study and common pitfalls."
kelas: "X"
elemen: "TIK"
topik: ["aplikasi-perkantoran", "google-sheets", "otomasi"]
tags: ["informatika-sma", "kelas-x", "tik", "otomasi", "spreadsheet", "google-sheets", "microsoft-excel", "rumus-if", "xlookup", "conditional-formatting"]
seri:
  id: spreadsheet-dasar-kelas-x
  judul: "Grade 10 Spreadsheet Basics"
  bagian: 4
  total: 4
sumber:
  - nama: "Kemendikdasmen - Kurikulum Informatika SMA Kelas X"
    url: "https://kurikulum.kemdikdasmen.go.id/informatika-x"
    catatan: "official reference for the TIK element; site was unreachable during drafting (2026-12-25), verify the official learning outcomes in the latest curriculum document"
  - nama: "Google Docs Editors Help - IF function"
    url: "https://support.google.com/docs/answer/3093364"
    catatan: "IF syntax, optional value_if_false argument, common argument-order mistakes; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - XLOOKUP function"
    url: "https://support.google.com/docs/answer/12405947"
    catatan: "syntax, missing_value, match_mode, search_mode, lookup_range must be a single row or column; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - Use conditional formatting rules in Google Sheets"
    url: "https://support.google.com/docs/answer/78413"
    catatan: "single color, color scale, custom formula, rule evaluation order, wildcards, relative/absolute references; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - Google Sheets function list"
    url: "https://support.google.com/docs/table/25273"
    catatan: "Google Sheets function list; accessed 2026-12-25"
  - nama: "Microsoft Support - IF function"
    url: "https://support.microsoft.com/en-us/excel/functions/if-function"
    catatan: "IF syntax and optional argument; accessed 2026-12-25"
  - nama: "Microsoft Support - XLOOKUP function"
    url: "https://support.microsoft.com/en-us/excel/functions/xlookup-function"
    catatan: "syntax, if_not_found, match_mode, search_mode, version availability (not in Excel 2016/2019); accessed 2026-12-25"
  - nama: "Microsoft Support - Use conditional formatting to highlight information in Excel"
    url: "https://support.microsoft.com/en-us/excel/use-conditional-formatting-to-highlight-information-in-excel"
    catatan: "rule order and precedence, Stop If True, formula rules, reference limitations; accessed 2026-12-25"
  - nama: "BPK JDIH - UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "legal basis for personal data protection in Indonesia; accessed 2026-12-25"
image: "/images/artikel/otomasi-spreadsheet-dasar-if-xlookup-conditional-formatting-kelas-x/cover.svg"
draft: false
lang: en
---

Picture a class grade list in a spreadsheet. Every student scoring below 75 needs the status "Remedial", and their name has to match the student list on another sheet. Done manually, you type each status one by one, copy names carefully, color the low cells—and repeat everything whenever a score is updated.

Three basic spreadsheet features handle that job: the **IF formula** to make decisions, **XLOOKUP** to pull data from another table, and **conditional formatting** to color cells automatically based on conditions. This article covers all three in **Google Sheets** and **Microsoft Excel**, complete with a dummy-data case study and the pitfalls that come up most often.

![Three basic spreadsheet automation features: the IF formula deciding Lulus or Remedial, XLOOKUP pulling a Nama from a NIS, and conditional formatting highlighting Nilai](/images/artikel/otomasi-spreadsheet-dasar-if-xlookup-conditional-formatting-kelas-x/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After reading and trying this article, you can:

- Explain the benefits of spreadsheet automation compared with manual processing.
- Write an **IF** formula for a two-way decision with the correct argument order.
- Use **XLOOKUP** to pull data from another table with an exact match.
- Apply **conditional formatting**—color rules, color scales, and custom formulas—in Google Sheets and Microsoft Excel.
- Keep data tidy and respect privacy when working with grade data.

## 1. Why automate spreadsheets?

A spreadsheet is more than a place to type numbers. Its power lies in **formulas**: write one once, copy it across hundreds of rows, and the results update whenever the data changes.

| Task | Manual way | With automation |
|---|---|---|
| Deciding student status | Typing "Lulus" or "Remedial" one by one | Enter an **IF** formula once, then copy it down |
| Matching NIS to names | Searching with Ctrl+F and copying names | **XLOOKUP** retrieves the name automatically |
| Flagging scores below 75 | Coloring cells by hand | **Conditional formatting** colors them for you |
| Data changes | Everything corrected again | Status and colors update automatically |

Automation still needs **clean data**. Formulas and colors only work well when the table is consistent: one row per student, one header row, and no empty cells or merged cells in the middle of the data.

## 2. Basic concepts before writing formulas

Before starting, understand these five small things—almost every beginner error comes from them.

1. **Cells and ranges.** A cell is written as column then row, e.g. `C2`. A range is written `C2:C7` (from C2 to C7).
2. **Relative and absolute references.** `C2` shifts when a formula is copied down. `$C$2` is locked to column C and row 2. The `$` sign is used to lock table ranges so they do not shift.
3. **Text vs numbers.** Text in a formula goes inside double quotes, e.g. `"Lulus"`. Numbers have no quotes, e.g. `75`.
4. **Logical values TRUE/FALSE.** A comparison like `C2>=75` produces `TRUE` or `FALSE`. The IF formula uses that value to choose a result.
5. **Argument separator.** In many settings, arguments are separated by a comma (`,`). In some language/locale settings, the separator is a semicolon (`;`). Follow the separator that appears as you type the formula.

> **Tip:** a sheet name is followed by an exclamation mark, e.g. `Referensi!A2:A7`. If the sheet name contains spaces, wrap it in single quotes: `'Data Nilai'!A2:A7`.

## 3. The IF formula: a two-way decision

### 3.1 Syntax

In Google Sheets:

```text
IF(logical_expression, value_if_true, value_if_false)
```

In Microsoft Excel:

```text
IF(logical_test, value_if_true, [value_if_false])
```

It means: *if this condition is true, use the first value; if false, use the second value.* The argument names differ slightly, but the way it works is the same.

- `logical_expression` / `logical_test` holds a comparison, e.g. `C2>=75`.
- `value_if_true` is the result when the condition is true.
- `value_if_false` is the result when the condition is false. This argument is optional: in Google Sheets, omitting it leaves the result blank, while in Excel it returns `FALSE`. For clarity, always write both values.

### 3.2 Example: mastery status

Suppose column C holds the score and the mastery threshold is 75. In cell D2, write:

```text
=IF(C2>=75, "Lulus", "Remedial")
```

- Score 88 → `C2>=75` is TRUE → **Lulus** (pass).
- Score 72 → `C2>=75` is FALSE → **Remedial**.
- Score exactly 75 → TRUE → **Lulus**.

Once D2 is correct, copy the formula to D3 through D7. The `C2` reference adjusts to `C3`, `C4`, and so on.

### 3.3 IF pitfalls

| Pitfall | Consequence | Solution |
|---|---|---|
| Arguments in the wrong order | "Lulus" appears for low scores | Remember the order: condition → value if TRUE → value if FALSE |
| Missing quotes around text | `#NAME?` or an error appears | Write `"Lulus"`, not `Lulus` |
| Using `==` as a comparison | Error on Enter | In spreadsheets, equality needs a single `=`, e.g. `B2="X-A"`; make sure capitalization and spaces match |
| Omitting the third argument | Blank or `FALSE` when the condition is false | Always fill in `value_if_false` |
| Numbers stored as text | `C2>=75` may give confusing results | Make sure the score column is formatted as a number, not text |
| One missing closing parenthesis | An error appears on Enter | Count the parenthesis pairs; use the editor's bracket coloring |

> **Nested IF:** IF can be placed inside another IF for more than two outcomes. That is covered in the [Grade XI article on nested IF, IFS, and IFERROR](/en/artikel/2026/12/otomasi-spreadsheet-lanjutan-if-ifs-iferror-xlookup-kelas-xi/). For two outcomes, a single IF is enough.

## 4. XLOOKUP: pulling data from another table

### 4.1 Syntax and arguments

In Google Sheets:

```text
XLOOKUP(search_key, lookup_range, result_range, missing_value, match_mode, search_mode)
```

In Microsoft Excel:

```text
XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])
```

For basic use, the first three arguments are enough:

1. `search_key` / `lookup_value` — the value to look for, e.g. the NIS in `A2`.
2. `lookup_range` / `lookup_array` — the range to search in, e.g. the NIS list on the `Referensi` sheet.
3. `result_range` / `return_array` — the range whose content you want back, e.g. the Name list.

Two important conditions:

- `lookup_range` must be **a single column or a single row** (not a two-dimensional block).
- `lookup_range` and `result_range` must be **the same size**, e.g. both 6 rows long.

The fourth argument is the fallback value when data is not found: `missing_value` in Google Sheets or `if_not_found` in Excel. If omitted, the result is `#N/A`.

### 4.2 Exact match: NIS → Name

In cell B2, write:

```text
=XLOOKUP(A2, Referensi!$A$2:$A$7, Referensi!$B$2:$B$7, "Tidak ditemukan")
```

This formula looks for the content of `A2` (NIS) in column A of the `Referensi` sheet, then returns the name from column B on the same row. An exact match is XLOOKUP's default mode. The `$` signs lock the ranges `Referensi!$A$2:$A$7` and `$B$2:$B$7` so they do not shift when the formula is copied down.

If the NIS is not in `Referensi`, the result is not `#N/A` but the text **"Tidak ditemukan"** (not found)—much easier for a report reader to understand.

### 4.3 Advantages over VLOOKUP

| Aspect | VLOOKUP | XLOOKUP |
|---|---|---|
| Looking to the left | Not possible (the key column must be leftmost) | Possible, because the result range is written directly |
| Column number | Must count the column index | Not needed; just write the result range |
| Inserting a column | The index can shift and break results | The range adjusts along with it |
| Default mode | Approximate | Exact match |
| Value when not found | `#N/A` | Configurable via `missing_value` / `if_not_found` |

### 4.4 Version availability

- **Google Sheets** provides XLOOKUP.
- **Microsoft Excel** provides XLOOKUP in Microsoft 365, Excel 2021, Excel 2024, and Excel for the web. XLOOKUP is **not available** in Excel 2016 and Excel 2019.
- If your school still uses Excel 2016/2019, use `INDEX` and `MATCH` or `VLOOKUP` carefully—but the lookup concept is the same.

### 4.5 XLOOKUP pitfalls

| Pitfall | Consequence | Solution |
|---|---|---|
| NIS is text in one table and a number in the other | Data is treated as not matching | Make the data types match; use text format for NIS like `X001` |
| Invisible leading/trailing spaces in the NIS | `#N/A` or "Tidak ditemukan" | Clean with `TRIM`, then paste back as values |
| Range lengths differ | Error or shifted results | Make sure `lookup_range` and `result_range` are the same length |
| `lookup_range` is a two-column block | Error | Use a single column or a single row only |
| Forgetting `$` on ranges | Ranges shift when the formula is copied | Lock with `$`, e.g. `$A$2:$A$7` |
| Including the header row in the range | The header is read as data | Start the range at the first data row (row 2) |

## 5. Conditional formatting: automatic color by condition

### 5.1 Concept

**Conditional formatting** applies formatting (background color, text color, bold) automatically to cells that meet a condition. A rule is attached to a **range**, not to individual cells, so it keeps working when values change or rows are added.

### 5.2 Google Sheets

1. Select the range, e.g. `C2:C7`.
2. Click **Format > Conditional formatting**. The rule panel opens on the right.
3. Choose a rule type:
   - **Single color** — set the condition under *Format cells if…* (e.g. *Less than* 75), then pick a format color.
   - **Color scale** — set colors for the minimum, maximum, and optionally a midpoint. Good for seeing the score distribution at a glance.
4. For formula-based rules, choose **Custom formula is**, then write a formula starting with `=`. The formula must return TRUE or FALSE.

Important conditions:

- A custom formula **can only reference the same sheet** using standard notation. To reference another sheet, use `INDIRECT`.
- Relative and absolute references work as usual. The formula is evaluated from the top-left cell of the range.
- If several rules apply to the same range, they are evaluated **in order from the top**; the first rule that is TRUE determines the format.
- Wildcards `?` (one character), `*` (many characters), and `~` (escape) can be used for text matching.

Custom formula examples:

- `=$B1="Yes"` — highlights a row when column B contains "Yes". The column is locked with `$`, the row stays relative.
- `=COUNTIF($A$1:$A$100, A1)>1` — highlights NIS values that appear more than once (duplicates).

### 5.3 Microsoft Excel

1. Select the range, then click **Home > Conditional Formatting**.
2. Choose a quick rule type such as *Highlight Cells Rules* or *Color Scales*, or click **New Rule**.
3. For a formula-based rule, choose **Use a formula to determine which cells to format**, then write a formula starting with `=`. The formula must evaluate to TRUE or FALSE; relative references adjust for each cell in the range.
4. Manage all rules via **Conditional Formatting > Manage Rules**.

Things to know:

- Rules are ordered from top to bottom; when two rules apply, **the rule higher up** wins.
- **Stop If True** stops evaluation of rules below it—but it is not available for data bars, color scales, and icon sets.
- Conditional formatting **overrides manual formatting** on the same cell.
- If a rule's formula produces an error, the format is **not applied**. Wrap it with `IFERROR` or test with `IS`.
- Excel rules cannot reference an external workbook.

### 5.4 Color accessibility

Color helps the eye, but do not make it the only signal. Students or teachers who use screen readers or have color blindness must still be able to understand the data. Therefore:

- Provide a **text column** that states the same thing, e.g. a Status column with "Lulus"/"Remedial".
- Choose colors with enough contrast and do not rely on red–green alone.
- Limit the number of colors so their meaning does not blur.

### 5.5 Conditional formatting pitfalls

| Pitfall | Consequence | Solution |
|---|---|---|
| Rule range does not match the formula | Color appears on the wrong row | Make the formula reference the top-left cell of the range, e.g. range `D2:D7` uses `=$D2="Remedial"` |
| Forgetting `$` on the reference column | The reference column shifts when the rule is copied | Lock the referenced column (`$D`), keep the row number relative |
| Formula references another sheet in Google Sheets | The rule cannot be saved/run | Use `INDIRECT` or move the reference data to the same sheet |
| Stacking many rules without clear order | Colors override each other | Simplify rules; check the order in the rule panel / Manage Rules |
| Rule formula errors | Excel does not apply the format | Fix the formula, or wrap with `IFERROR`/`IS` |
| Color is the only signal | Not accessible | Add a Status column with explicit text |

## 6. Case study: a grade table with dummy data

We will create two sheets: `Referensi` (student data) and `Data_Nilai` (scores and automatic results). All names and scores here are **dummy data**.

### 6.1 The Referensi sheet

| | A (NIS) | B (Name) | C (Class) |
|---|---|---|---|
| **1** | NIS | Nama | Kelas |
| **2** | X001 | Siswa A | X-A |
| **3** | X002 | Siswa B | X-A |
| **4** | X003 | Siswa C | X-B |
| **5** | X004 | Siswa D | X-B |
| **6** | X005 | Siswa E | X-A |
| **7** | X006 | Siswa F | X-B |

### 6.2 The Data_Nilai sheet and its formulas

| | A (NIS) | B (Name) | C (Score) | D (Status) |
|---|---|---|---|---|
| **1** | NIS | Nama | Nilai | Status |
| **2** | X001 | *XLOOKUP formula* | 88 | *IF formula* |
| **3** | X002 | *XLOOKUP formula* | 72 | *IF formula* |
| **4** | X003 | *XLOOKUP formula* | 95 | *IF formula* |
| **5** | X004 | *XLOOKUP formula* | 64 | *IF formula* |
| **6** | X005 | *XLOOKUP formula* | 79 | *IF formula* |
| **7** | X006 | *XLOOKUP formula* | 81 | *IF formula* |

Steps:

1. Create a new spreadsheet, then name two sheets: `Referensi` and `Data_Nilai`. Fill `Referensi` as in table 6.1.
2. In `Data_Nilai`, fill header row A1:D1 and enter NIS in A2:A7 and Score in C2:C7. Leave the Name and Status columns empty for formulas.
3. In **B2**, write the XLOOKUP formula:
   ```text
   =XLOOKUP(A2, Referensi!$A$2:$A$7, Referensi!$B$2:$B$7, "Tidak ditemukan")
   ```
   Then copy B2 to B3:B7.
4. In **D2**, write the IF formula:
   ```text
   =IF(C2>=75, "Lulus", "Remedial")
   ```
   Then copy D2 to D3:D7.
5. Apply conditional formatting:
   - Select `C2:C7` → **Format > Conditional formatting** (Google Sheets) or **Home > Conditional Formatting** (Excel) → rule for values **less than 75** → light red background.
   - Add a second rule on `C2:C7` → values **greater than or equal to 75** → light green background.
   - Select `D2:D7` → **Custom formula is** → `=$D2="Remedial"` → light red background.
   - As a variation, delete the two single-color rules on `C2:C7`, then apply a **Color scale** (minimum red, maximum green) and compare how it looks.

Expected result:

| NIS | Nama (XLOOKUP) | Nilai | Status (IF) | Score color |
|---|---|---|---|---|
| X001 | Siswa A | 88 | Lulus | green |
| X002 | Siswa B | 72 | Remedial | red |
| X003 | Siswa C | 95 | Lulus | green |
| X004 | Siswa D | 64 | Remedial | red |
| X005 | Siswa E | 79 | Lulus | green |
| X006 | Siswa F | 81 | Lulus | green |

![Sample Data_Nilai table: NIS, Name from XLOOKUP on the Referensi sheet, scores highlighted red when below 75, and Status from the IF formula](/images/artikel/otomasi-spreadsheet-dasar-if-xlookup-conditional-formatting-kelas-x/contoh-tabel.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

### 6.3 Change test

Try changing Siswa B's score in cell C3 from 72 to 80. The status in D3 automatically changes from "Remedial" to "Lulus", and the color of C3 changes from red to green—without retyping anything. Then try changing the NIS in A2 to `X999`: the Nama column shows "Tidak ditemukan". When you are done testing, restore the original data.

## 7. Google Sheets vs Microsoft Excel comparison

| Feature | Google Sheets | Microsoft Excel |
|---|---|---|
| IF formula | `IF(logical_expression, value_if_true, value_if_false)` | `IF(logical_test, value_if_true, [value_if_false])` |
| XLOOKUP | Available | Available in Microsoft 365, Excel 2021/2024, and the web; **not** in Excel 2016/2019 |
| Conditional formatting menu | **Format > Conditional formatting** | **Home > Conditional Formatting** |
| Single color | Yes | Yes |
| Color scale | Yes | Yes |
| Custom formula | Yes; same sheet only (other sheets via `INDIRECT`) | Yes; cannot reference an external workbook |
| Rule order | Evaluated in order from the top; first rule that is TRUE determines the format | Higher rule wins; **Stop If True** available |
| Error in a rule formula | Does not apply formatting | Does not apply formatting |

## 8. Common pitfalls

| Pitfall | Symptom | Solution |
|---|---|---|
| Formula shown as text | The cell displays `=IF(...)` literally | Change the cell format to automatic/number, remove the leading apostrophe, or retype the formula |
| Numbers formatted as text | IF and XLOOKUP give odd results | Make sure the score column is numeric and NIS values are consistent |
| Ranges not locked with `$` | Results shift when copied | Lock table ranges with `$` |
| Wrong argument separator | Error on Enter | Follow the local separator (`,` or `;`) |
| Color without text | Data is hard to read for some people | Provide a Status column with explicit text |
| Real student data used for practice | Privacy violation | Use dummy data like in this article |

## 9. Ethics & data privacy

- Practice formulas and conditional formatting with **dummy data**. Do not use real student names, NIS, or scores without permission.
- UU No. 27 Tahun 2022 on Personal Data Protection affirms that personal data must be protected. At school, follow your teacher's and admin's policies as well.
- Apply data minimization: take and display only the columns that are truly needed.
- Do not share grade files publicly. Set sharing permissions only for teachers or relevant parties.
- Double-check formulas and colors before sharing a report—an automation mistake can spread to every row.

## 10. Practical checklist

- [ ] The table has one header row and one row per student.
- [ ] NIS values have a consistent format (text/number) and no extra spaces.
- [ ] The IF formula uses the correct argument order and always fills in the value for the false condition.
- [ ] XLOOKUP uses single-column ranges of equal length and a clear `missing_value`/`if_not_found` value.
- [ ] Reference ranges are locked with `$` before the formula is copied.
- [ ] Conditional formatting uses the right range and a custom formula that references the top-left cell.
- [ ] Color is not the only signal; there is an equivalent text column.
- [ ] All practice data is dummy data.

## 11. Exercises

1. Create the `Referensi` and `Data_Nilai` sheets as in the case study, then write the XLOOKUP and IF formulas from scratch without copying from the article.
2. Add a **Class** column in `Data_Nilai` pulled from `Referensi` with XLOOKUP.
3. Change the mastery threshold to 70, then update the IF formula and conditional formatting rules. Check which students' statuses change.
4. Add a conditional formatting rule to highlight duplicate NIS values in `A2:A7` using the custom formula `=COUNTIF($A$2:$A$7, A2)>1`.
5. Replace the two single-color rules on the Score column with a **Color scale**, then write one advantage and one disadvantage of its appearance compared with single-color rules.


## Supporting video

[How to Use IF and IFS Functions in Google Sheets Fast!](https://www.youtube.com/watch?v=CletssiiZ2w)

*Access note: This video focuses on IF/IFS functions in Google Sheets (a core part of this lesson). For XLOOKUP and conditional formatting, follow the step-by-step examples in the article. The video is in English. Video checked 2026-12-29, playable via the YouTube player (`youtube-nocookie` privacy domain). Title/channel may change.*

## Summary

Spreadsheet automation starts with clean data and three basic tools. **IF** makes a two-way decision with the order *condition → value if true → value if false*. **XLOOKUP** pulls data from another table with an exact match, without counting column numbers, and can look to the left; remember that XLOOKUP is not available in Excel 2016/2019. **Conditional formatting** colors cells automatically based on rules or custom formulas—with evaluation order deciding when several rules apply. Once you master these basics, continue with [nested IF, IFS, IFERROR, and flexible XLOOKUP for Grade XI](/en/artikel/2026/12/otomasi-spreadsheet-lanjutan-if-ifs-iferror-xlookup-kelas-xi/), then the [Grade XII school dashboard project](/en/artikel/2026/12/proyek-otomasi-spreadsheet-dashboard-sekolah-kelas-xii/).
