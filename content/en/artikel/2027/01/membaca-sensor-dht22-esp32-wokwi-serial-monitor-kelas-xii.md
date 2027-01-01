---
title: "Tutorial: Reading DHT22 Temperature & Humidity with ESP32 in Wokwi (Serial Monitor)"
date: 2027-01-02
publishedAt: "2027-01-02T01:00:00Z"
description: "A step-by-step tutorial to read DHT22 temperature and humidity with an ESP32 in the Wokwi simulator and display the data in the Serial Monitor."
kelas: "XII"
elemen: "DSI"
topik: ["iot", "esp32", "sensor", "wokwi", "dht22", "simulasi"]
tags: ["informatika-sma", "kelas-xii", "iot", "esp32", "dht22", "wokwi", "simulasi", "tutorial"]
seri:
  id: iot-wokwi-dasar
  judul: "IoT Wokwi Basics"
  bagian: 5
  total: 5
sumber:
  - nama: "Wokwi Docs - wokwi-dht22 Reference"
    url: "https://docs.wokwi.com/parts/wokwi-dht22"
    catatan: "official Wokwi documentation; DHT22 pins, how to change temperature/humidity during simulation, and library note for ESP32; accessed 2027-01-02"
  - nama: "Wokwi Docs - ESP32 Simulation"
    url: "https://docs.wokwi.com/guides/esp32"
    catatan: "official Wokwi documentation; ESP32 simulation support in Wokwi; accessed 2027-01-02"
  - nama: "Wokwi - ESP32 + DHT22 Example Project"
    url: "https://wokwi.com/projects/322410731508073042"
    catatan: "primary Wokwi example project; ESP32 + DHT22 code (DHTesp), GPIO 15, 2-second read delay; accessed 2027-01-02"
  - nama: "Wokwi Docs - Getting Started / Simulator"
    url: "https://docs.wokwi.com/"
    catatan: "official Wokwi documentation; general simulator usage guide; accessed 2027-01-02"
  - nama: "Espressif - ESP32 Product Overview"
    url: "https://www.espressif.com/en/products/socs/esp32"
    catatan: "official Espressif source; ESP32 overview; accessed 2027-01-02"
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F (Computer Systems)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F includes computer systems/device understanding and computing context; accessed 2027-01-02"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2027-01-02"
image: "/images/artikel/membaca-sensor-dht22-esp32-wokwi-serial-monitor-kelas-xii/cover.svg"
draft: false
lang: en
---

Temperature and humidity sensors are common in IoT projects: from monitoring a classroom to a greenhouse. In this tutorial you will read **DHT22** data (temperature & humidity) with an **ESP32** board in the **Wokwi** simulator, then display it in the **Serial Monitor** — with no physical hardware.

If you have never used Wokwi before, start with [IoT Simulation with Wokwi: Arduino and ESP32 Practice Without Physical Hardware](/en/artikel/2026/12/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik-kelas-xii/).

![Diagram of an ESP32 connected to a DHT22 sensor displaying data in the Serial Monitor](/images/artikel/membaca-sensor-dht22-esp32-wokwi-serial-monitor-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After following this tutorial, you can:

- Explain what the DHT22 sensor does (measures temperature and humidity).
- Wire a DHT22 to an ESP32 in Wokwi (VCC, SDA/data, GND).
- Run ESP32 code to read the DHT22 and display the result in the Serial Monitor.
- Change temperature/humidity values during simulation to test the program.

## Prerequisites

- Knowledge: basic microcontroller input-output and GPIO pin concepts (see [Getting to Know Arduino and ESP32](/en/artikel/2026/12/mengenal-arduino-dan-esp32-otak-kecil-di-balik-proyek-iot-kelas-xii/)).
- A Wokwi account is **not required** to try (but useful for saving projects).
- Internet connection and a modern browser (Chrome/Firefox/Edge).

## Tools & materials

- Computer/laptop + browser.
- Wokwi site: [https://wokwi.com/](https://wokwi.com/)
- Virtual components in Wokwi: **ESP32 DevKit**, **DHT22**.
- Library (selected in Wokwi): **DHT sensor library for ESPx** (`DHTesp`).
- No physical board, wires, or real sensor needed.

## Estimated time & difficulty

- Estimated time: 30–45 minutes.
- Level: beginner (Grade XII).

## Quick concept

**DHT22** (also known as AM2302) is a digital sensor that measures **temperature** and **relative air humidity**. In Wokwi, the DHT22 has VCC, SDA (data), NC (not connected), and GND pins. You can change temperature/humidity values with a slider while the simulation is running.

![Photo of a real DHT22/AM2302 sensor module](/images/artikel/membaca-sensor-dht22-esp32-wokwi-serial-monitor-kelas-xii/foto-dht22-am2302-sensor-module.jpg)

*Photo: AM2302 (DHT22) temperature and humidity sensor module (Suyash Dwivedi, own work), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:AM2302_(DHT22)_digital_temperature_and_humidity_sensor_module.jpg), license [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), accessed 2027-01-02. Modified: resized (1600px) and compressed for web.*

**ESP32** is a microcontroller that can read sensor data through a GPIO pin and send it to the computer via the **Serial Monitor**. Wokwi documentation recommends using the **DHT sensor library for ESPx** (`DHTesp`) when reading DHT22 from ESP32, because some other DHT22 libraries may not work reliably on ESP32.

Important note: DHT22 has a sampling rate of about 0.5 Hz, so leave about a **2-second** delay between readings.

## Steps

### Step 1 — Create a new ESP32 project in Wokwi

**Do:**
1. Open [https://wokwi.com/](https://wokwi.com/).
2. Create a new project, then choose an **ESP32** board (e.g. ESP32 DevKitC).
3. Get familiar with the workspace: **diagram.json** (wiring), the code editor (`sketch.ino`), the **Start Simulation** button, and the **Serial Monitor** panel below.

**Expected result:** You see a virtual ESP32 board with a code editor and simulation button.

### Step 2 — Add DHT22 and connect the pins

**Do:**
1. Click the **+** (Add part) button and select **DHT22**.
2. Connect the wires according to this table:

| DHT22 pin | Connect to ESP32 | Function |
| --- | --- | --- |
| VCC | 3V3 | Power |
| SDA | GPIO 15 | Digital data (can be another GPIO pin) |
| GND | GND | Ground |

3. Make sure the DHT22 **SDA** pin is connected to the same GPIO pin used in your code (this example uses **GPIO 15**).

![Wiring diagram of DHT22 to ESP32 in Wokwi](/images/artikel/membaca-sensor-dht22-esp32-wokwi-serial-monitor-kelas-xii/diagram-wiring-dht22-esp32.svg)

*Image: original wiring diagram by Catatan AI dan Informatika Nate.*

**Expected result:** The DHT22 appears in the diagram and is connected to 3V3, GPIO 15, and GND.

### Step 3 — Add the DHTesp library

**Do:**
1. Open the **Library Manager** tab in Wokwi.
2. Search for and add **DHT sensor library for ESPx** (the library that provides `DHTesp.h`).

**Expected result:** The `DHTesp` library is available in the project (it appears in the library/dependency list).

### Step 4 — Write the DHT22 reading code

**Do:**
1. Open `sketch.ino`, then replace its contents with the following code (adapted from the official Wokwi ESP32+DHT22 example):

```cpp
#include "DHTesp.h"

const int DHT_PIN = 15;

DHTesp dhtSensor;

void setup() {
  Serial.begin(115200);
  dhtSensor.setup(DHT_PIN, DHTesp::DHT22);
}

void loop() {
  TempAndHumidity data = dhtSensor.getTempAndHumidity();
  Serial.println("Temp: " + String(data.temperature, 2) + "°C");
  Serial.println("Humidity: " + String(data.humidity, 1) + "%");
  Serial.println("---");
  delay(2000); // DHT22 needs ~2 seconds between readings
}
```

2. Check the important parts:
   - `DHT_PIN` must match the SDA pin in your wiring (example: `15`).
   - `Serial.begin(115200);` must match the Serial Monitor baud rate.
   - `delay(2000);` gives a delay so readings stay stable.

**Expected result:** The code is saved with no typos and ready to run.

### Step 5 — Run the simulation and read the Serial Monitor

**Do:**
1. Click the green **Start Simulation** button.
2. Open/show the **Serial Monitor** panel.
3. Watch the temperature and humidity values printed repeatedly.
4. Click the **DHT22** component in the diagram, then move the temperature/humidity sliders. Wait 1–2 reading cycles.

**Expected result:** The Serial Monitor shows lines like `Temp: 24.00°C` and `Humidity: 40.0%`, and the values change when you move the DHT22 sliders.

## Verify the result

- [ ] The simulation runs with no build errors.
- [ ] The Serial Monitor shows temperature (°C) and humidity (%) periodically.
- [ ] When the DHT22 sliders are changed, the Serial Monitor values change (after the reading delay).
- [ ] The pin in code (`DHT_PIN`) matches the SDA wiring.

If all checks pass, the tutorial is successful.

## Troubleshooting / common mistakes

- **Symptom:** Serial Monitor is empty. → **Cause:** baud rate mismatch or simulation not running. → **Fix:** make sure `Serial.begin(115200)` and the Serial Monitor use 115200; click Start Simulation.
- **Symptom:** Temperature/humidity values are `nan` or reading fails. → **Cause:** incompatible library, wrong pin, or readings too fast. → **Fix:** use the **DHT sensor library for ESPx** (`DHTesp`), check the SDA wire to the correct GPIO, and keep `delay(2000)`.
- **Symptom:** Values do not change when sliders are moved. → **Cause:** wrong component clicked or not waiting long enough. → **Fix:** click the DHT22 component (not the board), change the sliders, then wait at least one `delay(2000)` cycle.
- **Symptom:** Compile error related to `DHTesp.h`. → **Cause:** library not added. → **Fix:** add “DHT sensor library for ESPx” via Library Manager.

## Further challenges

1. Add a condition: if temperature is above 30°C, print a warning message to the Serial Monitor.
2. Change the data pin to another GPIO (e.g. GPIO 4), then update the code and wiring.
3. Combine with an LED: turn on an LED when humidity is above a certain value (recall the concept from [Resistors and LEDs: Why an LED Should Not Be Connected Directly to a Pin?](/en/artikel/2026/12/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/)).

## Summary

- DHT22 measures temperature and humidity; on ESP32 in Wokwi, `DHTesp` makes reading it straightforward.
- The keys to success: correct pin wiring (VCC/SDA/GND), the right library, and about a 2-second delay between readings.
- Wokwi simulation is a safe way to practice before trying a physical sensor.

## Learning video

[Temperature & Humidity Sensor in Wokwi – ESP32 + DHT11/DHT22 Tutorial (YouTube)](https://www.youtube.com/watch?v=LlVH5oxq3xc)

*Note: the video is in English and covers DHT11/DHT22; the concept is relevant as a complement for reading temperature/humidity sensors with ESP32 in Wokwi. Checked 2027-01-02 (embedded via `youtube-nocookie`; video availability may change).*
