---
title: "AI Practice: Ask AI to Explain a Broken Spreadsheet Formula"
date: 2026-12-31
publishedAt: "2026-12-31T11:00:00Z"
lang: en
description: "A hands-on practice for asking AI to explain a broken spreadsheet formula: paste the broken formula, have AI point out the mistake, give a fixed version, then test it."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "spreadsheet", "excel", "google-sheets", "formula", "debug"]
sumber:
  - nama: "Microsoft Support - How to correct a #VALUE! error"
    url: "https://support.microsoft.com/en-us/office/how-to-correct-a-value-error-15e1b616-fbf2-4147-9c0b-0a11a20e409e"
    catatan: "official source; explanation of causes and fixes for #VALUE! errors in Excel; accessed 2026-12-31. Content may change by version."
  - nama: "Microsoft Support - How to correct a #REF! error"
    url: "https://support.microsoft.com/en-us/office/how-to-correct-a-ref-error-822c8e46-e610-4d02-bf29-ec4b8c5ff4be"
    catatan: "official source; causes of #REF! (invalid/deleted/out-of-range reference) and how to fix it; accessed 2026-12-31."
  - nama: "Microsoft Support - How to correct a #N/A error"
    url: "https://support.microsoft.com/en-us/office/how-to-correct-a-n-a-error-a9708411-f82e-4e1b-8a7e-28c28311b993"
    catatan: "official source; causes of #N/A in lookup functions (e.g., value not found) and how to fix it; accessed 2026-12-31."
  - nama: "Google Docs Editors Help - Fix errors in formulas"
    url: "https://support.google.com/docs/answer/3090849"
    catatan: "official source; list of formula errors in Google Sheets (e.g., #DIV/0!, #ERROR!, #N/A, #NAME?, #NUM!, #REF!, #VALUE!) and their general meaning; accessed 2026-12-31. Features may change."
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "official source; practices for clear instructions, context, examples, and iteration; accessed 2026-12-31. Guidance may change."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "official source; prompt strategies (clear instructions, output structure/format, iteration); accessed 2026-12-31. Guidance may change."
  - nama: "Excel Up North (YouTube) - 5 Excel Errors and How To Fix Them | Office 365"
    url: "https://www.youtube.com/watch?v=d68a8V0QOzY"
    catatan: "educational video source (not an official Microsoft channel); relevant for common Excel error examples (####, #DIV/0!, #REF!, #VALUE!, #NAME?) and fixes; checked 2026-12-31 (oEmbed title/channel available); content may change."
image: "/images/artikel/ai-praktik-minta-ai-menjelaskan-rumus-spreadsheet-yang-error/cover.svg"
draft: false
---

Ever written a spreadsheet formula and got `#VALUE!`, `#REF!`, or `#N/A` instead of an answer? It feels like the computer is angry, but won't tell you why.

In this practice, you'll use AI as a formula-debugging partner. You paste the broken formula, explain what it's supposed to do, then ask AI to point out the mistake and suggest a fixed version. The most important part: **you still test the result**.

![Diagram asking AI to explain a broken spreadsheet formula](/images/artikel/ai-praktik-minta-ai-menjelaskan-rumus-spreadsheet-yang-error/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this practice, you can:

- Explain a broken formula to AI with enough context.
- Ask AI to show where the mistake is, not just give a new formula.
- Read the meaning of common spreadsheet errors (`#DIV/0!`, `#VALUE!`, `#REF!`, `#NAME?`, `#N/A`, `#####`).
- Test a fixed formula with a few cases before using it.

## When this practice is useful

- A lookup formula can't find the data (`#N/A`).
- A formula breaks after columns/rows are deleted (`#REF!`).
- A formula fails because the data type is wrong, e.g. text treated like a number (`#VALUE!`).
- A function name is misspelled or not recognized (`#NAME?`).
- The formula returns a value, but the logic is wrong.

## Know the error message first

Before asking AI for help, look at the error message. It helps you write a better prompt.

| Error | Common meaning (short) | Example cause |
|---|---|---|
| `#DIV/0!` | Dividing by zero/blank | `=A2/B2` but B2 is empty |
| `#VALUE!` | Wrong data type/argument | Adding text "10,000" in an incompatible way, or a wrong argument |
| `#REF!` | Invalid cell reference | A referenced column was deleted, or column index is outside the range |
| `#NAME?` | Function/range name not recognized | Typo like `=VLOKUP(...)` |
| `#N/A` | Value not found | VLOOKUP/XLOOKUP looks for a code that doesn't exist |
| `#####` | Column too narrow / result can't be displayed | Column width too small, or a negative date/time value (depending on case) |

Note: the exact meaning can differ between Excel and Google Sheets. If unsure, check the official docs for the app you use.

## Example situation: class score spreadsheet

![Close-up photo of an Excel spreadsheet on a laptop screen](/images/artikel/ai-praktik-minta-ai-menjelaskan-rumus-spreadsheet-yang-error/foto-closeup-excel-spreadsheet.jpg)
*Image: close-up photo of an Excel spreadsheet template on a laptop screen. Texas State Library and Archives Commission (Austin, TX, United States), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Closeup_of_Excel_Spreadsheet_template_to_track_printouts_(29911005444).jpg), license [CC BY 2.0](https://creativecommons.org/licenses/by/2.0). Accessed 2026-12-31. Unchanged (copied to local size only).*

Suppose you have simple data:

| A (Code) | B (Name) | C (Score) |
|---|---|---|
| S01 | Ani | 85 |
| S02 | Budi | 90 |
| S03 | Cici | 78 |

You want to get a score based on the code in cell `E2`, but the formula returns an error.

## Steps

![Flow for debugging a spreadsheet formula with AI](/images/artikel/ai-praktik-minta-ai-menjelaskan-rumus-spreadsheet-yang-error/diagram-debug-rumus.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

### Step 1 — Paste the broken formula and give context

Don't just send "why is this error?". AI needs context.

**Prompt:**

```text
I use Google Sheets (Indonesia locale, semicolon argument separator).
My data:
A1:C4 = Code, Name, Score
Example: S01 Ani 85; S02 Budi 90; S03 Cici 78.

My formula in F2:
=VLOOKUP(E2;A2:C4;4;0)

Formula goal: get the Score based on the Code in E2.
Result: #REF! error.

Please explain where the mistake is, why that error appears,
then give the fixed formula. Don't use IFERROR yet.
```

Why this prompt works:

- It includes the app and locale/separator.
- It includes the data structure.
- It includes the exact formula.
- It includes the formula goal.
- It includes the error message.
- It sets a constraint: don't hide the error yet.

### Step 2 — Ask AI to point out the mistake

If AI immediately gives a new formula, ask for the explanation first.

**Follow-up prompt:**

```text
Before giving a new formula, explain:
1. Which part of the formula is wrong.
2. Why Excel/Sheets returns #REF! in this case.
3. What I should check in my data.
```

For the example above, the main mistake is **column index 4**, while range `A2:C4` only has 3 columns (A=1, B=2, C=3). That's why it returns `#REF!`.

### Step 3 — Ask for the fixed version

After the cause is clear, ask for the fix.

**Follow-up prompt:**

```text
Now give the fixed formula.
Explain what you changed.
If there's an easier-to-read alternative (e.g. XLOOKUP), mention it too.
```

**Example fix:**

```text
=VLOOKUP(E2;A2:C4;3;0)
```

Change: column index from `4` to `3` because the Score column is the 3rd column in range `A2:C4`.

Alternative (if available):

```text
=XLOOKUP(E2;A2:A4;C2:C4)
```

`XLOOKUP` can be easier to read because the lookup column and return column are separate. But availability depends on the app/version.

### Step 4 — Test with 2-3 cases

This is the step people often skip. "No error" doesn't always mean "correct".

Minimum tests:

- **Normal case:** `E2 = S02` → result should be `90`.
- **Missing data:** `E2 = S99` → see the result (`#N/A` can appear; that's a useful signal).
- **Empty input:** `E2` is empty → what happens?
- **Different data type:** `E2` contains `1` (number) but codes are text like `S01` → does it match?

If a case fails, send it back to AI:

```text
Your fixed formula: =VLOOKUP(E2;A2:C4;3;0)
Test results:
- E2=S02 -> 90 (correct)
- E2=S99 -> #N/A
- E2 empty -> #N/A

I want empty result when E2 is empty, not #N/A.
But if the code is not found, show "Code not found".
Please fix the formula.
```

### Step 5 — Ask for a safer version (if needed)

After the basic formula is correct, ask for a tougher version.

Examples of safer needs:

- Empty cells should not produce errors.
- Missing values should show a clear message.
- The formula should not break when rows are added.

But be careful: don't wrap everything in `IFERROR` too early. `IFERROR` can hide important problems.

**Prompt:**

```text
The basic formula is correct. Now make a safer version.
Requirements:
- If E2 is empty, return blank.
- If code is not found, show "Code not found".
- Don't hide other unrelated errors without a reason.
Explain the trade-offs.
```

## A reusable debug prompt

```text
I use [Excel/Google Sheets], argument separator [comma/semicolon].

Formula goal: [explain the goal].
Formula location: [e.g. F2].
My formula:
[paste formula]

Sample data:
[paste 3-5 rows]

Current result: [error/wrong result]
Expected result: [example correct result]

Please:
1. Explain the cause of the error.
2. Point out the wrong part of the formula.
3. Give a fixed version.
4. Give 2 test cases to confirm the formula is correct.
Don't use IFERROR unless I ask.
```

## Common mistakes when asking AI to fix formulas

- **Not mentioning the app.** Excel and Google Sheets formulas look similar, but aren't always the same.
- **Not mentioning the argument separator.** In some locales, formulas use `;` instead of `,`.
- **Not giving sample data.** AI ends up guessing your table structure.
- **Only saying "fix it".** It's better to ask for the cause first.
- **Using IFERROR too early.** The error disappears, but the root problem remains.
- **Not testing edge cases.** Empty data, duplicates, or wrong data types can create new bugs.

## Learning video

The video below explains some common Excel errors and how to fix them. Note that the interface may differ depending on your Excel version.

[5 Excel Errors and How To Fix Them | Office 365 (YouTube, Excel Up North)](https://www.youtube.com/watch?v=d68a8V0QOzY)

*Access note: YouTube video, checked 2026-12-31. The player uses the `youtube-nocookie` domain. Video content may change or become unavailable depending on the channel owner.*

## Quick exercise

1. Pick one spreadsheet formula you broke before (or create a broken example on purpose).
2. Write a prompt with this format: app, goal, formula, sample data, error, expected result.
3. Ask AI to explain the cause first, then ask for the fix.
4. Test the fixed formula with 3 cases: normal, empty, and not found.

## Check your result

- [ ] I understand the cause of the error (not just the new formula).
- [ ] The fixed formula was tested with normal, empty, and not-found cases.
- [ ] I know when this formula could fail again.

## Summary

- AI can help explain a broken spreadsheet formula when you give enough context.
- Ask AI to explain the **cause** first, not just give a replacement formula.
- Recognize common errors (`#DIV/0!`, `#VALUE!`, `#REF!`, `#NAME?`, `#N/A`, `#####`) so your prompt is more precise.
- Always test the fixed formula with a few cases before applying it to real data.
- You did it well if you can explain why the original formula failed and why the new one is safer.
