---
title: "Data Privacy & AI: What You Can and Cannot Upload to ChatGPT"
date: 2026-12-24
publishedAt: "2026-12-23T22:58:33Z"
description: "A complete guide to data privacy when using ChatGPT for students and teachers: where data goes, upload zones, case studies, a 5-question checklist, a class agreement, and official sources."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "etika-ai", "privasi"]
tags: ["ai", "data-privacy", "chatgpt", "etika-ai", "literasi-digital", "informatika-sma", "guru"]
sumber:
  - nama: "OpenAI Help Center - Data controls in ChatGPT"
    url: "https://help.openai.com/en/articles/7730893-data-controls-faq"
    catatan: "model-training settings, temporary chat, data export & deletion; accessed 2026-12-24"
  - nama: "OpenAI Help Center - How your data is used to improve model performance"
    url: "https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance"
    catatan: "personal vs managed workspaces, feedback caveat; accessed 2026-12-24"
  - nama: "OpenAI Help Center - Temporary chat in ChatGPT"
    url: "https://help.openai.com/en/articles/8914046-temporary-chat"
    catatan: "up-to-30-day safety retention and saving rules; accessed 2026-12-24"
  - nama: "Indonesian Law No. 27 of 2022 on Personal Data Protection"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "legal basis for personal data protection in Indonesia; accessed 2026-12-24"
image: "/images/artikel/data-privacy-ai-chatgpt/cover.svg"
draft: false
lang: en
---

A student opens ChatGPT, uploads a screenshot of the class grade list, and types: *"Please chart the comparison and comment on which students need extra help."* Full names, student IDs, and every grade are sent along. The intention is good—learning to visualize data. Yet in five seconds, the personal data of dozens of classmates has left the school device.

Or a teacher pastes an unreleased exam to "check its difficulty". Or you ask AI to tidy project code that still contains an API key.

None of this means "AI is evil". It means **choosing consciously what goes into the prompt box**. This article covers where data goes, what is safe and unsafe to upload, case studies, a practical checklist, and class rules you and your teacher can agree on together.

![Shield over a chat screen with three zones: OK, be careful, and never upload](/images/artikel/data-privacy-ai-chatgpt/cover.svg)

## Learning goals

After reading this article, you can:

- Explain in simple terms where text and files go after being sent to AI.
- Distinguish three upload zones: OK, anonymize first, and never upload.
- Read ChatGPT privacy settings without assuming one toggle solves every risk.
- Decide quickly using 5 questions before pressing `Ctrl+V`.
- Draft class rules for safe and honest AI use.

## 1. Where does data go after you press Enter?

Once you send a prompt or upload a file, its contents are processed on the provider's servers—no longer only on your phone or laptop. The data may sit in **chat history**, **safety logs and backups**, and—depending on settings and account type—**may be used to improve models**.

![Data flow from prompt and files to provider servers, history & retention, model-training setting, plus third-party features and shared links](/images/artikel/data-privacy-ai-chatgpt/alur-data.svg)

### ChatGPT settings verified on 24 Dec 2026

Settings and policies change, so always check the official help pages. As of this writing, OpenAI's documentation states:

| Aspect | Personal plans (Free / Plus / Pro) | Managed workspaces (Business / Enterprise / Edu) |
|---|---|---|
| Model training | **Improve the model for everyone** is on by default; can be turned off in **Settings → Data controls** or via the Privacy Portal | Content is **not** used to train models by default; admin policies still apply |
| Chat history | Remains saved even if training is off; delete chats separately | Follows organization retention rules |
| *Temporary chat* | Stays out of history, does not create/update memories, and is not used to improve models **while temporary**; a copy may be retained up to **30 days** for safety; saving turns it into a regular chat | Same, plus Compliance API access for eligible accounts |
| Thumbs up/down feedback | **Important:** on personal plans, feedback may cause the **entire associated conversation** to be used for training even after opting out | Does not permit training unless the organization opts in |
| Export & account deletion | Available via account settings / Privacy Portal | Managed by the workspace owner |

Two things people often mix up:

- **Memory** (personalization) and **model training** are **two separate settings**. Turning off memory does not automatically turn off training, and vice versa.
- **Temporary chat is not a magic delete button.** It reduces traces in history, but a copy may still be kept temporarily for safety, and data sent to **third-party GPTs/actions** follows those recipients' policies—which may be longer than 30 days.

> **Official links (with official interface screenshots):** see the step-by-step guides at [OpenAI Help Center: Data controls in ChatGPT](https://help.openai.com/en/articles/7730893-data-controls-faq) and [Temporary chat in ChatGPT](https://help.openai.com/en/articles/8914046-temporary-chat). Interfaces change with product versions, so we link to official documentation instead of storing copyrighted screenshots locally.

## 2. Three upload zones

The most practical rule isn't memorizing a long list—it's sorting data into three zones.

![Three zones: green OK, yellow anonymize first, red never upload](/images/artikel/data-privacy-ai-chatgpt/zona-unggahan.svg)

| Zone | Meaning | Examples for students & teachers |
|---|---|---|
| **Green · OK** | No traceable identity, not a secret | Your own practice questions and essay, general formulas, fictional data (`Student A`, `60, 70, 80`), your own code without keys |
| **Yellow · Anonymize first** | Real data, but useful without identities | Grade table → replace names & student IDs; screenshot → blur faces/numbers; document → remove letterhead, date, reference number; code → strip internal URLs & tokens |
| **Red · Never upload** | Sensitive, someone else's, or confidential | Student/national ID, address, phone, real per-student report cards, face photos, passwords/OTP/API keys, card numbers, unreleased exam questions & answer keys, private chats, medical data |

**Remember:** half-done anonymization is not anonymization. A name in a spreadsheet comment, a filename like `Grade_Class_XII_A_2026.xlsx`, or a face in the corner of a screenshot can still identify someone.

### Legal basis in Indonesia

Law No. 27 of 2022 on Personal Data Protection regulates types of personal data, data-subject rights, and obligations of those who process data. Full names, national IDs, phone numbers, addresses, and education data are personal data that need protection. So when uploading student data to any AI service, teachers and schools need a lawful basis, permission, and applicable policies—not just "let's try it". *(Reference: BPK JDIH, Law 27/2022, accessed 24 Dec 2026.)*

## 3. Case studies: what went wrong and what to do

Cases 1–4 are **classroom simulations** (not real incidents). Case 5 is a documented platform policy.

### Case 1 · Class grade chart (simulation)

**Scenario:** A student uploads the full grade table with names and student IDs to ask AI for a chart.

- **Problem:** other students' personal data is sent without permission; name + ID + grade is a sensitive combination.
- **Fix:** make a new table with `Student A, Student B, ...` and grades only, no IDs. Upload that. For individual analysis, use your own data or ask permission and follow school policy.

### Case 2 · Unreleased exam (simulation)

**Scenario:** A teacher pastes the exam script together with the answer key to "check difficulty".

- **Problem:** exam content can be stored in history, and a leak undermines assessment fairness.
- **Fix:** describe the **concept** generally without the actual text, e.g. *"Write 3 intermediate-level Pythagorean theorem practice problems with solutions"*. AI produces new items instead of copying the official script.

### Case 3 · Group chat screenshot (simulation)

**Scenario:** You ask AI to summarize a group chat containing a friend's phone number and address.

- **Problem:** that data is not yours. Summarizing it still means sending third-party data.
- **Fix:** retype the key points in your own words without names, numbers, or addresses; or ask your friend's permission first.

### Case 4 · Project code with an API key (simulation)

**Scenario:** You paste an entire `.env` file containing an API key when asking AI to fix a bug.

- **Problem:** anyone reading the key can use it under your account (and potentially incur charges).
- **Fix:** remove the key, replace it with `API_KEY=...`, then ask for the logic fix. **If a key was already sent or committed: revoke and rotate it at the provider**—deleting the message alone is not enough.

### Case 5 · "I turned off training, so it's safe, right?" (documented)

OpenAI's documentation states that on personal plans, **giving thumbs up/down feedback may cause the entire associated conversation to be used for training**, even after *Improve the model for everyone* is turned off. This is a real example of why privacy settings must not be your only protection: **the safest choice is still not sending sensitive data at all.**

## 4. 5-second checklist before `Ctrl+V`

![Five questions: personal data, someone else's data, secrets/exam, can anonymize, allowed by class rules](/images/artikel/data-privacy-ai-chatgpt/keputusan-5-detik.svg)

1. Is there **personal data** (name, student ID, phone, photo, grades)? → *Yes: don't send.*
2. Does the data **belong to someone else**? → *Yes: ask permission or don't send.*
3. Is it a **secret / unreleased exam / credential**? → *Yes: don't send.*
4. Can it be **replaced with fictional data** without losing the benefit? → *Yes: fully anonymize first.*
5. Is it **allowed by your class agreement & school policy**? → *No: don't send.*

If everything checks out, send the **minimum version**: only what AI genuinely needs to answer.

[Download the full checklist + scenario exercises (Markdown)](/files/ai-privasi/ceklist-data-privacy-ai-en.md)

## 5. Three layers of protection

![Three layers: habits before sending, account settings, and class agreement](/images/artikel/data-privacy-ai-chatgpt/tiga-lapisan.svg)

| Layer | What to do | Who is responsible |
|---|---|---|
| **1. Before sending** | Minimize, anonymize, use samples, ask the data owner | Every student & teacher |
| **2. Account settings** | Review **Settings → Data controls**, consider opting out of training, use *Temporary chat* when needed, delete sensitive history | Account owner (with teacher guidance) |
| **3. Class rules** | OK/never zones, which account to use, output verification, reporting path | Teacher + students together |

## 6. Class rules you can agree on

Rules made together are easier to follow than one-sided bans. Here is a proposal to discuss and adapt to your school's policy:

| # | Proposed rule | Reason |
|---|---|---|
| 1 | Upload only **green-zone** data, or yellow-zone data after full anonymization | Prevents personal data leaving without consent |
| 2 | Other students' data, report cards, and unreleased exams are **never** uploaded | Protects privacy and assessment fairness |
| 3 | Agree on the account and privacy settings at the start of the semester | Avoids using personal accounts for class data |
| 4 | AI output **must be verified**, never submitted raw as your own work | AI can be wrong / hallucinate; protects academic honesty |
| 5 | Do not share *share links* of chats containing class data | Links can spread beyond intent |
| 6 | If something was uploaded by mistake: **report immediately**, delete, and rotate keys if any | Fast response reduces harm instead of hiding it |

> **Suggested educational response:** repeated violations → written reflection + discussion with teacher/class chair, not public shaming. The goal is building habits, not punishment.

[Download the Class AI Agreement template (editable Markdown)](/files/ai-privasi/kesepakatan-kelas-ai-en.md)

## Common misconceptions

| Misconception | Reality |
|---|---|
| "If I pay / use a school account, my data is definitely not used" | Policies differ by plan and workspace; check official docs and school policy |
| "Temporary chat means the data disappears immediately" | Not saved to history and not used for training, but a copy may be kept up to 30 days for safety |
| "Training is off, so I can upload anything" | History remains; feedback may use the conversation; sensitive data still shouldn't be sent |
| "I'm only asking it to tidy things up, so it's fine" | Tidying still means sending the content to the provider |
| "If I delete my name, the data is anonymous" | Student ID, phone, photo, comments, or filename can still identify someone |
| "AI keeps secrets like a doctor or teacher" | AI is a technology service with a data policy, not a professional confidentiality relationship |

## Learning videos

[ChatGPT Privacy: What Not to Share and When to Double-Check (OpenAI Academy)](https://www.youtube.com/watch?v=dfAZbuAQxi8)

*Official video: OpenAI Academy via YouTube. Accessed 2026-12-24.*

[Is AI reading your chats? Where your data goes in ChatGPT, Claude and Gemini (Kieran Cornwall)](https://www.youtube.com/watch?v=0GAg5giWR4g)

*Independent explainer via YouTube. Accessed 2026-12-24.*

## Class exercises & discussion

1. **Classify** these into green/yellow/red: (a) your own essay, (b) grade table with student IDs, (c) a friend's chat snippet, (d) a general physics formula, (e) a `.env` file with a token.
2. **Rewrite for the green zone:** turn *"Analyze Budi's grades, student ID 12345, Class XII Science 1"* into an anonymous prompt that is still useful.
3. **Check settings:** open **Settings → Data controls** (or ask your teacher to demo). Note the training setting on the account in use.
4. **Role-play:** one student is the "data owner", one the "AI user", one the "school admin". Simulate asking permission before analyzing a friend's data.
5. **Agree on rules:** download the Class AI Agreement template, discuss items 1–6, and sign together.

## Summary

Once data is sent to AI, you cannot guarantee every copy is gone. So **prevent it upstream**: send only what's needed, anonymize before uploading, and never enter student personal data, credentials, or unreleased exam content. Account settings like *Data controls* and *Temporary chat* reduce risk, but do not replace safe habits—and a class agreement agreed together makes those habits consistent.

## References

- OpenAI Help Center. *Data controls in ChatGPT*. https://help.openai.com/en/articles/7730893-data-controls-faq (updated & accessed 2026-12-24).
- OpenAI Help Center. *How your data is used to improve model performance*. https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance (updated & accessed 2026-12-24).
- OpenAI Help Center. *Temporary chat in ChatGPT*. https://help.openai.com/en/articles/8914046-temporary-chat (updated & accessed 2026-12-24).
- OpenAI. *Consumer Privacy*. https://openai.com/consumer-privacy/ (accessed 2026-12-24).
- BPK JDIH. *UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi* (Indonesian Law No. 27 of 2022 on Personal Data Protection). https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022 (accessed 2026-12-24).
