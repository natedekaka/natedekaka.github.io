---
title: "Meet the Breadboard: The Hole Board That Connects Circuits Without Soldering"
date: 2026-12-27
publishedAt: "2026-12-27T08:00:00Z"
description: "A Grade XII hands-on tutorial to understand breadboards: power rails/terminal rows/center gap map, wiring LED+resistor without soldering, Wokwi simulation, and common mistakes."
kelas: "XII"
elemen: "SK"
topik: ["iot", "arduino", "elektronika-dasar", "wokwi"]
tags: ["informatika-sma", "kelas-xii", "breadboard", "arduino", "wokwi", "elektronika-dasar", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F (Computer Systems)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F includes computer systems/device understanding and computing context; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "Wokwi Docs - Breadboard"
    url: "https://docs.wokwi.com/parts/wokwi-breadboard"
    catatan: "official Wokwi documentation; breadboard component; accessed 2026-12-27"
  - nama: "Wokwi - Online ESP32, STM32, Arduino Simulator"
    url: "https://wokwi.com/"
    catatan: "primary source; simulator platform; accessed 2026-12-27"
  - nama: "Science Buddies - How to Use a Breadboard"
    url: "https://www.sciencebuddies.org/science-fair-projects/references/how-to-use-a-breadboard"
    catatan: "credible education source; breadboard connection map explanation; accessed 2026-12-27"
  - nama: "Arduino Docs - Built-in Examples / Blink"
    url: "https://docs.arduino.cc/built-in-examples/basics/Blink/"
    catatan: "official Arduino documentation; basic LED example; accessed 2026-12-27"
image: "/images/artikel/mengenal-breadboard-papan-lubang-tanpa-solder-kelas-xii/cover.svg"
draft: false
lang: en
---

Before building busier circuits (for example a 3-LED traffic light), there's one tool you must understand: the **breadboard**. With a breadboard, you can connect electronic components **without soldering**.

This is a hands-on introduction tutorial: understand the connection map, then wire a simple LED circuit in Wokwi. Recommended after basic Wokwi simulation, and before building a neater 3-LED circuit.

![Breadboard illustration](/images/artikel/mengenal-breadboard-papan-lubang-tanpa-solder-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Explain what a breadboard is and why it works without soldering.
- Read a breadboard connection map (power rails, terminal rows, center gap).
- Place LED + resistor on a breadboard with correct connections.
- Connect breadboard to Arduino Uno in Wokwi and run a simulation.
- Avoid common wiring mistakes.

## Prerequisites

- Already tried basic Wokwi simulation (LED blink).
- Basic understanding: LED needs resistor, there are pin and GND.

## Tools & materials

- Computer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Virtual board: **Arduino Uno**.
- Virtual components: 1 breadboard, 1 LED, 1 220Ω resistor, jumper wires.

## Estimated time & difficulty

- Estimated time: 30–40 minutes.
- Level: beginner (Grade XII).

## Quick concept: what is a breadboard?

A **breadboard** is a hole board with metal connectors inside. Certain holes are already connected, so you can connect components by inserting legs/wires — **without soldering**.

Benefits:
- fast to build and rebuild,
- safe for learning,
- great for prototyping.

![Photo of a real breadboard](/images/artikel/mengenal-breadboard-papan-lubang-tanpa-solder-kelas-xii/foto-breadboard.jpg)

*Photo: 400-point breadboard (real example). Source: oomlout (Flickr)/Wikimedia Commons, [400 points breadboard](https://commons.wikimedia.org/wiki/File:400_points_breadboard.jpg), license [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/), accessed 2026-12-27.*

## Breadboard connection map (must know)

This is the most important part. Misreading the map makes circuits fail (or short).

![Breadboard connection map diagram](/images/artikel/mengenal-breadboard-papan-lubang-tanpa-solder-kelas-xii/diagram-peta-breadboard.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

Common rules (standard breadboard):
- **Power rails (+ and -)**: usually connected **horizontally** along the side. Used for 5V/VCC and GND.
- **Terminal rows a-b-c-d-e**: in one column, holes a–e are connected **vertically**.
- **Terminal rows f-g-h-i-j**: also vertically connected on the bottom side.
- **Center gap (trench)**: separates top (a-e) and bottom (f-j). So a-e do **not** connect to f-j.
- **Different columns**: separate from each other.

> Note: some breadboards have split rails in the middle. If unsure, check with schematic/multimeter. For basic learning, assume rails run along one side.

## Steps

### Step 1 — Open Wokwi project and add a breadboard

**Do:**
1. Open [https://wokwi.com/](https://wokwi.com/) → new **Arduino Uno** project.
2. Add a **Breadboard** component (half/full as available).
3. Notice power rails (+/-), column letters (a-j), and center gap.

**Expected result:** Breadboard appears in diagram and is ready.

![Screenshot of an Arduino Uno project in Wokwi](/images/artikel/mengenal-breadboard-papan-lubang-tanpa-solder-kelas-xii/screenshot-wokwi-arduino.png)

*Image: screenshot of an Arduino Uno project in Wokwi (author-created capture, taken 2026-12-27). UI may change.*

### Step 2 — Place LED and resistor on breadboard

**Do:**
1. Insert **LED** across the center gap (e.g., anode on top side, cathode on bottom side) *or* make sure its two legs are not in the same connected row.
2. Insert a **220Ω resistor** connecting LED anode row to the wire row from Arduino pin.
3. Principle: components connect only when placed in rows/holes that are actually connected.

**Expected result:** LED and resistor placed neatly, not in wrong rows.

### Step 3 — Connect to Arduino Uno

**Do:**
1. Connect resistor (anode path) to Arduino **pin 13** (or another digital pin).
2. Connect LED cathode to Arduino **GND** (directly or via - rail).
3. Use simple blink code:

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

4. Click **Start**.

**Expected result:** LED blinks. That means breadboard connections are correct.

![Example of LED placed on a breadboard](/images/artikel/mengenal-breadboard-papan-lubang-tanpa-solder-kelas-xii/diagram-led-di-breadboard.svg)

*Image: original diagram by Catatan AI dan Informatika Nate (example).*

### Step 4 — Test your connection understanding

**Do (small experiment):**
1. Move one resistor leg to a different column (not connected) → LED should turn off.
2. Move it back to the correct position → LED blinks again.
3. Understand why: "same column = connected, different column = disconnected".

**Expected result:** You understand breadboard connections by testing, not memorizing.

## Verification

- [ ] You can explain rails, a-e/f-j rows, and center gap.
- [ ] LED+resistor are placed correctly on breadboard.
- [ ] Blink simulation runs.
- [ ] You know why moving a leg to another column can break the circuit.

## Troubleshooting / common mistakes

- **Symptom:** LED doesn't light. → **Cause:** component legs in unconnected rows. → **Fix:** check connection map; ensure resistor-pin-LED-GND path is connected.
- **Symptom:** LED doesn't light but looks "right". → **Cause:** LED polarity reversed. → **Fix:** swap anode/cathode legs.
- **Symptom:** Short connection. → **Cause:** opposite legs placed in same connected row. → **Fix:** move to different column / use center gap.
- **Symptom:** Messy circuit with 3 LEDs. → **Cause:** not using rails neatly. → **Fix:** use + and - rails for power/GND distribution.

## Extension challenge

1. Rebuild the **3-LED traffic light** circuit on a breadboard (use shared GND rail) — much neater.
2. Add a button on the breadboard.
3. Build 2 LEDs with one shared GND rail.
4. Explain to a friend: "why is this hole connected, but that one isn't?"

## Learning videos

[How to Use a Breadboard (Science Buddies)](https://www.youtube.com/watch?v=6WReFkfrUIk)

[Everything You Need to Know about Breadboards (MakeUseOf)](https://www.youtube.com/watch?v=mE33WpRWrXs)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English as practice supplements.

## Summary

- A breadboard is a hole board for building circuits without soldering.
- The key is the connection map: horizontal rails, a-e/f-j vertical connections, center gap separation.
- With correct mapping, circuits (including 3 LEDs) become neater and easier to debug.
- When it fails, check row connections first before blaming code.
