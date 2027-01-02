---
title: "AI Practice: Making Charts from Data with AI Help"
date: 2026-12-31
publishedAt: "2026-12-31T12:00:00Z"
description: "A practice guide to turning raw data into the right chart with AI help: choose a chart type, get Excel/Sheets steps, then write a fair conclusion that does not overclaim."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "visualisasi-data", "grafik", "spreadsheet", "data"]
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "official source; practices for clear instructions, context, output format, and iteration; accessed 2026-12-31. Guidance may change."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "official source; prompt strategies (specific instructions, context, output format/structure, iteration); accessed 2026-12-31. Guidance may change."
  - nama: "Microsoft Support - Create a chart from start to finish"
    url: "https://support.microsoft.com/en-us/office/create-a-chart-from-start-to-finish-0baf399e-dd61-4e18-8a73-b3fd5d5680c2"
    catatan: "official source; steps for creating a chart in Excel; accessed 2026-12-31. UI/features may differ by version."
  - nama: "Google Docs Editors Help - Add & edit a chart or graph"
    url: "https://support.google.com/docs/answer/63824"
    catatan: "official source; steps for creating/editing charts in Google Sheets; accessed 2026-12-31. UI/features may change."
  - nama: "De Aini (YouTube) - Data dan Diagram - Matematika Kelas 7"
    url: "https://www.youtube.com/watch?v=vFL_x6G7SlQ"
    catatan: "educational video source (not an official Kemendikdasmen channel); relevant as an introduction to choosing diagram/chart types; checked 2026-12-31 (oEmbed title/channel available); content may change."
image: "/images/artikel/ai-praktik-membuat-grafik-dari-data-dengan-bantuan-ai/cover.svg"
draft: false
lang: en
---

Having raw data is only half the job. Numbers in a table do not automatically become understanding. Two common problems show up: the chart is picked because it looks nice, or the conclusion goes far beyond what the data actually shows.

In this practice, you will use AI as an assistant for three things: **choosing a suitable chart**, **making the chart in a spreadsheet**, and **writing a fair conclusion**. AI helps you think faster, but you still check the numbers and the meaning.

## When do you need this?

- You have assignment/OSIS/library data and need to present it clearly.
- You are unsure whether to use a bar, line, or pie chart.
- You already have a chart but are not sure how to write an honest conclusion (without overclaiming).

![Diagram showing the flow from raw data to a chart and a fair conclusion with AI help](/images/artikel/ai-praktik-membuat-grafik-dari-data-dengan-bantuan-ai/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this practice, you can:

- Prepare raw data so it is easy to read and visualize.
- Ask AI to recommend a chart type based on the question, not just personal taste.
- Create a chart in Excel/Google Sheets with clear steps.
- Write a conclusion that is based on the data, short, and not excessive.
- Check whether the chart and conclusion are honest.

## Before you start: safety rules

- **Use a copy of the data.** Do not change the original file before you are sure.
- **Do not send sensitive data to AI.** Mask student names, national IDs, addresses, phone numbers, private grades, or confidential data. Use sample data instead.
- **Do not trust numbers from AI blindly.** AI can miscalculate, misread a table, or make claims that are not in the data.
- **A chart is not decoration.** Choose a chart because it answers a question.

## Example raw data

Imagine you manage a school library. Here is book borrowing data for 6 months:

| Month | Number of borrowings |
|---|---:|
| January | 42 |
| February | 38 |
| March | 55 |
| April | 51 |
| May | 60 |
| June | 47 |

Questions to answer:

1. Is borrowing tending to go up or down?
2. Which month is the highest and which is the lowest?

From these questions, we do not need a complicated chart. We need a chart that shows **change over time**.

## Quick concept: choose a chart from the question

![Guide to choosing a chart by question: bar, line, pie, and scatter](/images/artikel/ai-praktik-membuat-grafik-dari-data-dengan-bantuan-ai/diagram-pilih-grafik.svg)
*Image: original diagram by Catatan AI dan Informatika Nate (simple guide).*

Quick guide:

| Question | Suitable chart | Example |
|---|---|---|
| Compare values across categories | **Bar/column chart** | Borrowings per class |
| See change over time | **Line chart** | Borrowings per month |
| See parts of a whole | **Pie/donut chart** *only when there are few categories* | Book type percentage (3–4 categories) |
| See the relationship between two numbers | **Scatter plot** | Study hours vs score |

Important notes:

- **Line charts** are good for time (months, weeks, years), not for categories with no natural order.
- **Pie charts** are hard to read when there are many categories. If there are more than 5 categories, a bar chart is usually clearer.
- The **bar chart axis** should usually start at zero so comparisons are not misleading.

## Steps

![Practice flow from raw data to a chart and a fair conclusion](/images/artikel/ai-praktik-membuat-grafik-dari-data-dengan-bantuan-ai/diagram-alur-data-ke-grafik.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

### Step 1 — Understand the raw data

Before asking AI, check:

- What are the column names? (Month, Number of borrowings)
- What is the unit? (number of books)
- Are there empty values or typos?
- What is the time period? (January–June)
- What question do you want to answer?

If the data is sensitive, make a sample version. For example, replace student names with "Student A", or use made-up numbers with a similar pattern.

### Step 2 — Ask AI to recommend a chart

Do not ask for "a nice-looking chart". Ask AI to choose based on the question.

**Prompt:**

```text
I have school library borrowing data by month (January-June):
Jan=42, Feb=38, Mar=55, Apr=51, May=60, Jun=47.

My questions:
1) Is borrowing tending to go up or down?
2) Which month is the highest and lowest?

Please recommend 2 chart types that fit best.
For each chart, explain:
- why it fits,
- when it does not fit,
- a misreading risk I should avoid.
Answer briefly and clearly.
```

**Expected result:** AI suggests a line chart (time trend) and maybe a bar/column chart (monthly comparison), with reasons. If AI suggests a pie chart for monthly time data like this, that is a sign you need to correct the prompt.

**Correction if needed:**

```text
This data is ordered by month over time. Why is a pie chart less suitable here?
Give an answer based on simple data visualization principles.
```

### Step 3 — Ask for steps to make the chart in Excel/Google Sheets

After choosing a chart, ask for practical steps for the app you use.

**Prompt:**

```text
I use Google Sheets (or Excel).
My data is in A1:B7:
A = Month (Jan-Jun), B = Number of borrowings.

Please give steps to make a line chart from this data.
Include:
- menu/click steps,
- a suggested chart title,
- X and Y axis labels,
- 1-2 settings to make the chart easy to read.
Do not change the original data.
```

**Example general steps (Google Sheets):**

1. Select data `A1:B7`.
2. Click **Insert** > **Chart**.
3. Choose **Line chart** (if not selected automatically).
4. Add a title, for example "Library Book Borrowings (Jan–Jun)".
5. Make sure X axis = Month, Y axis = Number of borrowings.

**Example general steps (Excel):**

1. Select data `A1:B7`.
2. Click **Insert** > choose a **Line** chart.
3. Add a chart title and axis labels.
4. Check that the data range is correct.

> Note: menu names can differ depending on Excel/Google Sheets version and display language. If AI's steps do not match, tell it which app version you use.

### Step 4 — Ask for a fair conclusion (not excessive)

This part matters. AI often writes conclusions that sound confident but go too far.

**Prompt:**

```text
Based only on this data:
Jan=42, Feb=38, Mar=55, Apr=51, May=60, Jun=47.

Write 3 short conclusions.
Rules:
- Only based on the available data.
- Do not invent causes.
- Do not use words like "definitely", "proves", "therefore" for cause-and-effect.
- Include 1 data limitation.
- Use simple language.
```

**Example of fair conclusions:**

- The highest number of borrowings is in May (60), and the lowest is in February (38).
- From January to May there is an upward tendency, but June drops to 47.
- This data covers only 6 months, so it is not enough to conclude a full-year trend or the cause of the changes.

**Examples of excessive conclusions (avoid):**

- "Borrowings definitely increased because the school's literacy program succeeded." (invented cause-and-effect)
- "The library will always be busy this year." (overconfident prediction)
- "Students are now more eager to read." (big claim without supporting data)

### Step 5 — Verify the result

Before using it in a report/presentation, check:

- [ ] The numbers in the chart match the table.
- [ ] The chart type fits the question.
- [ ] The title and axis labels are clear (include unit/period).
- [ ] The scale is not misleading (for bar charts, check starting at zero when relevant).
- [ ] The conclusion does not claim cause-and-effect.
- [ ] There is a data limitation (short period, incomplete data, etc.).

**You did it well if:**
- Someone else can read the chart without a long explanation from you.
- Your conclusion only states what the data shows, plus 1 data limitation.

If something is wrong, send it back to AI:

```text
Conclusion number 2 is too strong. My data covers only 6 months.
Rewrite it to be more careful and include the limitation.
```

## Ready-to-use prompt template

```text
I have this data:
[paste table/numbers]

Context: [e.g., school library borrowing]
Question I want to answer: [write the question]

Please help me:
1. Recommend the most suitable chart (give a short reason).
2. Give steps to make the chart in [Excel/Google Sheets].
3. Write 3 conclusions based only on the data.

Limits:
- Do not invent causes or certain predictions.
- Mention data limitations.
- If the data is insufficient, say what needs to be checked.
```

## Common mistakes

- **Choosing a chart because it looks cool.** 3D charts or too many colors often confuse readers.
- **Using a pie chart for too many categories.** It is hard to compare; a bar chart is usually clearer.
- **Misleading axis.** A cut scale can make a small difference look dramatic.
- **Jumping to cause-and-effect.** Data shows "what", not necessarily "why".
- **Generalizing from small data.** Six months is not enough for a full-year claim.
- **Sending sensitive data to AI.** Mask it first.

## Quick exercise

1. Use the example data above and ask AI to choose the best chart.
2. Make a line chart in Excel or Google Sheets.
3. Ask AI to write 3 conclusions with a "no cause-and-effect" rule.
4. Find one conclusion that is too strong, then fix it.
5. Try changing the data to "number of students per class" (A=30, B=28, C=32, D=25). Which chart fits better: line or bar? Why?

## Real-photo context example

![A person working on a laptop displaying data charts on screen](/images/artikel/ai-praktik-membuat-grafik-dari-data-dengan-bantuan-ai/foto-laptop-grafik-data.jpg)
*Photo: Zuko.io Images (Flickr) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:AB_Testing_Results_on_Desktop_Devices.jpg) · license: [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) · accessed 2026-12-31. (modified: resized to 1280px width from Wikimedia Commons). Real-life context example of working with data/charts on a laptop screen.*

## Learning video

[Data dan Diagram - Matematika Kelas 7 (De Aini)](https://www.youtube.com/watch?v=vFL_x6G7SlQ)

> Access note: video embedded from YouTube (`youtube-nocookie` privacy domain), checked 2026-12-31. Title/channel: "Data dan Diagram - Matematika Kelas 7" - De Aini (verified via oEmbed). The video is relevant as an introduction to choosing diagram/chart types (not an official Kemendikdasmen channel). Title/provider/availability may change.

## Summary

- Start from the question: are you comparing, seeing a time trend, or showing proportions?
- AI can help recommend charts, write Excel/Google Sheets steps, and summarize data.
- A good conclusion is based on data, states limits, and does not invent cause-and-effect.
- Always verify numbers, labels, axes, and claims before using a chart.
