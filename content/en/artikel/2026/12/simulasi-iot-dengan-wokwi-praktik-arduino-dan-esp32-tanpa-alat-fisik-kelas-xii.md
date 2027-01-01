---
title: "IoT Simulation with Wokwi: Arduino and ESP32 Practice Without Physical Hardware"
date: 2026-12-27
publishedAt: "2026-12-27T04:00:00Z"
description: "A Grade XII hands-on IoT simulation tutorial in Wokwi: why simulate first, know the workspace, blink an LED, and control an LED with a button using Arduino/ESP32."
kelas: "XII"
elemen: "SK"
topik: ["iot", "arduino", "esp32", "simulasi", "wokwi"]
tags: ["informatika-sma", "kelas-xii", "iot", "arduino", "esp32", "wokwi", "simulasi", "tutorial"]
seri:
  id: iot-wokwi-dasar
  judul: "IoT Wokwi Basics"
  bagian: 2
  total: 5
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F (Computer Systems)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F includes computer systems/device understanding and computing context; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "Wokwi - Online ESP32, STM32, Arduino Simulator"
    url: "https://wokwi.com/"
    catatan: "primary source; simulator platform used in this practice; accessed 2026-12-27"
  - nama: "Wokwi Docs - Getting Started / Simulator"
    url: "https://docs.wokwi.com/"
    catatan: "official Wokwi documentation; simulator usage guide; accessed 2026-12-27"
  - nama: "Arduino Docs - Arduino Uno Rev3"
    url: "https://docs.arduino.cc/hardware/uno-rev3/"
    catatan: "official Arduino documentation; Uno board reference; accessed 2026-12-27"
  - nama: "Espressif - ESP32 Product Overview"
    url: "https://www.espressif.com/en/products/socs/esp32"
    catatan: "official/primary Espressif source; ESP32 overview; accessed 2026-12-27"
image: "/images/artikel/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik/cover.svg"
draft: false
lang: en
---

Don't have an Arduino or ESP32 board yet? That's not a blocker. You can still learn IoT concepts through **simulation**. The wiring and program logic are the same as real hardware — the difference is you build and run it in a browser.

In this tutorial we will practice using **Wokwi**, an online Arduino/ESP32 simulator, to make an LED blink and a button control an LED.

![Illustration of IoT simulation with Wokwi](/images/artikel/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Explain why simulation is useful before using physical hardware.
- Recognize Wokwi workspace areas (diagram/wiring, code editor, simulation button).
- Build a blinking LED simulation project with Arduino/ESP32.
- Build a button-controlled LED project (input-output concept).
- Connect this concept to simple IoT projects.

## Prerequisites

- Knowledge: basic input-output and microcontroller concepts (see [Getting to Know Arduino and ESP32](/en/artikel/2026/12/mengenal-arduino-dan-esp32-otak-kecil-di-balik-proyek-iot-kelas-xii/)).
- A Wokwi account is **not required** to try (but useful for saving projects).
- Internet connection and a modern browser (Chrome/Firefox/Edge).

> Continue this series after practice: [Tutorial: Reading DHT22 Temperature & Humidity with ESP32 in Wokwi](/en/artikel/2027/01/membaca-sensor-dht22-esp32-wokwi-serial-monitor-kelas-xii/).

## Tools & materials

- Computer/laptop + browser.
- Wokwi site: [https://wokwi.com/](https://wokwi.com/)
- No physical board, wires, or real components needed.

![Photo of an Arduino Uno board](/images/artikel/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik/foto-arduino-uno-dllu.jpg)

*Photo: an Arduino Uno board (example of real hardware simulated in Wokwi). Dllu (own work), via Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), https://commons.wikimedia.org/wiki/File:Arduino_Uno_dllu.jpg (accessed 2027-01-02; resized).*

## Estimated time & difficulty

- Estimated time: 30–45 minutes.
- Level: beginner (Grade XII).

## Quick concept: why simulate first?

- **Safe & cheap:** no risk of wrong wiring damaging components.
- **Fast iteration:** retry without reassembling hardware.
- **Same logic:** a correct circuit and program in simulation can usually be moved to real hardware (with pin/board adjustments).
- **Limitations:** simulation is not always 100% identical to physical conditions (sensor noise, cable quality, power). So simulation is a starting step, not a replacement for real-device testing.

![Screenshot of the Wokwi homepage](/images/artikel/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik/screenshot-wokwi-home.png)

*Image: screenshot of Wokwi homepage (author-created capture, taken 2026-12-27). UI may change as Wokwi updates.*

## Steps

### Step 1 — Open Wokwi and choose a board

**Do:**
1. Open [https://wokwi.com/](https://wokwi.com/).
2. Choose **Start Simulating** / create a new project.
3. Pick a board: **ESP32** or **Arduino Uno** (both work for basic practice).
4. Learn the workspace:
   - **Diagram/wiring**: place board and components (LED, resistor, button).
   - **Code editor**: write the program.
   - **Start/Play button**: run the simulation.
   - (Optional) **Serial Monitor**: view text output from the board.

**Expected result:** You see a new project with a virtual board and code editor.

![Screenshot of a new ESP32 project in Wokwi](/images/artikel/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik/screenshot-wokwi-esp32.png)

*Image: screenshot of a new ESP32 project in Wokwi (author-created capture, taken 2026-12-27). UI may change.*

### Step 2 — Practice 1: Blinking LED

**Do:**
1. Add an **LED** and a **Resistor** (220Ω/330Ω) from the components menu.
2. Wire the circuit:
   - LED **anode (+, long leg)** → resistor → GPIO pin (example ESP32: **GPIO 2**; Arduino Uno: **pin 13** or another digital pin).
   - LED **cathode (-, short leg)** → **GND**.
3. Write simple code (ESP32 example, GPIO 2):

```cpp
void setup() {
  pinMode(2, OUTPUT); // set pin 2 as output
}

void loop() {
  digitalWrite(2, HIGH); // LED on
  delay(500);            // wait 500 ms
  digitalWrite(2, LOW);  // LED off
  delay(500);            // wait 500 ms
}
```

4. Click **Start** to run the simulation.

**Code explanation (simple):**
- `setup()` runs **once** at start: tells the board pin 2 is used as **OUTPUT**.
- `loop()` runs **repeatedly**: turn LED on (`HIGH`), wait, turn off (`LOW`), wait — so the LED blinks.

**Expected result:** The simulated LED blinks on and off repeatedly.

![Diagram of a blinking LED circuit in Wokwi](/images/artikel/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik/diagram-wokwi-led-blink.svg)

*Image: original diagram by Catatan AI dan Informatika Nate (ESP32 GPIO 2 example). For Arduino Uno, use the appropriate digital pin (e.g., 13).*

### Step 3 — Practice 2: Button controls LED (input-output)

**Do:**
1. Add a **Pushbutton** component.
2. Wire the button to the board:
   - One side of button → GPIO input pin (example: **GPIO 4**).
   - Other side → **GND**.
3. Keep LED as output (e.g., GPIO 2).
4. Use this example code (ESP32):

```cpp
const int BUTTON_PIN = 4;
const int LED_PIN = 2;

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP); // button as input
  pinMode(LED_PIN, OUTPUT);           // LED as output
}

void loop() {
  int buttonState = digitalRead(BUTTON_PIN);
  if (buttonState == LOW) {           // button pressed (INPUT_PULLUP)
    digitalWrite(LED_PIN, HIGH);      // LED on
  } else {
    digitalWrite(LED_PIN, LOW);       // LED off
  }
}
```

5. Run the simulation, then click/press the button in Wokwi.

**Concept explanation:**
- Button = **input**. LED = **output**.
- The board reads input, then decides output. This is the basic IoT pattern: **sensor/input → process → action/output**. Later the button can be replaced by a sensor (temperature, light, motion).

**Expected result:** When the button is pressed, LED turns on; when released, LED turns off (per logic).

![Diagram of a button controlling an LED (input-output)](/images/artikel/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik/diagram-wokwi-tombol-led.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

### Step 4 — Small experiment

**Do:**
- Change `delay(500)` to `100` or `1000`. Observe the difference.
- Try switching board (ESP32 ↔ Arduino Uno) and adjust pin numbers.
- Check **Serial Monitor** (if you add `Serial.println`) to understand debugging.

**Expected result:** You understand the relationship between code, pins, and circuit behavior.

## Verification

- [ ] Wokwi project runs (Start simulation).
- [ ] LED blink works (on-off repeatedly).
- [ ] Button controls the LED.
- [ ] You can explain `setup()` and `loop()`.
- [ ] You can explain the input-output concept.

## Troubleshooting / common mistakes

- **Symptom:** LED doesn't light. → **Cause:** LED polarity reversed / wrong pin / not connected to GND. → **Fix:** check LED polarity, make sure code pin and wiring match.
- **Symptom:** Error when running. → **Cause:** wrong board/pin or code typo. → **Fix:** read error message, check `setup/loop` syntax, ensure valid pin.
- **Symptom:** Button not responding. → **Cause:** wrong button pin / input mode not set. → **Fix:** use `INPUT_PULLUP` and connect button to GND; check pin.
- **Symptom:** LED dim/odd (on real hardware). → **Cause:** missing resistor. → **Fix:** always use a resistor for LED.
- **Symptom:** Code works on ESP32 but not Uno. → **Cause:** pin/feature differences. → **Fix:** adjust pins for the board.

## Extension challenge

1. Add a second LED with alternating blink pattern.
2. Replace button with a Wokwi simulation sensor (e.g., distance/temperature) and print values to Serial Monitor.
3. Make toggle logic: press once LED on, press again LED off.
4. Design a simple IoT idea: which sensor, what data, what action.

## Learning videos

[Tutorial Wokwi Simulator: Belajar Arduino, ESP32, dan IoT Tanpa Hardware (Agus Mulyana | Tech & Education)](https://www.youtube.com/watch?v=RtznFe8hoQM)

[Test Arduino & ESP32 Codes in Your Browser: WokWi Simulator Unveiled! (atomic14)](https://www.youtube.com/watch?v=LohlCfYLQQE)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Video 1 is in Indonesian, Video 2 in English (both practice supplements).

## Summary

- Wokwi simulation lets you learn Arduino/ESP32 without physical hardware with the same logic.
- Know the workspace: wiring diagram, code editor, and Start/Serial Monitor.
- Blink practice teaches **output**; button+LED teaches **input-output**.
- The input → process → output pattern is the foundation of IoT projects.
