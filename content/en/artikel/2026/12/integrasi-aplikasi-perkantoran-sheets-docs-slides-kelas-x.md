---
title: "Office Application Integration: From Sheets Data to Reports in Docs and Slides (Grade X)"
date: 2026-12-25
publishedAt: "2026-12-25T04:05:04Z"
description: "A practical guide for Grade X Informatics (TIK): clean up data in Google Sheets, link it to reports in Google Docs and presentations in Google Slides, then refresh linked objects when data changes. Includes steps, a dummy-data case study, and common pitfalls."
kelas: "X"
elemen: "TIK"
topik: ["aplikasi-perkantoran", "integrasi-aplikasi", "google-workspace"]
tags: ["informatika-sma", "kelas-x", "tik", "aplikasi-perkantoran", "google-sheets", "google-docs", "google-slides"]
sumber:
  - nama: "Kemendikdasmen - Kurikulum Informatika SMA Kelas X"
    url: "https://kurikulum.kemdikdasmen.go.id/informatika-x"
    catatan: "official reference for the TIK element; site was unreachable during drafting (2026-12-25), verify the official learning outcomes in the latest curriculum document"
  - nama: "Google Docs Editors Help - Link a chart, table, or slides to Google Docs or Slides"
    url: "https://support.google.com/docs/answer/7009814"
    catatan: "steps to link, update, and unlink objects; 400-cell limit for linked tables; note on overwriting edits; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - Add & edit a chart or graph"
    url: "https://support.google.com/docs/answer/63824"
    catatan: "creating and editing charts in Google Sheets; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - Name a range of cells"
    url: "https://support.google.com/docs/answer/63175"
    catatan: "named ranges and naming rules; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - Protect, hide & edit sheets"
    url: "https://support.google.com/docs/answer/1705254"
    catatan: "protecting sheets/ranges and warning on edits; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - Google Sheets function list"
    url: "https://support.google.com/docs/table/25273"
    catatan: "official Google Sheets function list; accessed 2026-12-25"
  - nama: "Google Workspace Learning Center - Tips to analyze data"
    url: "https://support.google.com/a/users/answer/9283139"
    catatan: "chart workflow from Sheets to Docs/Slides and linking to cell ranges; accessed 2026-12-25"
  - nama: "BPK JDIH - UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "legal basis for personal data protection in Indonesia; accessed 2026-12-25"
image: "/images/artikel/integrasi-aplikasi-perkantoran-sheets-docs-slides-kelas-x/cover.svg"
draft: false
lang: en
---

Picture this: your class has just finished Digital Literacy Week. The committee has already tallied scores and attendance in Google Sheets. Now you are asked to write a report in Google Docs and build a presentation in Google Slides. The old way: copy the table, paste it into Docs, then build a new chart in Slides. Three days later someone notices one score was entered wrong. You have to redo everything in two different files—and risk leaving some numbers behind.

Office application integration breaks that cycle. The data stays in one source (Google Sheets), while Google Docs and Google Slides display **linked objects** that can be refreshed with one click. This article walks Grade X students through the workflow, complete with dummy-data examples and the pitfalls that come up most often.

![Integration workflow diagram: Google Sheets as the data source linked to Google Docs for reports and Google Slides for presentations, with an Update all button in the center](/images/artikel/integrasi-aplikasi-perkantoran-sheets-docs-slides-kelas-x/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After reading and trying this article, you can:

- Explain the concept of office application integration and its benefits compared with manual copy-paste.
- Clean up a data table in Google Sheets: headers, named ranges, simple functions, and charts.
- Link Sheets tables and charts to Google Docs and Google Slides.
- Refresh linked objects with **Update** / **Update all** and break the link with **Unlink**.
- Practice data ethics and privacy using dummy or aggregated data.

## 1. Why does data need to be "linked"?

Copy-paste feels fast for one-off work. The trouble starts when data changes repeatedly—when the committee revises a score, adds a participant, or fixes a typo. Every destination file has to be fixed by hand, and nothing guarantees the numbers stay the same.

| Aspect | Plain copy-paste | Linked objects |
|---|---|---|
| Source of change | Re-edit every file | Just edit in Google Sheets |
| Risk | Numbers differ between files | All files use the same source |
| Refreshing | Manual, one by one | **Update** or **Update all** |
| Best for | Final documents sent once | Reports and presentations that change often |

> **Core idea:** one data source, many views. Make the change once at the source, then refresh the linked objects.

## 2. The big picture: one source, two outputs

In this workflow, the three apps have different roles:

- **Google Sheets** = the data and chart source. This is where numbers are processed and cleaned up.
- **Google Docs** = the written report. Tables and charts from Sheets are pasted as linked objects.
- **Google Slides** = the presentation. Linked charts and tables appear on slides and update along with the source.

![Four steps of office application integration: clean up data in Sheets, create formulas and charts, link to Docs/Slides, then Update all](/images/artikel/integrasi-aplikasi-perkantoran-sheets-docs-slides-kelas-x/alur-integrasi.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

Three principles to hold on to:

1. **Edit at the source.** Always fix numbers in Google Sheets, not in Docs or Slides.
2. **Name your ranges.** Named ranges make formulas and tables easier to read.
3. **Click Update before sending.** Make sure the report and presentation use the latest data.

## 3. Step 1 — Clean up data in Google Sheets

### 3.1 One table, one header

Clean data is a prerequisite for smooth integration. Rules of thumb:

- One table per tab; the first row holds the **headers** (column names).
- Avoid merged cells and "Total" rows in the middle of the data.
- Use **long format**: one row = one student, one column = one variable.
- For practice and publishing, use **dummy data** (pseudonyms and made-up numbers).

The dummy data used in this article:

| Nama | Kelompok | Tugas 1 | Tugas 2 | Tugas 3 | Rata-rata |
|---|---|---|---|---|---|
| Siswa A | A | 78 | 82 | 80 | 80 |
| Siswa B | A | 76 | 84 | 80 | 80 |
| Siswa C | A | 82 | 78 | 80 | 80 |
| Siswa D | B | 90 | 88 | 92 | 90 |
| Siswa E | B | 88 | 90 | 92 | 90 |
| Siswa F | B | 92 | 92 | 86 | 90 |

The **Rata-rata** column is calculated with `=AVERAGE(C2:E2)` in cell F2, then the formula is dragged down to F7.

### 3.2 Name your ranges (named range)

Instead of typing `A1:F7` in many formulas, give the range a clear name:

1. Select the cell range, for example `A1:F7`.
2. Open **Data > Named ranges**.
3. Type a name, for example `Data_Nilai`, then click **Done**.

A range name may only contain letters, numbers, and underscores; it cannot start with a number or the words `true`/`false`, cannot contain spaces or punctuation, and must be 1–250 characters long. Avoid names that look like cell addresses such as `A1B2`.

### 3.3 Simple functions for summarizing

The following functions are enough to build a report summary from the data above:

| Need | Function | Example | Result |
|---|---|---|---|
| Sum a column | `SUM` | `=SUM(C2:C7)` | 506 |
| Average a column | `AVERAGE` | `=AVERAGE(C2:C7)` | 84.33 |
| Count group members | `COUNTIF` | `=COUNTIF(B2:B7,"A")` | 3 |
| Sum with a condition | `SUMIF` | `=SUMIF(B2:B7,"A",C2:C7)` | 236 |
| Average with a condition | `AVERAGEIF` | `=AVERAGEIF(B2:B7,"A",F2:F7)` | 80 |
| Automatic summary table | `QUERY` | `=QUERY(A1:F7,"select B, avg(F) group by B label avg(F) 'Rata-rata'",1)` | A: 80; B: 90 |

> **Argument separators** in Google Sheets follow the spreadsheet locale: they can be commas (`,`) or semicolons (`;`). If a formula errors, check the separator and the quotation marks.

### 3.4 Create a chart in Google Sheets

For integration, charts should be created in **Sheets**, not in Docs or Slides. For example:

1. Build a summary table on the `Rekap` tab with `QUERY` or `AVERAGEIF` (for example, Group and Average columns).
2. Select that summary table, then choose **Insert > Chart**.
3. Pick a chart type, for example **Column chart** to compare the two groups.
4. Give the chart a clear title and axis labels.

This is the chart you will later link into Docs and Slides. Keep in mind: **Insert > Chart** in Docs/Slides immediately creates a new spreadsheet for the chart data; if the data already lives in Sheets, use **Insert > Chart > From Sheets**.

### 3.5 Lock formulas (optional)

If the spreadsheet is shared with your group mates, protect formula areas so they are not changed by accident:

- Open **Data > Protect sheets and ranges**.
- Choose **Range** (for example the Rata-rata column) or **Sheet**.
- Choose **Show a warning when editing this range** or restrict who can edit.

## 4. Step 2 — Link data to Google Docs

Use a computer/laptop with a desktop browser so all linking options are available.

### 4.1 Chart from Sheets

1. Open a document in **Google Docs**.
2. Click **Insert > Chart > From Sheets**.
3. Pick the spreadsheet, click **Select**, then pick the chart you want.
4. Make sure **Link to spreadsheet** is checked, then click **Import**.

### 4.2 Table from Sheets

1. In **Google Sheets**, select the cell range you want to show, for example `Data_Nilai`.
2. Click **Edit > Copy**.
3. In **Google Docs**, click where you want it, then **Edit > Paste**.
4. Choose **Link to spreadsheet**, then click **Paste**. The **Paste unlinked** option is only for a static copy.

> **400-cell limit:** tables with more than 400 cells will be pasted without a link, and a linked table cannot be expanded beyond 400 cells. For large tables, summarize them in Sheets first (for example with `QUERY`) or split them into several tables.

### 4.3 Refresh and unlink

- **Single object:** click the object, then click **Update** in its top-right corner.
- **Many objects:** choose **Tools > Linked objects**, then click **Update all** at the bottom of the sidebar (or **Update** on a specific object).
- **Unlink:** select the object, click **Link options**, then **Unlink**.

> **Careful:** when an object is updated, changes in the source file in Sheets **overwrite** any edits you made to the linked object in Docs. Conversely, edits in Docs are **not** sent back to Sheets. So edit numbers at the source, not in the report.

### 4.4 Access note

> Anyone with access to the document or presentation can view all linked objects, even if they do not have access to the source spreadsheet. Do not link personal data into files shared widely.

## 5. Step 3 — Link to Google Slides

The steps are almost the same as in Docs:

### 5.1 Chart

1. Open a presentation in **Google Slides**.
2. Click **Insert > Chart > From Sheets**.
3. Pick the spreadsheet and chart, make sure **Link to spreadsheet** is checked, then **Import**.

### 5.2 Table

1. In **Google Sheets**, select the cell range and press **Edit > Copy**.
2. In **Google Slides**, click **Edit > Paste**.
3. Choose **Link to spreadsheet**, then click **Paste**.

### 5.3 Refresh and share objects

- Refresh with the **Update** button at the top-right of the object, or **Tools > Linked objects > Update all**.
- One linked object can be used in many documents or presentations. If the same chart appears on several slides, just update it once at the source and run **Update all**.

### 5.4 Slide design tips

- One main chart per slide, with a slide title that states the takeaway directly.
- Do not link tables larger than 400 cells into a slide; show a summary table and a chart.
- Run **Update** before the presentation begins.

## 6. Case study: a class event report from dummy data

Suppose Grade X is reporting on **Digital Literacy Week**. All the data below is dummy.

1. **Sheets:** create the spreadsheet `Laporan-Kegiatan-Kelas-X` with a `Data` tab holding the dummy table above (`A1:F7`). Add a `Rekap` tab with `=QUERY(Data!A1:F7,"select B, avg(F) group by B label avg(F) 'Rata-rata'",1)`.
2. **Chart:** select the summary table in `Rekap`, choose **Insert > Chart > Column chart**, and title it "Rata-rata Nilai per Kelompok".
3. **Docs:** create `Laporan-Kegiatan-Kelas-X`. Write the title, background, and objectives. Link the chart with **Insert > Chart > From Sheets**, then link the `Data!A1:F7` table (42 cells) with **Copy > Paste > Link to spreadsheet**. Write two paragraphs of analysis and a conclusion.
4. **Slides:** create `Presentasi-Kegiatan-Kelas-X`. Slide 1 title, slide 2 objectives, slide 3 the linked `Rekap!A1:B3` summary table (6 cells), slide 4 the linked chart, slide 5 conclusion.
5. **Test the update:** change Siswa A's Tugas 1 from 78 to 88 on the `Data` tab. In Docs click **Update**; in Slides open **Tools > Linked objects > Update all**. Check whether the averages, tables, and chart change too.

## 7. Common pitfalls & tips

| Pitfall | Consequence | Fix |
|---|---|---|
| Editing numbers in a Docs/Slides table | Changes are overwritten on Update and never reach Sheets | Edit in Sheets, then click Update |
| Table larger than 400 cells | Pasted without a link | Summarize with `QUERY` or split the table |
| Sharing a file with sensitive data | Recipients can view linked objects even without access to Sheets | Use dummy/aggregated data and set sharing permissions |
| Forgetting to click Update before sending | The report still uses old numbers | Check the Update button or **Tools > Linked objects** |
| Changing formatting in Docs/Slides | Lost on Update | Format at the source, or Unlink once final |
| Formula errors after copy-paste | Argument separator does not match the locale | Adjust commas/semicolons |
| Deleting source rows/columns | Linked ranges can shift | Recheck the table after Update; keep the range structure intact |

## 8. Ethics & data privacy

- Use **dummy data** (pseudonyms, made-up numbers) or **aggregated data** without identities for practice and publishing.
- Do not link a spreadsheet containing names, NISN, real grades, or other personal data into reports/presentations shared widely. Remember, linked objects can be seen by anyone with access to the destination file.
- Apply the minimization principle: show only the data the report truly needs.
- Law No. 27 of 2022 on Personal Data Protection affirms that personal data must be protected. At school, also follow your teacher's and the admin's policies.
- Set file sharing permissions and protect formula ranges so they are not changed by accident.

## 9. Practical checklist

- [ ] One data source in Sheets with a single header row.
- [ ] Clear range names (for example `Data_Nilai`).
- [ ] Summary formulas and charts created in Sheets.
- [ ] Tables/charts linked with the **Link to spreadsheet** option.
- [ ] Linked tables do not exceed 400 cells.
- [ ] **Update** or **Update all** run before sending the report/presentation.
- [ ] Linked data is dummy/aggregated data, not students' personal data.
- [ ] **Unlink** done before turning the file into a final version, if needed.

## 10. Exercises

1. Create a spreadsheet with 6 rows of dummy data like the example; give `A1:F7` the named range `Data_Nilai`.
2. Compute the average per group with `AVERAGEIF` or `QUERY`; compare the results.
3. Create a bar chart "Rata-rata Nilai per Kelompok" in Sheets.
4. Create a one-page Google Docs report: link the `Data_Nilai` table and the chart, then write two paragraphs of analysis.
5. Create a 4-slide Google Slides deck: title, linked summary table, linked chart, and conclusion.
6. Change one score in Sheets, then run **Update** in Docs and **Update all** in Slides. Note what changed, and write down when an object should be Unlinked.


## Supporting video

[Link Google Sheets to Google Slides](https://www.youtube.com/watch?v=-BqYgo4MNmA)

*Access note: An example video showing how to link Google Sheets data/charts to Google Slides (relevant to the cross-app integration concept). The video is in English. Video checked 2026-12-29, playable via the YouTube player (`youtube-nocookie` privacy domain). Title/channel may change.*

## Check your result

- [ ] I can move data/charts between apps correctly.
- [ ] Formatting did not break after moving.
- [ ] I know when to use Docs/Sheets/Slides for different tasks.

## Summary

Office application integration is not a complicated feature. The key is **one data source in Google Sheets**, then **linked objects** in Google Docs and Google Slides. Clean up the table, name your ranges, create charts at the source, link with **Link to spreadsheet**, and get into the habit of clicking **Update** or **Update all** before sending. Remember the 400-cell limit for linked tables as well as access and data privacy rules. With this workflow, reports and presentations always use the same numbers—without repeated copy-paste.
