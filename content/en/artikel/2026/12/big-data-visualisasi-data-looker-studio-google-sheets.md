---
title: "Big Data & Data Visualization with Looker Studio / Google Sheets: A Grade 12 School Dashboard Practice"
date: 2026-12-24
publishedAt: "2026-12-24T02:30:00Z"
description: "A follow-up to Getting to Know Big Data: prepare data in Google Sheets, connect it to Looker Studio (now Data Studio), build a school grade dashboard from dummy data, read the findings, and protect student privacy."
kelas: "XII"
elemen: "AD"
topik: ["Big Data", "Visualisasi Data"]
tags: ["informatika-sma", "big-data", "visualisasi-data", "looker-studio", "google-sheets", "dashboard", "kelas-xii", "analisis-data"]
sumber:
  - nama: "Kemendikdasmen - Buku Teks Informatika Kelas XII"
    url: "https://buku.kemdikbud.go.id/"
    catatan: "Official Indonesian high school Informatics textbook page; verify the Data Analysis chapter in the official book (site was unreachable during preparation, 2026-12-24)"
  - nama: "Google Cloud Blog - Looker Studio is Data Studio"
    url: "https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio"
    catatan: "Announced April 2026; the official name returned to Data Studio, with a free edition and Data Studio Pro; accessed 2026-12-24"
  - nama: "Google Cloud - Data Studio: Connect to Google Sheets"
    url: "https://docs.cloud.google.com/data-studio/connect-to-google-sheets"
    catatan: "One data source per worksheet; header, range, and hidden cells options; accessed 2026-12-24"
  - nama: "Google Cloud - Data Studio: Tutorial: Create a Google Sheets data source"
    url: "https://docs.cloud.google.com/data-studio/tutorial-create-a-google-sheets-data-source"
    catatan: "Tabular data preparation, long format, no Total row; accessed 2026-12-24"
  - nama: "Google Cloud - Data Studio: Manage data freshness"
    url: "https://docs.cloud.google.com/data-studio/manage-data-freshness"
    catatan: "Google Sheets default 15 minutes; other options 1, 4, 12 hours; manual refresh cooldown 1 minute; accessed 2026-12-24"
  - nama: "Google Cloud - Data Studio: How blends work"
    url: "https://docs.cloud.google.com/data-studio/how-blends-work"
    catatan: "Up to 5 tables; join/union operators; blends are embedded in the report; accessed 2026-12-24"
  - nama: "Google Cloud - Data Studio: About calculated fields"
    url: "https://docs.cloud.google.com/data-studio/about-calculated-fields"
    catatan: "CASE function and limits of data source calculated fields on blended data; accessed 2026-12-24"
  - nama: "Google Cloud - Data Studio: Data credentials"
    url: "https://docs.cloud.google.com/data-studio/data-credentials"
    catatan: "Owner's, Viewer's, and service account credentials; accessed 2026-12-24"
  - nama: "Google Cloud - Data Studio: Data Studio Pro"
    url: "https://docs.cloud.google.com/data-studio/about-pro"
    catatan: "Paid edition for teams and organizations, 30-day trial; accessed 2026-12-24"
  - nama: "Google Workspace - Files you can store in Google Drive (Google Sheets limits)"
    url: "https://support.google.com/drive/answer/37603?hl=en"
    catatan: "Spreadsheets up to 20 million cells or 100 MB; accessed 2026-12-24"
  - nama: "Google Docs Editors Help - QUERY function"
    url: "https://support.google.com/docs/answer/3093343?hl=en"
    catatan: "QUERY uses the Google Visualization API Query Language; accessed 2026-12-24"
  - nama: "Google Cloud - BigQuery introduction"
    url: "https://cloud.google.com/bigquery/docs/introduction"
    catatan: "Serverless data warehouse, SQL and Python, terabyte-to-petabyte scale, BI Engine; accessed 2026-12-24"
  - nama: "Datawrapper - A friendly guide to choosing a chart type"
    url: "https://blog.datawrapper.de/chart-types-guide/"
    catatan: "Guide to choosing chart types; accessed 2026-12-24"
  - nama: "Financial Times - Visual Vocabulary"
    url: "https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary"
    catatan: "Catalog of visualization patterns by purpose; accessed 2026-12-24"
  - nama: "BPK - Law No. 27 of 2022 on Personal Data Protection"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "Indonesian personal data protection law; accessed 2026-12-24"
image: "/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/cover.svg"
draft: false
lang: en
---

In [Getting to Know Big Data: Characteristics and Challenges](/en/artikel/2026/12/mengenal-big-data/), we saw that Big Data is not just a lot of data. Data becomes useful after it is cleaned, processed, and *finally* read by people through visualization. That is where Google Sheets and Looker Studio—which has used the name **Data Studio** again since April 2026—come in.

Imagine a homeroom teacher holding 960 grades from four classes. The table is neat, but the numbers do not tell a story yet. Questions such as "which class needs support in Mathematics?" or "did grades rise from one assessment to the next?" are answered faster with an interactive, filterable dashboard.

This article is a guided practice for Grade 12, Data Analysis (AD) element. We will prepare dummy data for 80 students in Google Sheets, connect it to Data Studio, build a dashboard, and then learn to read the findings and handle data ethically. Every number is computed from downloadable CSV files; there are no real student names or national IDs.

<picture>
  <source srcset="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/cover.webp" type="image/webp">
  <img src="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/cover.svg" alt="Illustration: a dummy grade table in Google Sheets connected to a Data Studio dashboard with scorecards for 78.6, 66.9%, and 960, a bar chart by subject, a four-assessment trend line, and a finding that class XII-3 Mathematics averages 69.3">
</picture>

*Original illustration: the flow from a Google Sheets table to a Data Studio dashboard. All numbers come from the dummy data in this article.*

## Learning objectives

After reading and practicing this article, students should be able to:

- Explain the role of data visualization in the Big Data pipeline and distinguish the roles of **Google Sheets**, **Data Studio**, and **BigQuery**.
- Prepare a clean table in Google Sheets using a tabular format, a single header row, *long* format, and no Total row.
- Connect Google Sheets as a *data source* in Data Studio and understand *data freshness* and *data credentials*.
- Build an interactive dashboard with **scorecards**, a **bar chart**, a **line chart**, a **table**, and **filter controls**.
- Create *calculated fields* for completion status and completion percentage.
- Read a dashboard critically: check the unit of analysis, trends, correlation, and the limits of the data.
- Apply personal data protection principles when handling school data.

## Core concepts

### 1. Where does visualization sit in the Big Data pipeline?

The Big Data pipeline we learned earlier is: collect → store → clean → process → analyze → **visualize** → decide. Visualization is the final stage that makes analytical results readable enough to support decisions. That leads to an important principle: **visualization tools are not a replacement for Big Data processing**. A beautiful dashboard cannot rescue data that has not been cleaned or a data scale that cannot be handled.

The three tools commonly used together have different roles:

| Tool | Role | Good for | Limit to remember |
|---|---|---|---|
| **Google Sheets** | Store and clean tabular data | Thousands of rows, such as one school's grades | Up to 20 million cells or 100 MB per spreadsheet; 1 tab = 1 data source |
| **Data Studio** | Visualization and interactive dashboard layer | Charts, scorecards, filters, report sharing | Not a Big Data processing engine; up to 50 charts per page; blends up to 5 tables |
| **BigQuery** | Google Cloud serverless data warehouse | Terabyte-to-petabyte data, SQL or Python queries | Requires SQL knowledge and query cost management; BI Engine speeds up analytical queries |

<picture>
  <source srcset="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/arsitektur-skala.webp" type="image/webp">
  <img src="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/arsitektur-skala.svg" alt="Diagram: a three-column comparison of Google Sheets (small-to-medium data, 20 million cells or 100 MB limit), Data Studio (visualization layer, blends up to 5 tables, 50 charts per page), and BigQuery (Big Data scale, SQL/Python, BI Engine)">
</picture>

*Original illustration: choosing a tool that matches the data scale. One school's grades fit in Google Sheets and Data Studio; data combined from many schools or an education office calls for BigQuery.*

Since **April 2026**, Google has used the name **Data Studio** again for the product previously called Looker Studio. An [official Google Cloud blog post](https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio) describes two editions: **Data Studio**, free for individual analysis and visualization, and **Data Studio Pro**, a paid edition for team collaboration and organizational needs (with a 30-day trial). The site is now [datastudio.google.com](https://datastudio.google.com), and the lookerstudio.google.com address still redirects there. Older tutorials may still say "Google Data Studio" or "Looker Studio"—it is the same product. After the official name change, this article uses **Data Studio**.

### 2. Google Sheets: a clean data foundation

Dashboard quality depends heavily on the source table. Before connecting data to Data Studio, make sure your Google Sheets data meets these rules:

- **One tab for one data table.** Keep data tabs (`nilai`, `kehadiran`) separate from recap or formula-experiment tabs.
- **Use a single header row** with unique column names. Do not put a big title or notes above the header.
- **One data type per column.** Write full dates (for example `2026-08-21`); the `nilai` column must be Number, not text.
- **Do not put merged cells, images, or charts inside the data table.** Data must be tabular.
- **Long format is better than wide.** Each row is one observation; each category becomes a value in a column instead of a new column heading.
- **Do not include a Total row** in the source table. Data Studio will add the Total row to the data rows and inflate the numbers. Let Data Studio compute aggregates itself.

Compare wide and long formats for grades:

| Wide format (less suitable) | | | |
|---|---|---|---|
| **siswa_id** | **Matematika** | **Informatika** | **B. Indonesia** |
| S001 | 78 | 84 | 80 |

| Long format (recommended) | | |
|---|---|---|
| **siswa_id** | **mapel** | **nilai** |
| S001 | Matematika | 78 |
| S001 | Informatika | 84 |
| S001 | Bahasa Indonesia | 80 |

In long format, `mapel` becomes one *dimension* that can be filtered and grouped. In wide format, each subject is a separate column, so filtering "Mathematics only" and comparing subjects becomes difficult—especially when there are dozens of subjects.

The Google Sheets connector in Data Studio has technical rules you should know:

- **One data source connects to one worksheet/tab.** If the data sits in two tabs, create two data sources.
- The **Use first row as headers** option uses the first row as field names.
- **Include hidden and filtered cells** is enabled by default and *includes* cells that are hidden or filtered out. Do not rely on a sheet filter to "remove" dirty data; clean the table itself.
- **Optional Range** (for example `A1:Z26`) is useful when one tab contains more than one data block.
- If columns in Sheets change after the data source is created, Data Studio needs **refresh fields** before new columns appear. Changed values and new rows are checked automatically when a query runs.
- **Data freshness** for Google Sheets defaults to **15 minutes**, with other options of 1, 4, or 12 hours. Query results are cached in memory; manual refresh is available with a minimum one-minute cooldown between clicks.

Remember the Google Sheets limit: **20 million cells or 100 MB per spreadsheet**. That is plenty for one school's data but far from Big Data scale.

### 3. Key terms in Data Studio

| Term | Meaning | Example in our practice |
|---|---|---|
| **Report** | The report canvas | Grade 12 Dashboard |
| **Page** | A page inside the report | Main page (up to 50 charts per page) |
| **Data source** | Connection to data plus field definitions, types, and aggregations | The `nilai` tab in Google Sheets |
| **Dimension** (green chip) | Category or time used to group data | `kelas`, `mapel`, `tanggal` |
| **Metric** (blue chip) | Aggregated number | Average `nilai`, Record Count |
| **Aggregation** | How a metric is calculated | Average, Sum, Count, Count Distinct |
| **Calculated field** | A new field produced by a formula | `Persentase Tuntas`, `Status Tuntas` |
| **Control** | An interaction component for the reader | Drop-down filters for subject and class |
| **Blend** | Combining several tables in one chart | `siswa` + `kehadiran` (optional) |
| **Data freshness** | How old cached data may be before it is fetched again | 15 minutes for Google Sheets |
| **Data credentials** | Access authorization for a data source | Owner's, Viewer's, service account |

### 4. Choose a chart that fits the question

A chart is a visual answer. Start with the question, then choose the chart shape. Six basic questions come up often:

1. **How much?** → a *scorecard* for one key number (average, total, percentage).
2. **Up or down?** → a line chart / time series for change over time.
3. **Who is higher?** → a bar chart to compare categories; sort from largest to smallest.
4. **How big is each part?** → pie or donut, limited to 4–5 slices so it stays readable.
5. **Is there a relationship?** → a *scatter* plot; remember that a pattern does not necessarily mean causation.
6. **What are the details?** → a table or *pivot table* for precise numbers and many columns.

<picture>
  <source srcset="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/pilih-grafik.webp" type="image/webp">
  <img src="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/pilih-grafik.svg" alt="Diagram: six cards for choosing a chart by question—scorecard for how much, line for up or down, bar for who is higher, pie/donut for how big each part is, scatter for relationships, and table/pivot for details">
</picture>

*Original illustration: a quick guide to choosing a chart type by question.*

Some practical rules separate honest charts from misleading ones:

- Bar charts start at **zero**. Truncating the axis to make differences look dramatic misrepresents the proportions.
- A time axis must be in chronological order. In Data Studio, use the `tanggal` field, not the assessment names whose alphabetical order is wrong.
- Do not use a pie chart to compare many categories; bars are easier to read.
- Give each chart a title that states the finding, such as "Mathematics lowest: 7.4 points below Informatics", not just "Chart 1".
- Every chart should answer a question. There is no need to pile up every number just because you can.

For fuller guidance, see [Datawrapper: A friendly guide to choosing a chart type](https://blog.datawrapper.de/chart-types-guide/) and the [Financial Times Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary).

### 5. The six-step workflow

Classroom practice follows six steps. Repeat steps 1–5 whenever the data or the question changes.

<picture>
  <source srcset="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/alur-kerja.webp" type="image/webp">
  <img src="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/alur-kerja.svg" alt="Diagram: six steps from question to dashboard—question first, clean the data, connect, design charts, test and review, then share—plus a principle strip about starting from the question, not from a pretty chart">
</picture>

*Original illustration: the six-step dashboard workflow, from question to sharing the report.*

1. **Question first** — decide which decision the dashboard should support, for example "which class needs support in Mathematics?".
2. **Clean the data** — prepare one table per tab, long format, a single header row, and no Total row.
3. **Connect** — create a data source from Google Sheets, choose the tab, enable headers, and check field types.
4. **Design charts** — choose charts that fit the questions and add filter controls.
5. **Test and review** — check numbers against the raw data, try every filter, and ask a friend to read it without an explanation.
6. **Share** — set report access and understand who can see the underlying data.

## Practice: a school grade dashboard from dummy data

This practice uses two dummy CSV files:

- [`data-nilai-sma-dummy.csv`](/files/looker-studio/data-nilai-sma-dummy.csv) — 960 grade rows.
- [`data-kehadiran-sma-dummy.csv`](/files/looker-studio/data-kehadiran-sma-dummy.csv) — 80 attendance rows (one per student).

### The dummy data

**The `nilai` tab (960 rows)**

| Column | Content | Example | Type |
|---|---|---|---|
| `tanggal` | Assessment date | 2026-08-21 | Date |
| `bulan` | Assessment month | 2026-08 | Text |
| `kelas` | Class code | XII-3 | Text |
| `mapel` | Subject | Matematika | Text |
| `asesmen` | Assessment name | Sumatif Tengah | Text |
| `siswa_id` | Anonymous student code (not a name or national ID) | S042 | Text |
| `nilai` | Score, 0–100 | 81 | Number |

**The `kehadiran` tab (80 rows)**

| Column | Content | Example | Type |
|---|---|---|---|
| `siswa_id` | Anonymous student code; same as in the `nilai` tab | S042 | Text |
| `kelas` | Class code | XII-3 | Text |
| `kehadiran_persen` | Attendance percentage, 0–100 | 87 | Number |

**Data facts:** 4 classes (XII-1 to XII-4) × 20 students = 80 students. Each student has 3 subjects × 4 assessments = 12 grades, for a total of 80 × 12 = 960 rows. The four assessments took place on 21 August, 18 September, 16 October, and 20 November 2026. Scores range from 46 to 100 with an average of 78.62. All data is generated synthetically with patterns intentionally built in for learning; it is not real student data. Subject and assessment names stay in Indonesian so your formulas, fields, and charts match the article and video.

### Step 1 — Import and tidy the data in Google Sheets

1. Open [sheets.google.com](https://sheets.google.com), create a new spreadsheet, and name it **Dashboard Nilai XII**.
2. Import both CSV files as two separate tabs named `nilai` and `kehadiran`. Make sure the first row becomes the header.
3. Check the `nilai` tab: there should be 7 columns (A–G) and 960 data rows in rows 2–961.
4. Format `tanggal` as Date (Format → Number → Date) and `nilai` as Number. Keep `siswa_id` as Text (codes such as `S042`).
5. Do not add a Total row, merged cells, or notes inside the table. If you need a summary, create a separate tab named `rekap`.

### Step 2 — Explore quickly with Google Sheets formulas

Before connecting data to Data Studio, validate its contents with formulas. Create a `rekap` tab and try the following (examples use comma separators and data in `nilai!A1:G961`; adjust argument separators if your spreadsheet locale differs).

| Question | Example formula | Result on the dummy data |
|---|---|---|
| How many grades are there? | `=COUNT(nilai!G2:G961)` | 960 |
| What is the overall average? | `=AVERAGE(nilai!G2:G961)` | 78.62 |
| How many scores are ≥ 75? | `=COUNTIF(nilai!G2:G961, ">=75")` | 642 |
| What proportion is that? | `=COUNTIF(nilai!G2:G961, ">=75") / COUNT(nilai!G2:G961)` | 66.875% ≈ 66.9% |
| What is the Mathematics average? | `=AVERAGEIF(nilai!D2:D961, "Matematika", nilai!G2:G961)` | 74.68 |
| What is the Final Summative average? | `=AVERAGEIF(nilai!E2:E961, "Sumatif Akhir", nilai!G2:G961)` | 81.40 |
| How do subjects compare? | `=QUERY(nilai!A1:G961, "select D, avg(G) group by D order by avg(G) desc label avg(G) 'Rata-rata'", 1)` | Informatika 82.12; Bahasa Indonesia 79.07; Matematika 74.68 |

The `QUERY` function in Google Sheets runs the Google Visualization API Query Language on data. Column D is `mapel` and column G is `nilai`; the final `1` indicates one header row. If the formula returns an error, check the tab name, range, and quotation marks.

**Two things to note from this exploration:**

- **Unit of analysis.** The 66.9% figure is the proportion of **grade rows** ≥ 75 (642 of 960). Computed per student—whether each student's 12-grade average is ≥ 75—the result is **56 of 80 students = 70.0%**. Both are correct, but they answer different questions. Always state the unit of analysis.
- **Averages mislead when aggregation is wrong.** If `nilai` is summed, the result is 75,479—a meaningless "grade". In the dashboard later, make sure `nilai` uses the **Average** aggregation, not Sum.

### Step 3 — Connect Google Sheets as a data source

1. Open [datastudio.google.com](https://datastudio.google.com) with your school or personal Google account.
2. Click **Create** → **Data source**, then choose the **Google Sheets** connector.
3. Select the **Dashboard Nilai XII** spreadsheet and the **`nilai`** worksheet.
4. Check **Use first row as headers**. Leave **Optional Range** empty if the tab holds a single table. Note that **Include hidden and filtered cells** is enabled by default.
5. Click **CONNECT**. Inspect the *fields* panel: `tanggal` should be detected as Date, `nilai` as Number (default aggregation Sum), and `siswa_id` as Text.
6. Record the **Data credentials** setting (default *Owner's credentials*) and **Data freshness** (Google Sheets default: **15 minutes**).
7. Click **CREATE REPORT** or **ADD TO REPORT**.

![Screenshot of the Fields panel for a Google Sheets data source in Data Studio: a calculated field, date, number, text, Record Count, Data credentials Owner, and Data freshness 15 minutes](/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/screenshot-fields-panel.webp)

*Screenshot: the Fields panel of a Google Sheets data source, including Data credentials and Data freshness. Source: [Google Cloud – Data Studio: Connect to Google Sheets](https://docs.cloud.google.com/data-studio/connect-to-google-sheets) (image `data-source-fields-panel-sheets.png`), © Google, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) license, accessed 2026-12-24. Product interface may change.*

If you create a report first (Create → Report), add data through the **Add data** button in the toolbar. The dialog has two tabs: **Connect to data** to create a new data source and **My data sources** to reuse an existing one.

![Screenshot of the Add data to report dialog in Data Studio with the Connect to data and My data sources tabs, listing sample data sources for Google Analytics, AdWords, YouTube, and Rio Olympics](/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/screenshot-add-data.webp)

*Screenshot: the "Add data to report" dialog with the My data sources tab. Source: [Google Cloud – Data Studio: Quick start guide](https://docs.cloud.google.com/data-studio/quick-start-guide) (image `add-data-to-report.png`), © Google, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) license, accessed 2026-12-24. Product interface may change.*

**About data credentials:** *Owner's credentials* let report viewers see the data served by the data source without having their own access to your spreadsheet. That is convenient, but it means you must trust anyone you give report access to. Alternatively, *Viewer's credentials* require viewers to have their own access to the dataset, while *service account credentials* use a service account.

### Step 4 — Design the report page

Create one report page titled **"Dashboard Nilai Kelas XII — data dummy"**. Add at least the following components. In the *Properties* panel, set the **Dimension** (category/time) and the **Metric** (aggregated number).

| Component | Chart type | Dimension | Metric | Result on the dummy data |
|---|---|---|---|---|
| Average score | Scorecard | — | Average `nilai` | 78.6 |
| Share of passing scores | Scorecard | — | `Persentase Tuntas` (Step 5) | 66.9% |
| Number of students | Scorecard | — | `COUNT_DISTINCT(siswa_id)` | 80 |
| Number of grade rows | Scorecard | — | Record Count | 960 |
| Average per subject | Bar chart | `mapel` | Average `nilai` | Informatika 82.1; B. Indonesia 79.1; Matematika 74.7 |
| Average trend | Line chart | `tanggal` | Average `nilai` | 76.0 → 78.1 → 79.0 → 81.4 |
| Summary per class | Table | `kelas` | Average `nilai`; `Persentase Tuntas` | XII-1 80.4 / 75.8%; XII-2 79.2 / 72.9%; XII-3 75.4 / 51.7%; XII-4 79.5 / 67.1% |
| Subject filter | Drop-down control | Control field: `mapel` | — | All numbers follow the selection |
| Class filter (optional) | Drop-down control | Control field: `kelas` | — | All numbers follow the selection |

**Tips for building charts:**

- For `nilai`, change the aggregation to **Average**. If you leave the default Sum, the "average" scorecard shows the sum of all scores.
- For the student count metric, create a calculated field named **Jumlah Siswa** with the formula `COUNT_DISTINCT(siswa_id)`. It counts unique student codes, not rows.
- The trend chart uses `tanggal` as its dimension. With `asesmen`, the alphabetical order is Formatif 1, Formatif 2, Sumatif Akhir, Sumatif Tengah—wrong chronologically.
- On the bar chart, sort from largest to smallest and start the value axis at 0.
- Filter controls (drop-down or fixed-size list) filter the **view** the reader sees. To filter data *before* viewers see it, use a *filter property* instead of a control.
- Data Studio allows at most **50 charts per page**. Choose charts that truly answer questions; do not pile up every number.
- Want to add attendance? Create a second data source from the `kehadiran` tab, then show Average `kehadiran_persen` (83.7) as an extra scorecard.

<picture>
  <source srcset="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/anatomi-dashboard.webp" type="image/webp">
  <img src="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/anatomi-dashboard.svg" alt="Mock Grade 12 dashboard with filter controls, scorecards, a bar chart of average scores per subject, a line chart of the four-assessment trend, and a table of average scores and passing percentages per class, annotated with numbers 1–5">
</picture>

*Original illustration: the anatomy of a grade dashboard built from the dummy data. All numbers are computed from `data-nilai-sma-dummy.csv` and `data-kehadiran-sma-dummy.csv`; this is an illustration, not a product screenshot.*

### Step 5 — Calculated fields for passing status

We want to know how many scores reach the passing threshold of 75 and what proportion that is. Both can be created as *calculated fields* in the data source.

Open the `nilai` data source through **Resource → Manage added data sources → Edit**, then click **Add a field**.

1. **Status Tuntas** — text/dimension type:

   ```text
   CASE WHEN nilai >= 75 THEN "Tuntas" ELSE "Belum tuntas" END
   ```

2. **Persentase Tuntas** — number/metric type, percent format with 1 decimal:

   ```text
   SUM(CASE WHEN nilai >= 75 THEN 1 ELSE 0 END) / COUNT(nilai)
   ```

Add **Persentase Tuntas** to the scorecard and table. With the "Semua mapel" filter, the result should be **66.9%** (642 of 960). Check the filtered values too: Mathematics 53.1%, Informatics 79.4%, and Bahasa Indonesia 68.1%.

If your account rejects the `Persentase Tuntas` formula, use `Status Tuntas` as a dimension in a table or pivot together with `Record Count`, then calculate the proportion from there. Note the difference in method and result.

**Limit with blended data:** a calculated field created in the data source **cannot** be used directly on *blended* data. For blended data, create a chart-specific calculated field, or prepare the field in the source data before blending.

### Step 6 (optional) — Blend grade and attendance data

To compare attendance and average grades in one chart, we need to combine two data sources. The **blend** feature in Data Studio can combine up to **five tables** with join operators (inner, left outer, right outer, full outer, cross) or union. Blends are always embedded in the report, inherit *data freshness* and *credentials* from their underlying sources, and use the fastest refresh time among them.

![Screenshot of the Data Studio blend editor with three tables (Grades, Students, Classes), a merge condition, the Included dimensions and metrics panel, and a Save button, annotated with numbers 1–7](/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/screenshot-blend.webp)

*Screenshot: the blend editor with three example tables (Grades, Students, Classes). Number 1 marks tables, 2 the merge condition, 3 the add-table button, 4 the data source name, 5 included dimensions and metrics, 6 the add-field buttons, and 7 the Save button. Source: [Google Cloud – Data Studio: How blends work](https://docs.cloud.google.com/data-studio/how-blends-work) (image `blend-ui-map.png`), © Google, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) license, accessed 2026-12-24. Product interface may change.*

**Important—do not directly join the 960-row table to the 80-row table.** If the `nilai` tab (12 rows per student) is joined to `kehadiran` (1 row per student) on `siswa_id` alone, each attendance value repeats 12 times. Student counts and averages can become biased.

A safe approach:

1. In Google Sheets, create a helper tab `siswa` with one row per student: `siswa_id`, `kelas`, `rata_rata`. Compute `rata_rata` with `=AVERAGEIF(nilai!F2:F961, A2, nilai!G2:G961)` (column A of the `siswa` tab holds `siswa_id`) and copy the formula down for 80 rows. Add `kehadiran_persen` with `VLOOKUP` or `XLOOKUP` from the `kehadiran` tab.
2. Create a data source from the `siswa` tab.
3. Create a blend of `siswa` (left table) and `kehadiran` (right table) with the merge condition `siswa_id` = `siswa_id` and the **Left outer join** operator.
4. Create a scatter chart with dimension `siswa_id` and metrics `rata_rata` and `kehadiran_persen` (or show their summaries).

Because data source calculated fields cannot be used on blended data, compute any extra fields at the chart level when needed.

## Reading the dashboard: from numbers to decisions

A finished dashboard does not automatically become insight. Look at the photo below: the screen shows dozens of numbers and several charts at once, but a dashboard's value still depends on the questions we ask and how we read the numbers.

![Photo of an employee checking an e-commerce analytics dashboard on a laptop screen; the address bar shows datastudio.google.com and the sample dashboard contains sales metrics, traffic sources, and Google Ads metrics](/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/foto-dashboard.webp)

*Photo: "Interpreting Ecommerce Website Analytics" by Zuko.io Images, source [Flickr](https://www.flickr.com/photos/196637446@N07/52474344349/) / [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Interpreting_Ecommerce_Website_Analytics.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) license, accessed 2026-12-24. The photo shows a commercial sample dashboard in an older Data Studio interface; the product may look different today.*

The demo video below shows how one filter control—the subject selection—changes the scorecards and the bar chart across the whole page. Notice that the filter only changes the query sent to the data source, not the contents of Google Sheets.

<video controls muted loop playsinline preload="metadata" poster="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/demo-filter-poster.webp" style="width:100%; max-width:720px; display:block; border-radius:12px; margin:0 auto;">
  <source src="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/demo-filter.mp4" type="video/mp4">
  Your browser does not support the HTML5 video player. <a href="/images/artikel/big-data-visualisasi-data-looker-studio-google-sheets/demo-filter.mp4">Download the demo video</a>.
</video>

*Demo video (original animation, silent): the subject filter changes the average, passing percentage, row count, and bar chart per class. All numbers are computed from `data-nilai-sma-dummy.csv`; the dashed line is the passing threshold of 75.*

### Findings from the dummy data

1. **Overall picture.** The average of all 960 scores is **78.6**, with **66.9%** of grade rows ≥ 75 (642 of 960). Computed per student, **56 of 80 students (70.0%)** have an average ≥ 75. The 66.9% and 70.0% figures measure different things: grade rows versus students.
2. **Mathematics is lowest.** Mathematics averages **74.7** with only **53.1%** of scores passing. For comparison, Informatics averages **82.1** with 79.4% passing, and Bahasa Indonesia **79.1** with 68.1% passing. The Informatics–Mathematics gap is **7.4 points**.
3. **The lowest cell is XII-3 Mathematics.** That class averages **69.3**, with only **20 of 80 scores (25.0%)** reaching ≥ 75. Class XII-3's overall average is 75.4, and other classes in Mathematics range from 75.2 to 78.3. At the other end, the highest cell is **XII-4 Informatics** at **83.3** (76.25% passing).
4. **Scores rose across four assessments.** The average climbed from **76.0** (Formatif 1) → 78.1 (Formatif 2) → 79.0 (Sumatif Tengah) → **81.4** (Sumatif Akhir), a difference of **+5.42 points**. All three subjects rose: Informatics +6.25, Mathematics +4.68, Bahasa Indonesia +5.35. However, this rise does not automatically prove students "became smarter": the Summative Akhir test may have been easier, the material may differ, or repeated practice may have had an effect.
5. **Attendance and grades.** The average attendance of the 80 students is **83.7%** (range 68–96). The Pearson correlation between attendance and each student's average is about **r = 0.63** (0.629). Computed directly from the 960 grade rows (pairing each row with its student's attendance), the correlation is about **r = 0.49** (0.494). The difference occurs because per-student averages reduce within-student variation across subjects and assessments. In this dummy data the relationship was deliberately built into the generator—and **correlation is still not causation**.

### From findings to action

| Finding | Interpretation | Reasonable follow-up | What cannot be concluded yet |
|---|---|---|---|
| Mathematics 74.7; 53.1% passing | Mathematics trails Informatics by 7.4 points | Item analysis, scaffolded practice, peer tutoring, regular formative review | Whether the cause is content, teaching, or student composition |
| XII-3 Mathematics 69.3; 25.0% passing | One class × subject cell is far behind | Targeted support for XII-3 Mathematics; compare with XII-1 (78.3) | Individual student profiles—the dummy data does not represent individuals |
| Trend 76.0 → 81.4 (+5.42) | Scores increased from Formatif 1 to Sumatif Akhir | Maintain instruction and monitor the next trend | It is not causal proof of learning; tests and material may differ |
| Attendance vs grades r ≈ 0.63 | Positive relationship in the dummy data | Treat it as a question to investigate, not a verdict | Causation; other factors such as motivation and learning support |

**Sample recommendations:** focus support on Mathematics, especially XII-3, through peer tutoring and scaffolded practice; examine what works well in Informatics and adapt it; schedule regular formative reviews and monitor trends after taking action. Never permanently label a student based on a single dashboard.

## Common mistakes

| Mistake | Consequence | Fix |
|---|---|---|
| Leaving `nilai` aggregation as Sum | The average scorecard shows 75,479 | Change aggregation to Average (or change the data source default) |
| Using `asesmen` on the trend axis | Order becomes Formatif 1, Formatif 2, Sumatif Akhir, Sumatif Tengah | Use `tanggal` as the dimension |
| Thinking 66.9% means 66.9% of students passed | Misreading the unit of analysis | 66.9% is grade rows; per student it is 56/80 = 70.0% |
| Including a Total row in the source table | Numbers inflate because the total is added to data rows | Remove the Total row; let Data Studio aggregate |
| One tab holding two tables, a two-row header, or merged cells | Fields and rows are read incorrectly | One table per tab, a single header row, no merged cells |
| Adding a column in Sheets but the field does not appear | The data source has not been refreshed | Click refresh fields on the data source |
| Thinking a filter changes Google Sheets | Misunderstanding the data flow | A filter changes only the query and view; source data stays unchanged |
| Hiding rows in Sheets to "remove" data | Include hidden and filtered cells is on by default | Clean the source table; understand the connector option |
| Sharing a report with Owner's credentials publicly | Anyone with the link can see the data | Restrict access; understand data credentials |
| Truncated bar axes or a pie with 12 slices | Misleading or unreadable charts | Start the axis at 0, sort bars, limit pies to 4–5 slices |
| Concluding causation from correlation | Wrong decisions | Consider third factors and the data design |
| Treating Data Studio as a Big Data processor | Terabyte–petabyte data cannot be handled | Process in BigQuery (or another Big Data system), then visualize |
| Putting student names or national IDs in a practice dashboard | Privacy risk and personal data violation | Use dummy, aggregated, or anonymized data |

## Ethics, privacy, and data security

Working with school data may involve **personal data**. Law No. 27 of 2022 on Personal Data Protection (UU PDP) governs personal data processing, including using data for its stated purpose, limiting collection, and keeping it secure. Some practical principles for dashboard practice:

- **Use dummy or aggregated data.** Student names, national IDs, individual grades, daily attendance, photos, and health conditions must not go into practice dashboards or public links.
- **Minimize data.** Take only the columns needed to answer the question. Use anonymous codes (such as `S042`) when identity is not needed.
- **Ask permission and follow school policy.** Real data should be accessible only to authorized people (teachers, homeroom teachers, principals) under school procedures.
- **Understand Data Studio's sharing model.** Sharing a *report* differs from sharing a *reusable data source*. Data sources created inside a report are *embedded* and are copied along with the report. With *Owner's credentials*, viewers can see the source data without direct access to the spreadsheet—so share reports only with trusted people.
- **Be careful with link sharing.** Link sharing can let anyone with the link view a report. For real data, restrict access to a specific group.
- **A PDF is a snapshot.** Through **Share → Download**, a report can be exported to PDF for archiving or printing. A PDF is not interactive and still must be stored safely.
- **Delete practice data** when finished, and do not upload student data to third-party services without school approval.

The data in this article—960 grades, 80 students, and attendance—is entirely **dummy and synthetic**. No real students are represented.

## Further videos

Want to see Data Studio directly from the Google team and the community? The first three official videos are in English, while the last one is an Indonesian community video.

[Visualize data with Looker Studio](https://www.youtube.com/watch?v=roD6IiEhA9c)

*Official Google Cloud Tech video (4:24, 10 October 2024, English) via YouTube; accessed 2026-12-24. The interface may differ from Data Studio today.*

[Looker Studio in a minute](https://www.youtube.com/watch?v=ZBoFvaWr-Dk)

*Official Google Cloud Tech video (1:48, 5 April 2021, English) via YouTube; accessed 2026-12-24. A short overview of building a report.*

[Calculated Fields in Data Studio](https://www.youtube.com/watch?v=suAa8QtPBJY)

*Google Analytics channel video (4:49, 19 January 2019, English) via YouTube; accessed 2026-12-24. The calculated field concept is still relevant, but the interface is from an older version.*

[Tutorial: Visualisasi Data dari Google Spreadsheet ke Looker Studio (untuk pemula)](https://www.youtube.com/watch?v=zOm-I0IrfrA)

*Third-party community channel video by Sahabat Pembatik DIY (12:36, 11 May 2026, Indonesian) via YouTube; accessed 2026-12-24. Not an official Google channel; use it for comparison and check the steps against the official documentation.*

## Downloads and worksheets

All practice files are available for download:

- [data-nilai-sma-dummy.csv](/files/looker-studio/data-nilai-sma-dummy.csv) — 960 grade rows (80 students × 3 subjects × 4 assessments).
- [data-kehadiran-sma-dummy.csv](/files/looker-studio/data-kehadiran-sma-dummy.csv) — 80 attendance rows.
- [Student worksheet — English](/files/looker-studio/school-dashboard-worksheet-en.md) — activities 1–6, filter observation table, short rubric, and checklist.
- [Lembar kerja siswa — Bahasa Indonesia](/files/looker-studio/lembar-kerja-dashboard-sekolah-id.md) — Indonesian version of the student worksheet.
- [Kunci guru — Bahasa Indonesia](/files/looker-studio/kunci-guru-dashboard-sekolah-id.md) — answer key, 3-lesson plan, full rubric, misconceptions, and differentiation. For teachers; avoid sharing it with students before they finish exploring.

## Practice and reflection

1. Explain in your own words the different roles of Google Sheets, Data Studio, and BigQuery. When is each tool used?
2. Change the `nilai` aggregation from Average to Sum and compare it with Average. Why is Sum meaningless for grades?
3. Add a class filter. Record the average and passing percentage for each class. Which class needs the most support? Give two supporting numbers.
4. Why should the trend chart use `tanggal`, not `asesmen`? Write the wrong alphabetical order and show the correct order.
5. Create the calculated field `Status Tuntas`. Count "Tuntas" and "Belum tuntas" scores with a table/pivot. Do you get 642 and 318?
6. **Challenge:** create a `siswa` tab with one row per student containing the average score and attendance. Compute `=CORREL(...)` between them, then compare it with the correlation from the 960 raw rows. Why do the results differ? Why is neither proof of causation?
7. **Ethics:** a classmate posts a link to a dashboard containing real students' names and grades in the class group chat. What are the risks, and what should be done immediately?

## Summary

- Visualization is the final stage of the Big Data pipeline that makes analysis readable; visualization tools are **not a replacement** for Big Data processing.
- Google Sheets fits small-to-medium data (up to 20 million cells or 100 MB), Data Studio is the visualization layer, and BigQuery is for Big Data scale.
- Since April 2026 the product formerly called Looker Studio is again named **Data Studio**, with a free edition and Data Studio Pro.
- Clean Sheets data—one table per tab, a single header row, long format, no Total row—makes dashboards faster to build and harder to get wrong.
- One data source connects one tab; data freshness defaults to 15 minutes; data credentials determine who can access the data.
- Choose charts based on the question, use `tanggal` for trends, and always check the unit of analysis and aggregation.
- Correlation is not causation; a dashboard helps surface questions and support decisions, not replace human reasoning.
- Student data is personal data: use dummy or aggregated data, restrict access, and follow UU PDP and school policy.

> **Teacher note (Needs verification):** the official Kemendikdasmen site was unreachable when this article was prepared on 2026-12-24, so textbook chapter and page details have not been verified. Connect this practice to the Data Analysis (AD) element and check the official learning outcomes in the official Kemendikdasmen Informatics textbook for Grade 12. Worksheets and the teacher key are available in the downloads section.
