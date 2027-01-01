---
title: "Measuring Distance with HC-SR04 Ultrasonic Sensor and ESP32 in Wokwi (Grade 12)"
date: 2027-01-02
publishedAt: "2027-01-02T04:00:00Z"
description: "Grade 12 IoT tutorial: measure distance with an HC-SR04 ultrasonic sensor and ESP32 in Wokwi. Wiring, Arduino code, and Serial Monitor readings."
kelas: "XII"
elemen: "SK"
topik: ["iot", "esp32", "sensor", "wokwi", "hc-sr04"]
tags: ["informatika-sma", "kelas-xii", "iot", "esp32", "wokwi", "hc-sr04", "ultrasonic", "tutorial"]
seri:
  id: iot-wokwi-dasar
  judul: "IoT Wokwi Basics"
  bagian: 6
  total: 6
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F (Sistem Komputer)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F covers computer systems/device and computing context; accessed 2027-01-02"
  - nama: "Wokwi Docs - HC-SR04 Ultrasonic Distance Sensor"
    url: "https://docs.wokwi.com/parts/wokwi-hc-sr04"
    catatan: "official Wokwi HC-SR04 component documentation; accessed 2027-01-02"
  - nama: "Arduino Docs - pulseIn()"
    url: "https://docs.arduino.cc/language-reference/en/functions/advanced-io/pulseIn/"
    catatan: "official pulseIn() reference for reading pulse duration; accessed 2027-01-02"
  - nama: "Wokwi - ESP32 Simulation"
    url: "https://docs.wokwi.com/guides/esp32"
    catatan: "official ESP32 simulation guide in Wokwi; accessed 2027-01-02"
image: "/images/artikel/mengukur-jarak-sensor-ultrasonik-hc-sr04-esp32-wokwi-kelas-xii/cover.svg"
draft: false
lang: en
---

After reading temperature/humidity with DHT22, now let's try a sensor commonly used in IoT projects: the **HC-SR04** (ultrasonic distance sensor). This sensor sends ultrasonic sound and measures the echo time to estimate object distance.

In this tutorial we'll practice safely in Wokwi using an ESP32, then show the distance in the Serial Monitor. This is Part 6 of the [IoT Wokwi Basics](/en/mulai/) path (continuing from [DHT22 + ESP32 in Wokwi](/en/artikel/2027/01/membaca-sensor-dht22-esp32-wokwi-serial-monitor-kelas-xii/)).

![Illustration of HC-SR04 measuring distance with ESP32 in Wokwi](/images/artikel/mengukur-jarak-sensor-ultrasonik-hc-sr04-esp32-wokwi-kelas-xii/cover.svg)

*Image: original illustration by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you should be able to:

- Explain the basic working principle of the HC-SR04 ultrasonic sensor (trigger/echo).
- Wire HC-SR04 to ESP32 in Wokwi.
- Read echo pulse duration and convert it into distance (cm).
- Show measurement results in the Serial Monitor.

## Prerequisites

- You've tried basic Wokwi + ESP32 (see [IoT Simulation with Wokwi](/en/artikel/2026/12/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik-kelas-xii/)).
- You understand basic digital input/output pins.

## Tools & materials

- Computer + browser + internet.
- [Wokwi](https://wokwi.com/) (account not required).
- Board: **ESP32 DevKit**.
- Component: **HC-SR04 Ultrasonic Distance Sensor**.

## Estimated time

- 25–40 minutes.

## Quick concept

HC-SR04 has 4 main pins: **VCC**, **TRIG**, **ECHO**, **GND**.

1. ESP32 sends a short pulse to **TRIG**.
2. The sensor emits an ultrasonic wave.
3. The wave bounces off an object and returns.
4. The **ECHO** pin goes HIGH for the round-trip pulse duration.
5. We calculate distance with a simple formula:

```text
distance (cm) = pulse_duration * 0.034 / 2
```

`0.034` cm/µs is an approximation of sound speed; divided by 2 because the sound travels out and back.

![Photo of an HC-SR04 ultrasonic sensor](/images/artikel/mengukur-jarak-sensor-ultrasonik-hc-sr04-esp32-wokwi-kelas-xii/foto-hc-sr04.jpg)

*Photo: HC-SR04 ultrasonic sensor. Nevit Dilmen, via Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), https://commons.wikimedia.org/wiki/File:HC_SR04_Ultrasonic_sensor_1480322_3_4_HDR_Enhancer.jpg (accessed 2027-01-02; resized).*

## Steps

### Step 1 — Create an ESP32 project in Wokwi

**Do:**
1. Open [https://wokwi.com/](https://wokwi.com/) → new project → choose **ESP32**.
2. Add the **HC-SR04** component.

**Expected result:** ESP32 and HC-SR04 appear in the diagram.

### Step 2 — Wire the circuit

**Do:** connect pins like this:

| HC-SR04 | ESP32 |
|---|---|
| VCC | 5V |
| TRIG | GPIO5 |
| ECHO | GPIO18 |
| GND | GND |

![HC-SR04 to ESP32 wiring diagram](/images/artikel/mengukur-jarak-sensor-ultrasonik-hc-sr04-esp32-wokwi-kelas-xii/diagram-wiring-hc-sr04-esp32.svg)

*Image: original wiring diagram. Note: safe in Wokwi simulation. On real hardware, consider ECHO voltage level (5V) before connecting to an ESP32 pin.*

**Expected result:** all pins connected (no loose wires).

### Step 3 — Write the code

Paste this code in the editor:

```cpp
const int trigPin = 5;
const int echoPin = 18;

void setup() {
  Serial.begin(115200);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
}

void loop() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  long duration = pulseIn(echoPin, HIGH);
  float distanceCm = duration * 0.034 / 2;

  Serial.print("Distance: ");
  Serial.print(distanceCm);
  Serial.println(" cm");

  delay(1000);
}
```

**Expected result:** code compiles (no errors).

### Step 4 — Run and test

**Do:**
1. Click **Start Simulation**.
2. Open the **Serial Monitor**.
3. In Wokwi, click the HC-SR04 sensor and change the object distance (simulation slider/distance).

**Expected result:** Serial Monitor shows distance values that change when the simulated object distance changes.

Example output:

```text
Distance: 25.30 cm
Distance: 40.12 cm
Distance: 12.80 cm
```

## Check your result

- [ ] Wiring matches the table (TRIG/ECHO not swapped).
- [ ] Serial Monitor shows distance numbers (cm).
- [ ] Numbers change when simulated object distance changes.
- [ ] No constant weird values caused by wrong wiring.

## Troubleshooting

- **Distance always 0:** TRIG/ECHO swapped or not connected.
- **Value doesn't change:** make sure you change the object distance on the HC-SR04 component in the simulation.
- **Serial Monitor empty:** check baud rate 115200 and the board is running.
- **Compile error:** make sure ESP32 board is selected and code is copied fully.

## Extension challenge

1. Add an LED: red when distance < 10 cm, green when safe.
2. Show distance in meters too.
3. Combine with a buzzer (simple parking alarm).

## Supporting video

The following video shows an HC-SR04 simulation with ESP32 in Wokwi:

https://www.youtube.com/watch?v=y7YfZ-Hk464

*Access note: YouTube video, requires internet. If blocked on your network, open it directly on YouTube with an appropriate account.*

## Summary

- HC-SR04 measures distance using ultrasonic echo travel time.
- Key pins: **TRIG** (trigger) and **ECHO** (pulse reader).
- With ESP32 + `pulseIn()`, we can convert pulse duration into distance in the Serial Monitor.
