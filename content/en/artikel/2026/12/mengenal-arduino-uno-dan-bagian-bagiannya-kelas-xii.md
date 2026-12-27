---
title: "Meet the Arduino Uno and Its Parts: From USB Port to Analog Pins"
date: 2026-12-27
publishedAt: "2026-12-27T11:00:00Z"
description: "A Grade XII hands-on tour of Arduino Uno parts: USB port, digital/PWM pins, analog pins, power pins, reset, built-in LED, plus a quick check in Wokwi."
kelas: "XII"
elemen: "SK"
topik: ["arduino", "iot", "sistem-komputer", "elektronika-dasar"]
tags: ["informatika-sma", "kelas-xii", "arduino", "arduino-uno", "mikrokontroler", "wokwi", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F (Computer Systems)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F includes computer systems/device understanding and computing context; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "Arduino Docs - Arduino Uno Rev3"
    url: "https://docs.arduino.cc/hardware/uno-rev3/"
    catatan: "official Arduino documentation; Uno R3 board reference; accessed 2026-12-27"
  - nama: "Arduino - What is Arduino?"
    url: "https://www.arduino.cc/en/Guide/Introduction"
    catatan: "official Arduino documentation; platform introduction; accessed 2026-12-27"
  - nama: "Wokwi Docs"
    url: "https://docs.wokwi.com/"
    catatan: "official Wokwi documentation; simulator for practice; accessed 2026-12-27"
image: "/images/artikel/mengenal-arduino-uno-dan-bagian-bagiannya-kelas-xii/cover.svg"
draft: false
lang: en
---

Before building circuits, you need to know the board "map" first. Arduino Uno has many pins and parts — but each can be understood step by step.

This is a hands-on tour of **Arduino Uno (Rev3)**: from USB port to analog pins, then a quick check in Wokwi.

![Illustration of Arduino Uno and its parts](/images/artikel/mengenal-arduino-uno-dan-bagian-bagiannya-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Name main Arduino Uno parts and their functions.
- Distinguish digital pins, PWM pins, analog pins, and power pins.
- Identify USB port, reset button, and built-in LED.
- Do a quick board check in Wokwi (built-in LED blink).

## Prerequisites

- Have seen/simulated a simple Arduino project.
- Browser + internet for Wokwi.

## Tools & materials

- Computer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Arduino Uno photo/diagram reference.

## Estimated time & difficulty

- Estimated time: 25–35 minutes.
- Level: beginner (Grade XII).

## Arduino Uno parts map

![Arduino Uno parts diagram](/images/artikel/mengenal-arduino-uno-dan-bagian-bagiannya-kelas-xii/diagram-bagian-arduino-uno.svg)

*Image: original diagram by Catatan AI dan Informatika Nate (simplified for learning).*

Key parts to know:

| Part | Short function |
|---|---|
| **USB port** | Connect to computer for uploading program and/or power |
| **DC power jack** | External power source (per board specs) |
| **Microcontroller (ATmega328P)** | The "brain" that runs the program |
| **Digital pins (0–13)** | Digital input/output (HIGH/LOW) |
| **PWM pins (~)** | Digital pins marked `~` (3,5,6,9,10,11) support `analogWrite()` (PWM) |
| **Analog pins (A0–A5)** | Read analog signals (`analogRead()`) |
| **Power pins (5V, 3.3V, GND, VIN)** | Power distribution and ground |
| **RESET button** | Restarts the program |
| **Built-in LED (L, pin 13)** | Onboard LED for quick test |

> Note: details may differ by version/clone. Always check the documentation for the board you use.

![Photo of an Arduino Uno R3 board](/images/artikel/mengenal-arduino-uno-dan-bagian-bagiannya-kelas-xii/foto-arduino-uno.jpg)

*Photo: Arduino Uno R3. Source: SparkFun Electronics (Flickr)/Wikimedia Commons, [Arduino Uno - R3](https://commons.wikimedia.org/wiki/File:Arduino_Uno_-_R3.jpg), license [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), accessed 2026-12-27.*

## Steps

### Step 1 — Open Arduino Uno in Wokwi

**Do:**
1. Open [https://wokwi.com/](https://wokwi.com/) → new **Arduino Uno** project.
2. Look at the virtual board in the diagram area.

**Expected result:** You see an Arduino Uno board in the simulator.

![Screenshot of an Arduino Uno project in Wokwi](/images/artikel/mengenal-arduino-uno-dan-bagian-bagiannya-kelas-xii/screenshot-wokwi-arduino.png)

*Image: screenshot of an Arduino Uno project in Wokwi (author-created capture, taken 2026-12-27). UI may change.*

### Step 2 — Find power pins

**Do:**
1. Locate **5V**, **3.3V**, and **GND** pins.
2. Remember: 5V/3.3V provide power; GND is reference/ground.

**Expected result:** You know where to get power and GND.

### Step 3 — Find digital pins, PWM, and built-in LED

**Do:**
1. Find digital pins 0–13.
2. Notice pins marked **~** (PWM).
3. Quick test built-in LED (pin 13) with this code:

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

**Expected result:** Built-in LED blinks; you confirm pin 13 works.

### Step 4 — Find analog pins

**Do:**
1. Find pins **A0–A5**.
2. Remember: these are commonly used for analog sensors (`analogRead()`).
3. Connect this to the previous potentiometer practice (A0).

**Expected result:** You can distinguish when to use digital vs analog pins.

### Step 5 — Make your own pin map note

**Do:** Write your quick summary (example):

- Power: 5V, 3.3V, GND
- Digital: 0–13
- PWM: 3,5,6,9,10,11
- Analog: A0–A5
- Quick test: LED L = pin 13

**Expected result:** You have a quick map for next practices.

## Verification

- [ ] You can point to USB port and reset button.
- [ ] You can point to 5V, GND, digital, and analog pins.
- [ ] You know which pins are PWM (~).
- [ ] You ran built-in LED blink successfully.

## Troubleshooting / common mistakes

- **Symptom:** Confused which pin to use. → **Cause:** pin types not distinguished. → **Fix:** start from need: digital ON/OFF, PWM for dimming, analog for sensor reading.
- **Symptom:** External LED doesn't work but built-in does. → **Cause:** external wiring issue. → **Fix:** check breadboard/resistor/polarity path.
- **Symptom:** Analog sensor reads wrong. → **Cause:** connected to digital pin. → **Fix:** use A0–A5.
- **Symptom:** Wrong board. → **Cause:** Uno vs ESP32 pins/features differ. → **Fix:** check board label in Wokwi.

## Extension challenge

1. Blink on another digital pin (not 13) with an external LED.
2. Try PWM on pin ~9 to fade LED.
3. Read a potentiometer on A0 and print to Serial Monitor.
4. Briefly compare with ESP32: what stands out?

## Learning videos

[An Introduction to the Arduino (Make:)](https://www.youtube.com/watch?v=CqrQmQqpHXc)

[Arduino Tutorial 1: Setting Up and Programming the Arduino for Absolute Beginners (Paul McWhorter)](https://www.youtube.com/watch?v=fJWR7dBuc18)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English as practice supplements.

## Summary

- Arduino Uno main parts: USB, power, MCU, digital/PWM pins, analog pins, power pins, reset, built-in LED.
- Digital pins handle ON/OFF, PWM gives "analog-like" control, analog pins read sensors.
- Knowing the board map makes next wiring practices faster and less error-prone.
