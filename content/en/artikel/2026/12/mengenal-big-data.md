---
title: "Getting to Know Big Data: Characteristics and Challenges"
date: 2026-12-20
publishedAt: "2026-12-20T11:20:25Z"
description: "Understanding Big Data through the 5V characteristics, its data sources, processing pipeline, and the privacy and ethics challenges of the digital era."
kelas: "XII"
elemen: "AD"
topik: ["Big Data"]
tags: ["informatika-sma", "big-data", "analisis-data"]
sumber:
  - nama: "Kemendikdasmen - Buku Teks Informatika Kelas XII"
    url: "https://buku.kemdikbud.go.id/"
    catatan: "main material source for the Indonesian high school Informatics curriculum; verify page/chapter in the official textbook"
  - nama: "Oracle - What is Big Data?"
    url: "https://www.oracle.com/big-data/what-is-big-data/"
    catatan: "accessed 2026-12-20; current industry concepts"
  - nama: "Google Cloud - Big Data Analytics"
    url: "https://cloud.google.com/learn/what-is-big-data"
    catatan: "accessed 2026-12-20; general explanation and examples"
draft: false
lang: en
---

![Illustration: data flowing from social media, IoT sensors, and transactions into storage, then becoming an analytics dashboard](/images/artikel/mengenal-big-data/cover.svg)

## Learning objectives

After reading this article, students should be able to:

- Explain what **Big Data** means in their own words, not just "a lot of data".
- Identify the five characteristics of Big Data (**5V**) in a real case.
- Explain the simple Big Data processing pipeline: from data sources to a decision.
- Name common sources of big data in everyday life.
- Recognize the **privacy, security, and ethics** challenges that come with collecting data.

## Core concepts

### What is Big Data?

Big Data is data that is **too large, too fast, and too varied** for ordinary tools like spreadsheets or traditional databases to handle. It can be text, numbers, images, audio, video, or activity logs from applications and devices.

One important point: Big Data **is not just about size**. A 100 GB video file on a flash drive is not necessarily "Big Data" if it is only stored and never analyzed. Big Data arises when data is collected, combined, and processed to **find useful patterns**.

### Five characteristics: the 5V

The **5V** model is the most common way to explain Big Data:

| Characteristic | Simple meaning | Example |
|---|---|---|
| **Volume** | The data is enormous (gigabytes, terabytes, even petabytes) | Billions of viewing histories on a video service |
| **Velocity** | Data arrives and must be processed very quickly | Rider locations sent every second |
| **Variety** | Many data types: structured, semi-structured, unstructured | Transaction numbers, comment text, photos, video, sensors |
| **Veracity** | Data is not necessarily accurate, clean, or consistent | Faulty sensors, fake comments, duplicates |
| **Value** | Data is only useful if it produces value/benefit | Traffic patterns that help navigation |

> Remember: Volume, Velocity, and Variety are often called the classic **3V**. Veracity and Value were added because big data is not automatically good-quality or useful.

### Where does big data come from?

- **Social media**: posts, comments, *likes*, uploaded videos.
- **IoT (Internet of Things) devices**: temperature sensors, security cameras, smartwatches, vehicle GPS.
- **Transactions**: online shopping, digital payments, banking history.
- **System logs**: activity records from servers, applications, and networks.
- **Scientific and government data**: satellite imagery, BMKG weather data, population data.

### How is Big Data processed?

In simple terms, the flow looks like this:

1. **Collect** – data is taken from many sources.
2. **Store** – it goes into large storage such as a *data lake* or *data warehouse*.
3. **Clean** – broken, empty, or duplicated data is fixed (this stage is often the hardest).
4. **Process** – handled with tools like Apache Hadoop, Apache Spark, or cloud services.
5. **Analyze** – patterns are sought with statistics, *machine learning*, or database queries.
6. **Visualize & decide** – results are shown on a *dashboard* and used to make decisions.

There are two common processing styles:

- **Batch**: data is processed in chunks on a schedule (for example, a nightly sales recap).
- **Streaming / real-time**: data is processed as it arrives (for example, suspicious card transaction detection).

![Diagram: the Big Data pipeline from raw data to decisions, including the difference between batch and streaming processing](/images/artikel/mengenal-big-data/alur-pengolahan.svg)

### How Big Data relates to AI

Big data is the **fuel** of artificial intelligence. AI models learn from many examples; the larger and better the data, the better the patterns they can learn. That is why data quality (**Veracity**) and privacy matter so much: AI is only as good as the data that trains it.

### Challenges and ethical issues

- **Privacy**: location, habit, and conversation data can be used without users realizing it.
- **Security**: a large data leak can have wide impact.
- **Bias**: if training data does not represent everyone, analysis results can be unfair.
- **Quality (Veracity)**: bad decisions can be born from wrong data.
- **Cost and energy**: large-scale storage and processing need big resources.

## Examples

**Example 1 – Map navigation.** When a user opens a digital map, the app combines the locations of millions of devices in real time (Velocity), from many kinds of users (Variety), to estimate congestion (Value).

**Example 2 – Video streaming services.** Viewing history, searches, and ratings are collected (Volume) and analyzed to build the next recommendation.

**Example 3 – Banking fraud detection.** The system watches incoming transactions continuously (Velocity) and flags odd patterns, such as a card used in two different cities within a minute.

**Example 4 – Grade 12 class scores.** At small scale, a spreadsheet is enough. Big Data is only truly needed when data reaches hundreds of millions of rows from many sources and changes every second.

## Common mistakes

- **"Big Data = data that is a few GB."** Size alone is not the deciding factor; complexity, speed, and the value that can be extracted matter more.
- **"All big data is automatically accurate."** Quite the opposite: big data is often dirty and must be cleaned first.
- **"Correlation means causation."** Two things appearing together do not necessarily mean one causes the other.

## Short practice

1. Name one app on your phone (besides the examples above) that you think uses Big Data. Explain which of the 5V is most prominent and why.
2. Why are spreadsheet apps like Microsoft Excel or Google Sheets not enough for Big Data? Connect your answer to *Volume* and *Variety*.
3. Discuss with a friend: what data do free apps collect, and what might you be "paying" with that data?


## Supporting video

[Pengantar Sains Data 01 - Pendahuluan Sains Data & Big Data](https://www.youtube.com/watch?v=ybxwS6rTSU8)

*Access note: An introductory lecture video covering data science and big data (relevant as a big data concept introduction). The video is in Indonesian but the concept matches. Video checked 2026-12-29, playable via the YouTube player (`youtube-nocookie` privacy domain). Title/channel may change.*

## Summary

- Big Data is large, fast, and varied data processed to find valuable patterns.
- Its characteristics are the **5V**: Volume, Velocity, Variety, Veracity, Value.
- The pipeline: collect → store → clean → process → analyze → visualize → decide.
- Big Data fuels AI, but brings challenges of privacy, security, bias, and data quality.
- Great data still needs careful human interpretation.
