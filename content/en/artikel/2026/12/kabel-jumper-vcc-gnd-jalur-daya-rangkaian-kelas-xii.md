---
title: "Jumper Wires, VCC, and GND: Power Rails in a Circuit"
date: 2026-12-27
publishedAt: "2026-12-27T10:00:00Z"
description: "A Grade XII hands-on tutorial understanding jumper wires, VCC/5V, and GND: build neat power rails on a Wokwi breadboard, distribute power to LEDs, and troubleshoot."
kelas: "XII"
elemen: "SK"
topik: ["iot", "arduino", "elektronika-dasar", "wokwi"]
tags: ["informatika-sma", "kelas-xii", "breadboard", "kabel-jumper", "vcc", "gnd", "arduino", "wokwi", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F (Computer Systems)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F includes computer systems/device understanding and computing context; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "Arduino Docs - Arduino Uno Rev3"
    url: "https://docs.arduino.cc/hardware/uno-rev3/"
    catatan: "official Arduino documentation; power pin reference (5V, 3.3V, GND); accessed 2026-12-27"
  - nama: "Wokwi Docs - Breadboard"
    url: "https://docs.wokwi.com/parts/wokwi-breadboard"
    catatan: "official Wokwi documentation; breadboard component; accessed 2026-12-27"
  - nama: "Science Buddies - How to Use a Breadboard"
    url: "https://www.sciencebuddies.org/science-fair-projects/references/how-to-use-a-breadboard"
    catatan: "credible education source; power rails and wiring; accessed 2026-12-27"
  - nama: "SparkFun Learn - How to Use a Breadboard"
    url: "https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard/all"
    catatan: "credible education source; breadboard power rails; accessed 2026-12-27"
image: "/images/artikel/kabel-jumper-vcc-gnd-jalur-daya-rangkaian-kelas-xii/cover.svg"
draft: false
lang: en
---

A working electronic circuit is not only about code. Wiring must be right: which line carries power, which line is the return path. Three terms appear most often: **jumper wires**, **VCC (positive voltage)**, and **GND (ground)**.

This tutorial helps you build neat power rails on a Wokwi breadboard so circuits are easier to understand and debug.

![Illustration of jumper wires, VCC, and GND](/images/artikel/kabel-jumper-vcc-gnd-jalur-daya-rangkaian-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Explain the role of jumper wires, VCC/5V, and GND.
- Build neat power rails on a breadboard (+ and - rails).
- Connect more than one component to the same power rails.
- Avoid common power-connection mistakes.

## Prerequisites

- Basic breadboard and LED + resistor understanding.
- Can run basic Wokwi simulation.

## Tools & materials

- Computer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Virtual board: **Arduino Uno**.
- Virtual components: breadboard, 2 LEDs, 2 220Ω resistors, jumper wires.

## Estimated time & difficulty

- Estimated time: 25–35 minutes.
- Level: beginner (Grade XII).

## Quick concept

![Diagram of jumper, VCC, and GND roles](/images/artikel/kabel-jumper-vcc-gnd-jalur-daya-rangkaian-kelas-xii/diagram-jumper-vcc-gnd.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

- **Jumper wires**: connector wires between points (pins, breadboard, components). Common types: male-male, male-female, female-female.
- **VCC / 5V**: positive supply voltage line. On Arduino Uno this is often the **5V** pin (or 3.3V depending on need). "VCC" is a general term for positive supply voltage.
- **GND (Ground)**: 0V reference / return path. Components that need a return path connect to GND.

Good habit (color convention, not an absolute electrical rule):
- **red** for VCC/5V
- **black/dark blue** for GND

![Photo of real jumper wires](/images/artikel/kabel-jumper-vcc-gnd-jalur-daya-rangkaian-kelas-xii/foto-kabel-jumper.jpg)

*Photo: jumper wires (real example). Source: oomlout (Flickr)/Wikimedia Commons, [A few Jumper Wires](https://commons.wikimedia.org/wiki/File:A_few_Jumper_Wires.jpg), license [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/), accessed 2026-12-27.*

## Steps

### Step 1 — Prepare Wokwi project

**Do:**
1. Open [https://wokwi.com/](https://wokwi.com/) → new **Arduino Uno** project.
2. Add breadboard, 2 LEDs, 2 220Ω resistors.

**Expected result:** Workspace ready.

![Screenshot of an Arduino Uno project in Wokwi](/images/artikel/kabel-jumper-vcc-gnd-jalur-daya-rangkaian-kelas-xii/screenshot-wokwi-arduino.png)

*Image: screenshot of an Arduino Uno project in Wokwi (author-created capture, taken 2026-12-27). UI may change.*

### Step 2 — Build power rails on breadboard

**Do:**
1. Connect Arduino **5V** pin to breadboard **+ rail** (red) using red jumper.
2. Connect Arduino **GND** pin to breadboard **- rail** (blue/black) using black jumper.

**Expected result:** Breadboard has neat main power rails.

### Step 3 — Connect first LED to power rails

**Do:**
1. Take power from + rail to resistor → LED anode.
2. Connect LED cathode to - rail.
3. (Alternative) To control by pin, connect through a digital pin; but for this power-rail practice, focus on clean VCC/GND distribution.

For a code-controlled version, use:
- pin 13 → resistor → LED anode
- LED cathode → - rail (GND)

**Expected result:** LED gets a clean GND path through rail.

### Step 4 — Add a second LED using the same rail

**Do:**
1. Add second LED + resistor.
2. Connect second LED cathode to the **same - rail**.
3. Connect second LED anode through resistor to another pin (e.g., pin 12) or suitable source.

Example code for two LEDs:

```cpp
void setup() {
  pinMode(13, OUTPUT);
  pinMode(12, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  digitalWrite(12, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  digitalWrite(12, LOW);
  delay(500);
}
```

**Expected result:** Two LEDs can share the same GND rail; wiring is neater.

![Breadboard power rail distribution diagram](/images/artikel/kabel-jumper-vcc-gnd-jalur-daya-rangkaian-kelas-xii/diagram-jalur-daya-breadboard.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

### Step 5 — Check common mistakes

**Do:**
- Make sure 5V jumper goes to + rail, not - rail.
- Make sure GND goes to - rail.
- Make sure no component leg is in the wrong breadboard row.

**Expected result:** You can detect power wiring mistakes before blaming code.

## Verification

- [ ] + rail connected to 5V, - rail connected to GND.
- [ ] LEDs light according to circuit/code.
- [ ] You can explain VCC/5V, GND, and jumper wires.
- [ ] You understand why power rails help with many components.

## Troubleshooting / common mistakes

- **Symptom:** Nothing lights up. → **Cause:** rails not connected to 5V/GND. → **Fix:** check jumpers from Arduino to rails.
- **Symptom:** Messy circuit. → **Cause:** inconsistent color/wiring. → **Fix:** use red=5V/VCC, black=GND habit.
- **Symptom:** One LED works, other doesn't. → **Cause:** second component in wrong row. → **Fix:** check breadboard row connections.
- **Symptom:** Component overheats/damaged (real hardware). → **Cause:** wrong power/short. → **Fix:** always check wiring before powering; simulate first.

## Extension challenge

1. Neaten the 3-LED traffic light circuit using shared GND rail.
2. Add a button that uses the same GND rail.
3. Make a wire map: mark 5V, GND, and signal pin lines.
4. Explain why GND must be common/shared in one circuit.

## Learning videos

[Breadboard tutorial: How to use a breadboard (for beginners) (LeftyMaker)](https://www.youtube.com/watch?v=W6mixXsn-Vc)

[How to use a BreadBoard - Electronics Basics 10 (Simply Electronics)](https://www.youtube.com/watch?v=fq6U5Y14oM4)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English as practice supplements.

## Summary

- **Jumpers** connect, **VCC/5V** supplies positive power, **GND** is reference/return path.
- + and - breadboard rails make power distribution neat.
- Color convention (red/black) helps prevent wrong connections.
- Neat power wiring makes circuit debugging much easier.
