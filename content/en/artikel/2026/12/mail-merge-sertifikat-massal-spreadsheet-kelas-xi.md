---
title: "Advanced Mail Merge: Creating Bulk Certificates from Spreadsheet Data (Grade 11)"
date: 2026-12-28
publishedAt: "2026-12-28T06:00:00Z"
description: "A complete guide to mail merge for creating bulk certificates from spreadsheet data. Practice: one certificate template, 30 names filled automatically, ready to print or save as PDF."
kelas: "XI"
elemen: "TIK"
topik: ["aplikasi-perkantoran", "pengolah-kata", "mail-merge", "spreadsheet"]
tags: ["informatika-sma", "kelas-xi", "tik", "mail-merge", "sertifikat", "word", "excel", "google-sheets"]
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "official curriculum/CP reference for Informatics; the ICT element covers using office applications for productivity. Check the latest applicable CP version/document; accessed 2026-12-28."
  - nama: "Microsoft Support - Use mail merge for bulk email, letters, labels, and envelopes"
    url: "https://support.microsoft.com/en-us/office/use-mail-merge-for-bulk-email-letters-labels-and-envelopes-f488ed5b-b849-4c11-9cff-932c49474705"
    catatan: "official documentation for the mail merge workflow in Word; accessed 2026-12-28."
  - nama: "Microsoft Support - Mail merge using an Excel spreadsheet"
    url: "https://support.microsoft.com/en-us/office/mail-merge-using-an-excel-spreadsheet-858c7d7f-5cc0-4ba1-9a7b-0a948fa3d7d3"
    catatan: "official documentation for Word mail merge using an Excel data source; accessed 2026-12-28."
  - nama: "Google for Developers - Mail merge in Google Docs"
    url: "https://developers.google.com/workspace/docs/api/samples/mail-merge"
    catatan: "official example of a mail merge path in the Google ecosystem (Docs/Sheets/API) as an alternative; accessed 2026-12-28."
image: "/images/artikel/mail-merge-sertifikat-massal-spreadsheet-kelas-xi/cover.svg"
lang: en
draft: false
---

The class competition committee has finished judging. Now 30 participants need certificates. If you type each name one by one, check it, then print it... time runs out and typos become likely.

The solution: **mail merge**. You only need **one certificate template** and **one data table** (30 names). The spreadsheet provides the data, Word fills in the names automatically — and all certificates are ready to print or save as PDF.

![Mail merge diagram for bulk certificates from spreadsheet data](/images/artikel/mail-merge-sertifikat-massal-spreadsheet-kelas-xi/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After studying this material, you should be able to:

- Explain the mail merge concept (template + data source + merge field).
- Prepare clean spreadsheet data for bulk certificates.
- Connect a Word certificate template to Excel/Sheets data.
- Generate many certificates (e.g., 30 names) automatically.
- Export/print mail merge results as ready-to-use documents (print/PDF).

## Core concepts

### What is mail merge?

**Mail merge** is a feature for creating many documents from one template by pulling data from a data source. The parts that change (such as name, class, award) are marked with **merge fields**.

Three main components:

| Component | Role | Certificate example |
|---|---|---|
| **Template (main document)** | Main document design | Word certificate with fixed layout |
| **Data source** | Recipient data table | Excel/Sheets containing Name, Class, Award |
| **Merge field** | Where data goes in | `«Name»`, `«Class»` |

### Why is it a good fit for certificates?

Because certificates follow the same pattern: same design, only recipient identity changes. Mail merge avoids:
- copy-pasting names one by one,
- name typos,
- layout shifts caused by manual editing.

### Word+Excel vs Google path

| Path | Good for | Notes |
|---|---|---|
| **Word + Excel (main)** | Printed/PDF certificates, precise layout control | Most common for certificates; built-in Word Mailings feature |
| **Google Docs + Sheets** | Online collaboration | Possible via add-ons/Apps Script/Docs API; built-in features are less complete than Word Mailings |
| **Canva/other design tools** | Quick visual design | Has bulk create features, but workflow/features depend on platform |

This article focuses on the **Word + Excel** path because it's the most direct for "ready to print/PDF" needs.

## Sample certificate data (30 names)

Prepare a spreadsheet with clear headers. Example columns:

| No | Name | Class | Award | Date |
|---:|---|---|---|---|
| 1 | Adit Pratama | XI-1 | 1st Place Poster Contest | December 28, 2026 |
| 2 | Bima Sakti | XI-1 | 2nd Place Poster Contest | December 28, 2026 |
| 3 | Citra Dewi | XI-2 | Active Participant | December 28, 2026 |
| ... | ... | ... | ... | ... |
| 30 | Zahra Putri | XI-6 | Active Participant | December 28, 2026 |

Data rules:
- first row = **headers** (Name, Class, Award, Date);
- one row = one certificate recipient;
- names must be final (double-check before merge);
- no empty rows in the middle.

![A person working on a laptop at a desk](/images/artikel/mail-merge-sertifikat-massal-spreadsheet-kelas-xi/foto-orang-bekerja-laptop.jpg)
*Photo: Shixart1985 (Wikimedia Commons) · [Focused individual working on a laptop at a desk with a planner and smartphone in a cozy indoor setting.jpg](https://commons.wikimedia.org/wiki/File:Focused_individual_working_on_a_laptop_at_a_desk_with_a_planner_and_smartphone_in_a_cozy_indoor_setting.jpg) · license: [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) · accessed 2026-12-28. (modified: resized to 1280px width).*

## Practice: one template, 30 names, ready to print/PDF

### Step 1 — Prepare data in Excel

1. Open Excel (or Google Sheets then download as `.xlsx`).
2. Create columns: `No`, `Name`, `Class`, `Award`, `Date`.
3. Fill in 30 participant rows.
4. Save the file, e.g., `certificate-data.xlsx`.
5. **Close the Excel file** before connecting it to Word (to avoid file access issues).

**Expected result:** a clean data file ready to use as a data source.

### Step 2 — Prepare the certificate template in Word

1. Open Microsoft Word, create a new document (or open an existing certificate design).
2. Set page size (e.g., A4 Landscape: Layout → Size → A4, Orientation → Landscape).
3. Design the certificate: "CERTIFICATE" title, opening text, name area, award, date, signature.
4. In the name position, temporarily type a placeholder like `[NAME]` (it will be replaced by a merge field).

**Expected result:** a neat certificate template, with only the data area left to be filled automatically.

### Step 3 — Connect the template to Excel data

1. In Word, open the **Mailings** tab.
2. Click **Select Recipients** → **Use an Existing List...**
3. Select `certificate-data.xlsx` → Open.
4. Select the correct sheet (e.g., Sheet1) → make sure "First row of data contains column headers" is checked → OK.

**Expected result:** Word is connected to the data source; Insert Merge Field becomes active.

### Step 4 — Insert merge fields

1. Select the `[NAME]` placeholder in the template.
2. Click **Insert Merge Field** → choose **Name**.
3. Repeat for other fields: `Class`, `Award`, `Date`.

Example result in the template:

```text
Awarded to:
«Name»
Class: «Class»
As: «Award»
Date: «Date»
```

**Expected result:** the template contains merge fields, not manual names.

### Step 5 — Preview results

1. Click **Preview Results** in the Mailings tab.
2. Use Next/Previous arrows to view recipients 1, 2, 3, ... 30.
3. Check: correct names, correct spelling, layout not shifted, no empty fields.

**Expected result:** each name appears according to the Excel data.

### Step 6 — Finish: print or save as PDF

Choose one:

**A. Print directly:**
- Click **Finish & Merge** → **Print Documents...**
- Choose All / Current record / range.

**B. Save as a merged document (can be reviewed/edited first):**
- Click **Finish & Merge** → **Edit Individual Documents...**
- Choose All → OK. Word creates a new document containing all certificates (30 pages).
- Save as PDF: **File → Save As / Export → PDF**.

**C. Send email (for letters/emails, not printed certificates):** not used for this case.

**Expected result:** 30 certificates are ready to print or saved as PDF.

## Check your result

- [ ] The number of merged pages/documents = number of data rows (30).
- [ ] Names in several samples (start, middle, end) match Excel.
- [ ] No empty fields (`«Name»` still showing = field not connected/filled).
- [ ] Layout doesn't shift (long names still fit).
- [ ] The PDF file opens and is clearly readable.

## Common mistakes

- **Excel file still open when connected.** Can cause errors/connection failure. Close it first.
- **Column headers changed after connecting.** Merge fields no longer match. Don't rename headers after mapping.
- **Wrong name spelling in source data.** Mail merge only fills what's in the data — garbage in, garbage out. Check data first.
- **Long names break layout.** Provide enough name space; use a flexible font size.
- **Forgetting to preview before mass printing.** Always preview a few records first to avoid wasting paper.
- **Empty rows in Excel.** Can produce blank certificates.

## Quality tips

- Use a clear and elegant name font, but keep it readable.
- Save the final PDF for archiving (more stable when printed on another computer).
- Add a certificate number column (`Certificate_No`) so each certificate has a unique identity.
- If verification is needed, add a QR code/verification link (advanced concept).
- Test print 1 page before printing 30 sheets.

## Learning video

[Cara Mudah Membuat Banyak Sertifikat dengan Mail Merge di Microsoft Word (Tutorial Bikin Sertifikat) - Hari Aspriyono](https://www.youtube.com/watch?v=W-nws5URtI8)

> Access note: the video is embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-28. Title/channel/availability may change. The video was selected because it is highly relevant to the practice of creating bulk certificates using Word mail merge from Excel data; it is not a substitute for this article's explanation.

## Quick practice

1. Create an Excel file with 10 classmates' names (Name, Class, Award).
2. Create a simple certificate template in Word.
3. Perform mail merge up to Preview Results.
4. Generate a merged document (Edit Individual Documents) then save as PDF.
5. Challenge: add a `Certificate_No` column and display it in the template.

## Summary

- **Mail merge** combines one template with many data rows so bulk documents can be created automatically.
- For certificates: prepare **clean data** (Excel/Sheets) + a **Word template** + **merge fields**.
- Main flow: Select Recipients → Insert Merge Field → Preview → Finish & Merge.
- Results can be **printed** directly or saved as **PDF**; always check spelling and preview before mass production.
