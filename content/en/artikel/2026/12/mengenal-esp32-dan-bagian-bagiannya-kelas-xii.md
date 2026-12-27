---
title: "Meet the ESP32 and Its Parts"
date: 2026-12-27
publishedAt: "2026-12-27T12:00:00Z"
description: "A Grade XII hands-on tour of ESP32 parts: USB port, ESP32 module, GPIO pins, 3V3/GND power pins, EN/BOOT buttons, plus a quick blink check in Wokwi."
kelas: "XII"
elemen: "SK"
topik: ["esp32", "iot", "sistem-komputer", "elektronika-dasar"]
tags: ["informatika-sma", "kelas-xii", "esp32", "iot", "mikrokontroler", "wokwi", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F (Computer Systems)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F includes computer systems/device understanding and computing context; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "Espressif - ESP32 Series"
    url: "https://www.espressif.com/en/products/socs/esp32"
    catatan: "official/primary Espressif source; ESP32 overview and connectivity features; accessed 2026-12-27"
  - nama: "Espressif - ESP32-DevKitC Getting Started"
    url: "https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32/esp32-devkitc/index.html"
    catatan: "official Espressif documentation; DevKitC board reference (general example); accessed 2026-12-27"
  - nama: "Wokwi Docs - ESP32"
    url: "https://docs.wokwi.com/parts/board-esp32-devkit-c-v4"
    catatan: "official Wokwi documentation; ESP32 board reference in simulator; accessed 2026-12-27"
image: "/images/artikel/mengenal-esp32-dan-bagian-bagiannya-kelas-xii/cover.svg"
draft: false
lang: en
---

ESP32 is often used for IoT projects because it has Wi-Fi and Bluetooth. But before using its "internet" features, you need to know the board parts first: where the USB port is, power pins, GPIOs, and buttons.

This is a hands-on tour of ESP32 (common DevKit-style example) using Wokwi.

![ESP32 board illustration](/images/artikel/mengenal-esp32-dan-bagian-bagiannya-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Name main ESP32 board parts and their functions.
- Identify power pins (3V3, GND, 5V/VIN), GPIOs, and USB port.
- Identify EN/RESET and BOOT buttons.
- Do a quick LED blink check in Wokwi.

## Prerequisites

- Basic Arduino/microcontroller understanding.
- Browser + internet for Wokwi.

## Tools & materials

- Computer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- ESP32 board photo/diagram reference.

## Estimated time & difficulty

- Estimated time: 25–35 minutes.
- Level: beginner (Grade XII).

## Quick concept

**ESP32** is a family of SoCs/microcontrollers from Espressif with connectivity features such as Wi-Fi and Bluetooth (depending on variant). ESP32 is sold as modules and development boards (e.g., DevKitC). Because variants are many, **pin labels can differ** by board — always check the pinout for your specific board.

Important points:
- ESP32 logic is generally **3.3V** (not 5V).
- Many pins are **GPIO** (input/output) and some have extra functions (ADC, touch, etc., depending on pin).

![ESP32 parts diagram (common DevKit example)](/images/artikel/mengenal-esp32-dan-bagian-bagiannya-kelas-xii/diagram-bagian-esp32.svg)

*Image: original diagram by Catatan AI dan Informatika Nate (general example; pinout differs by variant/board).*

![Photo of an ESP32-based board (ESP32 family example)](/images/artikel/mengenal-esp32-dan-bagian-bagiannya-kelas-xii/foto-esp32-board.jpg)

*Photo: ESP32-based board example (ESP32-CAM, ESP32 family). Source: Nowforever/Wikimedia Commons, [ESP32-CAM](https://commons.wikimedia.org/wiki/File:ESP32-CAM.jpg), license [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), accessed 2026-12-27. Note: form factor/pinout differs from the DevKit board used in simulation.*

## Key parts (general)

| Part | Short function |
|---|---|
| **USB / Micro-USB port** | Power and program upload (depends on board) |
| **ESP32 module/chip** | The "brain" (CPU + Wi-Fi + Bluetooth) |
| **GPIO pins** | General-purpose I/O (functions vary by pin) |
| **3V3** | 3.3V power output |
| **GND** | Ground |
| **5V/VIN** | 5V power input (depends on board) |
| **EN/RESET button** | Restarts board/program |
| **BOOT button** | Boot/flash mode in certain conditions (depends on board) |
| **Onboard LED** | Indicator (present on some boards, pin may differ) |

## Steps

### Step 1 — Open ESP32 in Wokwi

**Do:**
1. Open [https://wokwi.com/](https://wokwi.com/) → new **ESP32** project.
2. Observe the virtual board (e.g., ESP32 DevKit in Wokwi).

**Expected result:** You see an ESP32 board in the simulator.

![Screenshot of an ESP32 project in Wokwi](/images/artikel/mengenal-esp32-dan-bagian-bagiannya-kelas-xii/screenshot-wokwi-esp32.png)

*Image: screenshot of an ESP32 project in Wokwi (author-created capture, taken 2026-12-27). UI may change.*

### Step 2 — Identify power pins and USB

**Do:**
1. Find **3V3**, **GND**, and **5V/VIN** (if available).
2. Remember: ESP32 logic is generally **3.3V**.
3. Notice USB port as upload/power path.

**Expected result:** You know which power pins are safe to use.

### Step 3 — Identify GPIOs and buttons

**Do:**
1. Look at GPIO labels on left/right sides.
2. Find **EN** and **BOOT** buttons.
3. Note: not every GPIO is suitable for any function (some pins have special/strapping roles on certain boards).

**Expected result:** You understand ESP32 pins need pinout checking.

### Step 4 — Quick LED blink check

**Do:**
1. Add LED + resistor to a GPIO (common example: GPIO 2) and GND.
2. Run this code:

```cpp
const int LED_PIN = 2;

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

3. If LED doesn't light, recheck GPIO number based on your Wokwi board/diagram.

**Expected result:** LED blinks; you successfully control an ESP32 GPIO.

### Step 5 — Make your board map note

**Do:** Write your key notes:
- Board: ESP32 (DevKit / other variant)
- Power: 3V3, GND, 5V/VIN
- Buttons: EN, BOOT
- Example GPIO used: 2
- Note: check pinout before using a pin

**Expected result:** You have a quick map for next IoT practices.

## Verification

- [ ] You can point to USB, ESP32 module, EN/BOOT buttons.
- [ ] You can point to 3V3, GND, and GPIOs.
- [ ] You ran LED blink on a GPIO.
- [ ] You understand ESP32 pinout can differ by variant.

## Troubleshooting / common mistakes

- **Symptom:** LED doesn't light. → **Cause:** wrong GPIO / wiring. → **Fix:** check GPIO label in Wokwi and GND path.
- **Symptom:** Board misbehaves when using certain pin. → **Cause:** special/strapping pin. → **Fix:** move to a safe GPIO for simple output.
- **Symptom:** Component damaged (real hardware). → **Cause:** feeding 5V into 3.3V/IO pin not suited for it. → **Fix:** check voltage levels (ESP32 is generally 3.3V logic).
- **Symptom:** Tutorial pinout doesn't match. → **Cause:** different board variant. → **Fix:** always check board-specific pinout.

## Extension challenge

1. Blink with a different GPIO.
2. Read a button (input) then control LED.
3. Print "Hello ESP32" to Serial Monitor.
4. Compare briefly with Arduino Uno: which one needs Wi-Fi/Bluetooth?

## Learning videos

[Introduction to ESP32 - Getting Started (DroneBot Workshop)](https://www.youtube.com/watch?v=xPlN_Tk3VLQ)

[#103 ESP32 Tutorial / Arduino IDE / Tests / Comparison with ESP8266 (Andreas Spiess)](https://www.youtube.com/watch?v=jhjZZkKupk8)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English as practice supplements.

## Summary

- ESP32 is a popular board/SoC for IoT with Wi-Fi and Bluetooth.
- Key parts: USB, ESP32 module, GPIOs, power pins (3V3/GND/5V/VIN), EN/BOOT buttons.
- Pinout can differ by variant, and ESP32 logic is generally 3.3V.
- A quick blink check in Wokwi helps confirm you understand basic GPIO control.
