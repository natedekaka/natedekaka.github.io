---
title: "Button Logic: Press Once On, Press Once Off (Grade 12)"
date: 2026-12-28
publishedAt: "2026-12-28T11:00:00Z"
description: "Learn toggle logic on an Arduino push button: store LED state in a variable and handle bouncing/debounce so one press produces one action."
kelas: "XII"
elemen: "SK"
topik: ["sistem-komputer", "arduino", "elektronika-dasar"]
tags: ["informatika-sma", "kelas-xii", "sk", "arduino", "push-button", "led", "toggle", "debounce"]
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "official curriculum/CP reference for Informatics; the Computer Systems (SK) element covers input/output interaction and simple control logic. Check the latest applicable CP version/document; accessed 2026-12-28."
  - nama: "Arduino Docs - Debounce on a Pushbutton"
    url: "https://docs.arduino.cc/built-in-examples/digital/Debounce/"
    catatan: "official example of button debounce to avoid double readings; accessed 2026-12-28."
  - nama: "Arduino Docs - Button (Built-in Example)"
    url: "https://docs.arduino.cc/built-in-examples/digital/Button/"
    catatan: "official example of reading a button with digitalRead; accessed 2026-12-28."
  - nama: "Arduino Docs - Digital Pins"
    url: "https://docs.arduino.cc/learn/microcontrollers/digital-pins/"
    catatan: "official documentation for Arduino digital pins; accessed 2026-12-28."
image: "/images/artikel/toggle-led-push-button-debounce-kelas-xii/cover.svg"
lang: en
draft: false
---

In the previous project, the LED turned on only while the button was held. Release the button, and the LED turned off. Now we level up: **press once → LED on, press once again → LED off**.

The problem is, this logic isn't as simple as just flipping the condition. A mechanical button can "bounce", so Arduino reads one press as many presses. In this article we solve two things at once: **toggle state** and **debounce**.

![Toggle LED diagram and bouncing/debounce concept](/images/artikel/toggle-led-push-button-debounce-kelas-xii/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After studying this material, you should be able to:

- Explain the concept of *state* in a microcontroller program.
- Build toggle logic: one press switches the LED from ON to OFF or vice versa.
- Explain the bouncing problem in a push button.
- Apply simple debounce so one press produces one action.

## Core concepts

### State

**State** is the condition the program currently remembers. For this case, the states to store are:

- `keadaanLED` = ON or OFF
- `statusTombolTerakhir` = whether the button was previously pressed

Without storing state, the program doesn't "remember" whether the LED is currently on or off.

### Toggle

**Toggle** means flipping state: if ON becomes OFF, if OFF becomes ON.

In code, this can be written as:

```cpp
keadaanLED = !keadaanLED;
```

The `!` symbol means NOT (inverse). If `keadaanLED` is `HIGH` (true), it becomes `LOW` (false), and vice versa.

### The bouncing problem

When a mechanical button is pressed, its metal contacts don't stabilize instantly. In milliseconds, the signal can go up and down several times (bouncing). As a result, Arduino — which reads very fast — treats it as multiple presses.

Symptoms: LED sometimes toggles normally, sometimes doesn't change, sometimes changes twice.

### Debounce solution

**Debounce** is a way to stabilize button reading. Two simple approaches:

1. **Edge detection + small delay**: react only when the signal changes from LOW to HIGH (the press moment), then `delay(50)` so bouncing finishes.
2. **Debounce with `millis()`**: check time since last change (better, non-blocking).

In the main practice we use approach 1 because it's easiest to understand.

## Tools and materials

Same circuit as the previous push button project:

- 1x Arduino UNO
- 1x breadboard
- 1x LED + 220Ω resistor
- 1x push button + 10KΩ resistor (pull-down)
- Jumper wires, USB cable

Wiring:
- LED: D8 → 220Ω resistor → LED → GND
- Button: 5V → button → D2; from D2 to GND through 10KΩ resistor (pull-down)

![Breadboard circuit with Arduino](/images/artikel/toggle-led-push-button-debounce-kelas-xii/foto-breadboard-arduino.jpg)
*Photo: Shuiwiiki (Wikimedia Commons) · [Breadboard example by shuiwiki.jpg](https://commons.wikimedia.org/wiki/File:Breadboard_example_by_shuiwiki.jpg) · license: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · accessed 2026-12-28. (modified: resized to 1280px width).*

## Practice: toggle LED with debounce

### Step 1 — Make sure the circuit is ready

Use the same pull-down push button circuit (D2 input, D8 LED output). Make sure:
- button connects 5V and D2,
- 10KΩ pull-down from D2 to GND,
- LED connects D8-resistor-GND.

**Expected result:** the physical circuit is the same as the previous project.

### Step 2 — Try simple toggle logic (without debounce)

Upload this code first to see the problem:

```cpp
const int pinTombol = 2;
const int pinLED = 8;

int keadaanLED = LOW;
int statusTombolSekarang = LOW;
int statusTombolTerakhir = LOW;

void setup() {
  pinMode(pinTombol, INPUT);
  pinMode(pinLED, OUTPUT);
}

void loop() {
  statusTombolSekarang = digitalRead(pinTombol);

  // detect change: from LOW to HIGH (just pressed)
  if (statusTombolSekarang == HIGH && statusTombolTerakhir == LOW) {
    keadaanLED = !keadaanLED;            // flip state
    digitalWrite(pinLED, keadaanLED);
  }

  statusTombolTerakhir = statusTombolSekarang;
}
```

Test by pressing the button several times.

**Expected result:** toggle sometimes works, but sometimes "jumps" because of bouncing (one press read as 2x).

### Step 3 — Add simple debounce

Fix it by adding a small delay after a detected change:

```cpp
const int pinTombol = 2;
const int pinLED = 8;

int keadaanLED = LOW;
int statusTombolSekarang = LOW;
int statusTombolTerakhir = LOW;

void setup() {
  pinMode(pinTombol, INPUT);
  pinMode(pinLED, OUTPUT);
}

void loop() {
  statusTombolSekarang = digitalRead(pinTombol);

  // detect the moment the button is JUST pressed (LOW -> HIGH)
  if (statusTombolSekarang == HIGH && statusTombolTerakhir == LOW) {
    keadaanLED = !keadaanLED;          // toggle: ON becomes OFF, OFF becomes ON
    digitalWrite(pinLED, keadaanLED);
    delay(50);                         // debounce: wait for bouncing to finish
  }

  statusTombolTerakhir = statusTombolSekarang;
}
```

Upload and test again.

**Expected result:** one press = one toggle. LED turns on stably, press again turns off stably.

### Step 4 — Understand the logic flow

What happens:

1. Arduino reads the button continuously (fast loop).
2. The program compares current status with previous status.
3. Only when a **LOW → HIGH transition** is detected (the moment of press), toggle runs.
4. `delay(50)` gives 50 milliseconds for contact vibration to settle.
5. The last status is stored for the next comparison.

**Expected result:** you can explain why `statusTombolTerakhir` is needed.

## Check your result

- [ ] Press once: LED on. Press once more: LED off.
- [ ] Press quickly 5 times: LED changes 5 times (no weird jumps).
- [ ] Holding the button does not make the LED blink rapidly.
- [ ] The code stores `keadaanLED` and `statusTombolTerakhir`.

## Common mistakes

- **Not storing last status.** Toggle will keep running while the button is held.
- **No debounce.** One press can be read 2-3 times.
- **Delay too large.** Button feels unresponsive (e.g., 1000 ms).
- **Delay too small.** Bouncing still gets through (e.g., 1 ms).
- **Reversed logic.** Use `LOW -> HIGH` for pull-down; if using INPUT_PULLUP the logic becomes `HIGH -> LOW`.

## Extension (optional)

### Debounce with `millis()` (better)

`delay()` blocks the program. For more complex projects, use `millis()`:

```cpp
const int pinTombol = 2;
const int pinLED = 8;

int keadaanLED = LOW;
int statusTombolTerakhir = LOW;
unsigned long waktuDebounceTerakhir = 0;
unsigned long jedaDebounce = 50;

void setup() {
  pinMode(pinTombol, INPUT);
  pinMode(pinLED, OUTPUT);
}

void loop() {
  int pembacaan = digitalRead(pinTombol);

  if (pembacaan != statusTombolTerakhir) {
    waktuDebounceTerakhir = millis();
  }

  if ((millis() - waktuDebounceTerakhir) > jedaDebounce) {
    if (pembacaan == HIGH && statusTombolTerakhir == LOW) {
      keadaanLED = !keadaanLED;
      digitalWrite(pinLED, keadaanLED);
    }
  }

  statusTombolTerakhir = pembacaan;
}
```

`millis()` doesn't stop the program, so Arduino can still do other tasks.

## Learning video

[Arduino Tutorial 28: Using a Pushbutton as a Toggle Switch - Paul McWhorter](https://www.youtube.com/watch?v=aMato4olzi8)

> Access note: the video is embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-28. Title/channel/availability may change. The video is in English, selected because it is highly relevant to the push button toggle topic; it is not a substitute for this article's explanation.

## Quick practice

1. Change debounce delay to 10 ms, 50 ms, and 200 ms. Feel the difference.
2. Make toggle for 2 LEDs: button 1 toggles LED 1, button 2 toggles LED 2.
3. Add `Serial.println()` to show LED status in Serial Monitor.
4. Explain why `statusTombolTerakhir` must be stored.
5. Challenge: switch the circuit to `INPUT_PULLUP` and adjust the logic.

## Summary

- Toggle needs **state** (a variable) so the program remembers the current LED condition.
- **Edge detection** (LOW → HIGH) ensures the action happens only at the press moment.
- Mechanical buttons **bounce**, so **debounce** is needed.
- Simple debounce can use `delay(50)`; a better version uses `millis()`.
