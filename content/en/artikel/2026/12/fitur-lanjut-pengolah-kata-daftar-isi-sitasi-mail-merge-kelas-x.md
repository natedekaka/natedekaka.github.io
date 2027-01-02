---
title: "Advanced Word Processing Features: Automatic Table of Contents, Citations, and Mail Merge (Grade X)"
date: 2026-12-25
publishedAt: "2026-12-25T04:14:06Z"
description: "A practical guide for Grade X Informatics (TIK): build an automatic table of contents from heading styles, insert citations and a bibliography in APA/MLA/Chicago style, and run a mail merge for letters and bulk email in Google Docs and Microsoft Word. Includes a dummy-data case study and common pitfalls."
kelas: "X"
elemen: "TIK"
topik: ["aplikasi-perkantoran", "pengolah-kata", "google-workspace"]
tags: ["informatika-sma", "kelas-x", "tik", "pengolah-kata", "daftar-isi", "sitasi", "mail-merge", "google-docs", "microsoft-word"]
sumber:
  - nama: "Kemendikdasmen - Kurikulum Informatika SMA Kelas X"
    url: "https://kurikulum.kemdikdasmen.go.id/informatika-x"
    catatan: "official reference for the TIK element; site was unreachable during drafting (2026-12-25), verify the official learning outcomes in the latest curriculum document"
  - nama: "Google Docs Editors Help - Add a title, heading, or table of contents in a document"
    url: "https://support.google.com/docs/answer/116338"
    catatan: "creating, formatting, and refreshing a table of contents in Google Docs; pageless format note; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - View document outlines, rulers, & non-printing characters"
    url: "https://support.google.com/docs/answer/6367684"
    catatan: "document outline for navigating headings; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - Add citations and a bibliography"
    url: "https://support.google.com/docs/answer/10090962"
    catatan: "MLA 8, APA 7, Chicago Author-Date 17 styles; adding sources, citations, and a bibliography; English-only generated elements note; accessed 2026-12-25"
  - nama: "Google Docs Editors Help - Insert and use variable chips"
    url: "https://support.google.com/docs/answer/13584275"
    catatan: "variable chips for a single-document template; work/school account eligibility; accessed 2026-12-25"
  - nama: "Gmail Help - Send personalized emails with mail merge"
    url: "https://support.google.com/mail/answer/12921167"
    catatan: "Gmail mail merge: eligible plans, merge tags, 1,500 recipients per message and per day limits, feature restrictions; accessed 2026-12-25"
  - nama: "Google Docs API samples - Mail merge with Docs API"
    url: "https://developers.google.com/workspace/docs/api/samples/mail-merge"
    catatan: "official sample for generating documents from a template using text or Google Sheets data; accessed 2026-12-25"
  - nama: "Microsoft Support - Insert a table of contents"
    url: "https://support.microsoft.com/en-us/word/training/insert-a-table-of-contents"
    catatan: "automatic table of contents in Word from heading styles and how to update it; accessed 2026-12-25"
  - nama: "Microsoft Support - Add or change sources, citations, and bibliographies"
    url: "https://support.microsoft.com/en-us/word/add-or-change-sources-citations-and-bibliographies"
    catatan: "citations, Source Manager, Bibliography/Works Cited, and changing styles in Word; accessed 2026-12-25"
  - nama: "Microsoft Support - Use mail merge for bulk email, letters, labels, and envelopes in Word"
    url: "https://support.microsoft.com/en-us/word/use-mail-merge-for-bulk-email-letters-labels-and-envelopes"
    catatan: "Word mail merge document types and data sources; accessed 2026-12-25"
  - nama: "Microsoft Support - Use mail merge in Word to send bulk email messages"
    url: "https://support.microsoft.com/en-us/word/use-mail-merge-in-word-to-send-bulk-email-messages"
    catatan: "Word email mail merge steps, MAPI email program requirement, Cc/Bcc and attachment limits; accessed 2026-12-25"
  - nama: "Microsoft Support - Word Features Comparison: Word for the web vs Desktop"
    url: "https://support.microsoft.com/en-us/word/word-features-comparison-word-for-the-web-vs-desktop"
    catatan: "Word desktop vs Word for the web feature comparison (table of contents, citations, bibliography, mail merge); accessed 2026-12-25"
  - nama: "BPK JDIH - UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "legal basis for personal data protection in Indonesia; accessed 2026-12-25"
image: "/images/artikel/fitur-lanjut-pengolah-kata-daftar-isi-sitasi-mail-merge-kelas-x/cover.svg"
draft: false
lang: en
---

Picture yourself putting together a class event report or a paper for a school assignment. Every time you add a chapter, the page numbers in your table of contents shift, so you retype it. Every time you quote a new source, the bibliography has to be tidied up again. Then the committee asks for 30 invitation letters with different recipient names—and you copy-paste them one by one.

Three advanced word processing features solve those problems: an **automatic table of contents**, **automatic citations and bibliography**, and **mail merge**. This article shows how they work in **Google Docs** and **Microsoft Word**, complete with dummy-data examples and the pitfalls that come up most often.

![Three advanced word processing features: automatic table of contents from heading styles, citations and bibliography, and mail merge with one template for many recipients](/images/artikel/fitur-lanjut-pengolah-kata-daftar-isi-sitasi-mail-merge-kelas-x/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After reading and trying this article, you can:

- Explain the benefits of an automatic table of contents, citations, and mail merge compared with manual work.
- Build an automatic table of contents from heading styles in Google Docs and Microsoft Word, then refresh it.
- Insert citations and a bibliography automatically using APA, MLA, or Chicago style.
- Explain mail merge in Word as well as the official Google Docs routes: Gmail mail merge, variable chips, and add-ons/Apps Script/Docs API.
- Practice data ethics and privacy when sending letters or bulk email.

## 1. Why advanced word processing features?

Short documents are fine with plain typing. Problems show up in long documents—research reports, papers, portfolios—and in batch work such as invitations, certificates, or announcement emails.

| Task | Manual way | With advanced features |
|---|---|---|
| Table of contents | Retyped whenever a chapter changes | Built from heading styles; just **Refresh** / **Update** |
| Bibliography | Retyped whenever a source is added | Generated automatically from citation data |
| Bulk letters/email | Copy-paste and change names one by one | One template + a data table → many personalized copies |

These features are not just "magic buttons". They work because the **document is structured**: titles use heading styles, sources are recorded properly, and recipient data lives in a clean table.

## 2. Map of the three features

| Feature | Purpose | Google Docs | Microsoft Word |
|---|---|---|---|
| **Automatic table of contents** | Builds a chapter list from heading styles | **Insert > Page elements > Table of contents** | **References > Table of Contents** |
| **Citations & bibliography** | In-text citations + automatic bibliography | **Tools > Citations** (MLA 8, APA 7, Chicago Author-Date 17) | **References > Citations & Bibliography** |
| **Mail merge** | One template + data → many letters/emails | No built-in document mail merge; see the official routes in section 5 | **Mailings > Start Mail Merge** (Word desktop) |

> **Web version note:** in Word for the web, a table of contents is available, but **Citations**, **Bibliography**, and **Mail Merge** are desktop-only.

![Feature map: table of contents and citations are available in Google Docs and Word; physical letters use Word desktop, personalized email uses Gmail mail merge, a single document uses variable chips, and many documents use add-ons/Apps Script/Docs API](/images/artikel/fitur-lanjut-pengolah-kata-daftar-isi-sitasi-mail-merge-kelas-x/peta-fitur.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## 3. Automatic table of contents

### 3.1 Concept: heading styles are the foundation

An automatic table of contents is **not** a list you type. The app reads it from paragraphs that use **Heading 1–6 styles**. So the first rule: do not rely on manual bold or big font sizes—apply a heading style.

A common report structure:

- **Heading 1** for chapters: Introduction, Method, Results and Discussion, Conclusion.
- **Heading 2** for subsections: for example "3.1 Event Data" under "Results and Discussion".

### 3.2 Google Docs

1. Select the chapter title, then on the toolbar click **Normal text** and choose **Heading 1** (or **Format > Paragraph styles > Heading 1**). For subsections, use **Heading 2**.
2. Put the cursor where the table of contents should go, usually after the title page.
3. Click **Insert > Page elements > Table of contents**, then choose a look: with or without page numbers.
4. After adding or changing chapters, click the table of contents, then click the **Refresh** icon at the top left. To adjust formatting, indentation, and which heading levels appear, open **More options** on the table of contents (right panel).
5. For quick on-screen navigation, open **View > Show outline**. The outline panel on the left lists headings; click one to jump to that section.

> **Note:** in *pageless* format, the table of contents formatting cannot be changed. For reports you will print, use *pages* format.

### 3.3 Microsoft Word

1. Select the chapter title, then click **Home > Styles > Heading 1** (and **Heading 2** for subsections).
2. Put the cursor where the table of contents should go, then click **References > Table of Contents** and choose an automatic style.
3. After the document changes, right-click the table of contents and choose **Update Field**; or click **References > Update Table > Update entire table** (to update page numbers only, choose **Update page numbers only**).
4. If an entry is missing, the title usually is not using a heading style. Apply the correct style, then **References > Update Table > Update entire table**.

### 3.4 Table of contents pitfalls

| Pitfall | Consequence | Fix |
|---|---|---|
| Typing the table of contents manually | Page numbers are wrong whenever content changes | Use an automatic table of contents |
| Titles only bolded, not Heading style | Not included in the table of contents | Apply Heading 1–6 |
| Forgetting Refresh/Update after adding a chapter | Old entries remain | Refresh / Update before sending or printing |
| Showing every heading level | The table of contents gets long | Limit to Heading 1–2 (set in More options / Heading levels) |
| Pageless document in Google Docs | Table of contents formatting cannot be changed | Use pages format for print reports |

## 4. Automatic citations and bibliography

### 4.1 Concept: in-text citations + bibliography

A **citation** marks a source inside the text, for example `(BPS, 2025)`. A **bibliography** is the full list of sources at the end of the document. Common styles:

- **APA** (7th ed.) — common in social sciences and education.
- **MLA** (8th ed.) — common in language and literature.
- **Chicago Author-Date** (17th ed.) — common in history and some other fields.

The automatic feature keeps formatting consistent, but **the accuracy of the source data is still your responsibility**.

> **A citation is not a footnote.** A *footnote* (**Insert > Footnote**) is for extra notes at the bottom of the page; the **Citations** tool is for recording sources and building a bibliography.

### 4.2 Google Docs

1. Open **Tools > Citations**. In the sidebar, choose a style: **MLA** (8th), **APA** (7th), or **Chicago Author-Date** (17th).
2. Click **+ Add citation source**. Choose the source type and how you accessed it. For websites or online newspapers, you can search by URL; for books, use an ISBN.
3. Fill in the available fields. Fields marked with a blue asterisk are recommended. Click **+ Contributor** to add another author, and mark it as an organization when the author is an institution (for example Kemendikdasmen).
4. Click **Add citation source**.
5. Put the cursor at the end of the sentence you are citing. In the sidebar, hover over the source, then click **Cite**.
6. If a `#` appears in the text, replace it with the page number or delete it.
7. Put the cursor where the bibliography should go (usually the end of the document), then click **Insert bibliography** at the bottom of the sidebar.
8. To edit or delete a source, click the **⋮** menu on the source, then choose **Edit** or **Delete**.

> **Language note:** the Citations tool is available in all languages, but the elements it generates automatically—the "Bibliography" heading, "edited by", and so on—appear in English. You can translate them manually after inserting them.

### 4.3 Microsoft Word

1. Open **References > Citations & Bibliography**, then choose a style in **Style** (for example APA, MLA, Chicago, or IEEE).
2. Put the cursor at the end of the sentence, click **Insert Citation > Add New Source**. If the source details are incomplete, choose **Add New Placeholder**.
3. In the **Create Source** dialog, choose **Type of Source**, fill in the details, then click **OK**. The source is saved and can be reused via **Manage Sources**.
4. For the bibliography, click **Bibliography > Bibliography** (or **Works Cited** for MLA style). The list is generated automatically from the cited sources.
5. To change the style, choose another style in the **Citations** pane; all references in the bibliography change too.

> **Works Cited vs Bibliography:** *Works Cited* lists the sources you actually cited; a *bibliography* lists all sources you consulted. In Word for the web, Citations and Bibliography are not yet available—use Word desktop.

### 4.4 Citation ethics

- Do not invent authors, years, titles, or URLs. Verify against primary sources.
- Record the access date for web sources, especially fast-changing technology topics.
- Use quotation marks and page numbers for direct quotes; otherwise paraphrase with a citation.
- Match the style required by your teacher or assignment.
- The automatic tool does not check correctness—you are responsible.

### 4.5 Practice: three dummy sources

Create a practice document, then:

1. In Google Docs, open **Tools > Citations** and choose **APA**.
2. Add three dummy sources: one book, one website, one news article. Fill in author, year, title, and URL/ISBN.
3. Insert citations in three different sentences with the **Cite** button.
4. Click **Insert bibliography** at the end of the document.
5. Change the style to **MLA** or **Chicago Author-Date** and compare the results. If you use Word, repeat the same steps with **References > Citations & Bibliography**.

## 5. Mail merge: one template, many recipients

### 5.1 Concept

**Mail merge** combines three components:

1. **Document template** — a letter, certificate, label, or email with the same content.
2. **Data source** — a table in Excel or Google Sheets: one row = one recipient, one column = one field (Name, Class, Email).
3. **Merge field** — a marker in the template replaced with values from the data source, for example `«Nama»` in Word or `@firstname` in Gmail.

The result: one personalized copy for each data row.

### 5.2 Microsoft Word (built-in)

Word has a built-in mail merge. Steps for letters:

1. Prepare the data in Excel or Google Sheets: the first row holds headers (for example Nama, Kelas, Email), one row per recipient, no blank rows.
2. In Word, click **Mailings > Start Mail Merge > Letters**. For other types, choose **E-mail Messages**, **Envelopes**, **Labels**, or **Directory**.
3. Write the letter body. Insert fields via **Mailings > Greeting Line** or **Address Block**; for other fields (Nama, Kelas), use **Insert Merge Field**.
4. Click **Mailings > Select Recipients**, then choose the data source (for example an Excel spreadsheet).
5. Click **Preview Results**, then **Next** / **Previous** to check each recipient.
6. Click **Finish & Merge**, then choose **Edit Individual Documents** (to review the results), **Print Documents**, or **Send Email Messages**.

For **email**:

- Choose **Mailings > Start Mail Merge > E-mail Messages**.
- The computer must have a MAPI-compatible email program (for example Outlook or Gmail).
- After **Select Recipients** and inserting fields, choose **Finish & Merge > Send E-mail Messages**; pick the email address column, type a subject, choose **HTML** or **Plain text** format, then choose which records to send (**All**, **Current record**, or **From–To**).
- Word sends an individual message to each address. You **cannot** add other recipients in Cc/Bcc and **cannot** attach files—use links if needed.

Save the main document so the connection to the data source is kept; when you reopen it, answer **Yes** if Word asks to keep the connection.

### 5.3 Google Docs: no built-in document mail merge

As of December 2026, Google Docs **does not have a built-in document Mail Merge menu**. Google provides several official routes:

| Need | Official route | Notes |
|---|---|---|
| Personalized bulk email | **Gmail mail merge** | Only on certain Workspace plans; max 1,500 recipients per message and per day |
| One template document filled manually | **Variable chips** in Google Docs | Eligible work/school accounts; the value applies everywhere |
| Many documents from Sheets rows | **Add-on, Apps Script, or Docs API** | Requires school admin approval; an official Docs API sample is available |

#### a. Gmail mail merge

1. In Gmail, click **Compose**. To the right of the **To:** line, click **Use mail merge**, then turn on **Mail Merge**.
2. Add recipients directly, or click **Add from a spreadsheet** (data must be in the first tab and contain text only; choose the **Email**, **First name**, and optional **Last name** columns).
3. In the email body, type `@` then choose a merge tag: `@firstname`, `@lastname`, `@fullname`, `@email`, or a column name from the spreadsheet. Press **Enter** to insert it.
4. Send the email. Each recipient gets a unique copy; their replies arrive as separate threads.

Requirements and limits to know:

- Eligible plans: Workspace Individual, Business Standard, Business Plus, Enterprise Standard, Enterprise Plus, Education Standard, and Education Plus.
- Up to **1,500 recipients** in the To line per message and up to **1,500 recipients per day**. The total daily sending limit for work/school accounts is 2,000 emails; the remaining 500 are for regular email.
- Cannot be used with **Reply**, **Forward**, **Schedule send**, **Confidential mode**, **plain text** email, or a **delegated** account.
- Merge tags cannot be used in the subject line or hyperlinked text. Only one recipient in Cc/Bcc, and Cc/Bcc cannot be used when recipients come from a spreadsheet.
- An **unsubscribe** link is added automatically at the bottom of each email. Attachments are included in every copy, which can use up storage—upload to Google Drive and share a link if needed.
- If a column header contains special characters, the merge tag is identified by position (for example `@A`); email addresses with special characters are considered invalid. Missing values cause an error—you can enter a default value.

#### b. Variable chips in Google Docs

Best for **one template document** filled manually, for example a letter for one student:

1. Open **Insert > Smart chips > Variables** (or type `@` and choose **Variable**).
2. Click **Insert new variable**, give it a name (for example `Nama`, `Kelas`).
3. Click the chip and enter its value. Changing the value applies to **every place** that chip is used.
4. Open **Tools > Variables** to create, rename, insert, or delete variables. Deleting one in the panel removes every instance in the document.

Variable chips are only available for eligible work or school accounts.

#### c. Add-ons, Apps Script, or Docs API

To create **many documents** from Google Sheets rows (letters, certificates, PDFs), use:

- An **add-on** from the Google Workspace Marketplace—check your school admin's permissions and its privacy policy before installing.
- **Apps Script** for custom automation.
- **Docs API**—Google provides the official *Mail merge with Docs API* sample that reads data from text or Google Sheets and generates documents from a template.

### 5.4 Case study: event invitations from dummy data

Suppose Grade X is sending parent meeting invitations. Dummy data in Sheets/Excel:

| Nama | Kelas | Email |
|---|---|---|
| Siswa A | X-A | siswa.a@contoh.sch.id |
| Siswa B | X-A | siswa.b@contoh.sch.id |
| Siswa C | X-B | siswa.c@contoh.sch.id |
| Siswa D | X-B | siswa.d@contoh.sch.id |

- **In Word:** follow the steps in 5.2—**Start Mail Merge > Letters**, choose the Excel data, insert the `Nama` and `Kelas` fields, **Preview Results**, then **Finish & Merge > Edit Individual Documents** to check the four letters before printing.
- **In Google Docs:** choose the route that fits—for announcement emails use **Gmail mail merge**; for one letter filled manually use **variable chips**; for four letters or PDFs at once use an **add-on/Apps Script/Docs API**.

### 5.5 Mail merge pitfalls

| Pitfall | Consequence | Fix |
|---|---|---|
| Dirty data: extra spaces, inconsistent capitalization, wrong emails | "Halo,  siswa a" or failed deliveries | Clean up with `TRIM`/`PROPER`, check email formats |
| Blank rows or duplicates | Duplicate or empty letters | Remove blank rows and duplicates |
| Headers not on one row or merged cells | Fields cannot be read | One table, one header row, no merges |
| Special characters in headers/emails | Merge tag becomes `@A` or email is invalid | Use letters and numbers only |
| Sending in bulk without a test | Wrong names sent to everyone | Preview Results or send to yourself first |
| Large attachments in Gmail | Storage fills up quickly | Upload to Drive and share a link |
| Personal data spread around | Privacy violation | Use dummy data for practice; ask teacher/school permission |

## 6. Google Docs vs Microsoft Word comparison

| Feature | Google Docs | Microsoft Word (desktop) | Word for the web |
|---|---|---|---|
| Automatic table of contents | Yes, from Heading 1–6 + **Refresh** | Yes, from heading styles + **Update Field** | Yes |
| Citations & bibliography | Yes: MLA 8, APA 7, Chicago Author-Date 17 | Yes: APA, MLA, Chicago, IEEE, and more | No |
| Document mail merge | No built-in; add-on/Apps Script/Docs API | Yes: **Mailings > Start Mail Merge** | No |
| Email mail merge | Gmail mail merge (certain Workspace plans) | Yes, via a MAPI email program (Outlook/Gmail) | No |
| Notes | Citations generated elements are in English | Styles can be changed; sources managed in Source Manager | Reference and mailing features are desktop-only |

## 7. Ethics & data privacy

- Use **dummy data** for mail merge practice. Do not use real students' names, emails, or grades without permission.
- Law No. 27 of 2022 on Personal Data Protection affirms that personal data must be protected. At school, also follow your teacher's and the admin's policies.
- Ask your teacher or school for permission before sending bulk email/letters, and use an official account.
- Apply data minimization: take only the columns you truly need.
- Do not share recipient data files publicly; set sharing permissions.
- Double-check recipient addresses before sending—bulk email cannot be recalled.

## 8. Practical checklist

- [ ] Chapter and subsection titles use **Heading 1–6** styles, not manual bold.
- [ ] The table of contents is inserted automatically and **Refreshed** / **Updated** after changes.
- [ ] Citation sources are verified; the style (APA/MLA/Chicago) matches the assignment.
- [ ] The bibliography is generated automatically from **Citations**, not retyped.
- [ ] Mail merge data is clean: one header row, no blank rows or duplicates.
- [ ] **Preview Results** or a test send to yourself is done before sending in bulk.
- [ ] Recipient data is dummy or authorized; personal data is not shared.
- [ ] Bulk sending uses an official account and respects limits (for example Gmail max 1,500 recipients per day).

## 9. Exercises

1. Create a document with three chapters (Introduction, Discussion, Conclusion) using **Heading 1** and subsections using **Heading 2**. Insert an automatic table of contents, then add a new chapter and **Refresh/Update** it.
2. Add three dummy sources (book, website, news article) in **APA** style. Insert citations in each chapter, then create the bibliography. Change the style to **MLA** and compare the differences.
3. In Word (if available), create an invitation letter with `Nama`, `Kelas`, and `Email` fields from dummy Excel/Sheets data. Run **Preview Results**, then **Finish & Merge > Edit Individual Documents**.
4. In Google Docs, create a letter template with **variable chips** for `Nama` and `Kelas`, then fill it in for one dummy student.
5. (Optional) Design dummy data for four recipients for **Gmail mail merge** and list the sending limits to watch.


## Supporting video

[Cara Membuat Daftar Isi Otomatis di Word dengan Mudah Bisa untuk Skripsi | Tutorial Microsoft Word](https://www.youtube.com/watch?v=ztvpsb9z11g)

*Access note: This video focuses on creating an automatic table of contents in Word (one feature covered in this lesson). For citations and mail merge, follow the steps in the article and official app guidance. The video is in Indonesian but the concept matches. Video checked 2026-12-29, playable via the YouTube player (`youtube-nocookie` privacy domain). Title/channel may change.*

## Check your result

- [ ] TOC/citations/mail merge were created correctly.
- [ ] The result is neat and updatable (not manual one-by-one).
- [ ] I double-checked the final result before submitting.

## Summary

Three advanced word processing features make documents tidier and batch work faster. The keys: an **automatic table of contents** comes from consistent heading styles—just Refresh or Update; **citations and bibliography** are generated automatically once source data is entered correctly and verified; and **mail merge** is built into Microsoft Word (desktop), while in Google Docs you choose the official route that fits—Gmail mail merge for email, variable chips for a single document, or add-ons/Apps Script/Docs API for many documents. Before sending anything, test first and protect recipients' personal data.
