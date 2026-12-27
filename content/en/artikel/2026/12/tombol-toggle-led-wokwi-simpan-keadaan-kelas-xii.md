---
title: "Toggle Button: Press Once LED On, Press Again LED Off"
date: 2026-12-27
publishedAt: "2026-12-27T06:00:00Z"
description: "A Grade XII hands-on tutorial to build a toggle LED button in Wokwi: store state, detect button press, simple debounce, and the basic concept behind smart switches."
kelas: "XII"
elemen: "SK"
topik: ["iot", "arduino", "esp32", "simulasi", "wokwi", "input-output"]
tags: ["informatika-sma", "kelas-xii", "iot", "arduino", "wokwi", "simulasi", "led", "pushbutton", "tutorial"]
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
  - nama: "Arduino Docs - digitalRead()"
    url: "https://docs.arduino.cc/language-reference/en/functions/digital/io/digitalread/"
    catatan: "official Arduino documentation; function reference; accessed 2026-12-27"
  - nama: "Arduino Docs - INPUT_PULLUP (pinMode)"
    url: "https://docs.arduino.cc/language-reference/en/functions/digital/io/pinmode/"
    catatan: "official Arduino documentation; pin mode reference; accessed 2026-12-27"
image: "/images/artikel/tombol-toggle-led-wokwi-simpan-keadaan-kelas-xii/cover.svg"
draft: false
lang: en
---

With a normal momentary button, the LED turns on when pressed and off when released. But a home light switch behaves differently: **press once to turn on, press again to turn off**. That's a **toggle**.

The key is not just reading the button, but **storing state**. In this tutorial we build a toggle LED in Wokwi — a small concept that later becomes the basis of smart switches/IoT.

![Illustration of a toggle LED button](/images/artikel/tombol-toggle-led-wokwi-simpan-keadaan-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Build a pushbutton + LED circuit in Wokwi.
- Explain the difference between momentary button and toggle.
- Use a state variable to store ON/OFF condition.
- Detect a button press (change from not-pressed to pressed) for stable toggling.

## Prerequisites

- Basic LED blink and input-output (button + LED) understanding.
- Browser + internet (Wokwi).

## Tools & materials

- Computer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Virtual board: **Arduino Uno** (main example) or ESP32.
- Virtual components: 1 pushbutton, 1 LED, 1 220Ω resistor.

## Estimated time & difficulty

- Estimated time: 30–40 minutes.
- Level: beginner-intermediate (Grade XII).

## Quick concept

- **Momentary (direct):** button pressed → LED on; released → off.
- **Toggle (store state):** button press changes state (OFF becomes ON, or ON becomes OFF). LED follows state.
- What to store: **LED state** (e.g., `ledOn`) and **previous button reading** (so one press counts as one change).
- Common button issue: *bouncing* (contact vibrates briefly). Simple fix: small `delay()` when change is detected.

![Photo of real switch/button components](/images/artikel/tombol-toggle-led-wokwi-simpan-keadaan-kelas-xii/foto-saklar-tombol.jpg)

*Photo: example real microswitch/button components. Source: Sonett72/Wikimedia Commons, [Microswitches](https://commons.wikimedia.org/wiki/File:Microswitches.jpg), Public domain, accessed 2026-12-27.*

## Steps

### Step 1 — Open a Wokwi project

**Do:**
1. Open [https://wokwi.com/](https://wokwi.com/) → new project.
2. Choose **Arduino Uno**.
3. Prepare diagram area and code editor.

**Expected result:** New project ready.

![Screenshot of an Arduino Uno project in Wokwi](/images/artikel/tombol-toggle-led-wokwi-simpan-keadaan-kelas-xii/screenshot-wokwi-arduino.png)

*Image: screenshot of an Arduino Uno project in Wokwi (author-created capture, taken 2026-12-27). UI may change.*

### Step 2 — Wire pushbutton and LED

**Do:**
1. Add 1 LED + 1 220Ω resistor, and 1 pushbutton.
2. Wire LED:
   - anode (+) → resistor → **pin 13** (Arduino Uno; you may use another pin)
   - cathode (-) → **GND**
3. Wire pushbutton:
   - one side → **pin 2**
   - other side → **GND**
4. We'll use `INPUT_PULLUP`, so no external resistor is needed for the button.

**Expected result:** Button and LED wired correctly.

![Diagram of toggle pushbutton and LED wiring](/images/artikel/tombol-toggle-led-wokwi-simpan-keadaan-kelas-xii/diagram-rangkaian-toggle-button-led.svg)

*Image: original diagram by Catatan AI dan Informatika Nate (Arduino Uno example).*

### Step 3 — Write toggle code (store state)

**Do:** Paste this code:

```cpp
const int BUTTON_PIN = 2;
const int LED_PIN = 13;

bool ledOn = false;            // LED state
int lastButtonState = HIGH;    // with INPUT_PULLUP: HIGH = not pressed

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  digitalWrite(LED_PIN, LOW);
}

void loop() {
  int currentButtonState = digitalRead(BUTTON_PIN);

  // detect the moment button is PRESSED (HIGH -> LOW)
  if (lastButtonState == HIGH && currentButtonState == LOW) {
    ledOn = !ledOn; // flip state: true becomes false, false becomes true
    digitalWrite(LED_PIN, ledOn ? HIGH : LOW);
    delay(50); // simple debounce
  }

  lastButtonState = currentButtonState;
}
```

**Simple explanation:**
- `ledOn` stores LED condition (ON/OFF).
- `INPUT_PULLUP` makes button pin `HIGH` when not pressed, and `LOW` when pressed (connected to GND).
- We detect the **change moment** (HIGH → LOW), not "while pressed". So one press = one toggle.
- `delay(50)` helps reduce *bouncing*.

**Expected result:** Code ready to run.

### Step 4 — Run simulation and test

**Do:**
1. Click **Start**.
2. Press button once → LED turns on.
3. Release, press again → LED turns off.
4. Repeat a few times.

**Expected result:** LED changes state on each press (toggle), not only while held.

![Diagram of toggle state logic](/images/artikel/tombol-toggle-led-wokwi-simpan-keadaan-kelas-xii/diagram-logika-toggle-state.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

### Step 5 — Experiment

**Do:**
- Remove `delay(50)` and try. Does toggle sometimes jump?
- Change LED to another pin (update code + wiring).
- Add `Serial.println(ledOn)` (and `Serial.begin(9600)` in setup) to see state.

**Expected result:** You understand why state and change detection matter.

## Verification

- [ ] Simulation runs with no errors.
- [ ] Press once → LED on; press again → LED off.
- [ ] Holding button does not make LED flicker rapidly.
- [ ] You can explain the `ledOn` variable.
- [ ] You can explain why `lastButtonState` is needed.

## Troubleshooting / common mistakes

- **Symptom:** LED only on while button held. → **Cause:** still direct mode, not toggle. → **Fix:** store state and detect HIGH→LOW change.
- **Symptom:** One press toggles many times. → **Cause:** bouncing / no debounce. → **Fix:** add `delay(50)` or debounce logic.
- **Symptom:** Button logic reversed. → **Cause:** forgot INPUT_PULLUP (LOW when pressed). → **Fix:** use `INPUT_PULLUP` and check for LOW.
- **Symptom:** LED not responding. → **Cause:** wrong pin / wiring. → **Fix:** match code pins and wiring.
- **Symptom:** Toggle feels delayed. → **Cause:** delay too large. → **Fix:** use small delay (20–50 ms).

## Extension challenge

1. Make 2 buttons: one ON, one OFF.
2. Toggle 2 LEDs alternately.
3. Add long press for a different function (e.g., reset).
4. Apply this idea to a "smart switch": state can be sent/displayed (IoT concept).

## Learning videos

[Arduino Tutorial 28: Using a Pushbutton as a Toggle Switch (Paul McWhorter)](https://www.youtube.com/watch?v=aMato4olzi8)

[Arduino - Turn LED On and Off With Push Button (Robotics Back-End)](https://www.youtube.com/watch?v=ZoaUlquC6x8)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English as practice supplements.

## Summary

- Toggle means storing **state** (ON/OFF), not just reading a momentary button.
- Detecting button **change** (HIGH→LOW) makes one press = one toggle.
- Simple debounce (small `delay`) helps handle bouncing.
- This state concept is the foundation for smart switches and IoT control.
