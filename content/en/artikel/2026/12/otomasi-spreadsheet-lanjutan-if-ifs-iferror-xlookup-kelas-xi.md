---
title: "Advanced Spreadsheet Automation: Nested IF, IFS, IFERROR, and Flexible XLOOKUP (Grade XI)"
date: 2026-12-25
publishedAt: "2026-12-25T04:31:00Z"
description: "A practical guide for Grade XI Informatics (TIK): build nested IF formulas, tidy up many conditions with IFS, handle errors with IFERROR and IFNA, and use XLOOKUP's if_not_found, match_mode, search_mode, and multi-column results in Google Sheets and Microsoft Excel. Includes a dummy-data case study and common pitfalls."
kelas: "XI"
elemen: "TIK"
topik: ["aplikasi-perkantoran", "google-sheets", "otomasi"]
tags: ["informatika-sma", "kelas-xi", "tik", "otomasi", "spreadsheet", "google-sheets", "microsoft-excel", "if-bertingkat", "ifs", "iferror", "ifna", "xlookup"]
sumber:
  - nama: "Kemendikdasmen - Buku Teks Informatika Kelas XI"
    url: "https://buku.kemdikbud.go.id/"
    catatan: "main curriculum source for SMA Informatics; site was unreachable during drafting (2026-12-25), verify the chapter in the official textbook"
  - nama: "Google Docs Editors Help - IFS function"
    url: "https://support.google.com/docs/answer/7014145"
    catatan: "IFS syntax, first TRUE condition is used, #N/A when all conditions are FALSE; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - IFERROR"
    url: "https://support.google.com/docs/answer/3093304"
    catatan: "IFERROR syntax, optional second argument, equivalence to IF(NOT(ISERROR(...))); accessed 2026-12-25"
  - nama: "Google Docs Editors Help - IFNA function"
    url: "https://support.google.com/docs/answer/9365944"
    catatan: "IFNA only handles #N/A errors; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - XLOOKUP function"
    url: "https://support.google.com/docs/answer/12405947"
    catatan: "syntax, missing_value, match_mode (0, 1, -1, 2 wildcard), search_mode (1, -1, 2, -2), multi-row/column results; accessed 2026-12-25"
  - nama: "Microsoft Support - IF function"
    url: "https://support.microsoft.com/en-us/excel/functions/if-function"
    catatan: "IF syntax and nested IF; accessed 2026-12-25"
  - nama: "Microsoft Support - IFS function"
    url: "https://support.microsoft.com/en-us/excel/functions/ifs-function"
    catatan: "Excel 2019/365 availability, up to 127 conditions, #N/A when no TRUE, #VALUE! when a condition is not TRUE/FALSE, TRUE as default; accessed 2026-12-25"
  - nama: "Microsoft Support - IFERROR function"
    url: "https://support.microsoft.com/en-us/excel/functions/iferror-function"
    catatan: "value_if_error argument is required, list of handled errors; accessed 2026-12-25"
  - nama: "Microsoft Support - IFNA function"
    url: "https://support.microsoft.com/en-us/excel/functions/ifna-function"
    catatan: "IFNA only handles #N/A; accessed 2026-12-25"
  - nama: "Microsoft Support - XLOOKUP function"
    url: "https://support.microsoft.com/en-us/excel/functions/xlookup-function"
    catatan: "syntax, if_not_found, match_mode, search_mode, version availability (not in Excel 2016/2019); accessed 2026-12-25"
  - nama: "Microsoft Support - Using IF with AND, OR, and NOT functions in Excel"
    url: "https://support.microsoft.com/en-us/excel/using-if-with-and-or-and-not-functions-in-excel"
    catatan: "combining logical conditions with IF; accessed 2026-12-25"
  - nama: "BPK JDIH - UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "legal basis for personal data protection in Indonesia; accessed 2026-12-25"
image: "/images/artikel/otomasi-spreadsheet-lanjutan-if-ifs-iferror-xlookup-kelas-xi/cover.svg"
draft: false
lang: en
---

In Grade X we used IF for two choices and XLOOKUP for exact matching. In reality, school data is rarely that simple: grades have four or five levels, some cells contain messy data, and a lookup sometimes needs to fetch the latest entry or match part of a name.

This article continues from those basics with four tools: **nested IF**, **IFS**, **IFERROR/IFNA**, and **flexible XLOOKUP** (`if_not_found`, `match_mode`, `search_mode`, and multi-column results). All examples work in **Google Sheets** and **Microsoft Excel**, with version notes at the end.

![Four advanced features: nested IF for branching logic, flatter IFS, IFERROR for handling errors, and XLOOKUP with missing value, match mode, and search mode](/images/artikel/otomasi-spreadsheet-lanjutan-if-ifs-iferror-xlookup-kelas-xi/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After reading and trying this article, you can:

- Build a **nested IF** with the correct threshold order and recognize when to switch to IFS.
- Use **IFS** for many conditions, including providing a default value and explaining where `#N/A` comes from.
- Handle errors appropriately with **IFERROR** and **IFNA**, and distinguish when they help from when they mislead.
- Use **XLOOKUP**'s advanced arguments: `missing_value`/`if_not_found`, `match_mode`, `search_mode`, and multi-column results.
- Maintain data honesty and privacy when tidying grade data.

## 1. From a single IF to branching logic

Recall the basic formula from the [Grade X article on IF, XLOOKUP, and conditional formatting](/en/artikel/2026/12/otomasi-spreadsheet-dasar-if-xlookup-conditional-formatting-kelas-x/):

```text
=IF(C2>=75, "Lulus", "Remedial")
```

That formula only has two possible outcomes. As needs grow, we need to choose the right tool:

| Need | Suitable tool | Reason |
|---|---|---|
| Two outcomes (pass/remedial) | **IF** | Simplest and easiest to read |
| Several ordered outcomes (grades A–D) | **IFS** or nested IF | IFS is flatter; nested IF is useful when each branch has its own logic |
| Combining several conditions | IF + **AND/OR/NOT** | Avoids unnecessary nested IF |
| Errors or data not found | **IFERROR**, **IFNA**, or XLOOKUP's `missing_value` | Shows a clear message instead of an error code |
| Lookups with special modes | **XLOOKUP** with `match_mode`/`search_mode` | Wildcards, value ranges, or the latest entry |

## 2. Nested IF

### 2.1 Syntax and example

A **nested IF** is an IF placed inside the value argument of another IF. Here is an example for grades A–D:

```text
=IF(C2>=90, "A", IF(C2>=80, "B", IF(C2>=70, "C", "D")))
```

How to read it:

1. If `C2>=90` is true → `"A"`. Otherwise, move to the second IF.
2. If `C2>=80` is true → `"B"`. Otherwise, move to the third IF.
3. If `C2>=70` is true → `"C"`. Otherwise → `"D"`.

For a score of 88: the first condition is FALSE, the second is TRUE → **B**. For a score of 64: all three conditions are FALSE → **D**.

### 2.2 Thresholds must run from highest to lowest

A nested IF stops at the first condition that is TRUE. Therefore, order the thresholds from **highest to lowest**. Compare:

| Order | Formula (truncated) | Result for a score of 95 |
|---|---|---|
| Correct (highest first) | `IF(C2>=90,"A", IF(C2>=80,"B", …))` | **A** |
| Wrong (lowest first) | `IF(C2>=70,"C", IF(C2>=80,"B", …))` | **C** — because `95>=70` is already TRUE first |

A wrong order produces no error message; the result is simply *silently wrong*. So always test with several values, including values right at the thresholds (70, 80, 90).

### 2.3 Combining conditions with AND, OR, and NOT

Sometimes one decision depends on two columns at once, such as the score and the number of absences. Instead of stacking IFs, combine the conditions:

```text
=IF(AND(C2>=75, D2=0), "Tuntas & tanpa alpa", "Perlu dicek")
```

- `AND(condition1, condition2, …)` → TRUE only if **all** conditions are TRUE.
- `OR(condition1, condition2, …)` → TRUE if **any** condition is TRUE.
- `NOT(condition)` → flips TRUE to FALSE and vice versa.

### 2.4 When to stop nesting

Nested IF is easy to read for two or three levels. Beyond that, parentheses pile up, lines get long, and checking becomes hard. The warning signs:

- More than three or four branches with a repeated pattern → consider **IFS**.
- Each branch has a different long formula → it may be cleaner to split into helper columns.
- You struggle to find matching parentheses → do not add another level; tidy it up first.

### 2.5 Nested IF pitfalls

| Pitfall | Consequence | Solution |
|---|---|---|
| Thresholds ordered from lowest | Wrong result with no error | Order from the highest threshold |
| Missing closing parentheses | Error on Enter | Each IF needs one closing parenthesis; count them |
| Overlapping thresholds | Some values fall into two branches | Define rules clearly, e.g. consistent `>=` and `<` |
| Comparing text without checking capitalization/spaces | Condition is never TRUE | Keep data spelling consistent; consider `TRIM`/`UPPER` |
| Copying a formula without locking references | References shift | Use `$` where needed |

## 3. IFS: many conditions in one function

### 3.1 Syntax

In Google Sheets:

```text
IFS(condition1, value1, [condition2, value2, …])
```

In Microsoft Excel:

```text
IFS(logical_test1, value_if_true1, [logical_test2, value_if_true2], …)
```

IFS evaluates condition–value pairs from left to right and returns the value of the **first condition that is TRUE**. There is no need to write IF inside IF.

### 3.2 Grade example

```text
=IFS(C2>=90, "A", C2>=80, "B", C2>=70, "C", TRUE, "D")
```

Notice the last pair `TRUE, "D"`: the condition `TRUE` is always true, so it acts as the **default value** for every score below 70.

### 3.3 `#N/A` and the default value

If **no** condition is TRUE, IFS returns `#N/A`—in both Google Sheets and Excel. So get into the habit of closing IFS with `TRUE, "default value"` or making sure every possibility is covered.

Notes specific to Microsoft Excel:

- IFS is available in Excel 2019 and Microsoft 365 (including Excel 2024); not in older versions.
- Up to **127 conditions**.
- If a condition is not TRUE/FALSE (for example plain text), the result is `#VALUE!`.

### 3.4 IFS vs nested IF

| Aspect | Nested IF | IFS |
|---|---|---|
| Structure | Nested; the deeper it goes, the harder to read | Flat; all conditions sit side by side |
| First TRUE condition | Directly determines the result | Directly determines the result |
| No TRUE condition | Determined by the final `value_if_false` | Returns `#N/A` |
| Default value | Written in the last branch | Add `TRUE, "default"` at the end |
| Good for | Few branches, or each branch has special logic | Many ordered branches with the same pattern |
| Availability | All versions | Google Sheets; Excel 2019/365 and later |

### 3.5 IFS pitfalls

| Pitfall | Consequence | Solution |
|---|---|---|
| No condition is TRUE | `#N/A` appears in the cell | Add `TRUE, "default"` at the end |
| Conditions in reverse order | Wrong result because a loose condition wins first | Order from the highest threshold |
| Odd number of arguments | Error | Every condition must pair with one value |
| Condition is not TRUE/FALSE (Excel) | `#VALUE!` | Use a comparison that yields TRUE/FALSE |
| Using IFS in Excel 2016/2019 | Function not recognized (`#NAME?`) | Use nested IF |

## 4. IFERROR and IFNA: handling errors cleanly

### 4.1 IFERROR

In Google Sheets:

```text
IFERROR(value, [value_if_error])
```

In Microsoft Excel:

```text
IFERROR(value, value_if_error)
```

If `value` produces an error, IFERROR returns `value_if_error`; otherwise, the result of `value` is returned as is.

Important differences:

- In **Google Sheets**, the second argument is optional; if omitted, the result is blank. Google Sheets documents IFERROR as equivalent to `IF(NOT(ISERROR(exp1)),exp1,exp2)`.
- In **Excel**, the second argument is **required**. IFERROR handles `#N/A`, `#VALUE!`, `#REF!`, `#DIV/0!`, `#NUM!`, `#NAME?`, and `#NULL!`.

Example:

```text
=IFERROR((B2+C2)/2, "Cek komponen nilai")
```

If one of the cells contains text (for example "belum"), the addition produces `#VALUE!`, and IFERROR displays the message "Cek komponen nilai".

### 4.2 IFNA

In Google Sheets and Excel:

```text
IFNA(value, value_if_na)
```

IFNA handles only one kind of error: **`#N/A`**. Other errors such as `#DIV/0!` or `#VALUE!` are left visible.

```text
=IFNA(XLOOKUP("X009", Referensi!$A$2:$A$7, Referensi!$B$2:$B$7), "NIS tidak terdaftar")
```

### 4.3 When they help, when they mislead

IFERROR and IFNA are useful for end users: a report shows an understandable message instead of an error code. However, both can **hide problems**. If your formula has a mistyped function name or a broken range, IFERROR will bury that error behind "Cek komponen nilai", so the real problem is never found.

Practical guidelines:

- Use **IFNA** when the only thing you expect is data not found (`#N/A`).
- Use XLOOKUP's built-in **`missing_value`/`if_not_found`** for data not found—shorter and more explicit than wrapping XLOOKUP in IFERROR.
- Use **IFERROR** for calculation errors that can genuinely happen, such as dividing by an empty cell or converting text to a number.
- Do not mask errors while testing a formula; look at the original error first, fix it, then add error handling.

### 4.4 IFERROR and IFNA pitfalls

| Pitfall | Consequence | Solution |
|---|---|---|
| Wrapping every formula in IFERROR | Formula mistakes stay hidden | Test without IFERROR first; add it once the formula is correct |
| IFERROR in Excel without a second argument | Error | Fill in `value_if_error` |
| Expecting IFNA to catch `#VALUE!` | The error still appears | Use IFERROR for errors other than `#N/A` |
| Error message too generic | Users do not know what to do | Write a specific message, e.g. "Nilai Praktik contains text" |
| IFERROR returns a blank cell | Data looks complete when it is missing | Provide a text message or flag the cell |

## 5. Flexible XLOOKUP

### 5.1 Full syntax

In Google Sheets:

```text
XLOOKUP(search_key, lookup_range, result_range, missing_value, match_mode, search_mode)
```

In Microsoft Excel:

```text
XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])
```

Arguments 1–3 are the same as in Grade X: the value to find, the lookup range (a single column or row), and the result range of the same size. Arguments 4–6 make XLOOKUP far more flexible.

### 5.2 `missing_value` / `if_not_found`

The fourth argument replaces `#N/A` when data is not found:

```text
=XLOOKUP(A2, Referensi!$A$2:$A$7, Referensi!$B$2:$B$7, "NIS tidak ditemukan")
```

In Google Sheets it is called `missing_value`; in Excel it is called `if_not_found`. If left empty, the result is `#N/A`.

### 5.3 `match_mode`: how to match

| Value | Meaning in Google Sheets | Meaning in Excel |
|---|---|---|
| `0` | Exact match (default) | Exact match (default) |
| `1` | Exact match, or the next **larger** value | Exact match, or the next **larger** value |
| `-1` | Exact match, or the next **smaller** value | Exact match, or the next **smaller** value |
| `2` | Match with **wildcards** | Match with **wildcards** |

**Wildcards** (`match_mode 2`): `*` stands for many characters, `?` stands for one character, and `~` escapes a wildcard character so it is searched literally.

```text
=XLOOKUP("Siswa C*", Referensi!$B$2:$B$7, Referensi!$C$2:$C$7, "Tidak ada", 2)
```

This formula looks for a name starting with "Siswa C" and returns the class.

**Value ranges** (`match_mode -1`): useful for threshold tables such as grades. Suppose the `Konversi` sheet contains:

| Nilai Minimum | Predikat |
|---|---|
| 0 | D |
| 70 | C |
| 80 | B |
| 90 | A |

Then:

```text
=XLOOKUP(C2, Konversi!$A$2:$A$5, Konversi!$B$2:$B$5, "Di luar ambang", -1)
```

For a score of 88, XLOOKUP does not find 88 exactly, so it picks the closest value less than or equal to 88, which is **80 → B**. For a score of 64 → **0 → D**.

### 5.4 `search_mode`: direction and method

| Value | Meaning | When to use |
|---|---|---|
| `1` | Search from the first entry to the last (default) | General use |
| `-1` | Search from the last entry to the first | Fetching the latest entry when duplicates exist |
| `2` | Binary search on data sorted **ascending** | Large, already-sorted data |
| `-2` | Binary search on data sorted **descending** | Large data sorted descending |

Latest-entry example: the `Nilai_Masuk` sheet records two scores for the same NIS:

| NIS | Nilai |
|---|---|
| X005 | 79 |
| X005 | 83 |

- `=XLOOKUP("X005", Nilai_Masuk!$A$2:$A$3, Nilai_Masuk!$B$2:$B$3, "Tidak ada", 0, 1)` → **79** (first entry).
- `=XLOOKUP("X005", Nilai_Masuk!$A$2:$A$3, Nilai_Masuk!$B$2:$B$3, "Tidak ada", 0, -1)` → **83** (last entry).

> **Important:** binary search (`search_mode` `2` or `-2`) assumes the data is already sorted. If the data is not sorted, the result can be wrong without any error message. For small or unsorted data, use mode `1` or `-1`.

### 5.5 Multi-column results

If `result_range` spans more than one column (or row), XLOOKUP returns the entire row (or column). For example, on a separate sheet:

```text
=XLOOKUP("X003", Referensi!$A$2:$A$7, Referensi!$B$2:$C$7, "Tidak ditemukan")
```

The result *spills* into two adjacent cells: Nama in the formula cell and Kelas in the cell to its right. Make sure the cells to the right (or below, for vertical results) are empty; if blocked, you get a `#REF!` error. In Excel, this feature requires a version that supports XLOOKUP and dynamic arrays (Microsoft 365, Excel 2021/2024).

### 5.6 Version availability

- **Google Sheets** provides all the XLOOKUP arguments above.
- **Microsoft Excel** provides XLOOKUP in Microsoft 365, Excel 2021, Excel 2024, and Excel for the web; **not available** in Excel 2016 and Excel 2019.
- If your school uses Excel 2016/2019, use nested IF instead of IFS, and `INDEX`/`MATCH` or `VLOOKUP` instead of XLOOKUP.

### 5.7 Advanced XLOOKUP pitfalls

| Pitfall | Consequence | Solution |
|---|---|---|
| Using wildcards without `match_mode 2` | `*` is searched as a literal character | Add argument `2` |
| Wanting to find `*` or `?` literally | Treated as a wildcard | Escape with `~`, e.g. `~*` |
| Using `search_mode -1` without realizing duplicates exist | The last entry is taken, not the first | Understand the data order; use mode `1` for the first entry |
| Binary search on unsorted data | Wrong result with no error | Sort the data first, or use mode `1`/`-1` |
| Multi-column `result_range` but adjacent cells are filled | `#REF!` | Clear the spill area |
| Lookup and result ranges differ in size | Error or shifted results | Make both ranges the same length/width |
| Text vs number key | Data does not match | Match data types; clean spaces with `TRIM` |

## 6. Case study: a mini report card with dummy data

All data in this section is **dummy data**. We use three sheets: `Referensi`, `Konversi`, and `Data_Nilai`, plus two small sheets for practicing `search_mode` and IFERROR.

### 6.1 The Referensi and Konversi sheets

The `Referensi` sheet (same as Grade X):

| | A (NIS) | B (Nama) | C (Kelas) |
|---|---|---|---|
| **1** | NIS | Nama | Kelas |
| **2** | X001 | Siswa A | X-A |
| **3** | X002 | Siswa B | X-A |
| **4** | X003 | Siswa C | X-B |
| **5** | X004 | Siswa D | X-B |
| **6** | X005 | Siswa E | X-A |
| **7** | X006 | Siswa F | X-B |

The `Konversi` sheet:

| | A (Nilai Minimum) | B (Predikat) |
|---|---|---|
| **1** | Nilai Minimum | Predikat |
| **2** | 0 | D |
| **3** | 70 | C |
| **4** | 80 | B |
| **5** | 90 | A |

### 6.2 Data_Nilai: two ways to assign a grade

Fill `Data_Nilai` with column A (NIS) and C (Nilai), and leave B, D, and E for formulas:

| | A (NIS) | B (Nama) | C (Nilai) | D (Predikat IFS) | E (Predikat XLOOKUP) |
|---|---|---|---|---|---|
| **1** | NIS | Nama | Nilai | Predikat IFS | Predikat XLOOKUP |
| **2** | X001 | *formula* | 88 | *formula* | *formula* |
| **3** | X002 | *formula* | 72 | *formula* | *formula* |
| **4** | X003 | *formula* | 95 | *formula* | *formula* |
| **5** | X004 | *formula* | 64 | *formula* | *formula* |
| **6** | X005 | *formula* | 79 | *formula* | *formula* |
| **7** | X006 | *formula* | 81 | *formula* | *formula* |

Formulas in row 2:

- **B2** — Nama with XLOOKUP:
  ```text
  =XLOOKUP(A2, Referensi!$A$2:$A$7, Referensi!$B$2:$B$7, "NIS tidak ditemukan")
  ```
- **D2** — Predikat with IFS:
  ```text
  =IFS(C2>=90, "A", C2>=80, "B", C2>=70, "C", TRUE, "D")
  ```
- **E2** — Predikat with XLOOKUP `match_mode -1`:
  ```text
  =XLOOKUP(C2, Konversi!$A$2:$A$5, Konversi!$B$2:$B$5, "Di luar ambang", -1)
  ```

Copy all three formulas down to rows 3–7. Expected result:

| NIS | Nama | Nilai | Predikat IFS | Predikat XLOOKUP |
|---|---|---|---|---|
| X001 | Siswa A | 88 | B | B |
| X002 | Siswa B | 72 | C | C |
| X003 | Siswa C | 95 | A | A |
| X004 | Siswa D | 64 | D | D |
| X005 | Siswa E | 79 | C | C |
| X006 | Siswa F | 81 | B | B |

Both grade columns must give the same result. If they differ, check the threshold order in `Konversi` and the condition order in IFS. For comparison, the equivalent nested IF formula is:

```text
=IF(C2>=90, "A", IF(C2>=80, "B", IF(C2>=70, "C", "D")))
```

### 6.3 Wildcards, latest entry, and multiple columns

Try these in an empty area or a practice sheet:

1. **Wildcard** — find the class of a student whose name starts with "Siswa C":
   ```text
   =XLOOKUP("Siswa C*", Referensi!$B$2:$B$7, Referensi!$C$2:$C$7, "Tidak ada", 2)
   ```
   Result: `X-B`.
2. **Latest entry** — create a `Nilai_Masuk` sheet with `NIS | Nilai` and two rows for X005 (79 then 83), then compare `search_mode` `1` (result 79) and `-1` (result 83).
3. **Multiple columns** — on a `Cek_Siswa` sheet, put `X003` in A2, then in B2 write:
   ```text
   =XLOOKUP(A2, Referensi!$A$2:$A$7, Referensi!$B$2:$C$7, "Tidak ditemukan")
   ```
   Result: B2 = `Siswa C` and C2 = `X-B`. Make sure C2 is empty before entering the formula.

### 6.4 IFERROR and IFNA on messy data

Create a `Komponen` sheet to average two score components:

| | A (NIS) | B (Tugas) | C (Praktik) | D (Rata-rata) |
|---|---|---|---|---|
| **1** | NIS | Tugas | Praktik | Rata-rata |
| **2** | X001 | 85 | 90 | 87.5 |
| **3** | X002 | 70 | 75 | 72.5 |
| **4** | X003 | 95 | 90 | 92.5 |
| **5** | X004 | 64 | belum | Cek komponen nilai |

Formula in D2:

```text
=IFERROR((B2+C2)/2, "Cek komponen nilai")
```

On row X004, cell C5 contains the text "belum", so the addition produces a `#VALUE!` error and IFERROR displays **"Cek komponen nilai"**. Fix C5 to a number and the average appears immediately.

Compare with IFNA in an empty area:

```text
=IFNA(XLOOKUP("X009", Referensi!$A$2:$A$7, Referensi!$B$2:$B$7), "NIS tidak terdaftar")
```

The result is "NIS tidak terdaftar" because XLOOKUP without a fourth argument produces `#N/A`. However, IFNA does **not** catch `#VALUE!` or `#DIV/0!`; for those errors, use IFERROR.

### 6.5 Change test

Change X004's score in `Data_Nilai` from 64 to 74. Both the Predikat IFS and Predikat XLOOKUP columns change from D to C. Then change X006's NIS to `X999`: the Nama column shows "NIS tidak ditemukan", while the grade is still calculated from the score. Restore the data when you are done testing.

![Decision map for choosing tools: branching logic uses IF for two outcomes and IFS for three or more; data lookup uses XLOOKUP with match_mode and search_mode; error handling uses IFERROR or IFNA](/images/artikel/otomasi-spreadsheet-lanjutan-if-ifs-iferror-xlookup-kelas-xi/alur-keputusan.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## 7. Google Sheets vs Microsoft Excel comparison

| Feature | Google Sheets | Microsoft Excel |
|---|---|---|
| Nested IF | Yes | Yes |
| IFS | Yes | Yes, in Excel 2019/365 and later; up to 127 conditions |
| IFS with no TRUE condition | `#N/A` | `#N/A` |
| IFERROR | Yes; second argument optional (blank) | Yes; second argument required |
| IFNA | Yes | Yes |
| XLOOKUP | Yes, with all the arguments | Yes in Microsoft 365, Excel 2021/2024, and the web; **not** in Excel 2016/2019 |
| `match_mode` 1 and -1 | Next larger / next smaller value | Next larger / next smaller value |
| `search_mode` -1 | Search from the last entry | Search from the last entry |
| Binary search (`±2`) | Requires sorted data | Requires sorted data |
| Multi-column results | Spills into adjacent cells | Spills (dynamic arrays) in supported versions |

## 8. Common pitfalls

| Pitfall | Symptom | Solution |
|---|---|---|
| IF/IFS condition order reversed | Wrong grade with no error | Order thresholds from highest |
| IFS without a default | `#N/A` for unexpected values | Add `TRUE, "default"` |
| IFERROR swallows every error | Data problems stay invisible | Test formulas first; use specific messages and IFNA for `#N/A` only |
| XLOOKUP wildcard without `match_mode 2` | `*` does not work | Add argument `2` |
| Binary search on unsorted data | Wrong result | Sort the data or use mode `1`/`-1` |
| Spill area blocked | `#REF!` | Clear cells to the right/below the result |
| Formula copied without `$` | Ranges shift | Lock table ranges |
| New functions in old Excel | `#NAME?` | Check the version; use nested IF or INDEX/MATCH |

## 9. Ethics & data privacy

- Use **dummy data** for all practice. Do not use real student names, NIS, or scores without permission.
- UU No. 27 Tahun 2022 on Personal Data Protection affirms that personal data must be protected. At school, follow your teacher's and admin's policies as well.
- Apply data minimization: take only the columns needed for the report.
- Do not hide data problems with IFERROR and then share the result as if it were complete. Flag them clearly and follow up.
- Do not share grade files publicly; set sharing permissions only for authorized parties.

## 10. Practical checklist

- [ ] Thresholds in nested IF and IFS are ordered from highest.
- [ ] IFS has a default value (`TRUE, "…"`) or every possibility is covered.
- [ ] IFERROR/IFNA is only added after the main formula is tested, and its message is specific.
- [ ] XLOOKUP uses a clear `missing_value`/`if_not_found`.
- [ ] `match_mode` and `search_mode` match the need; binary-search data is sorted.
- [ ] Lookup and result ranges are the same size; the spill area is clear.
- [ ] The Excel version in use supports the functions written (IFS and XLOOKUP need Excel 2019/365 or later).
- [ ] All practice data is dummy data.

## 11. Exercises

1. Build grades A–E (thresholds 90, 80, 70, 60) with nested IF, then rewrite them using IFS with the default `TRUE, "E"`. Compare how readable both are.
2. Add a `Konversi` sheet with thresholds 0 E, 60 D, 70 C, 80 B, 90 A, then change the Predikat XLOOKUP column to use that table with `match_mode -1`. Make sure the results match IFS.
3. Create a `Nilai_Masuk` sheet with three entries for the same NIS, then write two XLOOKUP formulas: one fetching the first entry, one fetching the latest.
4. Add both **Kelas** and **Nama** columns with a single multi-column XLOOKUP formula on a separate sheet.
5. Put text in one score cell, then compare the results of `IFERROR` and `IFNA` when wrapping the average formula. Write a conclusion on when to use each.
6. (Optional) Combine IF with `AND`: mark a student "Perlu pendampingan" when the score is below 75 **and** absences are more than 1.


## Supporting video

[How to Use IF and IFS Functions in Google Sheets Fast!](https://www.youtube.com/watch?v=CletssiiZ2w)

*Access note: This video focuses on IF/IFS/IFERROR functions in Google Sheets (most of the core functions in this lesson). For XLOOKUP, follow the step-by-step examples in the article. The video is in English. Video checked 2026-12-29, playable via the YouTube player (`youtube-nocookie` privacy domain). Title/channel may change.*

## Summary

Branching logic does not have to be a long nested IF. **Nested IF** is still useful for a few branches and must always be ordered from the highest threshold; for many ordered conditions, **IFS** is flatter, with the caveat that it returns `#N/A` when no condition is TRUE, so it needs a `TRUE` default. **IFERROR** handles all kinds of errors—in Google Sheets its second argument is optional, in Excel it is required—while **IFNA** handles only `#N/A`; use both deliberately so they do not hide data problems. **XLOOKUP** becomes more flexible through `missing_value`/`if_not_found`, `match_mode` (wildcards and value ranges), `search_mode` (latest entry and binary search on sorted data), and multi-column results. Continue with the [Grade XII school dashboard project](/en/artikel/2026/12/proyek-otomasi-spreadsheet-dashboard-sekolah-kelas-xii/) to put all of it into one complete project.
