---
title: "Digital Pin as Input: Push Button Turns On an LED (Grade 12)"
date: 2026-12-28
publishedAt: "2026-12-28T10:00:00Z"
description: "Learn Arduino digital pins as input with a pull-down push button circuit. Practice: the LED turns on only when the button is pressed."
kelas: "XII"
elemen: "SK"
topik: ["sistem-komputer", "arduino", "elektronika-dasar"]
tags: ["informatika-sma", "kelas-xii", "sk", "arduino", "push-button", "led", "input-digital", "pull-down"]
seri:
  id: iot-wokwi-dasar
  judul: "IoT Wokwi Basics"
  bagian: 4
  total: 6
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "official curriculum/CP reference for Informatics; the Computer Systems (SK) element covers hardware, systems, and input/output interaction. Check the latest applicable CP version/document; accessed 2026-12-28."
  - nama: "Arduino Docs - Digital Pins"
    url: "https://docs.arduino.cc/learn/microcontrollers/digital-pins/"
    catatan: "official documentation on digital pin concepts, INPUT/OUTPUT modes, HIGH/LOW; accessed 2026-12-28."
  - nama: "Arduino Docs - Button (Built-in Example)"
    url: "https://docs.arduino.cc/built-in-examples/digital/Button/"
    catatan: "official example of a button circuit with a pull-down resistor for reading digital input; accessed 2026-12-28."
  - nama: "Arduino Docs - Digital Read Serial"
    url: "https://docs.arduino.cc/built-in-examples/basics/DigitalReadSerial/"
    catatan: "official example of reading digital input with digitalRead; accessed 2026-12-28."
image: "/images/artikel/push-button-led-input-digital-kelas-xii/cover.svg"
lang: en
draft: false
---

A blinking LED is fun, but it's even more interesting when the LED responds to your action: **press the button, LED turns on; release the button, LED turns off**. This is where we enter an important Computer Systems concept: **digital input**.

In this practice, a push button becomes the input, an LED becomes the output, and Arduino reads the button state through a digital pin. If you need to review the simulation basics, see [IoT Simulation with Wokwi](/en/artikel/2026/12/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik-kelas-xii/). This lesson also continues from [Resistors and LEDs](/en/artikel/2026/12/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/).

![Simple diagram of a pull-down push button turning on an LED via Arduino](/images/artikel/push-button-led-input-digital-kelas-xii/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate (simple schematic).*

## Learning objectives

After studying this material, you should be able to:

- Explain the difference between digital pins as input and output.
- Understand HIGH and LOW digital signal states.
- Build a push button circuit with a pull-down resistor correctly.
- Write a simple Arduino program so the LED turns on only when the button is pressed.

## Core concepts

### Digital pins: input and output

Digital pins on a microcontroller like Arduino work with two logic states:
- **HIGH** (logic 1, usually 5V on Arduino UNO)
- **LOW** (logic 0, 0V/GND)

A pin can be set as:
- **OUTPUT**: sends a signal (e.g., turns on an LED).
- **INPUT**: reads a signal (e.g., reads whether a button is pressed).

### Push button as input

A push button is a momentary switch. When pressed, the contacts connect; when released, the contacts disconnect. The problem: when the button is not pressed, the input pin may not be clearly connected to either HIGH or LOW. This condition is called **floating**, so readings can be random.

### Why is a pull-down resistor needed?

A **pull-down resistor** connects the input pin to GND through a resistor (commonly 10KΩ) so that when the button is **not pressed**, the pin reads **LOW** reliably.

When the button **is pressed**, it connects the pin to 5V, so the pin reads **HIGH**.

| Button state | Signal path | Read value |
|---|---|---|
| Not pressed | Pin pulled to GND through pull-down resistor | LOW |
| Pressed | Pin connected to 5V through button | HIGH |

> There is also a **pull-up** configuration (the opposite). Arduino also has an internal `INPUT_PULLUP`, but this practice focuses on pull-down to make the basic concept clear.

## Prerequisites

- Understand basic digital output with LED (see [Resistors and LEDs](/en/artikel/2026/12/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/)).
- Familiar with basic Wokwi/Arduino IDE editing.

## Tools and materials

- 1x Arduino UNO (or compatible)
- 1x breadboard
- 1x LED (any color)
- 1x 220Ω resistor (for LED)
- 1x push button
- 1x 10KΩ resistor (pull-down)
- Jumper wires as needed
- USB cable for uploading the program

![Arduino Uno with a breadboard, wires, and resistors](/images/artikel/push-button-led-input-digital-kelas-xii/foto-arduino-breadboard.jpg)
*Photo: Thctamm (Wikimedia Commons) · [Arduino Uno with breadboard.jpg](https://commons.wikimedia.org/wiki/File:Arduino_Uno_with_breadboard.jpg) · license: [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) · accessed 2026-12-28. (modified: resized to 1280px width).*

![Photo of tactile switches (push buttons)](/images/artikel/push-button-led-input-digital-kelas-xii/foto-tactile-switches.jpg)
*Photo: tactile switches (example push-button components). Scwerllguy (own work), via Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), https://commons.wikimedia.org/wiki/File:Tactile_switches.jpg (accessed 2027-01-02; resized).*

## Practice: LED turns on only when button is pressed

### Step 1 — Build the LED circuit (output)

1. Connect the LED's long leg (anode/+) to digital pin **D8** through a **220Ω** resistor.
2. Connect the LED's short leg (cathode/-) to **GND**.

**Expected result:** the LED is ready to be controlled from pin D8.

### Step 2 — Build the pull-down button circuit (input)

1. Place the push button on the breadboard (make sure the leg orientation is correct).
2. Connect one side of the button to **5V**.
3. Connect the other side of the button to digital pin **D2**.
4. From the same point as D2, connect a **10KΩ** resistor to **GND** (this is the pull-down).

**Expected result:** when the button is pressed, D2 gets 5V (HIGH). When released, D2 is pulled to GND (LOW).

### Step 3 — Write the code

Open Arduino IDE, then write this code:

```cpp
const int pinTombol = 2;  // button input pin
const int pinLED = 8;     // LED output pin
int statusTombol = 0;

void setup() {
  pinMode(pinTombol, INPUT);
  pinMode(pinLED, OUTPUT);
}

void loop() {
  statusTombol = digitalRead(pinTombol);

  if (statusTombol == HIGH) {
    digitalWrite(pinLED, HIGH); // button pressed -> LED on
  } else {
    digitalWrite(pinLED, LOW);  // button released -> LED off
  }
}
```

**Expected result:** the code compiles without errors.

### Step 4 — Upload and test

1. Connect Arduino to the computer with a USB cable.
2. Select the correct board and port in Arduino IDE.
3. Click **Upload**.
4. Press and release the button.

**Expected result:** the LED turns on only when the button is pressed, and turns off when released.

## Check your result

- [ ] When the button is **not pressed**, the LED is off.
- [ ] When the button is **pressed**, the LED is on.
- [ ] The LED does not blink randomly when untouched (a sign the pull-down is correct).
- [ ] The code uses `INPUT` for the button and `OUTPUT` for the LED.

## Common mistakes

- **No pull-down resistor.** The pin becomes floating, so the LED may turn on/off randomly.
- **Wrong push button legs.** 4-leg push buttons are often confusing; check connections with a multimeter or understand which legs are connected.
- **LED reversed.** Long leg to positive/resistor, short leg to GND.
- **Missing LED resistor.** The LED may be too bright and risk damage.
- **Pin in code doesn't match wiring.** `pinTombol = 2` must actually be connected to D2.
- **Wrong pin mode.** Button must be `INPUT`, LED must be `OUTPUT`.

## Basic safety

- Unplug USB while rewiring the circuit.
- Make sure there is no direct 5V-to-GND connection (short circuit).
- Use appropriate resistors.
- If a component gets hot/smells, disconnect immediately.

## Extension (optional)

- **INPUT_PULLUP:** try using `pinMode(pinTombol, INPUT_PULLUP)` and change the circuit/logic (button becomes active LOW).
- **Toggle mode:** press once LED on, press again LED off (needs state logic and debounce).
- **Two buttons, two LEDs:** practice more inputs/outputs.

## Learning video

[Arduino - Turn LED On and Off With Push Button - Robotics Back-End](https://www.youtube.com/watch?v=ZoaUlquC6x8)

> Access note: the video is embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-28. Title/channel/availability may change. The video is in English (not Indonesian), but was selected because it is highly relevant to the push button + LED practice on Arduino (digital input/pull-down concept); it is not a substitute for this article's explanation.

## Quick practice

1. Change the LED pin to D9 and adjust the code.
2. Reverse the logic: LED on when button is **not** pressed, off when pressed.
3. Add a second LED that turns on when the button is pressed (together with the first).
4. Explain in your own words: what happens if the pull-down resistor is removed?
5. Challenge: make toggle mode (press once ON, press again OFF).

## Summary

- A digital pin can act as **INPUT** (read) or **OUTPUT** (control).
- A push button needs a **pull-down** resistor so the input doesn't float.
- With pull-down: button pressed = **HIGH** (LED on), button released = **LOW** (LED off).
- Practice keys: correct wiring, correct pin modes, and reading pin state with `digitalRead()`.
