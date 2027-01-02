---
title: "AI Practice: Turning Text into Voice for Learning Videos"
date: 2026-12-31
publishedAt: "2026-12-31T14:00:00Z"
description: "A practical guide to turning a short script into AI narration, then combining it with slides or a learning video in a clear and easy-to-follow way."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "tts", "text-to-speech", "video-pembelajaran", "narasi", "audio"]
sumber:
  - nama: "BBPMP Jawa Tengah Kemendikdasmen - Merubah Teks Menjadi Suara Menggunakan ElevenLabs"
    url: "https://bbpmpjateng.kemendikdasmen.go.id/elevenlabs-teks-menjadi-suara/"
    catatan: "official source from a Kemendikdasmen unit; practical TTS guide for content needs; accessed 2026-12-31. Features/services may change."
  - nama: "OpenAI Developers - Text to speech"
    url: "https://developers.openai.com/api/docs/guides/text-to-speech"
    catatan: "official source; explanation of TTS concepts and generating audio from text; accessed 2026-12-31. Features/models may change."
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "official source; clear-instruction and iteration practices when using AI to refine a script; accessed 2026-12-31. Guidance may change."
  - nama: "CLSTR ID (YouTube) - Text to Speech Bahasa Indonesia Gratis! -  Elevenlabs"
    url: "https://www.youtube.com/watch?v=YdhmowkFz0U"
    catatan: "educational/practical video source (not an official Kemendikdasmen channel); relevant as an Indonesian TTS practice example; checked 2026-12-31 (oEmbed title/channel available); content may change."
image: "/images/artikel/ai-praktik-mengubah-teks-jadi-suara-untuk-video-pembelajaran/cover.svg"
draft: false
lang: en
---

Not everyone feels comfortable recording their own voice. Sometimes there is no microphone, sometimes time is tight, and sometimes the recording keeps going wrong.

This is where **text-to-speech (TTS)** can help. You write a short script, AI turns it into voice, then you combine that voice with slides or a learning video.

The key is not just "which tool", but **the script**. A clear script produces narration that is pleasant to listen to.

![Diagram showing a text script turning into narration and then a learning video](/images/artikel/ai-praktik-mengubah-teks-jadi-suara-untuk-video-pembelajaran/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this practice, you can:

- Write a short, clear narration script for a learning video.
- Refine text so it sounds good when read by a TTS system.
- Turn text into narration audio with a TTS tool.
- Combine audio with slides/video and check the result.

## Safety and ethics rules

- **Do not imitate/clone a real person's voice without permission.** This is an ethical issue and can also violate laws or service rules.
- **Do not use AI narration to mislead.** For example pretending to be someone else or spreading false information.
- **Check tool permissions and terms.** Every TTS service has usage rules, free limits, and output audio license terms.
- **Be transparent when needed.** In some contexts (class/publication), mention that the narration was made with AI assistance.
- **Still check script facts.** TTS only reads the text; if the script is wrong, the voice will still be wrong.

## Quick concept

**Text-to-speech (TTS)** is technology that converts text into voice. You provide a script, choose a voice/language, then the system generates audio.

For a short learning video, you usually need:

- a 30–60 second script,
- a clear voice,
- a tempo that is not too fast,
- audio that is synced with slides.

## Short script example

Topic: watch out for phishing links.

```text
Ever received a message with a prize link that feels strange?

Be careful. It could be phishing.
Phishing is a trick to steal data, such as passwords or OTP codes.

Before clicking, check three things.
One, who the sender is.
Two, whether the link address makes sense.
Three, whether the message pressures you to rush.

If you are unsure, do not click. Check through the official website or app.
```

This script is roughly 45–60 seconds when read at a normal pace (estimate, depending on voice speed).

## Steps

![Flow for turning text into learning video narration](/images/artikel/ai-praktik-mengubah-teks-jadi-suara-untuk-video-pembelajaran/diagram-alur-teks-ke-narasi.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

### Step 1 — Write a short script

Start with 1 main message. Use a simple structure:

- **Opening:** get attention.
- **Core:** 2–3 key points.
- **Closing:** call to action or summary.

Script template:

```text
[Opening: question/problem]

[Core point 1]
[Core point 2]
[Core point 3]

[Closing: call to action/summary]
```

**Expected result:** the script can be read in 30–60 seconds.

### Step 2 — Refine the script so it sounds good

TTS reads what you write. So write in a "voice-friendly" way.

![Tips for writing scripts that sound good with TTS](/images/artikel/ai-praktik-mengubah-teks-jadi-suara-untuk-video-pembelajaran/diagram-tips-naskah-suara.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

Refinement checklist:

- Short sentences, one idea per sentence.
- Use punctuation (periods, commas, question marks).
- Write abbreviations clearly. Example: "OTP code", not "otp" without context.
- Make important numbers clear. If needed, write the spoken form: "thirty seconds".
- Avoid long paragraphs.

You can also ask AI to refine the script (not add new facts):

```text
Refine the following script so it sounds good when read by text-to-speech for a 45-second learning video.
Rules:
- do not add new facts,
- use short sentences,
- fix punctuation,
- mark the opening, core, and closing parts.
Script:
[paste script]
```

### Step 3 — Turn text into voice (TTS)

Choose a TTS tool you have access to. Examples include ElevenLabs, Narakeet, TTSFree, Clipchamp, or other TTS tools. UI and free limits may differ.

General steps:

1. Open a TTS tool.
2. Choose **Indonesian** language (if available).
3. Pick a clear voice that fits learning material.
4. Paste the script.
5. Adjust speed (not too fast).
6. Click **Preview/Generate**.
7. Listen first. If pronunciation is wrong, fix the script.
8. Download the audio (usually MP3/WAV).

**Expected result:** you have a clear narration audio file.

Quick tips:

- If foreign names/abbreviations are mispronounced, write a simple phonetic version.
- If pauses feel off, split sentences or add commas/periods.
- Save the final script together with the audio file for easy revision.

### Step 4 — Combine audio with slides/video

Choose the easiest way for you.

**Option A — CapCut (video):**

1. Create slides in PowerPoint/Canva/Google Slides, then export as images/video.
2. Open CapCut and create a new project.
3. Import the slides/images.
4. Import the narration audio file.
5. Adjust each slide duration to match the voice.
6. Add short text/subtitles if needed.
7. Export the video.

**Option B — Clipchamp (video):**

1. Open a video project.
2. Import slides/images and audio.
3. Place audio on the timeline.
4. Sync slide cuts with narration.
5. Export.

**Option C — PowerPoint/Google Slides (presentation):**

1. Insert audio into the relevant slide.
2. Set it to play automatically or on click (as needed).
3. Try presentation mode and check sync.

> Note: menu names may differ depending on app version.

### Step 5 — Check the final result

Before sharing with students/class, check:

- [ ] Name/term pronunciation is correct.
- [ ] Tempo is not too fast.
- [ ] Volume is clear (not too low/distorted).
- [ ] Narration is synced with slides.
- [ ] Script content is correct and not exaggerated.
- [ ] There are subtitles/key text if helpful.

If something is off, fix the script first, then generate the audio again.

## Prompt template for refining a script

```text
Role: learning video script editor.
Task: refine the following narration script so it fits text-to-speech.

Context:
- Audience: [high school students/general]
- Target duration: [30/45/60 seconds]
- Topic: [topic]

Script:
[paste script]

Rules:
- Do not add new facts.
- Use short, clear sentences.
- Fix punctuation for natural pauses.
- Format as: Opening, Core, Closing.
- Mark words that may be hard for TTS to pronounce.
```

## Common mistakes

- **Script is too long.** The video becomes heavy. Start with 30–60 seconds.
- **Sentences are too tangled.** Break them into short sentences.
- **No pronunciation check.** Abbreviations, names, and foreign terms are often misread.
- **Audio is not synced with slides.** Trim/adjust slide duration to match narration.
- **Trusting the first result.** Preview first, then revise.
- **Forgetting voice ethics.** Do not clone someone else's voice without permission.

## Quick exercise

1. Pick one lesson topic (example: strong passwords, digital footprint, or algorithms).
2. Write a 45-second script with opening–core–closing structure.
3. Refine the script to be TTS-friendly.
4. Create narration audio with a TTS tool of your choice.
5. Combine it into 3 simple slides, then check sync and pronunciation.

## Real-photo context example

![Laptop and microphone setup on a desk as real-life audio production context](/images/artikel/ai-praktik-mengubah-teks-jadi-suara-untuk-video-pembelajaran/foto-setup-audio-laptop.jpg)
*Photo: Dejan Krsmanovic (Flickr) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Small_Bedroom_Recording_Studio_(46148886084).jpg) · license: [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) · accessed 2026-12-31. (modified: resized to 1280px width from Wikimedia Commons). Real-life context example of audio/video work equipment; in TTS practice, narration can be generated from text and then combined with slides/video.*

## Learning video

[Text to Speech Bahasa Indonesia Gratis! -  Elevenlabs (CLSTR ID)](https://www.youtube.com/watch?v=YdhmowkFz0U)

> Access note: video embedded from YouTube (`youtube-nocookie` privacy domain), checked 2026-12-31. Title/channel: "Text to Speech Bahasa Indonesia Gratis! -  Elevenlabs" - CLSTR ID (verified via oEmbed). The video is relevant as an Indonesian TTS practice example (not an official Kemendikdasmen channel). Title/provider/availability may change.

## Check your result

- [ ] The script is short, clear, and sounds natural when read aloud.
- [ ] Audio pronunciation/pace was checked (especially terms/numbers).
- [ ] Script/voice rights are safe before publishing.

## Summary

- TTS makes it easy to turn a short script into narration for a learning video.
- Voice quality is strongly affected by script quality: short, clear, and well-paced.
- After the audio is ready, combine it with slides/video and check pronunciation, tempo, and sync.
- Use AI ethically: do not clone voices without permission and do not spread misleading narration.
