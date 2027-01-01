---
title: "Resistors and LEDs: Why an LED Should Not Be Connected Directly to a Pin?"
date: 2026-12-27
publishedAt: "2026-12-27T09:00:00Z"
description: "A Grade XII hands-on tutorial understanding resistors for LEDs: polarity, safe series circuit, resistor value test in Wokwi, and why LEDs should not be connected directly to a pin."
kelas: "XII"
elemen: "SK"
topik: ["iot", "arduino", "elektronika-dasar", "wokwi"]
tags: ["informatika-sma", "kelas-xii", "resistor", "led", "arduino", "wokwi", "elektronika-dasar", "tutorial"]
seri:
  id: iot-wokwi-dasar
  judul: "IoT Wokwi Basics"
  bagian: 3
  total: 5
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F (Computer Systems)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F includes computer systems/device understanding and computing context; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "Arduino Docs - Blink"
    url: "https://docs.arduino.cc/built-in-examples/basics/Blink/"
    catatan: "official Arduino documentation; basic LED example; accessed 2026-12-27"
  - nama: "Wokwi Docs - LED"
    url: "https://docs.wokwi.com/parts/wokwi-led"
    catatan: "official Wokwi documentation; LED component; accessed 2026-12-27"
  - nama: "SparkFun Learn - Light-Emitting Diodes (LEDs)"
    url: "https://learn.sparkfun.com/tutorials/light-emitting-diodes-leds/all"
    catatan: "credible education source; LED concept, polarity, and current limiting; accessed 2026-12-27"
  - nama: "SparkFun Learn - Resistors"
    url: "https://learn.sparkfun.com/tutorials/resistors/all"
    catatan: "credible education source; resistor/current limiting concept; accessed 2026-12-27"
image: "/images/artikel/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/cover.svg"
draft: false
lang: en
---

LEDs are small, cheap, and easy to use. But a common beginner mistake is **connecting an LED directly to a pin/voltage without a resistor**. It looks simple, but it can harm the LED or the board.

This tutorial explains why, using safe practice in Wokwi.

![Resistor and LED illustration](/images/artikel/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Explain a resistor's role as current limiter for an LED.
- Identify LED polarity (anode/cathode).
- Build a correct LED + resistor series circuit in Wokwi.
- Compare resistor value effect on LED brightness.
- Explain why an LED should not be connected directly to a pin without a resistor.

## Prerequisites

- Basic breadboard and LED blink understanding.
- Know Arduino digital pin/GND basics.

## Tools & materials

- Computer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Virtual board: **Arduino Uno**.
- Virtual components: 1 LED, 220Ω and 1kΩ resistors (for comparison), breadboard, jumper wires.

## Estimated time & difficulty

- Estimated time: 30–40 minutes.
- Level: beginner (Grade XII).

## Quick concept

### 1) LED has polarity
An LED works correctly when placed in the right direction:
- **Anode (+)**: longer leg → to positive side (pin through resistor).
- **Cathode (-)**: shorter leg → to GND.

![LED polarity diagram](/images/artikel/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/diagram-polaritas-led.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

### 2) LED needs current limiting
An LED does not safely "limit itself" when given higher voltage. Without limiting, current can become too large. Results:
- LED can burn out quickly,
- microcontroller pin can be overloaded,
- real circuits can overheat.

A **resistor** is placed in **series** with the LED to limit current.

### 3) Why not directly to a pin?
Arduino Uno pin provides logic voltage (e.g., 5V when HIGH). An LED has specific current/voltage needs. If connected directly without resistor, current may exceed safe limits for LED/pin. Safe rule: **always use a series resistor for an LED**.

> Practice in this article is done in Wokwi simulation (safe). Do not connect an LED directly to a voltage source/pin on real hardware without a resistor.

![Photo of real resistors](/images/artikel/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/foto-resistor.jpg)

*Photo: array of resistors (real components). Source: Evan-Amos/Wikimedia Commons, [Electronic-Axial-Lead-Resistors-Array](https://commons.wikimedia.org/wiki/File:Electronic-Axial-Lead-Resistors-Array.jpg), Public domain, accessed 2026-12-27.*

![Photo of an LED and a resistor](/images/artikel/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/foto-led-resistor-commons.jpg)

*Photo: an LED and a resistor (example real components). Christopher.nunez (own work), via Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), https://commons.wikimedia.org/wiki/File:Led_and_resistor.jpg (accessed 2027-01-02; resized).*

## Steps

### Step 1 — Open a Wokwi project

**Do:**
1. Open [https://wokwi.com/](https://wokwi.com/) → new **Arduino Uno** project.
2. Add breadboard, LED, 220Ω resistor, jumper wires.

**Expected result:** Components ready.

![Screenshot of an Arduino Uno project in Wokwi](/images/artikel/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/screenshot-wokwi-arduino.png)

*Image: screenshot of an Arduino Uno project in Wokwi (author-created capture, taken 2026-12-27). UI may change.*

### Step 2 — Wire LED + resistor correctly (series)

**Do:**
1. Connect **pin 13** → 220Ω resistor → LED **anode (+)**.
2. Connect LED **cathode (-)** → **GND**.
3. Make sure resistor is in series (not a separate parallel path).

**Expected result:** LED circuit is safe with current-limiting resistor.

![LED and resistor series circuit diagram](/images/artikel/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/diagram-led-resistor-seri.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

### Step 3 — Run blink code

**Do:** Use this code:

```cpp
void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}
```

Then click **Start**.

**Expected result:** LED blinks normally.

### Step 4 — Compare resistor values

**Do:**
1. Replace 220Ω with 1kΩ (1000Ω).
2. Run simulation again.
3. Observe brightness difference.

**Expected result:** LED still lights but usually dimmer with larger resistor. This shows resistor limits current.

### Step 5 — Understand why "not directly to pin"

**Do (reflection, not dangerous real-hardware experiment):**
- What was the resistor's function in this circuit?
- What risk happens if current is not limited on real hardware?

**Expected result:** You can explain the safety/longevity reason.

## Verification

- [ ] LED blinks when using a series resistor.
- [ ] You can identify anode and cathode.
- [ ] You observed brightness difference when resistor changed.
- [ ] You can explain why resistor is needed.

## Troubleshooting / common mistakes

- **Symptom:** LED doesn't light. → **Cause:** LED reversed. → **Fix:** swap anode/cathode.
- **Symptom:** LED doesn't light. → **Cause:** broken breadboard/circuit path. → **Fix:** check series path pin→resistor→LED→GND.
- **Symptom:** LED too dim. → **Cause:** resistor too large. → **Fix:** use 220Ω–330Ω for common indicator.
- **Symptom:** Want to remove resistor "to make it brighter". → **Cause:** misconception. → **Fix:** don't remove resistor; use a proper value.

## Extension challenge

1. Try 3 different resistor values and record brightness (qualitative).
2. Wire 2 LEDs in parallel, each with its own resistor (not one shared resistor arbitrarily).
3. Calculate LED resistor estimate (learn Ohm's law next).
4. Rebuild the 3-LED traffic light with a proper resistor for each LED.

## Learning videos

[Electronic Basics #8: Everything about LEDs and current limiting resistors (GreatScott!)](https://www.youtube.com/watch?v=Qlayua3yjuE)

[Experimenting with LEDs | Digital electronics (1 of 10) (Ben Eater)](https://www.youtube.com/watch?v=poWJTSV4Yio)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English as practice supplements.

## Summary

- LED has polarity: anode (+) and cathode (-).
- A resistor is placed in **series** with LED to limit current.
- An LED should not be connected directly to a pin/voltage without resistor because current can be excessive.
- Resistor value affects brightness; safe wiring matters more than "brightest possible".
