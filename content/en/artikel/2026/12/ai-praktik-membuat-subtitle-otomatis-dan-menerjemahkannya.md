---
title: "AI Practice: Creating Automatic Subtitles and Translating Them"
date: 2026-12-31
publishedAt: "2026-12-31T15:00:00Z"
description: "A practical guide to adding automatic subtitles to a short video, then reviewing and translating them into English so the video is clearer and more accessible."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "subtitle", "caption", "terjemahan", "video-pembelajaran", "aksesibilitas"]
sumber:
  - nama: "YouTube Help - Use automatic captioning"
    url: "https://support.google.com/youtube/answer/6373554?hl=en"
    catatan: "official source; explanation of YouTube automatic captions, limitations, and the need for review/editing; accessed 2026-12-31. Features/languages may change."
  - nama: "YouTube Help - Add subtitles & captions"
    url: "https://support.google.com/youtube/answer/2734796?hl=en"
    catatan: "official source; how to add subtitles/captions, upload files, auto-sync, and manage subtitles; accessed 2026-12-31. Features/UI may change."
  - nama: "CapCut Help - Bagaimana Mengenali Subtitle Bilingual?"
    url: "https://www.capcut.com/id-id/help/bilingual-subtitles"
    catatan: "official product help; guide for bilingual subtitle features in CapCut; accessed 2026-12-31. Features/UI may change across versions/devices."
  - nama: "Tutorial Bisnis Digital (YouTube) - Cara Menambahkan Auto Subtitle/Caption di Capcut PC - Tutorial Dasar CapCut PC"
    url: "https://www.youtube.com/watch?v=rs3IxccNjM4"
    catatan: "tutorial/practice video source (not an official Kemendikdasmen/official CapCut channel); relevant as a CapCut PC auto-caption practice example; checked 2026-12-31 (oEmbed title/channel available); content may change."
image: "/images/artikel/ai-praktik-membuat-subtitle-otomatis-dan-menerjemahkannya/cover.svg"
draft: false
lang: en
---

A short learning video can have great content but still be unfriendly to some viewers. Some people watch without sound, some understand better with text, and some need another language.

This is where subtitles help. With AI, you can create automatic subtitles faster. But there is one important rule: **automatic subtitles are a draft, not the final result**. You still need to review and check the translation.

This practice uses a simple flow: **short video → Indonesian subtitles → review → English subtitles → export**.

![Illustration of a short video with Indonesian and English subtitles](/images/artikel/ai-praktik-membuat-subtitle-otomatis-dan-menerjemahkannya/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this practice, you can:

- Create automatic subtitles from a short video.
- Fix subtitle text and timing so it is easy to read.
- Translate subtitles into English without changing the meaning.
- Export subtitles in a usable format (e.g., SRT/VTT or burn-in).

## Safety and important rules

- **Do not upload sensitive videos to unclear services.** If the video contains student personal data, children's faces, or internal information, consider a local/offline tool or a safe process.
- **Always review automatic subtitles.** Names, lesson terms, abbreviations, and accents are often misheard.
- **Translation is not word-for-word.** Make sure the meaning stays the same.
- **Check video permission.** Do not subtitle/translate a video you are not allowed to process or share.
- **Subtitles support access, not the whole content.** Make sure audio, visuals, and text support each other.

## Quick concept

Terms used in this practice:

- **Caption/subtitle:** text showing speech (and sometimes sound cues) in a video.
- **ASR (Automatic Speech Recognition):** technology that turns speech into text automatically.
- **SRT/VTT:** separate subtitle files containing text and timestamps.
- **Burn-in:** subtitles permanently attached to the video (always visible).

For a short learning video, you can choose:

- **SRT/VTT** if you want subtitles that can be turned on/off.
- **Burn-in** if you want subtitles always visible (e.g., social media video).

## Example case

You have a 45-second video about "Strong passwords".

Example spoken lines:

```text
A strong password is long and hard to guess.
Don't use your birth date or pet's name.
Use a mix of letters, numbers, and symbols.
```

Target result:

- Indonesian subtitles: clean and matching the speech.
- English subtitles: same meaning, easy to understand.

## Steps

![Flow for creating automatic subtitles and translating them](/images/artikel/ai-praktik-membuat-subtitle-otomatis-dan-menerjemahkannya/diagram-alur-subtitle-terjemahan.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

### Step 1 — Prepare the short video

Before using AI, make sure the video is ready:

- Short duration (30–90 seconds for practice).
- Clear audio.
- One main topic.
- If there is background music, keep it low.

**Expected result:** the audio is easy to recognize so automatic transcription is more accurate.

### Step 2 — Create automatic subtitles (Indonesian)

You can use CapCut, YouTube Studio, or another tool. Menus may differ, but the flow is similar.

**Option A — CapCut (desktop/mobile):**

1. Import the video into a project.
2. Open **Text** → **Auto captions**.
3. Select source language **Indonesian**.
4. Click **Generate**.
5. Wait for subtitles to appear.

**Option B — YouTube Studio (for YouTube videos):**

1. Open **Subtitles** for the video.
2. If automatic captions are available, review and edit them.
3. If not available, upload a file/transcript or create manually depending on available options.

> Note: YouTube automatic captions are not always available immediately. Quality can be affected by audio, accents, noise, or overlapping speakers.

### Step 3 — Review Indonesian subtitles

This is the most important step.

Check these things:

- **Misheard words:** "kata sandi" should not become "katas andi".
- **Names/terms:** app names, abbreviations, informatics terms.
- **Punctuation:** periods, commas, question marks.
- **Line length:** split long sentences into 1–2 lines.
- **Timing:** subtitles appear and disappear in sync with speech.

Example fixes:

| Automatic result (less accurate) | Fix |
|---|---|
| "gunakan kombinasi huruf angka dan simbul" | "Gunakan kombinasi huruf, angka, dan simbol." |
| "jangan pakai tanggal lahir atau nama hewan pelihara an" | "Jangan pakai tanggal lahir atau nama hewan peliharaan." |

**Expected result:** Indonesian subtitles are readable without guessing.

### Step 4 — Translate to English

After the Indonesian version is correct, translate it.

**Option A — Bilingual/translate feature in a video editor:**

- Some tools provide bilingual subtitles or automatic translation.
- Select **English** as the target.
- Generate, then review the result.

**Option B — Translate from a subtitle file/text:**

1. Export the Indonesian subtitle (if possible) or copy the text.
2. Translate to English.
3. Paste it back as an English subtitle track.
4. Adjust timing.

When reviewing translation, focus on meaning:

- ID: "Jangan pakai tanggal lahir."
- Good EN: "Don't use your birth date."
- Less good: a stiff translation that changes the intent.

Tips:

- Technical terms can be kept when they are commonly used (e.g., *password*, *login*), but stay consistent.
- Do not let translations become too long and cover the screen.

### Step 5 — Export and check

Before publishing:

1. Choose format:
   - **Burn-in** for videos where subtitles must always be visible.
   - **SRT/VTT** if the platform supports separate subtitle files.
2. Export the video/subtitles.
3. Check again on phone and laptop.

Final checklist:

- [ ] Indonesian subtitles are clear.
- [ ] English subtitles have correct meaning.
- [ ] Timing is right (not too fast/slow).
- [ ] Font/size/contrast is readable.
- [ ] No sensitive information is exposed.

## Tips for clean subtitles

![Tips for clean and readable subtitles](/images/artikel/ai-praktik-membuat-subtitle-otomatis-dan-menerjemahkannya/diagram-tips-subtitle-rapi.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

- Keep it to 1–2 lines per display.
- Do not make one line too long.
- Use high contrast (light text on dark/transparent background).
- Avoid placing subtitles too low where they get cut off.
- For fast videos, split sentences into short chunks.

## Common mistakes

- **Trusting automatic results completely.** Always reread.
- **Not fixing lesson terms.** Informatics terms are often mis-transcribed.
- **Word-by-word translation.** The result becomes stiff or changes meaning.
- **Subtitles are too long.** Viewers get tired reading.
- **Not checking on phone.** Text can look too small.
- **Uploading sensitive videos carelessly.** Pay attention to privacy and service policies.

## Quick exercise

1. Record a 30–45 second video about one topic (e.g., "how to create a strong password").
2. Create automatic Indonesian subtitles.
3. Fix at least 5 mistakes/messy parts.
4. Translate to English, then check the meaning.
5. Export the video and test watching it without sound. Is it still understandable?

## Real-photo context example

![A smartphone mounted on a rig for video recording](/images/artikel/ai-praktik-membuat-subtitle-otomatis-dan-menerjemahkannya/foto-produksi-video-ponsel.jpg)
*Photo: Matthias Süßen (User:Matthias Süßen) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mobile_journalism_msu-2018-1924.jpg) · license: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) · accessed 2026-12-31. (modified: resized to 1280px width from Wikimedia Commons). Real-life context example of short video recording with a smartphone; after recording, the video can be given automatic subtitles and a translation.*

## Learning video

[Cara Menambahkan Auto Subtitle/Caption di Capcut PC - Tutorial Dasar CapCut PC (Tutorial Bisnis Digital)](https://www.youtube.com/watch?v=rs3IxccNjM4)

> Access note: video embedded from YouTube (`youtube-nocookie` privacy domain), checked 2026-12-31. Title/channel: "Cara Menambahkan Auto Subtitle/Caption di Capcut PC - Tutorial Dasar CapCut PC" - Tutorial Bisnis Digital (verified via oEmbed). The video is relevant as a CapCut auto-caption practice example (not an official Kemendikdasmen/official CapCut channel). Title/provider/availability may change.

## Check your result

- [ ] Indonesian subtitles were corrected (names, terms, punctuation).
- [ ] English translation keeps meaning (not stiff literal wording).
- [ ] Timing is readable and checked in the final display.

## Summary

- AI can speed up subtitle creation, but results still need review.
- A practical flow: create Indonesian subtitles first, review, then translate to English.
- Good subtitles are accurate, short, well-timed, and readable.
- Always check video privacy, translation meaning, and final display on devices.
