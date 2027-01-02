---
title: "AI Practice: Creating Lesson Illustration Images with the Right Prompt"
date: 2026-12-31
publishedAt: "2026-12-31T13:00:00Z"
description: "A practice guide to turning one abstract concept into a slide-ready illustration with AI: write a clear prompt, iterate the result, then check clarity and accuracy."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "gambar-ai", "ilustrasi", "slide", "materi-ajar"]
sumber:
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "official source; practices for clear instructions, context, output format, and iteration; accessed 2026-12-31. Guidance may change."
  - nama: "OpenAI Developers - Image generation guide"
    url: "https://developers.openai.com/api/docs/guides/images-vision"
    catatan: "official source; guidance for image generation/editing and visual prompt practices; accessed 2026-12-31. Features/models may change."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "official source; prompt strategies (specific instructions, context, iteration); accessed 2026-12-31. Guidance may change."
  - nama: "Event Guru ID (YouTube) - H2: Webinar Cara Mudah Menyusun Prompt AI untuk Media Pembelajaran Kelas Interaktif dan Inovatif"
    url: "https://www.youtube.com/watch?v=a_2j5Q8ycQg"
    catatan: "educational video source (not an official Kemendikdasmen channel); relevant for writing AI prompts for learning media; checked 2026-12-31 (oEmbed title/channel available); content may change."
image: "/images/artikel/ai-praktik-membuat-gambar-ilustrasi-materi-dengan-prompt-yang-tepat/cover.svg"
draft: false
lang: en
---

Abstract concepts are often hard to "see". For example *digital footprint*, *algorithm*, or *data security* — students may hear the term, but still struggle to picture it.

AI image tools can help turn that concept into an illustration. But if the prompt is just "make a digital footprint image", the result is often too busy, too literal, or not suitable for a slide.

In this practice, we will turn **one abstract concept** into **one illustration that is ready for a slide** using the right prompt.

![Diagram showing the flow from an abstract concept to a slide illustration with the right prompt](/images/artikel/ai-praktik-membuat-gambar-ilustrasi-materi-dengan-prompt-yang-tepat/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this practice, you can:

- Choose one visual message from an abstract concept.
- Write a clear image prompt for lesson/slide needs.
- Improve the image result through prompt iteration.
- Check whether the illustration is clear, accurate, and suitable for a slide.

## Safety and ethics rules

Before making an image:

- **Do not use real people's faces/photos without permission.** Avoid uploading photos of students/friends/teachers to be altered without consent.
- **Do not imitate logos, characters, or copyrighted works** in a specific way.
- **Avoid stereotypes.** Do not depict any group in a demeaning or cliché way.
- **Keep the lesson accurate.** An illustration must not mislead (especially for science, history, or health).
- **Avoid small text inside AI images.** AI-generated text is often misspelled; write slide text in your presentation app.
- **State clear limits.** For example "no watermark, no text, no brand logos".

## Example case: the abstract concept "digital footprint"

Concept: a *digital footprint* is the trail of a person's online activity.

The visual problem: "footprint" is abstract. If the prompt is too loose, AI may create a robot foot, a futuristic city, or a screen full of random icons.

The visual message we want (1 sentence):

> Online activity leaves a trail that can be followed.

This becomes the compass when writing the prompt.

## Structure of a good image prompt

![Image prompt structure for lesson illustrations: subject, context, style, composition, color, limits](/images/artikel/ai-praktik-membuat-gambar-ilustrasi-materi-dengan-prompt-yang-tepat/diagram-struktur-prompt-gambar.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

A good prompt usually has these parts:

| Part | Purpose | Example |
|---|---|---|
| Main subject | What must be visible | Illustration of the digital footprint concept |
| Context/audience | Who it is for and where it will be used | For a high school student slide |
| Visual style | The look of the image | Flat illustration, simple icons |
| Composition | Layout and space | 16:9 ratio, empty space on the right for text |
| Color/mood | Mood that supports the lesson | Blue-green, clean, educational |
| Limits | What must be avoided | No text, no brand logos, no real faces |

## Steps

![Practice flow for making a lesson illustration with an AI prompt](/images/artikel/ai-praktik-membuat-gambar-ilustrasi-materi-dengan-prompt-yang-tepat/diagram-alur-prompt-ke-slide.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

### Step 1 — Define 1 visual message

Do not start with "a cool image". Start with the message.

Fill this in first:

```text
Concept: digital footprint
Audience: high school students
One-slide message: online activity leaves a trail that can be followed
Use: presentation slide (16:9)
```

**Expected result:** you have a clear direction, so the prompt does not drift.

### Step 2 — Write a basic prompt

Start with a simple but specific prompt.

**Basic prompt:**

```text
Create an educational illustration about the "digital footprint" concept for high school students.
Show a digital footprint path on an internet trail, with simple icons such as search, message, and location.
Flat illustration style, clean and easy to understand.
Simple background, light blue and green colors.
No text, no brand logos, no real human faces.
```

Why is this better than "make a digital footprint image"?

- It has an **audience** (high school students).
- It has a **visual metaphor** (a digital footprint path on an internet trail).
- It has a **style** (flat, simple).
- It has **limits** (no text/logos/real faces).

### Step 3 — Make a slide-ready version

A nice image is not always slide-ready. Slides need room for title/explanation.

**Refinement prompt for slides:**

```text
Refine the previous illustration so it fits a 16:9 presentation slide.
Simple composition with empty space on the right side for text.
Main focus on the left side.
Reduce the number of objects, use clear contrast.
Still no text, no brand logos, no watermark.
```

**Expected result:** the image feels more open and does not compete with slide text.

### Step 4 — Iterate when the result is not right

AI results are rarely perfect on the first try. Fix one or two things per iteration.

Example problems and fix prompts:

| Image problem | Fix prompt |
|---|---|
| Too crowded | "Reduce the number of icons, leave more empty space." |
| Looks like a sci-fi game world | "Make it more educational and simple, not sci-fi style." |
| The metaphor is unclear | "Make the footprint metaphor clearer, built from online activity icons." |
| Colors are too loud | "Use a soft blue-green palette with enough contrast." |
| Weird text appears in the image | "Remove all text/writing from the image." |

Tip: change **a little at a time**. If you change everything at once, you won't know which fix worked.

### Step 5 — Check slide readiness before using it

Use this checklist:

- [ ] The visual message is readable right away (within 5 seconds).
- [ ] The concept is not misleading.
- [ ] There are no distracting stereotypes/bias.
- [ ] There are no brand logos/real faces/weird text.
- [ ] The composition is simple enough for projection.
- [ ] There is room for a title or text points.
- [ ] The image supports the lesson, not just decoration.

If one item fails, do not force it. Refine the prompt or choose another image.

## Ready-to-use prompt template

```text
Create an educational illustration about the concept "[ABSTRACT CONCEPT]" for [AUDIENCE].
Main visual message: [WHAT SHOULD BE UNDERSTOOD].

Style: [flat/icon/simple illustration/etc].
Composition: [16:9/1:1], [object position], [empty space for text].
Color/mood: [color palette], [mood].

Must:
- clear and easy to understand
- suitable for a presentation slide

Avoid:
- text/writing inside the image
- brand logos
- real human faces
- overly busy details
- watermark
```

**Refinement prompt template:**

```text
Refine the previous image.
Keep: [parts that are already good].
Change: [1-2 things to improve].
Avoid: [things that must not appear].
```

## Weak vs better prompt examples

| Weak prompt | Why it's weak | Better prompt |
|---|---|---|
| "Make a digital footprint image" | Too general, no audience/style/composition | "Flat illustration of the digital footprint concept for a high school slide, 16:9, simple, no text/logos." |
| "Make a cool AI image" | "Cool" is unclear | "Educational illustration of a friendly robot helping a student learn, flat style, soft blue colors." |
| "Make an internet safety poster full of text" | AI often misspells text | "Internet safety illustration without text; empty space for slide title." |

## Common mistakes

- **Prompt is too general.** AI has to guess what you mean.
- **Too many objects.** The slide becomes crowded and the message gets lost.
- **Forcing AI to write long text.** It is safer to add text in PowerPoint/Canva/Google Slides.
- **Metaphor is too strange.** The illustration confuses instead of explaining.
- **Not checking the meaning.** An image can look good but be conceptually wrong.
- **Using images without checking tool/license terms.** Check the AI tool's terms before publishing.

## Quick exercise

1. Pick one abstract concept: *algorithm*, *phishing*, *cloud storage*, or *encryption*.
2. Write 1 visual message in one sentence.
3. Write a basic prompt using the 6-part structure (subject, audience, style, composition, color, limits).
4. Generate 2 image variations (if the tool supports it).
5. Pick the one most suitable for a slide, then write your reason.

## Real-photo context example

![A person presenting material from a laptop with a projector screen in front of participants](/images/artikel/ai-praktik-membuat-gambar-ilustrasi-materi-dengan-prompt-yang-tepat/foto-presentasi-materi-laptop.jpg)
*Photo: Jami (Wiki Ed) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SFSU_Wiki_Ed_Usability_testing.jpg) · license: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) · accessed 2026-12-31. (modified: resized to 1280px width from Wikimedia Commons). Real-life context example of preparing/presenting material with digital devices.*

## Learning video

[H2: Webinar Cara Mudah Menyusun Prompt AI untuk Media Pembelajaran Kelas Interaktif dan Inovatif (Event Guru ID)](https://www.youtube.com/watch?v=a_2j5Q8ycQg)

> Access note: video embedded from YouTube (`youtube-nocookie` privacy domain), checked 2026-12-31. Title/channel: "H2: Webinar Cara Mudah Menyusun Prompt AI untuk Media Pembelajaran Kelas Interaktif dan Inovatif" - Event Guru ID (verified via oEmbed). The video is relevant as a supplement for practicing AI prompts for learning media (not an official Kemendikdasmen channel). Title/provider/availability may change.

## Check your result

- [ ] The image communicates one clear visual message.
- [ ] Any text/labels in the image were checked for correctness.
- [ ] Style, composition, and usage rights fit the learning material.

## Summary

- Start with one visual message, not with the desire for a "cool image".
- A good image prompt is specific: subject, audience, style, composition, color, and limits.
- A slide illustration should be simple, readable, and leave room for text.
- Iteration is normal: fix one or two things until the visual message is clear.
- The teacher/material creator is still responsible for checking meaning, bias, and image usage permissions.
