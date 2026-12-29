---
title: "Spreadsheet Automation Project: School Dashboard and Reports with IF, XLOOKUP, and Conditional Formatting (Grade XII)"
date: 2026-12-25
publishedAt: "2026-12-25T04:32:00Z"
description: "A Grade XII Informatics (TIK) project guide: build a school mastery and attendance dashboard from dummy data in Google Sheets or Microsoft Excel—from designing five sheets, IF, IFS, IFERROR, XLOOKUP, COUNTIF/COUNTIFS, and conditional formatting to charts, protection, and personal data ethics."
kelas: "XII"
elemen: "TIK"
topik: ["aplikasi-perkantoran", "google-sheets", "otomasi"]
tags: ["informatika-sma", "kelas-xii", "tik", "proyek", "otomasi", "spreadsheet", "google-sheets", "microsoft-excel", "dashboard", "xlookup", "conditional-formatting", "countifs"]
sumber:
  - nama: "Kemendikdasmen - Buku Teks Informatika Kelas XII"
    url: "https://buku.kemdikbud.go.id/"
    catatan: "main curriculum source for SMA Informatics; site was unreachable during drafting (2026-12-25), verify the project chapter in the official textbook"
  - nama: "Google Docs Editors Help - COUNTIF"
    url: "https://support.google.com/docs/answer/3093480"
    catatan: "COUNTIF syntax and examples; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - COUNTIFS"
    url: "https://support.google.com/docs/answer/3256550"
    catatan: "COUNTIFS for multiple criteria; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - XLOOKUP function"
    url: "https://support.google.com/docs/answer/12405947"
    catatan: "syntax, missing_value, match_mode, search_mode; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - Use conditional formatting rules in Google Sheets"
    url: "https://support.google.com/docs/answer/78413"
    catatan: "single color, color scale, custom formula, rule order; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - Protect, hide & edit sheets"
    url: "https://support.google.com/docs/answer/1218656"
    catatan: "protecting sheets and ranges, setting edit permissions; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - Name a range of cells"
    url: "https://support.google.com/docs/answer/63175"
    catatan: "named ranges to make formulas easier to read; accessed 2026-12-25"
  - nama: "Microsoft Support - Use the COUNTIF function in Microsoft Excel"
    url: "https://support.microsoft.com/en-us/office/e0de10c6-f885-4e71-abb4-1f464816df34"
    catatan: "COUNTIF syntax and examples in Excel; accessed 2026-12-25"
  - nama: "Microsoft Support - COUNTIFS function"
    url: "https://support.microsoft.com/en-us/excel/functions/countifs-function"
    catatan: "COUNTIFS for multiple criteria in Excel; accessed 2026-12-25"
  - nama: "Microsoft Support - Protect a worksheet"
    url: "https://support.microsoft.com/en-us/office/protect-a-worksheet-3179efdb-1285-4d49-a9c3-f4ca36276de6"
    catatan: "worksheet protection and available options; accessed 2026-12-25"
  - nama: "Microsoft Support - Use conditional formatting to highlight information in Excel"
    url: "https://support.microsoft.com/en-us/excel/use-conditional-formatting-to-highlight-information-in-excel"
    catatan: "rule order and precedence, Stop If True, formula rules, reference limitations; accessed 2026-12-25"
  - nama: "Microsoft Support - XLOOKUP function"
    url: "https://support.microsoft.com/en-us/excel/functions/xlookup-function"
    catatan: "syntax, if_not_found, match_mode, version availability (not in Excel 2016/2019); accessed 2026-12-25"
  - nama: "BPK JDIH - UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "legal basis for personal data protection in Indonesia; accessed 2026-12-25"
image: "/images/artikel/proyek-otomasi-spreadsheet-dashboard-sekolah-kelas-xii/cover.svg"
draft: false
lang: en
---

In the two previous articles we learned the tools one by one: IF and XLOOKUP in [Grade X](/en/artikel/2026/12/otomasi-spreadsheet-dasar-if-xlookup-conditional-formatting-kelas-x/), then nested IF, IFS, IFERROR, and flexible XLOOKUP in [Grade XI](/en/artikel/2026/12/otomasi-spreadsheet-lanjutan-if-ifs-iferror-xlookup-kelas-xi/). Now it is time to assemble everything into one genuinely useful project: a **class mastery and attendance dashboard** that updates automatically when the data changes.

This project is designed to be built in **Google Sheets** or **Microsoft Excel**, uses **dummy data** for ten students, and can become a Grade XII Informatics portfolio piece. The focus is not just writing formulas, but **designing the data flow**, **keeping things tidy**, and **thinking about who may see the data**.

![Mastery and attendance dashboard from dummy data: 10 students, 7 mastered (70 percent), 3 not yet mastered, 5 students with good attendance, and a chart of mastery percentages per class X-A 60 percent and X-B 80 percent](/images/artikel/proyek-otomasi-spreadsheet-dashboard-sekolah-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After completing this project, you can:

- Design a sheet structure that separates raw data, reference, processing layer, summary, and presentation.
- Automate derived columns with **IF**, **IFS**, **IFERROR**, and **XLOOKUP**.
- Build summaries with **COUNTIF** and **COUNTIFS**, including handling division by zero.
- Apply **conditional formatting** to highlight rows, scores, and percentages with correct rules.
- Build summary cards and a chart on the **Dashboard** that reference the summary sheet.
- Protect sheets, validate input, document formulas, and safeguard personal data privacy.

## 1. Project overview

A school needs a quick picture: how many students have mastered the material, who has not, and how their attendance looks. Every time a teacher updates a score or an absence count, the dashboard must change accordingly without retyping summary numbers.

**Project requirements:**

- Dummy data for ten students across two classes: X-A (5 students) and X-B (5 students).
- Each student has a **Nilai Akhir** (final score) and an **Alpa** (unexcused absence) count.
- Mastery uses the **KKM 75** threshold: score ≥ 75 → "Tuntas", below → "Belum Tuntas".
- Grades use five levels: 0 E, 60 D, 70 C, 80 B, 90 A.
- Attendance is grouped from the absence count: 0 → "Baik", 1 → "Waspada", 2 or more → "Tindak lanjut".
- The dashboard shows summary cards, mastery percentage per class, and a chart.

**Definition of done:** all derived columns fill automatically, summary numbers match manual counts, colors appear without being reset, and the input sheet is protected.

## 2. Design before formulas

The most common spreadsheet project mistake is not in the formula but in the **structure**. When raw data is mixed with formulas, summaries, and presentation, the project breaks quickly when updated.

### 2.1 Data flow

Design the flow from upstream to downstream:

![Five-stage project flow: Raw Data, Validation and Reference, Processing Layer with IF IFS XLOOKUP IFERROR, Summary with COUNTIF COUNTIFS, and Dashboard with conditional formatting and charts](/images/artikel/proyek-otomasi-spreadsheet-dashboard-sekolah-kelas-xii/alur-dashboard.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

Data flows in one direction: **input → processing → summary → presentation**. The Dashboard does not recalculate from raw data and does not change data; it only displays results.

### 2.2 Five-sheet structure

| Sheet | Content | Filled by | Rule |
|---|---|---|---|
| **Data_Siswa** | NIS, Nama, Kelas | Manual | One row per student; NIS unique |
| **Data_Nilai** | NIS, Nilai Akhir, Alpa (input); Nama, Kelas, Predikat, Status, Kehadiran (formulas) | Manual + formulas | Never type into formula columns |
| **Referensi** | Grade threshold table and KKM cell | Manual | One place to change thresholds |
| **Ringkasan** | Per-class recap: count, mastered, not yet, percentage, good attendance | Formulas | No manually typed numbers |
| **Dashboard** | Summary cards, chart, notes | Formulas + chart | Display only; does not change data |

### 2.3 Clean table principles

- **One header row** in row 1, with no blank rows inside the data.
- **One row per student**; no total rows in the middle of the input table.
- **No merged cells** in the data area—merged cells interfere with formulas and sorting.
- **One column, one data type**: NIS in a consistent text format (`X001`), scores and absences in numeric format.
- **Separate input and formulas**; give input cells and formula cells different background colors.

## 3. Dummy data and the processing layer

All data below is **dummy data**.

### 3.1 The Data_Siswa sheet

| | A (NIS) | B (Nama) | C (Kelas) |
|---|---|---|---|
| **1** | NIS | Nama | Kelas |
| **2** | X001 | Siswa A | X-A |
| **3** | X002 | Siswa B | X-A |
| **4** | X003 | Siswa C | X-A |
| **5** | X004 | Siswa D | X-A |
| **6** | X005 | Siswa E | X-A |
| **7** | X006 | Siswa F | X-B |
| **8** | X007 | Siswa G | X-B |
| **9** | X008 | Siswa H | X-B |
| **10** | X009 | Siswa I | X-B |
| **11** | X010 | Siswa J | X-B |

### 3.2 The Referensi sheet

| | A (Nilai Minimum) | B (Predikat) | C | D |
|---|---|---|---|---|
| **1** | Nilai Minimum | Predikat | | KKM |
| **2** | 0 | E | | 75 |
| **3** | 60 | D | | |
| **4** | 70 | C | | |
| **5** | 80 | B | | |
| **6** | 90 | A | | |

The threshold table in `A2:B6` is sorted ascending so it can be used by XLOOKUP with `match_mode -1`. Cell `D2` stores KKM 75 so the mastery threshold only needs to be changed in one place.

### 3.3 The Data_Nilai sheet: input and formulas

Fill columns **A (NIS)**, **D (Nilai Akhir)**, and **E (Alpa)** manually. Columns **B, C, F, G, H** hold formulas.

| | A (NIS) | B (Nama) | C (Kelas) | D (Nilai Akhir) | E (Alpa) | F (Predikat) | G (Status) | H (Kehadiran) |
|---|---|---|---|---|---|---|---|---|
| **1** | NIS | Nama | Kelas | Nilai Akhir | Alpa | Predikat | Status | Kehadiran |
| **2** | X001 | *formula* | *formula* | 88 | 0 | *formula* | *formula* | *formula* |
| **3** | X002 | *formula* | *formula* | 69 | 1 | *formula* | *formula* | *formula* |
| **4** | X003 | *formula* | *formula* | 93 | 0 | *formula* | *formula* | *formula* |
| **5** | X004 | *formula* | *formula* | 80 | 1 | *formula* | *formula* | *formula* |
| **6** | X005 | *formula* | *formula* | 58 | 2 | *formula* | *formula* | *formula* |
| **7** | X006 | *formula* | *formula* | 76 | 0 | *formula* | *formula* | *formula* |
| **8** | X007 | *formula* | *formula* | 84 | 1 | *formula* | *formula* | *formula* |
| **9** | X008 | *formula* | *formula* | 71 | 0 | *formula* | *formula* | *formula* |
| **10** | X009 | *formula* | *formula* | 90 | 2 | *formula* | *formula* | *formula* |
| **11** | X010 | *formula* | *formula* | 78 | 0 | *formula* | *formula* | *formula* |

Formulas in row 2, then copy down to rows 3–11:

- **B2 — Nama** (XLOOKUP):
  ```text
  =XLOOKUP($A2, Data_Siswa!$A$2:$A$11, Data_Siswa!$B$2:$B$11, "NIS tidak ada")
  ```
- **C2 — Kelas** (XLOOKUP):
  ```text
  =XLOOKUP($A2, Data_Siswa!$A$2:$A$11, Data_Siswa!$C$2:$C$11, "Kelas tidak ada")
  ```
- **F2 — Predikat** (XLOOKUP value range):
  ```text
  =XLOOKUP($D2, Referensi!$A$2:$A$6, Referensi!$B$2:$B$6, "Cek nilai", -1)
  ```
- **G2 — Status** (IF):
  ```text
  =IF($D2>=Referensi!$D$2, "Tuntas", "Belum Tuntas")
  ```
- **H2 — Kehadiran** (IFS):
  ```text
  =IFS($E2=0, "Baik", $E2=1, "Waspada", TRUE, "Tindak lanjut")
  ```

> **Tip:** if formulas feel long, name ranges via **Data > Named ranges** (Google Sheets) or **Formulas > Define Name** (Excel), e.g. `Daftar_NIS` for `Data_Siswa!$A$2:$A$11`. The formula can then be written as `=XLOOKUP($A2, Daftar_NIS, Daftar_Nama, "NIS tidak ada")` and is easier to read.

### 3.4 The Ringkasan sheet: COUNTIF, COUNTIFS, and IFERROR

Lay out the `Ringkasan` sheet like this:

| | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| **1** | Ringkasan Ketuntasan dan Kehadiran | | | | | |
| **2** | Kelas | Jumlah Siswa | Tuntas | Belum Tuntas | Persentase Tuntas | Kehadiran Baik |
| **3** | X-A | *formula* | *formula* | *formula* | *formula* | *formula* |
| **4** | X-B | *formula* | *formula* | *formula* | *formula* | *formula* |
| **5** | Total | *formula* | *formula* | *formula* | *formula* | *formula* |

Formulas for row 3 (class X-A), then copy to row 4 (X-B):

- **B3 — Jumlah Siswa** (COUNTIF):
  ```text
  =COUNTIF(Data_Siswa!$C$2:$C$11, $A3)
  ```
- **C3 — Tuntas** (COUNTIFS):
  ```text
  =COUNTIFS(Data_Nilai!$C$2:$C$11, $A3, Data_Nilai!$G$2:$G$11, "Tuntas")
  ```
- **D3 — Belum Tuntas** (COUNTIFS):
  ```text
  =COUNTIFS(Data_Nilai!$C$2:$C$11, $A3, Data_Nilai!$G$2:$G$11, "Belum Tuntas")
  ```
- **E3 — Persentase Tuntas** (IFERROR):
  ```text
  =IFERROR(C3/B3, 0)
  ```
  Format the cell as a percentage (e.g. 0% or 0.0%).
- **F3 — Kehadiran Baik** (COUNTIFS):
  ```text
  =COUNTIFS(Data_Nilai!$C$2:$C$11, $A3, Data_Nilai!$H$2:$H$11, "Baik")
  ```

Total row formulas (row 5):

- **B5**: `=SUM(B3:B4)`
- **C5**: `=SUM(C3:C4)`
- **D5**: `=SUM(D3:D4)`
- **E5**: `=IFERROR(C5/B5, 0)` — percentage format
- **F5**: `=SUM(F3:F4)`

Add a cross-check cell in **A7** and **B7**:

```text
A7: Uji silang Tuntas + Belum = Total
B7: =C5+D5=B5
```

B7 must be `TRUE`. If it is `FALSE`, some data is not counted—usually an unmatched NIS or an empty status.

**Why does IFERROR matter here?** If the student count is still 0 (for example, the data has not been filled in yet), `C3/B3` produces `#DIV/0!`. IFERROR turns it into 0 so the dashboard stays clean.

## 4. Conditional formatting for the dashboard

### 4.1 Highlight "Belum Tuntas" rows

On the `Data_Nilai` sheet, select range **A2:H11**, then create a custom formula rule:

```text
=$G2="Belum Tuntas"
```

- In **Google Sheets**: **Format > Conditional formatting > Custom formula is**.
- In **Excel**: **Home > Conditional Formatting > New Rule > Use a formula to determine which cells to format**.

Column `$G` is locked so the color always checks the Status column, while row number `2` stays relative so each row is checked on its own. As a result, the entire row of a student who has not mastered the material is highlighted—not just one cell.

> **Google Sheets note:** custom formula conditional formatting can only reference the same sheet. That is why this rule is placed on `Data_Nilai`, not on `Dashboard`. To reference another sheet, use `INDIRECT`.

### 4.2 Color scale on Nilai Akhir

Select **D2:D11** on `Data_Nilai`, then apply a **Color scale**: minimum red, optional yellow midpoint, maximum green. A color scale helps you see the score distribution at a glance, but keep the Predikat and Status columns as text markers.

### 4.3 Color on percentages in Ringkasan

On `Ringkasan`, select **E3:E5**, then create two custom formula rules:

```text
=$E3<0.75    → light red background
=$E3>=0.75   → light green background
```

Because percentage values are stored as fractions (60% = 0.6), the threshold is written `0.75`. This rule makes any class below 75% mastery immediately visible.

### 4.4 Rule precedence and Stop If True

- In **Google Sheets**, rules on the same range are evaluated in order from the top; the first rule that is TRUE determines the format.
- In **Excel**, the higher rule wins when rules conflict, and **Stop If True** stops evaluating rules below it. This option is not available for data bars, color scales, and icon sets.
- Conditional formatting overrides manual formatting on the same cell.
- If a rule formula produces an error, the format is not applied—in Excel, wrap it with `IFERROR` or test with `IS`.

### 4.5 Conditional formatting pitfalls

| Pitfall | Consequence | Solution |
|---|---|---|
| Rule range starts at the wrong row | Rows shift | Range `A2:H11` uses a formula referencing row 2 |
| Forgetting `$` on the reference column | Color checks the wrong column | Lock the column (`$G`), keep the row relative |
| Setting a cross-sheet rule in Google Sheets | Rule does not work | Put it on the same sheet or use `INDIRECT` |
| Rules overlap without clear order | Colors do not match expectations | Simplify rules; check the order in the rule panel / Manage Rules |
| Color is the only signal | Not accessible | Provide Status/Predikat columns with explicit text |
| Too many colors | Dashboard looks cluttered and is hard to read | Limit: red for not yet mastered, green for good |

## 5. Dashboard: summary cards and chart

The `Dashboard` sheet only displays; all its numbers reference `Ringkasan`.

### 5.1 Summary cards

Create a simple card table, then apply bold and different backgrounds:

| | A | B |
|---|---|---|
| **1** | Dashboard Ketuntasan & Kehadiran | |
| **2** | Data dummy · diperbarui otomatis dari sheet Ringkasan | |
| **4** | Total Siswa | `=Ringkasan!B5` |
| **5** | Tuntas | `=Ringkasan!C5` |
| **6** | Belum Tuntas | `=Ringkasan!D5` |
| **7** | Persentase Tuntas | `=Ringkasan!E5` |
| **8** | Kehadiran Baik | `=Ringkasan!F5` |

Format cell **B7** as a percentage. Do not type numbers in column B; they are all reference formulas.

### 5.2 Chart per class

1. Select `Ringkasan!A2:A5` (Kelas) while holding Ctrl, then select `Ringkasan!C2:D5` (Tuntas and Belum Tuntas).
2. Choose **Insert > Chart** (Google Sheets) or **Insert > Chart** (Excel).
3. Pick a stacked or clustered **column chart**, then title it "Tuntas vs Belum Tuntas per Kelas".
4. Because the chart is linked to `Ringkasan`, the graph changes when the data is updated.

### 5.3 Change test

Change Siswa B's score (row 3 of `Data_Nilai`) from 69 to 78. The status changes from "Belum Tuntas" to "Tuntas", the grade from D to C, the row highlight disappears, the X-A summary rises from 60% to 80%, and the chart follows. When you are done testing, restore the data.

## 6. Governance: validation, protection, documentation

### 6.1 Data validation

Restrict input so dirty data does not get in:

- **Nilai Akhir**: a number between 0 and 100.
- **Alpa**: a whole number ≥ 0.
- **Kelas** in `Data_Siswa`: a choice list of `X-A`, `X-B`.

In Google Sheets use **Data > Data validation**; in Excel use **Data > Data Validation**.

### 6.2 Sheet and range protection

- **Google Sheets**: **Data > Protect sheets and ranges**. Protect the `Ringkasan`, `Referensi`, and `Dashboard` sheets, plus the formula columns in `Data_Nilai`; allow editing only on input cells.
- **Excel**: **Review > Protect Sheet** (or **Allow Edit Ranges** for specific input areas). Configure options so users can still select cells but cannot change formulas.

> **Important:** sheet protection is not an absolute security guarantee—file owners can still unprotect it. Protect data primarily through the right **sharing permissions**.

### 6.3 Sharing permissions

- Share only with teachers or authorized parties, using the **Viewer** or **Commenter** role when they do not need to edit.
- Do not enable "anyone with the link" access for real grade data.
- For a public portfolio, use **dummy data** like this project.

### 6.4 Formula documentation

Create a `Catatan` sheet listing: key formulas, their purpose, who may change them, and the last update date. Short documentation like this is very helpful when the file is handed over to another committee member or teacher.

## 7. Privacy and data ethics

- Use **dummy data** for learning, showcasing a portfolio, and uploading screenshots. Never publish real students' names, NIS, scores, or absence counts.
- UU No. 27 Tahun 2022 on Personal Data Protection affirms that personal data must be protected. At school, follow your teacher's and admin's policies as well.
- Apply **data minimization**: the dashboard only shows aggregates (counts, percentages) and only the columns needed.
- Limit access: share only with authorized parties, with no public link.
- A dashboard is a decision aid, not a verdict. Students marked "Belum Tuntas" or "Tindak lanjut" need follow-up support, not a permanent label.

## 8. Expected results and cross-checks

After all formulas are copied, `Data_Nilai` should look like this:

| NIS | Nama | Kelas | Nilai Akhir | Alpa | Predikat | Status | Kehadiran |
|---|---|---|---|---|---|---|---|
| X001 | Siswa A | X-A | 88 | 0 | B | Tuntas | Baik |
| X002 | Siswa B | X-A | 69 | 1 | D | Belum Tuntas | Waspada |
| X003 | Siswa C | X-A | 93 | 0 | A | Tuntas | Baik |
| X004 | Siswa D | X-A | 80 | 1 | B | Tuntas | Waspada |
| X005 | Siswa E | X-A | 58 | 2 | E | Belum Tuntas | Tindak lanjut |
| X006 | Siswa F | X-B | 76 | 0 | C | Tuntas | Baik |
| X007 | Siswa G | X-B | 84 | 1 | B | Tuntas | Waspada |
| X008 | Siswa H | X-B | 71 | 0 | C | Belum Tuntas | Baik |
| X009 | Siswa I | X-B | 90 | 2 | A | Tuntas | Tindak lanjut |
| X010 | Siswa J | X-B | 78 | 0 | C | Tuntas | Baik |

`Ringkasan` should produce:

| Kelas | Jumlah Siswa | Tuntas | Belum Tuntas | Persentase Tuntas | Kehadiran Baik |
|---|---|---|---|---|---|
| X-A | 5 | 3 | 2 | 60% | 2 |
| X-B | 5 | 4 | 1 | 80% | 3 |
| Total | 10 | 7 | 3 | 70% | 5 |

These are the numbers shown on the dashboard cards and chart: **10 students, 7 mastered (70%), 3 not yet mastered, 5 with good attendance**. If any number differs, trace it in order: check that the NIS in `Data_Nilai` exists in `Data_Siswa`, check that the Status column contains exactly "Tuntas"/"Belum Tuntas", then check the COUNTIFS ranges.

## 9. Project pitfalls

| Pitfall | Symptom | Solution |
|---|---|---|
| Raw data mixed with formulas | Hard to update, formulas overwritten | Separate input, processing, summary, and presentation sheets |
| Thresholds written in many places | Inconsistent changes | Store KKM and thresholds in `Referensi` |
| COUNTIFS ranges not locked with `$` | Summary wrong when copied | Lock ranges with `$` |
| NIS mismatch (text vs number, spaces) | Nama shows "NIS tidak ada", counts are short | Match formats, clean with `TRIM` |
| Percentage error when data is empty | `#DIV/0!` on the dashboard | Wrap with `IFERROR(..., 0)` |
| Total row included in the range | Numbers doubled | End data ranges at the last data row (11) |
| Formula sheets unprotected | Formulas deleted by accident | Protect sheets/ranges, allow only input areas |
| Real data used for a portfolio | Privacy violation | Use dummy data; anonymize |

## 10. Project checklist

- [ ] Five sheets are in place: `Data_Siswa`, `Data_Nilai`, `Referensi`, `Ringkasan`, `Dashboard`.
- [ ] Tables are clean: one header row, one row per student, no merged cells.
- [ ] Nama, Kelas, Predikat, Status, and Kehadiran columns are all formula-driven.
- [ ] KKM and grade thresholds live in `Referensi`, not scattered around.
- [ ] Summary uses COUNTIF/COUNTIFS and IFERROR for percentages.
- [ ] The cross-check `Tuntas + Belum = Total` returns `TRUE`.
- [ ] Conditional formatting highlights "Belum Tuntas" rows, scores, and percentages correctly.
- [ ] Dashboard uses reference cards and a chart from `Ringkasan`.
- [ ] Data validation and sheet protection are active.
- [ ] All data is dummy data; sharing permissions are set.

## 11. Extensions and exercises

1. **Add a class**: add five dummy students for class X-C, then check whether copying the Ringkasan formulas to a new row is enough and whether the total updates automatically.
2. **Change the KKM**: change `Referensi!D2` from 75 to 70. Observe which students' statuses change and how the percentages follow.
3. **Show a follow-up list**: create a filter view on `Data_Nilai` for Status "Belum Tuntas", then copy the view to the Dashboard area.
4. **Threshold-colored card**: apply conditional formatting to the Persentase Tuntas card on the Dashboard (`< 75%` red, `≥ 75%` green).
5. **Documentation**: complete the `Catatan` sheet with the formula list, owner, and update date.
6. **Move on to visualization**: once the spreadsheet dashboard is done, connect the data to Looker Studio as in the [school dashboard practice with Looker Studio and Google Sheets](/en/artikel/2026/12/big-data-visualisasi-data-looker-studio-google-sheets/).


## Supporting video

[🚀 Mau belajar bikin dashboard profesional di Google Sheets? Lihat caranya di video ini!](https://www.youtube.com/watch?v=B5r1NOlIb5U)

*Access note: An example video on building a dashboard in Google Sheets (relevant to this dashboard project concept). Adapt the data structure/rubric to your class needs. The video is in Indonesian but the concept matches. Video checked 2026-12-29, playable via the YouTube player (`youtube-nocookie` privacy domain). Title/channel may change.*

## Summary

A dashboard project turns separate formulas into one small, complete system. The key is **separating the layers**: `Data_Siswa` and the input in `Data_Nilai` as raw data; `Referensi` as the threshold source; derived columns using **IF**, **IFS**, **XLOOKUP**, and **IFERROR**; `Ringkasan` using **COUNTIF** and **COUNTIFS**; then **conditional formatting** and charts on the `Dashboard` make the results easy to read. Once it works, protect the sheets, validate input, document formulas, and most importantly—**protect personal data** by using dummy data and setting sharing permissions.
