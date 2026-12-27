---
title: "Digital Pin as Output: Make an LED Blink in Your Own Pattern"
date: 2026-12-27
publishedAt: "2026-12-27T14:00:00Z"
description: "A Grade XII hands-on tutorial using Arduino digital pins as output to blink LEDs in custom patterns: basic blink, rhythm pattern, and alternating 2 LEDs in Wokwi."
kelas: "XII"
elemen: "SK"
topik: ["arduino", "iot", "wokwi", "digital-output"]
tags: ["informatika-sma", "kelas-xii", "arduino", "digital-output", "led", "wokwi", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F (Computer Systems)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F includes computer systems/device understanding and computing context; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "Arduino Docs - digitalWrite()"
    url: "https://docs.arduino.cc/language-reference/en/functions/digital/io/digitalwrite/"
    catatan: "official Arduino documentation; function reference; accessed 2026-12-27"
  - nama: "Arduino Docs - pinMode()"
    url: "https://docs.arduino.cc/language-reference/en/functions/digital/io/pinmode/"
    catatan: "official Arduino documentation; function reference; accessed 2026-12-27"
  - nama: "Arduino Docs - Blink"
    url: "https://docs.arduino.cc/built-in-examples/basics/Blink/"
    catatan: "official Arduino documentation; basic example; accessed 2026-12-27"
image: "/images/artikel/pin-digital-output-led-berkedip-pola-sendiri-kelas-xii/cover.svg"
draft: false
lang: en
---

If an LED just turns on and off with the same delay, that's a normal blink. But you can make your **own pattern**: short-short-long, alternating, or a custom rhythm.

The key is simple: use a digital pin as **output**, then control the `HIGH/LOW` sequence and `delay()` timing.

![Illustration of LED blinking in a custom pattern](/images/artikel/pin-digital-output-led-berkedip-pola-sendiri-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Set an Arduino digital pin as output.
- Use `digitalWrite()` to turn LED on/off.
- Create your own blink pattern with timing combinations.
- Build a 2-LED alternating pattern.

## Prerequisites

- Understand `setup()` and `loop()`.
- Basic LED + resistor circuit.

## Tools & materials

- Computer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Virtual board: **Arduino Uno**.
- Components: 2 LEDs, 2 220Ω resistors, breadboard, jumper wires.

## Estimated time & difficulty

- Estimated time: 30–40 minutes.
- Level: beginner (Grade XII).

## Quick concept

- **Digital output**: pin outputs HIGH (on/voltage) or LOW (off/0V).
- `pinMode(pin, OUTPUT)` sets pin as output.
- `digitalWrite(pin, HIGH/LOW)` controls on/off.
- **Pattern** = HIGH/LOW sequence + duration (`delay(ms)`).

![Example fast-fast-long blink pattern diagram](/images/artikel/pin-digital-output-led-berkedip-pola-sendiri-kelas-xii/diagram-pola-blink.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

![Photo of a real LED](/images/artikel/pin-digital-output-led-berkedip-pola-sendiri-kelas-xii/foto-led.jpg)

*Photo: LED (real component). Source: PiccoloNamek/Wikimedia Commons, [RBG-LED](https://commons.wikimedia.org/wiki/File:RBG-LED.jpg), license [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), accessed 2026-12-27.*

## Steps

### Step 1 — Wire LED in Wokwi

**Do:**
1. Open [https://wokwi.com/](https://wokwi.com/) → **Arduino Uno** project.
2. Add 1 LED + 220Ω resistor.
3. Connect: **pin 8** → resistor → LED anode, LED cathode → GND.

**Expected result:** LED ready to be controlled from pin 8.

![Screenshot of an Arduino Uno project in Wokwi](/images/artikel/pin-digital-output-led-berkedip-pola-sendiri-kelas-xii/screenshot-wokwi-arduino.png)

*Image: screenshot of an Arduino Uno project in Wokwi (author-created capture, taken 2026-12-27). UI may change.*

### Step 2 — Basic blink

**Do:** Paste this code:

```cpp
const int LED_PIN = 8;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);
  delay(500);
  digitalWrite(LED_PIN, LOW);
  delay(500);
}
```

Run simulation.

**Expected result:** LED blinks regularly (500 ms on, 500 ms off).

### Step 3 — Make your own pattern

**Do:** Replace `loop()` with a "short-short-long" pattern:

```cpp
const int LED_PIN = 8;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  // short
  digitalWrite(LED_PIN, HIGH);
  delay(200);
  digitalWrite(LED_PIN, LOW);
  delay(200);

  // short
  digitalWrite(LED_PIN, HIGH);
  delay(200);
  digitalWrite(LED_PIN, LOW);
  delay(200);

  // long
  digitalWrite(LED_PIN, HIGH);
  delay(800);
  digitalWrite(LED_PIN, LOW);
  delay(600);
}
```

**Expected result:** LED blinks with a different rhythm, not uniform.

### Step 4 — Two LEDs alternating pattern

**Do:**
1. Add second LED + resistor to **pin 9**.
2. Use this code:

```cpp
const int LED1 = 8;
const int LED2 = 9;

void setup() {
  pinMode(LED1, OUTPUT);
  pinMode(LED2, OUTPUT);
}

void loop() {
  digitalWrite(LED1, HIGH);
  digitalWrite(LED2, LOW);
  delay(300);

  digitalWrite(LED1, LOW);
  digitalWrite(LED2, HIGH);
  delay(300);

  digitalWrite(LED1, HIGH);
  digitalWrite(LED2, HIGH);
  delay(200);

  digitalWrite(LED1, LOW);
  digitalWrite(LED2, LOW);
  delay(500);
}
```

**Expected result:** Two LEDs show alternating then together pattern.

### Step 5 — Experiment with your own pattern

**Do:**
- Change `delay()` values for a new rhythm.
- Add your own ON/OFF sequence.
- Create a "signal" pattern (e.g., 3 quick blinks).

**Expected result:** You can design your own output pattern.

## Verification

- [ ] Basic blink works.
- [ ] Custom rhythm pattern works.
- [ ] 2 LEDs can be controlled with different patterns.
- [ ] You can explain role of `pinMode`, `digitalWrite`, `delay`.

## Troubleshooting / common mistakes

- **Symptom:** LED doesn't light. → **Cause:** pinMode not OUTPUT / wiring wrong. → **Fix:** check `pinMode` and pin-resistor-LED-GND path.
- **Symptom:** Pattern doesn't feel different. → **Cause:** delays too similar. → **Fix:** make clear duration differences (e.g., 100 vs 800 ms).
- **Symptom:** LED always on. → **Cause:** no `LOW` / delay cycle. → **Fix:** make sure there is HIGH and LOW cycle.
- **Symptom:** Wrong LED lights. → **Cause:** pin number mismatch in code/wiring. → **Fix:** match pin constants.

## Extension challenge

1. Make a simple SOS pattern (short-short-short, long-long-long, short-short-short).
2. Make 3 LEDs with "running light" pattern.
3. Make a bike/motor turn-signal style pattern.
4. Save pattern as comments so it's easy to read.

## Learning videos

[You can learn Arduino in 15 minutes. (Afrotechmods)](https://www.youtube.com/watch?v=nL34zDTPkcs)

[Arduino Tutorial 1: Setting Up and Programming the Arduino for Absolute Beginners (Paul McWhorter)](https://www.youtube.com/watch?v=fJWR7dBuc18)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English as practice supplements.

## Summary

- Digital pins can be used as **output** to control LEDs.
- `pinMode()` sets pin, `digitalWrite()` turns on/off, `delay()` controls duration.
- LED patterns are made from HIGH/LOW sequence and timing.
- With patterns, LEDs can communicate rhythm/signals, not just plain blinking.
