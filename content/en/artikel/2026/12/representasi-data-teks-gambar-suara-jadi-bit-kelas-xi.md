---
title: "Data Representation: How Text, Images, and Sound Become Bits"
date: 2026-12-26
publishedAt: "2026-12-26T10:40:00Z"
description: "A complete Grade XI guide to data representation: how text, images, and sound are converted into bits, with ASCII/RGB/sampling examples, comparison table, and exercises."
kelas: "XI"
elemen: "TIK"
topik: ["representasi-data", "bilangan-biner", "data-digital"]
tags: ["informatika-sma", "kelas-xi", "representasi-data", "biner", "teks", "gambar", "audio"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F Informatics learning outcomes reference (Grades XI-XII); accessed 2026-12-26"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-26"
  - nama: "University of Canterbury - CS Field Guide: Data Representation"
    url: "https://www.csfieldguide.org.nz/en/chapters/data-representation/"
    catatan: "credible educational source; text/image/sound representation concepts; accessed 2026-12-26"
  - nama: "BBC Bitesize - Representing text"
    url: "https://www.bbc.co.uk/bitesize/guides/zpfdwmn/revision/2"
    catatan: "credible educational source; ASCII/Unicode and text representation; accessed 2026-12-26"
  - nama: "BBC Bitesize - Representing images"
    url: "https://www.bbc.co.uk/bitesize/guides/zpfdwmn/revision/3"
    catatan: "credible educational source; pixels, color, image metadata; accessed 2026-12-26"
  - nama: "BBC Bitesize - Representing sound"
    url: "https://www.bbc.co.uk/bitesize/guides/zpfdwmn/revision/4"
    catatan: "credible educational source; sampling, sample rate, bit depth; accessed 2026-12-26"
image: "/images/artikel/representasi-data-teks-gambar-suara-jadi-bit-kelas-xi/cover.svg"
draft: false
lang: en
---

When you type a message, send a photo, or play a song, a computer does not "see" letters, colors, or sound waves the way humans do. A computer only understands two states: **0 and 1**. So every type of data can be stored and processed, it must be converted into bit patterns. This process is called **data representation**.

![Illustration of text, image, and sound data representation as bits](/images/artikel/representasi-data-teks-gambar-suara-jadi-bit-kelas-xi/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After this lesson, you can:

- Explain why computers store data as bits/binary.
- Explain how text is represented using character codes (ASCII/Unicode).
- Explain how images are represented using pixels and color values (RGB).
- Explain how sound is represented using sampling (sample rate and bit depth).
- Compare quality/size impacts for text, images, and audio.
- Give simple real-life examples of data representation.

## 1. Core concept: everything becomes bits

A **bit** (binary digit) is the smallest unit of data: its value is `0` or `1`. Eight bits make **1 byte**. With bit combinations, computers can represent numbers, letters, images, and sound.

Why binary? Because electronic devices can easily distinguish two conditions (for example off/on, low/high voltage). With agreed encoding rules, combinations of 0s and 1s can represent any information.

It is also important to distinguish:

- **Analog data**: continuous (for example real sound waves in the air).
- **Digital data**: discrete/in numbers (for example sound samples stored as bits).

![Diagram of text, image, and sound representation as bits](/images/artikel/representasi-data-teks-gambar-suara-jadi-bit-kelas-xi/diagram-representasi-data.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## 2. Text representation

Text consists of characters: letters, numbers, punctuation, spaces, and even emoji. A computer does not directly store the visual shape of "A"; it stores its **numeric code**, then stores that code in binary.

### ASCII

**ASCII** (American Standard Code for Information Interchange) is a commonly taught character encoding standard. Examples:

| Character | Decimal code (ASCII) | Binary (8-bit) |
|---|---:|---|
| A | 65 | 01000001 |
| B | 66 | 01000010 |
| a | 97 | 01100001 |
| 0 | 48 | 00110000 |
| space | 32 | 00100000 |

So the word `Hi` can be represented as:

- `H` = 72 = `01001000`
- `i` = 105 = `01101001`
- `Hi` = `01001000 01101001`

### Unicode

Basic ASCII is not enough for all languages and symbols in the world. That is why **Unicode** exists (for example UTF-8/UTF-16), covering far more characters: letters from many languages, math symbols, and emoji.

> Practical note: do not assume "1 character is always 1 byte" in every case. It depends on the encoding scheme (ASCII/UTF-8/UTF-16) and the character.

## 3. Image representation

A digital image is made of tiny dots called **pixels** (picture elements). Each pixel has a color value.

### Pixels and resolution

- **Resolution** describes the number of pixels (for example 1920 × 1080).
- More pixels can mean more detail, but also more stored data.

### RGB color

A common color model is **RGB** (Red, Green, Blue). One color is made by mixing three color components.

In a 24-bit (true color) format, each component uses 8 bits:

- Red: 0–255
- Green: 0–255
- Blue: 0–255

Total 24 bits per pixel (3 channels × 8 bits).

**Example:** a certain orange color can be stored as `R=255, G=100, B=50` → each value is converted to binary.

### Simple black-and-white example

For a 1-bit black-and-white image:

- `0` = white
- `1` = black

A sequence of bits can form a simple bitmap pattern.

## 4. Sound representation

Original sound is an analog wave (continuous). To store it on a computer, the wave is converted to digital through **sampling**.

### Sampling

The computer takes "snapshots" of the sound wave amplitude at regular time intervals.

- **Sample rate**: how many samples are taken per second (Hz). Common CD audio example: **44,100 Hz** (44,100 samples/second).
- **Bit depth**: how many bits are used to store each sample (for example 16-bit). Higher bit depth means smoother amplitude detail.

The result is a sequence of numbers (samples) that are then stored as bits.

### Quality and size trade-off

- Higher sample rate → more detailed sound, larger file.
- Higher bit depth → better amplitude range/precision, larger file.

## 5. Quick comparison

| Data type | Basic unit | How it is represented | Main quality/size factors |
|---|---|---|---|
| Text | Character | Character code (ASCII/Unicode) → binary | Number of characters, encoding scheme |
| Image | Pixel | Color value per pixel (e.g. RGB) → binary | Resolution, color depth, compression |
| Sound | Sample | Wave amplitude sampled → binary | Sample rate, bit depth, channels, duration, compression |

## 6. Practical steps to understand data representation

1. **Identify the data type**: text, image, or sound?
2. **Find the basic unit**: character, pixel, or sample.
3. **Identify the encoding rule**: ASCII/Unicode, RGB/bit depth, sample rate/bit depth.
4. **Convert to numbers then binary** (for small examples).
5. **Evaluate the trade-off**: higher quality or smaller file size?

### Mini example

- Text `OK` → `O(79) K(75)` → binary.
- 2×2 black-and-white image → 4 pixels = 4 bits.
- 1 second of audio, 44,100 samples, 16-bit mono → 44,100 × 16 bits = 705,600 bits (about 88,200 bytes, before compression/metadata).

## 7. Common mistakes

- **Thinking the computer stores the letter "A" as a picture of the letter.** What is stored is a numeric code.
- **Thinking all digital images are the same.** Resolution and color depth affect detail and size.
- **Mixing up sample rate and bit depth.** Sample rate = how often samples are taken; bit depth = how detailed each sample is.
- **Ignoring compression.** Real file size can differ because of compression formats (e.g. PNG/JPG/MP3), but the underlying principle is still digital data.
- **Assuming "bigger is always bad".** Sometimes quality needs more data; choose based on the need.

## Learning videos

[How Computers Understand Binary | Bits, Bytes, ASCII, Images and Sound Explained - EC Academy](https://www.youtube.com/watch?v=HixhEUNWOTo)

[How Images and Sound are Represented in a Computer - Timothy Wee](https://www.youtube.com/watch?v=pmY7pOQCOr8)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-26. Titles/providers/availability may change. Both videos are in English and were selected because they are directly relevant to representing text/images/sound as bits; they are not a replacement for this article.

## Quick exercise

1. Why do computers use bits (0 and 1) to store data?
2. Convert the character `C` (ASCII 67) to 8-bit binary.
3. What is the difference between a pixel and resolution in a digital image?
4. Explain the difference between sample rate and bit depth in digital audio.
5. A 4×4 black-and-white image uses 1 bit per pixel. How many bits is the image data in total (without compression)?
6. Why are high-quality photo or audio files usually larger?

## Summary

- All digital data—text, images, sound—is represented as combinations of **bits (0/1)**.
- **Text** is encoded through character tables such as ASCII/Unicode.
- **Images** are stored as pixels with color values (for example RGB) and are affected by resolution/color depth.
- **Sound** is converted from analog waves into digital samples affected by sample rate and bit depth.
- Higher quality usually needs more data, so there is a trade-off between **quality and file size**.