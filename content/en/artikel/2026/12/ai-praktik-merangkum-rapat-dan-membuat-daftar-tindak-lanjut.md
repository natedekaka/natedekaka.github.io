---
title: "AI Practice: Summarize Meetings and Create Action Items"
date: 2026-12-31
publishedAt: "2026-12-31T09:00:00Z"
lang: en
description: "A hands-on practice for turning messy meeting notes/transcripts into decision summaries and action items: task, owner, deadline, and status."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "rapat", "produktif", "belajar"]
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "official source; clear instructions, context, output format, and iteration; accessed 2026-12-31. Guidance may change."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "official source; prompt strategies (clear instructions, output structure/format, iteration); accessed 2026-12-31. Guidance may change."
  - nama: "The EA Workflow Desk (YouTube) - How to Write Meeting Minutes With Clear Decisions and Action Items"
    url: "https://www.youtube.com/watch?v=DwXfB9DYqII"
    catatan: "educational video source; relevant for turning meetings into decisions and action items (owner/deadline). Checked 2026-12-31 (oEmbed title/channel available); content may change."
image: "/images/artikel/ai-praktik-merangkum-rapat-dan-membuat-daftar-tindak-lanjut/cover.svg"
draft: false
---

Meetings often end with "we discussed it", but it's unclear who does what and by when. Notes pile up, transcripts get long, and follow-ups disappear.

In this practice, you'll use AI to turn messy meeting notes/transcripts into two useful outputs: a **decision summary** and an **action-item list** (task, owner/PIC, deadline, status).

![Diagram of summarizing a meeting into decisions and action items with AI](/images/artikel/ai-praktik-merangkum-rapat-dan-membuat-daftar-tindak-lanjut/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this practice, you can:

- Summarize meeting notes into clear decision points.
- Turn meeting outcomes into a trackable action-item table.
- Flag unclear information instead of inventing owners/deadlines.
- Produce a meeting summary ready to share with the team.

## Before you start: safety first

Before sending notes to AI:

- **Remove sensitive data** (IDs, home addresses, private phone numbers, confidential student data, passwords, private financial data).
- Use role names if needed (e.g., "Event coordinator") or fictional names for examples.
- If the meeting is confidential, follow your organization/school policy on AI use.

## Steps

### Step 1 — Prepare the meeting notes

Collect raw notes. They don't need to be tidy.

**Example notes (fictional):**

```text
Class event committee meeting - Dec 31, 2026
Attendees: Rina, Budi, Sari
- discussed inter-class competition, agreed to hold it in the 2nd week of January
- poster needs to be made, Rina can handle design
- Budi will check food budget needs
- venue not fixed yet, maybe the hall
- teacher invitation not sent yet
- next meeting Friday
```

### Step 2 — Ask AI to summarize decisions

Use a prompt that asks for clear structure.

**Prompt:**

```text
Summarize the meeting notes below.

Output I want:
1) Short summary (3-5 points)
2) Meeting decisions
3) Undecided items
4) Questions to confirm

Rule: do not invent facts. If information is missing, write "Needs verification".

Meeting notes:
[PASTE NOTES]
```

**Expected result:** a short summary, not a copy of all notes.

### Step 3 — Ask for an action-item table

This is the most important part so the meeting leads to action.

**Follow-up prompt:**

```text
From the same meeting notes, create an action-item table with columns:
Task | Owner | Deadline | Status | Notes

Rules:
- Fill owner/deadline only if stated or very clear.
- If unclear, write "Needs verification".
- Do not invent dates.
- Initial status: Not started / In progress / Done.
```

### Step 4 — Check and fix ambiguity

AI can guess owners or deadlines incorrectly. Check row by row.

![Example meeting action-item table with owner and deadline](/images/artikel/ai-praktik-merangkum-rapat-dan-membuat-daftar-tindak-lanjut/diagram-rapat-ke-tindak-lanjut.svg)
*Image: original diagram by Catatan AI dan Informatika Nate (example).*

A good result looks like this:

| Task | Owner | Deadline | Status | Notes |
|---|---|---|---|---|
| Create event poster design | Rina | Needs verification | Not started | Design mentioned, no deadline |
| Check food budget needs | Budi | Needs verification | Not started | Budget details not discussed |
| Confirm event venue | Needs verification | Before Friday meeting | Not started | Venue still "maybe the hall" |
| Send invitations to homeroom teachers | Needs verification | Needs verification | Not started | Owner not mentioned |

Notice: unclear rows are marked **Needs verification**, not guessed.

### Step 5 — Ask for a final shareable version

After you correct it, ask AI to format the final version.

**Follow-up prompt:**

```text
Format this into a concise meeting note ready to send to the team.
Use this format:
- Meeting summary
- Decisions
- Action items (table)
- Items needing verification
Use short, clear language.
```

## Ready-to-use prompt template

```text
You are a meeting notes assistant.

Task:
Turn the meeting notes below into clean meeting minutes.

Output:
1. Summary (max 5 points)
2. Decisions
3. Action-item table (Task | Owner | Deadline | Status | Notes)
4. Items needing verification

Rules:
- Do not invent facts, owner names, or deadlines.
- If information is missing/ambiguous, write "Needs verification".
- Use simple and concise language.

Meeting notes:
[PASTE NOTES]
```

## Common mistakes

- **Sending sensitive data.** Clean it first before using AI.
- **Accepting fake owners/deadlines.** AI sometimes "completes" missing info.
- **Summary too long.** Ask for point/sentence limits.
- **No verification.** Minutes should be checked by meeting participants/coordinator.
- **No task owner.** Without owner and deadline, follow-ups get lost.

## Quick exercise

1. Take notes from your last meeting (or create a fictional example).
2. Ask AI for a decision summary and action-item table.
3. Check every row: are the owner and deadline actually in the notes?
4. Mark unclear items with "Needs verification".
5. Send the final version after you check it.

## Real photo example

![A person taking notes during a meeting at an office desk](/images/artikel/ai-praktik-merangkum-rapat-dan-membuat-daftar-tindak-lanjut/foto-catat-rapat-kantor.jpg)
*Photo: Shixart1985 (own work) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Business_professional_engages_in_note-taking_during_a_meeting_at_a_modern_office_desk.jpg) · license: [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) · accessed 2026-12-31. (changed: resized to 1280px width, JPG compression). Real-world context of meeting note-taking that can be summarized into action items.*

## Learning video

[How to Write Meeting Minutes With Clear Decisions and Action Items (The EA Workflow Desk)](https://www.youtube.com/watch?v=DwXfB9DYqII)

> Access note: video embedded from YouTube (`youtube-nocookie` privacy domain), checked 2026-12-31. Title/channel: "How to Write Meeting Minutes With Clear Decisions and Action Items" - The EA Workflow Desk (verified via oEmbed). Relevant for meeting minutes structure, decisions, and action items (owner/deadline). Title/provider/availability may change.

## Check your result

- [ ] Every action has an owner and deadline (or is marked "TBD").
- [ ] No decisions/actions were invented outside the notes.
- [ ] Sensitive data was masked.
- [ ] The minutes were checked before sharing.

## Summary

- AI can turn messy meeting notes into actionable summaries.
- The most useful output: decisions + action table (task, owner, deadline, status).
- Don't send sensitive data and don't let AI invent owners/deadlines.
- Always verify minutes before sharing with the team.
- You did it well if someone else can immediately see: what was decided and who does what next.
