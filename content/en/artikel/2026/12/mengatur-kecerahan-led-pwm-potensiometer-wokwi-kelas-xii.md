---
title: "Control LED Brightness with PWM and a Potentiometer"
date: 2026-12-27
publishedAt: "2026-12-27T07:00:00Z"
description: "A Grade XII hands-on tutorial controlling LED brightness with a potentiometer and PWM in Wokwi (Arduino Uno): analogRead, analogWrite, map, verification, and troubleshooting."
kelas: "XII"
elemen: "SK"
topik: ["iot", "arduino", "simulasi", "wokwi", "pwm", "analog"]
tags: ["informatika-sma", "kelas-xii", "arduino", "wokwi", "pwm", "potentiometer", "led", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F (Computer Systems)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F includes computer systems/device understanding and computing context; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "Wokwi - Online ESP32, STM32, Arduino Simulator"
    url: "https://wokwi.com/"
    catatan: "primary source; simulator platform; accessed 2026-12-27"
  - nama: "Arduino Docs - analogRead()"
    url: "https://docs.arduino.cc/language-reference/en/functions/analog-io/analogRead/"
    catatan: "official Arduino documentation; function reference; accessed 2026-12-27"
  - nama: "Arduino Docs - analogWrite() (PWM)"
    url: "https://docs.arduino.cc/language-reference/en/functions/analog-io/analogWrite/"
    catatan: "official Arduino documentation; PWM function reference; accessed 2026-12-27"
  - nama: "Arduino Docs - map()"
    url: "https://docs.arduino.cc/language-reference/en/functions/math/map/"
    catatan: "official Arduino documentation; map function reference; accessed 2026-12-27"
image: "/images/artikel/mengatur-kecerahan-led-pwm-potensiometer-wokwi-kelas-xii/cover.svg"
draft: false
lang: en
---

So far our LED has only two states: on or off. But in real life, lights can be dimmed. How?

In this tutorial we control LED brightness with a **potentiometer** (knob) using **PWM** in Wokwi. We use **Arduino Uno** so `analogWrite()` works directly.

![Illustration of potentiometer controlling LED brightness with PWM](/images/artikel/mengatur-kecerahan-led-pwm-potensiometer-wokwi-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Explain the difference between digital signal (ON/OFF) and brightness control with PWM.
- Read analog value from a potentiometer with `analogRead()`.
- Control LED brightness with `analogWrite()` (PWM).
- Use `map()` to convert value ranges.

## Prerequisites

- Basic LED blink and digital pin understanding.
- Browser + internet (Wokwi).

## Tools & materials

- Computer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Virtual board: **Arduino Uno** (main example).
- Virtual components: 1 LED, 1 220Ω resistor, 1 potentiometer.

> ESP32 note: on Arduino Uno, `analogWrite()` outputs PWM directly on `~` pins. On ESP32 (Arduino core), PWM is usually done with LEDC API (`ledcSetup/ledcAttachPin/ledcWrite` or newer LEDC API depending on core version). The concept is the same (duty cycle), but functions differ.

## Estimated time & difficulty

- Estimated time: 30–45 minutes.
- Level: beginner-intermediate (Grade XII).

## Quick concept

- **Digital:** only 0 or 1 (off/on).
- **Analog input (potentiometer):** `analogRead()` reads value 0–1023 (Arduino Uno, 10-bit).
- **PWM (Pulse Width Modulation):** the pin switches on/off very fast. The larger the ON portion (*duty cycle*), the brighter the LED appears.
- **PWM output on Arduino Uno:** `analogWrite()` takes value 0–255 (0 = off, 255 = brightest).
- Flow: **turn potentiometer → analogRead (0–1023) → map → analogWrite (0–255) → LED dim/bright**.

![PWM duty cycle concept diagram](/images/artikel/mengatur-kecerahan-led-pwm-potensiometer-wokwi-kelas-xii/diagram-konsep-pwm.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

![Photo of a real potentiometer](/images/artikel/mengatur-kecerahan-led-pwm-potensiometer-wokwi-kelas-xii/foto-potensiometer.jpg)

*Photo: potentiometer (real component). Source: Evan-Amos/Wikimedia Commons, [Electronic-Component-Potentiometer](https://commons.wikimedia.org/wiki/File:Electronic-Component-Potentiometer.jpg), Public domain, accessed 2026-12-27.*

## Steps

### Step 1 — Open a Wokwi project (Arduino Uno)

**Do:**
1. Open [https://wokwi.com/](https://wokwi.com/) → new project.
2. Choose **Arduino Uno**.
3. Prepare diagram area and code editor.

**Expected result:** Arduino Uno project ready.

![Screenshot of an Arduino Uno project in Wokwi](/images/artikel/mengatur-kecerahan-led-pwm-potensiometer-wokwi-kelas-xii/screenshot-wokwi-arduino.png)

*Image: screenshot of an Arduino Uno project in Wokwi (author-created capture, taken 2026-12-27). UI may change.*

### Step 2 — Wire potentiometer and LED

**Do:**
1. Add 1 potentiometer, 1 LED, 1 220Ω resistor.
2. Potentiometer:
   - **VCC** pin → Arduino **5V**
   - **SIG** (middle) pin → **A0**
   - **GND** pin → Arduino **GND**
3. LED:
   - anode (+) → resistor → pin **~9** (PWM pin, marked with ~)
   - cathode (-) → **GND**

**Expected result:** Potentiometer connected to analog input, LED connected to PWM pin.

![Wiring diagram of potentiometer and PWM LED](/images/artikel/mengatur-kecerahan-led-pwm-potensiometer-wokwi-kelas-xii/diagram-rangkaian-potensiometer-led-pwm.svg)

*Image: original diagram by Catatan AI dan Informatika Nate (Arduino Uno).*

### Step 3 — Write the code

**Do:** Paste this code:

```cpp
const int POT_PIN = A0;
const int LED_PIN = 9; // PWM pin (~)

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int potValue = analogRead(POT_PIN);          // 0 - 1023
  int brightness = map(potValue, 0, 1023, 0, 255); // 0 - 255

  analogWrite(LED_PIN, brightness);

  Serial.print("Pot: ");
  Serial.print(potValue);
  Serial.print(" | PWM: ");
  Serial.println(brightness);

  delay(10);
}
```

**Simple explanation:**
- `analogRead(A0)` reads potentiometer position (0–1023).
- `map()` converts range 0–1023 to 0–255 to match `analogWrite()`.
- `analogWrite(9, brightness)` sets PWM duty cycle to LED.
- Serial Monitor shows values so you can observe changes.

**Expected result:** Code ready to run.

### Step 4 — Run simulation and test

**Do:**
1. Click **Start**.
2. Click the potentiometer in Wokwi, then turn/slide its value.
3. Watch the LED: dim → bright.
4. Open **Serial Monitor** to see pot and PWM values.

**Expected result:** LED brightness changes with potentiometer position.

### Step 5 — Experiment

**Do:**
- Reverse direction: `map(potValue, 0, 1023, 255, 0)`.
- Limit max brightness (e.g., 0–120).
- Try another PWM pin (e.g., 10, 11) and adjust wiring.

**Expected result:** You understand the relationship between analog input, mapping, and PWM.

## Verification

- [ ] Simulation runs with no errors.
- [ ] Turning potentiometer changes LED brightness.
- [ ] Serial Monitor shows pot and PWM values.
- [ ] You can explain `analogRead`, `map`, `analogWrite`.
- [ ] You can explain PWM in simple terms.

## Troubleshooting / common mistakes

- **Symptom:** LED only on/off, no dimming. → **Cause:** LED on non-PWM pin. → **Fix:** use Arduino Uno PWM pins (marked `~`, e.g., 3,5,6,9,10,11).
- **Symptom:** Value doesn't change. → **Cause:** potentiometer SIG not connected to A0 / wiring wrong. → **Fix:** check VCC-SIG-GND.
- **Symptom:** Turning right makes it dimmer. → **Cause:** potentiometer direction or mapping. → **Fix:** swap VCC/GND or reverse `map()`.
- **Symptom:** Serial Monitor empty. → **Cause:** baud rate mismatch. → **Fix:** set 9600 to match `Serial.begin(9600)`.
- **Symptom:** Code doesn't work on ESP32. → **Cause:** ESP32 PWM API differs. → **Fix:** use LEDC on ESP32 (same concept).

## Extension challenge

1. Control 2 LEDs with 1 potentiometer (one brighter, one dimmer).
2. Make automatic LED fade without potentiometer.
3. Add threshold: below certain value LED turns off.
4. Try ESP32 version (Wokwi) with LEDC API.

## Learning videos

[Arduino Tutorial 8: Understanding Pulse Width Modulation (PWM) and the Arduino Analog Write Command (Paul McWhorter)](https://www.youtube.com/watch?v=YfV-vYT3yfQ)

[How to Use a Potentiometer with Arduino analogRead (Lesson #7) (Science Buddies)](https://www.youtube.com/watch?v=Wa8CjGsOFzY)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English as practice supplements.

## Summary

- Potentiometer provides analog input (`analogRead` 0–1023).
- PWM (`analogWrite` 0–255) controls LED brightness via duty cycle.
- `map()` bridges sensor value range to PWM range.
- This concept is a foundation for analog control in IoT projects (lamp dimming, motor speed, etc.).
