---
title: "Getting to Know Arduino and ESP32: The Tiny Brains Behind IoT Projects"
date: 2026-12-27
publishedAt: "2026-12-27T03:00:00Z"
description: "A Grade XII theory lesson on Arduino and ESP32: what they are, their role in IoT, comparison, example scenarios, common mistakes, and exercises."
kelas: "XII"
elemen: "SK"
topik: ["iot", "sistem-komputer", "mikrokontroler"]
tags: ["informatika-sma", "kelas-xii", "iot", "arduino", "esp32", "mikrokontroler", "sistem-komputer"]
seri:
  id: iot-wokwi-dasar
  judul: "IoT Wokwi Basics"
  bagian: 1
  total: 5
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F (Computer Systems)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F includes computer systems/device understanding and computing context; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "Arduino - What is Arduino?"
    url: "https://www.arduino.cc/en/Guide/Introduction"
    catatan: "official/primary Arduino documentation; Arduino platform introduction; accessed 2026-12-27"
  - nama: "Arduino Docs - Arduino Uno Rev3"
    url: "https://docs.arduino.cc/hardware/uno-rev3/"
    catatan: "official Arduino documentation; Uno R3 board overview; accessed 2026-12-27"
  - nama: "Espressif - ESP32 Product Overview"
    url: "https://www.espressif.com/en/products/socs/esp32"
    catatan: "official/primary Espressif source; ESP32 feature overview (including connectivity); accessed 2026-12-27"
image: "/images/artikel/mengenal-arduino-dan-esp32-otak-kecil-di-balik-proyek-iot-kelas-xii/cover.svg"
draft: false
lang: en
---

A light that turns on automatically when it gets dark, a temperature sensor that sends data to a dashboard, or a plant-watering device that activates when soil is dry — these are IoT (Internet of Things) project examples. Behind projects like these, there is often a "tiny brain": a microcontroller board.

Two names beginners meet most often are **Arduino** and **ESP32**. Both are popular, but they have slightly different characteristics and use cases.

![Illustration of Arduino and ESP32 as boards for IoT projects](/images/artikel/mengenal-arduino-dan-esp32-otak-kecil-di-balik-proyek-iot-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After this lesson, you can:

- Explain what a microcontroller/development board is in simple terms.
- Explain the role of Arduino and ESP32 in IoT projects.
- Compare Arduino (e.g., Uno) and ESP32 based on project needs.
- Identify example scenarios suited to each board.
- Avoid common misconceptions when choosing a board.

## Core concepts

### What is a "tiny brain" (microcontroller/board)?

A **microcontroller** is a small computer chip that can read inputs, process simple logic, and control outputs. In learning practice, microcontrollers are usually used as **development boards** that already include pins, USB ports, and supporting components so they are easy to use.

In IoT context, the basic flow is:

**Sensor/input → board processes → output/actuator and/or data sent to network.**

![Diagram of a microcontroller board's role in an IoT project](/images/artikel/mengenal-arduino-dan-esp32-otak-kecil-di-balik-proyek-iot-kelas-xii/diagram-arduino-esp32-iot.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

### Arduino

**Arduino** is an open-source electronics prototyping platform that makes it easier to build interactive projects. The Arduino ecosystem includes boards, software, and documentation.

A very common example board is **Arduino Uno R3**. Arduino is often chosen for learning basic input-output control (e.g., read a button/sensor, turn on an LED, control a relay) because its ecosystem and examples are abundant.

![Photo of an Arduino Uno R3 board](/images/artikel/mengenal-arduino-dan-esp32-otak-kecil-di-balik-proyek-iot-kelas-xii/foto-arduino-uno-r3.jpg)

*Photo: Arduino Uno R3. Source: SparkFun Electronics (Flickr)/Wikimedia Commons, [Arduino Uno - R3](https://commons.wikimedia.org/wiki/File:Arduino_Uno_-_R3.jpg), license [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), accessed 2026-12-27.*

### ESP32

**ESP32** is a series of SoCs (System on a Chip) from Espressif popular for IoT/embedded applications. One major appeal of ESP32 is connectivity support such as **Wi-Fi and Bluetooth** (depending on variant/module/board), making it suitable for projects that need to send data or connect to a network.

ESP32 comes in many modules and development boards (e.g., DevKit family). Because variants vary a lot, pin/voltage/feature details should be checked for the specific board used.

## Arduino Uno vs ESP32 comparison (general)

| Aspect | Arduino Uno (common example) | ESP32 (general, depends on variant/board) |
|---|---|---|
| Type | Microcontroller board (Arduino ecosystem) | Microcontroller SoC/board with connectivity |
| Main strength | Simple, popular for basic I/O learning | Strong for IoT, Wi-Fi/Bluetooth connectivity |
| Network connectivity | No built-in Wi-Fi/Bluetooth (needs extra module) | Commonly supports Wi-Fi + Bluetooth |
| Good fit | Local sensor/actuator control, basic learning | Remote monitoring/control, sending data to network |
| Logic working voltage | Commonly 5V (Uno) | Commonly 3.3V (compatibility needs care) |
| Beginner complexity | Beginner-friendly | Friendly, but needs network/board-variant awareness |
| Important note | Many examples & shields/modules | Choose board/variant by need; check datasheet |

> Note: this table is a general introduction. Detailed specs (pins, ADC, clock, memory, voltage) **differ by model/variant** — always check official documentation for the board/SoC you use.

## Example scenarios (theory)

### Scenario 1: Automatic light (local)
- **Input:** light sensor.
- **Process:** board reads sensor value and compares threshold.
- **Output:** LED/relay light turns on when dark.
- **Good fit:** Arduino Uno is enough (no internet needed).

### Scenario 2: Temperature monitoring to a dashboard
- **Input:** temperature sensor.
- **Process:** board reads data periodically.
- **Output:** data sent to server/dashboard; notifications possible.
- **Good fit:** ESP32 is a better fit because of network connectivity needs.

### Scenario 3: Learning basic button and buzzer
- **Input:** button.
- **Process:** if pressed, run logic.
- **Output:** buzzer sounds.
- **Good fit:** Arduino Uno is very suitable for introduction.

## Common mistakes

- **Assuming Arduino and ESP32 are "exactly the same".** Both are microcontroller boards, but features (especially connectivity) and technical details differ.
- **Choosing a board without looking at needs.** If the project needs Wi-Fi, ESP32 is often more practical; if only local I/O, Arduino Uno may be enough.
- **Forgetting voltage.** Many Arduino Uno boards use 5V, while ESP32 is commonly 3.3V. Do not connect components without checking specs.
- **Focusing on "popular board" instead of "project need".** Start from needs: what input, what output, is internet required?
- **Assuming IoT is always complicated.** IoT can start simple: sensor → process → action/data.

## Learning videos

[You can learn Arduino in 15 minutes. (Afrotechmods)](https://www.youtube.com/watch?v=nL34zDTPkcs)

[Introduction to ESP32 - Getting Started (DroneBot Workshop)](https://www.youtube.com/watch?v=xPlN_Tk3VLQ)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English as introductory supplements (not step-by-step hands-on tutorial in this article).

## Quick exercise

1. In your own words, explain the role of a microcontroller in an IoT project.
2. Name 2 main differences between Arduino Uno and ESP32.
3. You want to build a soil-moisture monitor that sends data to a phone via Wi-Fi. Which board is more suitable? Why?
4. You want to make a study lamp that turns on when a button is pressed (no internet). Which board is enough? Why?
5. Why is it important to check a board's working voltage before connecting components?

## Summary

- Arduino and ESP32 are popular microcontroller boards/ecosystems for electronics and IoT projects.
- Both act as "tiny brains": read input, process logic, then control output or send data.
- **Arduino Uno** fits basic local I/O learning; **ESP32** excels when a project needs Wi-Fi/Bluetooth connectivity.
- Choose a board based on project needs, and always check official documentation for detailed specs.
