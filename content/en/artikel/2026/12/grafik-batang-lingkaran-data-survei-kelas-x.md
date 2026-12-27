---
title: "Creating Bar and Pie Charts from Class Survey Data (Grade 10)"
date: 2026-12-28
publishedAt: "2026-12-28T02:00:00Z"
description: "Learn how to turn class survey data into clear bar and pie charts. Practice: process Google Forms responses in Google Sheets and prepare charts for a presentation."
kelas: "X"
elemen: "AD"
topik: ["analisis-data", "visualisasi-data", "spreadsheet", "google-forms"]
tags: ["informatika-sma", "kelas-x", "ad", "analisis-data", "grafik", "diagram-batang", "diagram-lingkaran", "google-forms", "google-sheets"]
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase E (SMA Kelas X) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "official curriculum/CP reference for Informatics; the Data Analysis (AD) element covers data processing and visualization using ICT tools. Check the latest applicable CP version/document; accessed 2026-12-28."
  - nama: "Google Docs Editors Help - Add & edit a chart or graph"
    url: "https://support.google.com/docs/answer/63824"
    catatan: "official documentation for creating and editing charts in Google Sheets; accessed 2026-12-28."
  - nama: "Google Docs Editors Help - Types of charts & graphs in Google Sheets"
    url: "https://support.google.com/docs/answer/190718"
    catatan: "official guide to chart types (including column/bar and pie) and when to use them; accessed 2026-12-28."
  - nama: "Google Docs Editors Help - View & manage form responses"
    url: "https://support.google.com/docs/answer/139706"
    catatan: "official documentation for viewing Google Forms responses, summaries, and opening data in Google Sheets; accessed 2026-12-28."
image: "/images/artikel/grafik-batang-lingkaran-data-survei-kelas-x/cover.svg"
lang: en
draft: false
---

Your class just filled out a Google Forms survey about "Favorite learning media". There are dozens of responses, but showing them as a long list makes patterns hard to see. Which one was chosen the most? What percentage chose videos?

This is where **charts** help. Numbers are turned into visuals that are faster to understand. Two of the most common charts for simple surveys are the **bar chart** and the **pie chart**.

![Diagram showing survey data turned into a bar chart and a pie chart](/images/artikel/grafik-batang-lingkaran-data-survei-kelas-x/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After studying this material, you should be able to:

- Explain the difference between the purposes of bar charts and pie charts.
- Choose a chart type that fits the question you want to answer from survey data.
- Turn Google Forms responses into data ready for charting in Google Sheets.
- Create clean bar and pie charts that are ready to present.

## Core concepts

### Why visualize data?

Number tables are accurate, but not always quick to read. Charts help us see **comparisons**, **patterns**, and **proportions** at a glance. For a class presentation, a clear chart is usually easier to understand than a long table.

### Bar chart

A **bar/column chart** displays data using bars. The length/height of each bar represents a count or value.

Good for:
- comparing amounts across categories (e.g., Video vs Books vs Podcast);
- seeing which category is largest/smallest.

Example question: *Which learning media was chosen the most?*

### Pie chart

A **pie chart** displays data as slices of one whole circle (100%).

Good for:
- showing the **proportion/percentage** of each category within the whole;
- cases where the number of categories is small (usually 2–6 categories so it stays readable).

Example question: *What percentage of students chose video?*

### When to choose bar vs pie?

| Need | Suitable chart | Reason |
|---|---|---|
| Compare values across categories | Bar/column | Bar heights are easy to compare |
| Show parts of a 100% total | Pie | Shows parts of a whole |
| Many categories/small differences | Bar/column | Easier to read than tiny slices |
| Show a trend over time | Line (not these two) | Lines are better for changes over time |

> Note: pie charts are not a good fit when there are too many categories or very small differences, because the slices become hard to distinguish.

## Sample survey data

Example result from a survey of 30 Grade 10 students: "What is your favorite learning media?"

| Learning media | Votes |
|---|---:|
| Video | 12 |
| Book | 8 |
| Interactive quiz | 6 |
| Podcast | 4 |
| **Total** | **30** |

From this data:
- A **bar chart** is good for comparing which one got the most votes.
- A **pie chart** is good for showing each media's share (e.g., Video = 12/30 = 40%).

![A laptop displaying multiple data charts on screen](/images/artikel/grafik-batang-lingkaran-data-survei-kelas-x/foto-laptop-grafik-data.jpg)
*Photo: rawpixel (Pixabay), via Wikimedia Commons · [Laptop with many charts on screen on cluttered desk.jpg](https://commons.wikimedia.org/wiki/File:Laptop_with_many_charts_on_screen_on_cluttered_desk.jpg) · license: [CC0 1.0 Public Domain Dedication](https://creativecommons.org/publicdomain/zero/1.0/deed.en) · accessed 2026-12-28. (modified: resized to 1280px width).*

## Practice: turn Google Forms results into presentation-ready charts

This practice uses the flow: **Google Forms → Google Sheets → Chart**.

### Step 1 — Open Google Forms responses

1. Open the Google Form that already has survey responses (you need owner/editor access).
2. Click the **Responses** tab.
3. Look at the automatic summary. Google Forms usually shows a simple chart for each question.

**Expected result:** you can see a summary of respondents' answers.

### Step 2 — Open the data in Google Sheets

1. In the **Responses** tab, click the **Link to Sheets** icon (green spreadsheet icon).
2. Choose **Create a new spreadsheet** (or open an already linked spreadsheet).
3. Google Sheets will open with response data in table form.

**Expected result:** survey data appears neatly in rows and columns (each row = 1 response).

### Step 3 — Prepare a summary table

If the data is still raw (one row per respondent), create a small summary table like the example above.

1. Create two columns: **Category** and **Count**.
2. Fill in the categories (e.g., Video, Book, Interactive quiz, Podcast).
3. Count the values. You can count manually for small data, or use `=COUNTIF(range,"Video")` for larger data.

**Expected result:** a simple summary table ready to be charted.

### Step 4 — Create a bar chart

1. Select the summary table (including headers, e.g., `A1:B5`).
2. Click **Insert** → **Chart**.
3. In the Chart editor panel, choose **Chart type**: **Column chart** or **Bar chart**.
4. Make sure the axis/categories and values are correct.

**Expected result:** a bar chart appears showing the comparison of counts per category.

### Step 5 — Create a pie chart

1. Select the same summary table again.
2. Click **Insert** → **Chart**.
3. Change **Chart type** to **Pie chart**.
4. Check that labels and percentages are clear.

**Expected result:** a pie chart shows each category's proportion of the total.

### Step 6 — Polish it for presentation

Before using it in a presentation, check:

1. **Chart title** is clear (e.g., "Favorite Learning Media of Grade 10").
2. **Category labels** are readable (not just numbers).
3. **Colors** have enough contrast and are not confusing.
4. **Data source** is clear (e.g., "Grade 10 survey, N=30, 2026").
5. **Not misleading**: do not cut axes or choose a chart that exaggerates differences.

**Expected result:** the chart can be understood by others in a few seconds without a long explanation.

## Check your result

- [ ] Does the chart data match the summary table (no wrong numbers)?
- [ ] Is the bar chart used to compare categories?
- [ ] Does the pie chart show proportions of the same total?
- [ ] Are the title, labels, and counts/percentages easy to read?
- [ ] Is the chart ready to be placed in a presentation slide?

## Common mistakes

- **Using a pie chart for too many categories.** Small slices are hard to read; use a bar chart.
- **Unclear labels.** A chart without title/labels forces the audience to guess.
- **Wrong summary data.** Before charting, make sure totals and category counts are correct.
- **Chart made from the wrong raw-data selection.** Make sure you selected the summary table, not the whole raw response columns.
- **Too much decoration.** 3D effects/excessive colors can hurt readability.

## Learning video

[Tutorial Membuat Grafik dengan Google Spreadsheet - Laboratorium Fisika PTKI Medan](https://www.youtube.com/watch?v=rOc8I5OpQWQ)

> Access note: the video is embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-28. Title/channel/availability may change. The video was selected because it is relevant to creating charts in Google Sheets (a follow-up step after Google Forms data is opened in Sheets); it is not a substitute for this article's explanation.

## Quick practice

1. Create a short 1-question Google Forms survey (e.g., "Favorite learning app"). Collect at least 10 responses from classmates.
2. Open the responses in Google Sheets, then create a summary table.
3. Make **one bar chart** and **one pie chart** from the same data.
4. Answer: which chart better explains "which one is most popular"? Which chart better explains "what percentage chose app X"?

## Summary

- **Bar charts** are good for comparing counts across categories.
- **Pie charts** are good for showing proportions/percentages of a whole.
- Practical flow: **Google Forms** results → open in **Google Sheets** → make a summary table → insert chart → polish title/labels.
- A good chart is not the fanciest one, but the one that is **accurate, clear, and easy to read**.
