---
title: "Traffic Light with 3 LEDs in Wokwi: Red, Yellow, Green in Sequence"
date: 2026-12-27
publishedAt: "2026-12-27T05:00:00Z"
description: "A Grade XII hands-on tutorial building a 3-LED traffic light simulation (red, yellow, green) in Wokwi: wiring, sequence & timing code, verification, and troubleshooting."
kelas: "XII"
elemen: "SK"
topik: ["iot", "arduino", "esp32", "simulasi", "wokwi", "lampu-lalu-lintas"]
tags: ["informatika-sma", "kelas-xii", "iot", "arduino", "wokwi", "simulasi", "led", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F (Computer Systems)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F includes computer systems/device understanding and computing context; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "Wokwi - Online ESP32, STM32, Arduino Simulator"
    url: "https://wokwi.com/"
    catatan: "primary source; simulator platform used; accessed 2026-12-27"
  - nama: "Wokwi Docs"
    url: "https://docs.wokwi.com/"
    catatan: "official Wokwi documentation; accessed 2026-12-27"
  - nama: "Arduino Docs - digitalWrite() Reference"
    url: "https://docs.arduino.cc/language-reference/en/functions/digital/io/digitalwrite/"
    catatan: "official Arduino documentation; function reference; accessed 2026-12-27"
  - nama: "Arduino Docs - delay() Reference"
    url: "https://docs.arduino.cc/language-reference/en/functions/time/delay/"
    catatan: "official Arduino documentation; function reference; accessed 2026-12-27"
image: "/images/artikel/lampu-lalu-lintas-3-led-wokwi-merah-kuning-hijau-kelas-xii/cover.svg"
draft: false
lang: en
---

A traffic light is one of the easiest real-world examples for learning **sequence** and **timing** in microcontroller programming. Three LEDs alternate: red, yellow, green — then repeat.

In this tutorial we build a 3-LED traffic light simulation in **Wokwi** (no physical hardware). The result is immediately visible, like a real device.

![Illustration of a 3-LED traffic light in Wokwi](/images/artikel/lampu-lalu-lintas-3-led-wokwi-merah-kuning-hijau-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Build a 3-LED circuit (red, yellow, green) in Wokwi.
- Write code for light sequence with clear durations.
- Explain sequence and timing (`delay`) concepts in `loop()`.
- Test and fix common mistakes (pins/order/duration).

## Prerequisites

- Basic LED blink understanding (`setup()`, `loop()`, `pinMode`, `digitalWrite`).
- Browser + internet (Wokwi runs in browser).

## Tools & materials

- Computer/laptop + browser.
- Wokwi site: [https://wokwi.com/](https://wokwi.com/)
- Virtual board: **Arduino Uno** (main example) or ESP32.
- Virtual components: 3 LEDs (red, yellow, green), 3 resistors (220Ω).

## Estimated time & difficulty

- Estimated time: 30–45 minutes.
- Level: beginner (Grade XII).

## Quick concept

A traffic light works with a **fixed sequence** and specific **durations**:

1. **Red** on (stop) — a few seconds.
2. **Yellow** on (caution) — shorter.
3. **Green** on (go) — a few seconds.
4. Back to red, repeat.

In code, we turn one LED on, turn others off, then `delay()` (wait). Because it's inside `loop()`, the sequence repeats automatically.

![Photo of a real traffic light as context](/images/artikel/lampu-lalu-lintas-3-led-wokwi-merah-kuning-hijau-kelas-xii/foto-lampu-lalu-lintas.jpg)

*Photo: a real traffic light (context object). Source: Indolences/Wikimedia Commons, [Traffic Light](https://commons.wikimedia.org/wiki/File:Traffic_Light.JPG), Public domain, accessed 2026-12-27.*

## Steps

### Step 1 — Open a Wokwi project

**Do:**
1. Open [https://wokwi.com/](https://wokwi.com/) → create a new project.
2. Choose **Arduino Uno** (or ESP32; adjust pins).
3. Learn the areas: diagram (left) and code editor (right).

**Expected result:** A new project is ready.

![Screenshot of a new Arduino Uno project in Wokwi](/images/artikel/lampu-lalu-lintas-3-led-wokwi-merah-kuning-hijau-kelas-xii/screenshot-wokwi-arduino.png)

*Image: screenshot of an Arduino Uno project in Wokwi (author-created capture, taken 2026-12-27). UI may change.*

### Step 2 — Wire 3 LEDs

**Do:**
1. Add 3 LEDs (red, yellow, green) and 3 resistors (220Ω).
2. Wire (Arduino Uno example):
   - **Red** LED: anode (+) → resistor → **pin 8**; cathode (-) → **GND**
   - **Yellow** LED: anode (+) → resistor → **pin 9**; cathode (-) → **GND**
   - **Green** LED: anode (+) → resistor → **pin 10**; cathode (-) → **GND**
3. Make sure all cathodes (-) connect to GND.

**Expected result:** Three LEDs neatly wired, each with its own resistor and path to GND.

![Diagram of 3-LED traffic light wiring](/images/artikel/lampu-lalu-lintas-3-led-wokwi-merah-kuning-hijau-kelas-xii/diagram-rangkaian-traffic-light-3-led.svg)

*Image: original diagram by Catatan AI dan Informatika Nate (Arduino Uno pins 8/9/10 example).*

### Step 3 — Write the sequence & timing code

**Do:** Paste this code into the editor:

```cpp
const int RED_PIN    = 8;
const int YELLOW_PIN = 9;
const int GREEN_PIN  = 10;

void setup() {
  pinMode(RED_PIN, OUTPUT);
  pinMode(YELLOW_PIN, OUTPUT);
  pinMode(GREEN_PIN, OUTPUT);
}

void loop() {
  // Red on (stop)
  digitalWrite(RED_PIN, HIGH);
  digitalWrite(YELLOW_PIN, LOW);
  digitalWrite(GREEN_PIN, LOW);
  delay(5000);

  // Green on (go)
  digitalWrite(RED_PIN, LOW);
  digitalWrite(YELLOW_PIN, LOW);
  digitalWrite(GREEN_PIN, HIGH);
  delay(4000);

  // Yellow on (caution)
  digitalWrite(RED_PIN, LOW);
  digitalWrite(YELLOW_PIN, HIGH);
  digitalWrite(GREEN_PIN, LOW);
  delay(2000);
}
```

**Simple explanation:**
- `setup()` sets 3 pins as outputs.
- `loop()` runs the repeating sequence.
- `digitalWrite(..., HIGH)` turns LED on, `LOW` turns off.
- `delay(5000)` means wait 5000 milliseconds (5 seconds).

**Expected result:** Code is ready to run with no errors.

### Step 4 — Run the simulation

**Do:**
1. Click **Start/Play** (simulation).
2. Watch the order: red → green → yellow → red again.
3. Roughly check the durations.

**Expected result:** LEDs alternate in order and duration, like a traffic light.

![Diagram of traffic light sequence and duration](/images/artikel/lampu-lalu-lintas-3-led-wokwi-merah-kuning-hijau-kelas-xii/diagram-urutan-lampu-lalu-lintas.svg)

*Image: original diagram by Catatan AI dan Informatika Nate (example durations).*

### Step 5 — Experiment with duration

**Do:**
- Change red `delay(5000)` to `3000` (faster).
- Change yellow to `1000`.
- Run again and observe.

**Expected result:** You understand duration is controlled by `delay()` value (milliseconds).

## Verification

- [ ] Simulation runs with no errors.
- [ ] Three LEDs light up alternately (not all at once).
- [ ] Order makes sense (red/yellow/green in sequence).
- [ ] Duration changes when `delay()` values change.
- [ ] You can explain sequence and timing.

## Troubleshooting / common mistakes

- **Symptom:** LED doesn't light. → **Cause:** pin mismatch / reversed polarity / not connected to GND. → **Fix:** match pin numbers in code and wiring; check LED legs.
- **Symptom:** Two LEDs on at once. → **Cause:** forgot to turn other LEDs off. → **Fix:** in each phase set 1 LED `HIGH` and the other 2 `LOW`.
- **Symptom:** Wrong order. → **Cause:** code blocks swapped. → **Fix:** keep a consistent order (e.g., red→green→yellow).
- **Symptom:** Too fast/slow. → **Cause:** delay value not right. → **Fix:** remember 1000 ms = 1 second.
- **Symptom:** Using ESP32 but not working. → **Cause:** different pins. → **Fix:** change pin numbers to valid ESP32 GPIOs.

## Extension challenge

1. Add **night mode**: blinking yellow only.
2. Add a pedestrian button to trigger red.
3. Replace `delay()` with `millis()` (non-blocking concept).
4. Build a 2-way intersection (6 LEDs) with safe sequencing.

## Learning videos

[Super Easy Arduino Traffic Light Project (Pi My Life Up)](https://www.youtube.com/watch?v=YGqULCNECww)

[LED TRAFFIC LIGHT - Arduino tutorial #27 (Bas on Tech)](https://www.youtube.com/watch?v=ECOgJh-d7VE)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English as practice supplements.

## Summary

- A 3-LED traffic light teaches **sequence** and **timing**.
- Three LEDs are controlled via different output pins, turned on alternately with `digitalWrite()` and `delay()`.
- Wokwi simulation makes the result visible immediately without physical hardware.
- Most common mistakes: wrong pins, forgetting to turn other LEDs off, or wrong duration.
