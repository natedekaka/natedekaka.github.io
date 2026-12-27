---
title: "Arduino Program Structure: setup() Once, loop() Repeats"
date: 2026-12-27
publishedAt: "2026-12-27T13:00:00Z"
description: "A Grade XII hands-on tutorial understanding Arduino program structure: setup() runs once and loop() repeats, proven via Serial Monitor in Wokwi."
kelas: "XII"
elemen: "SK"
topik: ["arduino", "iot", "pemrograman", "wokwi"]
tags: ["informatika-sma", "kelas-xii", "arduino", "setup-loop", "pemrograman", "wokwi", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F (Computer Systems)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F includes computer systems/device understanding and computing context; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "Arduino Docs - setup()"
    url: "https://docs.arduino.cc/language-reference/en/structure/sketch/setup/"
    catatan: "official Arduino documentation; setup() reference; accessed 2026-12-27"
  - nama: "Arduino Docs - loop()"
    url: "https://docs.arduino.cc/language-reference/en/structure/sketch/loop/"
    catatan: "official Arduino documentation; loop() reference; accessed 2026-12-27"
  - nama: "Arduino Docs - Bare Minimum"
    url: "https://docs.arduino.cc/built-in-examples/basics/BareMinimum/"
    catatan: "official Arduino documentation; basic sketch structure; accessed 2026-12-27"
image: "/images/artikel/struktur-program-arduino-setup-sekali-loop-berulang-kelas-xii/cover.svg"
draft: false
lang: en
---

When you start learning Arduino, almost every example code has two functions: `setup()` and `loop()`. But what's the difference?

In short: **`setup()` runs once**, then **`loop()` runs repeatedly**. In this tutorial we prove it directly using Serial Monitor in Wokwi.

![Illustration of Arduino setup and loop structure](/images/artikel/struktur-program-arduino-setup-sekali-loop-berulang-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Explain the difference between `setup()` and `loop()`.
- Put code in the right function.
- Prove setup/loop behavior via Serial Monitor.
- Build a simple program using both.

## Prerequisites

- Basic Arduino Uno and Wokwi familiarity.
- Know how to run simulation in Wokwi.

## Tools & materials

- Computer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Virtual board: **Arduino Uno** (built-in LED is enough).

## Estimated time & difficulty

- Estimated time: 20–30 minutes.
- Level: beginner (Grade XII).

## Quick concept

A basic Arduino sketch has two main functions:

- **`setup()`**: runs **once** when the board starts or resets. Good for initialization: `pinMode()`, `Serial.begin()`, initial values.
- **`loop()`**: runs **repeatedly** after `setup()` finishes. Good for main logic: read sensors, control LED, send data.

![Flow diagram of setup once then loop repeating](/images/artikel/struktur-program-arduino-setup-sekali-loop-berulang-kelas-xii/diagram-setup-loop.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

![Photo of an Arduino Uno board](/images/artikel/struktur-program-arduino-setup-sekali-loop-berulang-kelas-xii/foto-arduino-uno.jpg)

*Photo: Arduino Uno R3 (board example). Source: SparkFun Electronics (Flickr)/Wikimedia Commons, [Arduino Uno - R3](https://commons.wikimedia.org/wiki/File:Arduino_Uno_-_R3.jpg), license [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), accessed 2026-12-27.*

## Steps

### Step 1 — Open an Arduino Uno project in Wokwi

**Do:**
1. Open [https://wokwi.com/](https://wokwi.com/) → new **Arduino Uno** project.
2. Clear example code if needed.

**Expected result:** Project ready for experiment.

![Screenshot of an Arduino Uno project in Wokwi](/images/artikel/struktur-program-arduino-setup-sekali-loop-berulang-kelas-xii/screenshot-wokwi-arduino.png)

*Image: screenshot of an Arduino Uno project in Wokwi (author-created capture, taken 2026-12-27). UI may change.*

### Step 2 — Write proof code

**Do:** Paste this code:

```cpp
void setup() {
  Serial.begin(9600);
  Serial.println("=== setup() runs ONCE ===");
}

void loop() {
  Serial.println("loop() is repeating...");
  delay(1000);
}
```

**Simple explanation:**
- `Serial.begin(9600)` prepares Serial communication (put in `setup()` because once is enough).
- Setup message prints once.
- Loop message prints repeatedly with 1-second delay.

**Expected result:** Code ready to run.

### Step 3 — Run and observe Serial Monitor

**Do:**
1. Click **Start**.
2. Open **Serial Monitor**.
3. Watch the output.

**Expected result:**
- `setup() runs ONCE` appears **one time** at the beginning.
- `loop() is repeating...` appears **again and again**.

This is direct proof of setup vs loop behavior.

### Step 4 — Add a real action (LED)

**Do:** Change code to:

```cpp
void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
  Serial.println("=== setup() done ===");
}

void loop() {
  digitalWrite(13, HIGH);
  Serial.println("LED ON");
  delay(500);

  digitalWrite(13, LOW);
  Serial.println("LED OFF");
  delay(500);
}
```

Run again.

**Expected result:** Built-in LED blinks continuously, and Serial Monitor shows ON/OFF repeatedly. `setup()` still runs only once.

### Step 5 — Experiment

**Do:**
1. Move `Serial.begin(9600)` into `loop()` and see what happens (then move it back).
2. Move `pinMode(13, OUTPUT)` into `loop()` (it may still work, but it's inefficient — initialization belongs in setup).
3. Reset/restart simulation and see setup message appear again.

**Expected result:** You understand *why* code belongs in setup or loop.

## Verification

- [ ] Setup message appears only once at start/reset.
- [ ] Loop message appears repeatedly.
- [ ] LED blinks continuously from code in `loop()`.
- [ ] You can explain when to use `setup()` and when to use `loop()`.

## Troubleshooting / common mistakes

- **Symptom:** Serial Monitor empty/garbled. → **Cause:** missing `Serial.begin()` or baud rate mismatch. → **Fix:** use `Serial.begin(9600)` in `setup()` and set Serial Monitor to 9600.
- **Symptom:** LED doesn't turn on. → **Cause:** `pinMode` not set. → **Fix:** put `pinMode(13, OUTPUT)` in `setup()`.
- **Symptom:** Initialization code placed in loop. → **Cause:** function roles unclear. → **Fix:** one-time prep → `setup()`; repeated action → `loop()`.
- **Symptom:** Program feels "stuck". → **Cause:** `delay()` too long / blocking. → **Fix:** understand delay effect; later learn `millis()`.

## Extension challenge

1. Add a counter that increases every loop and print to Serial.
2. Make LED blink twice fast then pause (inside loop).
3. Move one line of code and predict the result before running.
4. Explain in your own words: why `Serial.begin()` doesn't need to be in loop.

## Learning videos

[You can learn Arduino in 15 minutes. (Afrotechmods)](https://www.youtube.com/watch?v=nL34zDTPkcs)

[Arduino Tutorial 1: Setting Up and Programming the Arduino for Absolute Beginners (Paul McWhorter)](https://www.youtube.com/watch?v=fJWR7dBuc18)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English as practice supplements.

## Summary

- `setup()` runs **once** at start/reset — for initialization.
- `loop()` runs **repeatedly** — for main logic.
- Putting code in the right place makes programs clearer and more efficient.
- Serial Monitor is an easy way to prove program execution order.
