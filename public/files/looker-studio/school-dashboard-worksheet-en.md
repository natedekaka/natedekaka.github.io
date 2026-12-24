# Worksheet: School Grade Dashboard with Google Sheets & Data Studio

**Subject:** Informatics · **Grade:** 12 (XII) · **Element:** Data Analysis (AD)
**Time:** 2–3 lesson hours (90–135 minutes) · **Format:** individual or groups of 2–3
**Name:** ______________________________  **Class:** __________  **Group:** __________

> **Data rule:** every dataset in this worksheet is **dummy/fictional data**. Never replace the dummy data with real students' names, national student IDs, grades, or attendance. For classroom practice, use aggregated or anonymized data and follow personal data protection rules.

## Objectives

By the end of this worksheet, you should be able to:

1. Prepare a clean table in Google Sheets for visualization.
2. Connect Google Sheets as a *data source* in Data Studio (formerly Looker Studio).
3. Build an interactive dashboard with scorecards, charts, a table, and filter controls.
4. Create *calculated fields* to compute completion status and completion percentage.
5. Test the dashboard with filters, read the findings, and write data-based recommendations.
6. Explain the limits of the data and when a big-data tool such as BigQuery is needed.

## Files you need

Download these two files from the article (folder `/files/looker-studio/`):

- `data-nilai-sma-dummy.csv` — 960 grade rows (80 students × 3 subjects × 4 assessments).
- `data-kehadiran-sma-dummy.csv` — 80 attendance rows (one row per student).

Open [sheets.google.com](https://sheets.google.com), create a new spreadsheet, and import both CSV files as two separate tabs: `nilai` and `kehadiran`. Make sure the first row becomes the header.

### Data dictionary for `nilai`

| Column | Content | Example | Type |
|---|---|---|---|
| `tanggal` | Assessment date (format as Date in Sheets) | 2026-08-21 | Date |
| `bulan` | Assessment month | 2026-08 | Text |
| `kelas` | Class code | XII-3 | Text |
| `mapel` | Subject | Matematika | Text |
| `asesmen` | Assessment name | Sumatif Tengah | Text |
| `siswa_id` | Anonymous student code (not a name or national ID) | S042 | Text |
| `nilai` | Score, 0–100 | 81 | Number |

### Data dictionary for `kehadiran`

| Column | Content | Example | Type |
|---|---|---|---|
| `siswa_id` | Anonymous student code; same as in the `nilai` tab | S042 | Text |
| `kelas` | Class code | XII-3 | Text |
| `kehadiran_persen` | Attendance percentage, 0–100 | 87 | Number |

**Data facts:** 4 classes (XII-1 to XII-4) × 20 students = 80 students. Each student has 3 subjects × 4 assessments = 12 grades. Total 80 × 12 = 960 grade rows. The assessments took place on 21 August, 18 September, 16 October, and 20 November 2026. Subject names stay in Indonesian so your formulas and charts match the article and video.

---

## Activity 1 — Exploring data in Google Sheets (±25 minutes)

In a new tab named `rekap`, build the table below and write the matching formula. Formula examples use commas and the `nilai` tab with data in `A1:G961`. If your spreadsheet locale uses semicolons (`;`) or decimal commas, adjust the formula syntax.

| No | What to find | Formula hint | Your result |
|---|---|---|---|
| 1 | Number of grade rows | `=COUNT(nilai!G2:G961)` | |
| 2 | Average of all scores | `=AVERAGE(nilai!G2:G961)` | |
| 3 | Number of scores ≥ 75 | `=COUNTIF(nilai!G2:G961, ">=75")` | |
| 4 | Proportion of scores ≥ 75 | `=COUNTIF(nilai!G2:G961, ">=75") / COUNT(nilai!G2:G961)` (format as percent) | |
| 5 | Average Mathematics score | `=AVERAGEIF(nilai!D2:D961, "Matematika", nilai!G2:G961)` | |
| 6 | Average Final Summative score | `=AVERAGEIF(nilai!E2:E961, "Sumatif Akhir", nilai!G2:G961)` | |
| 7 | Average per subject (challenge) | `=QUERY(nilai!A1:G961, "select D, avg(G) group by D order by avg(G) desc label avg(G) 'Rata-rata'", 1)` | |

Write the subjects from highest to lowest average according to the QUERY formula: ________________________________

**Questions:**

1. Why are there 960 rows instead of 80?
2. How is the result of number 4 different from "the percentage of students whose own average is ≥ 75"? (You may test this in a helper tab.)

---

## Activity 2 — Creating a data source in Data Studio (±15 minutes)

Open [datastudio.google.com](https://datastudio.google.com) with your school or personal Google account, then follow these steps.

1. Click **Create** → **Data source**.
2. Choose the **Google Sheets** connector.
3. Select your spreadsheet and the **`nilai`** worksheet/tab (one data source only connects to one tab).
4. Check **Use first row as headers**. Leave **Optional Range** empty if the tab contains only one table.
5. Click **CONNECT**, then inspect the *fields* panel. Record what you observe:

| Field | Detected type | Default aggregation | Your notes |
|---|---|---|---|
| `tanggal` | | | |
| `bulan` | | | |
| `kelas` | | | |
| `mapel` | | | |
| `asesmen` | | | |
| `siswa_id` | | | |
| `nilai` | | | |

6. Check these settings and record their values:
   - **Data credentials:** ______________________
   - **Data freshness:** ______________________ (Google Sheets default: 15 minutes; other options are 1, 4, or 12 hours)
7. Click **CREATE REPORT** (or **ADD TO REPORT** if a report already exists).

**Question:** What must you do if you add a new column in Google Sheets after the data source has been created? Why?

---

## Activity 3 — Building the dashboard report (±40 minutes)

Design a single report page titled **"Dashboard Nilai Kelas XII — data dummy"** with at least these components.

| Component | Chart type | Dimension | Metric | Important setting |
|---|---|---|---|---|
| Average score | Scorecard | — | Average of `nilai` | Format with 1 decimal |
| Share of passing scores | Scorecard | — | Calculated field `Persentase Tuntas` (Activity 4) | Percent format, 1 decimal |
| Number of students | Scorecard | — | `COUNT_DISTINCT(siswa_id)` | Should show 80 |
| Number of grade rows | Scorecard | — | Record Count | Should show 960 |
| Average per subject | Bar chart | `mapel` | Average of `nilai` | Sort descending |
| Average trend | Line chart | `tanggal` | Average of `nilai` | Use `tanggal` for the time axis, not assessment names |
| Summary per class | Table | `kelas` | Average of `nilai`, `Persentase Tuntas` | 4 rows only |
| Subject filter | Drop-down control | Control field: `mapel` | — | Test every option |
| Class filter | Drop-down control (optional) | Control field: `kelas` | — | Test every option |

**Tips:**

- In the *Properties* panel, set the **Dimension** (category/time) and the **Metric** (the number being calculated, e.g. average, count, percentage).
- Data Studio allows at most **50 charts per page**. Do not pile up every number; choose the ones that answer your question.
- Give every chart a meaningful title (not "Chart 1").

**Record your final settings:**

- Dimension of the trend chart: ____________________
- Metric of the trend chart: ____________________
- Default aggregation of `nilai`: ____________________
- Is `siswa_id` suitable as a metric? Why or why not? ____________________

---

## Activity 4 — Calculated fields (±15 minutes)

In the data source (**Resource → Manage added data sources → Edit**), add these two calculated fields.

1. **Status Tuntas** (text/dimension type):

   ```
   CASE WHEN nilai >= 75 THEN "Tuntas" ELSE "Belum tuntas" END
   ```

2. **Persentase Tuntas** (number/metric type, percent format with 1 decimal):

   ```
   SUM(CASE WHEN nilai >= 75 THEN 1 ELSE 0 END) / COUNT(nilai)
   ```

Add **Persentase Tuntas** to the scorecard and the table. If your account rejects the formula, use `Status Tuntas` as a dimension and compute the proportion with a table/pivot instead; note any difference in the result.

**Test:** with the "Semua mapel" filter, does the scorecard show **66.9%** (displayed as 66,9% in Indonesian locale)? If not, check the rounding, filters, and the field you used.

**Question:** Why can't a calculated field created in the data source be used directly on *blended* data? What is the workaround?

---

## Activity 5 — Testing filters and recording observations (±20 minutes)

Select each option in the subject filter. Each time the filter changes, record the scorecard and chart values. Round averages to 1 decimal.

| Subject filter | Average | % passing scores | Number of rows | XII-3 average | Class with highest average |
|---|---|---|---|---|---|
| Semua mapel (all subjects) | | | | | |
| Matematika | | | | | |
| Informatika | | | | | |
| Bahasa Indonesia | | | | | |

**Observation questions:**

1. When you choose "Matematika", the row count changes from 960 to what number? Why exactly that number?
2. Which class needs the most support in Mathematics? Give two supporting numbers from the dashboard.
3. Does choosing a filter change the contents of Google Sheets? Explain what actually changes.
4. Compare the "Formatif 1" and "Sumatif Akhir" averages. What is the difference? Does that automatically prove students became smarter? Explain.

---

## Activity 6 — From data to decisions (±20 minutes)

Based on your dashboard, write:

- **3 findings** (use numbers, not opinions):
- **2 recommendations** (for teachers, homeroom teachers, or the school):
- **1 data limitation** (what cannot be concluded from this data):

| Finding (number + meaning) | Recommendation | Reason |
|---|---|---|
| 1. | | |
| 2. | | |
| 3. | | |

**Ethics questions:**

1. Which personal data must **not** be put into this practice sheet or dashboard?
2. If the dashboard contained real data, who should be allowed to see it? What is the risk of sharing the link publicly?
3. A dashboard shows that high attendance correlates with high scores. Does attendance necessarily cause higher scores? Name other factors that might be involved.

### Optional extension

In a `bantu` tab, list the 80 unique `siswa_id` values with each student's average score (use `AVERAGEIF`), then join them with the attendance data. Compute the correlation between each student's average score and attendance percentage using `=CORREL(...)`. Compare it with the correlation computed from the 960 raw grade rows. Discuss why the two can differ and why correlation is not proof of causation.

---

## Short assessment rubric

| Criterion | Indicator | Score 1–4 |
|---|---|---|
| Numerical accuracy | Scorecards and charts match the dummy data (reasonably rounded); no made-up numbers. | |
| Complete components | At least 4 scorecards, 1 bar chart, 1 line chart, 1 table, 2 working filter controls. | |
| Interactivity & design | Filters update the whole page; clear titles; tidy layout; no chart overload. | |
| Interpretation & ethics | Number-based findings; sensible recommendations; states limitations; no real personal data. | |
| **Total** | | **/16** |

*A full teacher rubric is available in `kunci-guru-dashboard-sekolah-id.md` (Indonesian).*

## Checklist before submitting

- [ ] The report uses dummy data and contains no real names, national student IDs, or student photos.
- [ ] The report title includes your group name and class.
- [ ] All required components are present and work when filters change.
- [ ] Every number has been cross-checked against the original data (not just "it looks right").
- [ ] The report link is set to view-only (no edit rights); or export a PDF via **Share → Download**.
- [ ] This worksheet is complete, including the reflection and checklist.

## Reflection

1. What new thing did you learn about turning data into a dashboard?
2. What was your biggest difficulty, and how did you overcome it?
3. If you had another school dataset, what question would you want to answer with a dashboard?
