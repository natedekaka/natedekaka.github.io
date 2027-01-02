---
title: "Computer Networks: UTP/STP Cable, T568A/T568B Standards, and RJ-45 Crimping Practice"
date: 2026-12-20
publishedAt: "2026-12-20T11:48:06Z"
description: "Understanding UTP and STP cable, T568A/T568B pinouts, the difference between straight-through and crossover, plus a full RJ-45 crimping walkthrough with tips for diagnosing faulty cables."
kelas: "XI"
elemen: "JKI"
topik: ["jaringan-komputer"]
tags: ["informatika-sma", "kelas-xi", "jaringan-komputer"]
sumber:
  - nama: "Kemendikdasmen - Buku Teks Informatika Kelas XI"
    url: "https://buku.kemdikbud.go.id/"
    catatan: "main source for the Indonesian high school Informatics curriculum; verify the Computer Networks and Internet chapter in the official textbook"
  - nama: "TIA - ANSI/TIA-568 (structured cabling standard and T568A/T568B pinouts)"
    url: "https://www.tiaonline.org/"
    catatan: "official standard; the full document is paid in the TIA store"
  - nama: "IEEE - IEEE 802.3 (Ethernet standard)"
    url: "https://standards.ieee.org/"
    catatan: "official standard; per-pin signal definitions for 10BASE-T through 1000BASE-T"
  - nama: "Wikipedia - ANSI/TIA-568 (pinout and cable category summary)"
    url: "https://en.wikipedia.org/wiki/ANSI/TIA-568"
    catatan: "accessed 2026-12-20; supporting source, not the main reference"
draft: false
lang: en
---

A tidy cable with the right color order is the foundation of a stable network. Many "slow internet" or "the LAN keeps dropping" cases in school labs actually start with carelessly installed RJ-45 connectors. This article covers twisted-pair cabling from the basics through hands-on crimping.

![Illustration: a computer connected to a switch with a network cable, tested with a LAN tester](/images/artikel/jaringan-komputer-utp-t568a-t568b-crimping-rj45/cover.svg)

![Photo of a cable stripper, LAN tester, LSA tool, and crimping tool for RJ45 connectors](/images/artikel/utp-crimping/rj45-crimping-tools.jpg)

*Photo: Cable stripper, LAN tester, LSA tool, and crimping tool for RJ45/RJ11 connectors. Source: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cable_stripper,_cable_tester_%28RJ45,_RJ11%29,_LSA-Tool_and_crimping_tool.jpg), by [heimnetzwerke.net](https://heimnetzwerke.net/heimnetzwerk-mediathek/), license [CC BY 4.0](https://creativecommons.org/licenses/by/4.0). Accessed 2026-12-29. Resized from the original (1280px).*

## Quick summary

- **UTP Cat 5e/6** is enough for school labs.
- **Straight-through** (end A = end B) is used for PC ↔ switch.
- Crimping key: correct color order, wires touching the connector contacts, then test with a LAN tester.

## Before practice

- **Prerequisite:** basic understanding of LAN parts (PC, switch, cable).
- **Tools & materials:** UTP cable, RJ-45 connectors, crimping tool, LAN tester, (optional) stripper.
- **Estimated time:** 20–40 minutes (beginner).
- **Safety:** be careful when stripping/cutting the cable; do not press the crimping tool toward your fingers.

## Learning objectives

After studying this article, students should be able to:

- Distinguish **UTP** and **STP** cable and know when each is used.
- Name the twisted-pair cable categories (Cat 5e, 6, 6A, 8) and how they relate to network speed.
- Explain the color order of the **T568A** and **T568B** pinouts on the 8P8C (RJ-45) connector.
- Tell **straight-through** and **crossover** cables apart and decide when each is needed.
- **Crimp** an RJ-45 connector correctly and diagnose mistakes with a LAN tester.

## Core concepts

### 1. UTP and STP: siblings, but different

The most common network cable is **twisted pair**: eight copper wires arranged in pairs and twisted. The twist is not decoration or tidiness; it exists to **suppress electromagnetic interference** and *crosstalk* between wires.

| Aspect | UTP (Unshielded Twisted Pair) | STP (Shielded Twisted Pair) |
|---|---|---|
| Shield | None, only the outer jacket | Foil/metal layer per pair or overall |
| Price | Cheaper | More expensive |
| Flexibility | Flexible, easy to install | Stiffer and thicker |
| Interference resistance | Enough for offices/schools | Better in noisy environments (factories, near electric motors) |
| Installation | Plain crimping is enough | Requires proper grounding for the shield to work |

For school labs, **UTP** is almost always enough. Choose STP when the cable crosses areas with heavy electromagnetic interference, and pay attention to *grounding* during installation.

> A note on terms: the connector we use every day is officially called **8P8C** (8 positions, 8 contacts), not "RJ-45". In school practice, the name RJ-45 is already common.

### 2. Cable categories and their speeds

| Category | Bandwidth | Common use |
|---|---|---|
| Cat 3 | 16 MHz | Telephone, 10BASE-T (old networks) |
| Cat 5 | 100 MHz | 100BASE-TX (Fast Ethernet) |
| Cat 5e | 100 MHz (stricter spec) | 1000BASE-T (Gigabit Ethernet) |
| Cat 6 | 250 MHz | Gigabit; short-run 10GBASE-T |
| Cat 6A | 500 MHz | 10GBASE-T up to 100 m |
| Cat 8 | 2000 MHz | Short-run 25/40GBASE-T, mostly data centers |

The maximum horizontal run for copper Ethernet is **100 meters** total (about 90 m of installed cable + patch cords). Beyond that, the signal weakens and the connection drops speed or disconnects.

### 3. Eight wires, four pairs, color code

A UTP cable holds four wire pairs; each pair is one solid color plus a white wire striped with the same color:

| Pair | Colors | Used for 10/100 Mbps |
|---|---|---|
| 1 | Blue / white-blue | No (except telephone) |
| 2 | Orange / white-orange | Yes (one direction) |
| 3 | Green / white-green | Yes (the other direction) |
| 4 | Brown / white-brown | No |

On 10/100 Mbps Ethernet only **two pairs** carry data: the pairs on pins 1-2 and 3-6. Gigabit (1000BASE-T) uses **all four pairs** at once.

### 4. T568A and T568B pinouts

Both standards are valid; what matters is that **one cable uses a consistent order that matches at both ends**.

| Pin | T568A | T568B | 10/100BASE-T function | 1000BASE-T function |
|---|---|---|---|---|
| 1 | white-green | white-orange | TX+ | BI_DA+ |
| 2 | green | orange | TX− | BI_DA− |
| 3 | white-orange | white-green | RX+ | BI_DB+ |
| 4 | blue | blue | unused | BI_DC+ |
| 5 | white-blue | white-blue | unused | BI_DC− |
| 6 | orange | green | RX− | BI_DB− |
| 7 | white-brown | white-brown | unused | BI_DD+ |
| 8 | brown | brown | unused | BI_DD− |

The only difference between A and B is that **pairs 2 and 3 (orange and green) swap places**. The TIA standard recommends T568A for horizontal cabling, while T568B is very common in the field (for example in Indonesia) and must stay consistent within one installation.

![Diagram: color order comparison for pins 1-8 in T568A and T568B; the orange and green pairs swap positions](/images/artikel/jaringan-komputer-utp-t568a-t568b-crimping-rj45/pinout-t568a-t568b.svg)

### 5. Straight-through vs crossover

| Cable type | End A | End B | Used for |
|---|---|---|---|
| Straight-through | T568A | T568A | **Different** devices: PC ↔ switch/hub, switch ↔ router, wall jack ↔ PC |
| | or T568B | T568B | |
| Crossover | T568A | T568B | **Similar** devices: PC ↔ PC, switch ↔ switch, router ↔ router |

Why the difference? Different devices are designed with opposite transmit and receive pins, so a straight cable is enough. Similar devices have transmit pins in the same position, so the transmit and receive pairs must cross.

![Diagram: in a straight-through cable pins connect straight across; in a crossover the TX and RX pairs are crossed](/images/artikel/jaringan-komputer-utp-t568a-t568b-crimping-rj45/straight-vs-crossover.svg)

> Modern devices usually support **Auto-MDIX**, a feature that detects and adapts to the cable type automatically. Crossover cables are rarely needed today, but the concept still matters for exams and for troubleshooting older equipment.

### 6. RJ-45 crimping practice

**Tools and materials:** UTP cable, RJ-45 connectors, crimping tool, LAN tester, (optional) cable stripper.

**Steps (follow in order):**

1. **Measure and cut** the cable to length, leaving a little slack.  
   *Expected result:* the cable end is clean and even.
2. **Strip the outer jacket** about 2-3 cm. Be careful not to nick the copper wires.  
   *Expected result:* all 8 wires are visible and undamaged.
3. **Arrange the wires** according to the chosen standard (T568A or T568B), then straighten and flatten them.  
   *Check:* the color order exactly matches the pinout table.
4. **Trim the ends flat** about 1-1.5 cm so every wire end is even.  
   *Expected result:* all wire tips line up in one row.
5. **Insert into the RJ-45 connector** with the plastic clip facing down and pin 1 on the far left. Make sure each wire enters its own channel, touches the copper contacts, and the outer jacket goes in slightly.  
   *Check:* through the transparent connector tip, copper is visible at the front.
6. **Double-check the color order** before locking. This is the most common mistake.  
   *Quick check:* compare pins 1 to 8 once more.
7. **Lock with the crimping tool** using full pressure until you hear a "click".  
   *Expected result:* the connector cannot be pulled off easily.
8. **Repeat for the other end.** Straight-through: same order. Crossover: A on one end, B on the other.
9. **Test with a LAN tester.** Power it on, plug in both ends, and watch the LED sequence.  
   *Expected result (straight-through):* LEDs light in order 1-2-3-4-5-6-7-8 on both sides.

### 7. Supporting videos

Two selected videos, ready to play on this page.

**Animation (144 seconds) - ITTech-Lab:**

[RJ45 Cable Wiring Explained: T568B Color Code, Crimping & Testing (Animated Guide)](https://www.youtube.com/watch?v=fDdbh10cXkk)

Animated T568B color order, the crimping process, and cable testing.

**Real practice (6 minutes 53 seconds) - mr gion channel:**

[Tutorial cara crimping kabel UTP RJ45/ kabel LAN](https://www.youtube.com/watch?v=JDiybTG9dGY)

A live demonstration from stripping the cable, arranging colors, fitting the connector, to testing the connection.

> Access note: videos are embedded from YouTube (privacy domain `youtube-nocookie`), checked 2026-12-20. Video titles, providers, or availability may change; if a player is unavailable, search YouTube with the same keywords.

## Examples

### Scenario 1: Tester LED off on a specific pin

Tester result: both ends A and B are dark on the pin-4 LED. That means the blue wire is probably **broken** or not pierced by the connector contact. Fix: cut the connector off, re-terminate, and make sure every wire touches the connector contacts before locking.

### Scenario 2: LED order swapped

The tester lights up 1, 2, 6, 3, 4, 5, 7, 8. That signals that the **orange and green pairs are swapped** (3 and 6). Such a cable might even "work" as an accidental crossover, but it does not follow the standard. Fix: re-crimp in the correct order.

### Scenario 3: Cable only reaches 100 Mbps

The link runs at 100 Mbps even though the switch and PC support Gigabit. This is typical of a problem on **pins 4, 5, 7, 8** (the blue and brown pairs) not connected perfectly, because Gigabit needs all four pairs. Fix: check every pin with the tester, replace the connector.

### Scenario 4: Double LED on one end

Two LEDs lighting at once on a single pin means a **short** (two wires touching) inside the connector. This usually happens because the outer jacket was stripped too far back, leaving bare wire outside the connector. Fix: cut it off and re-terminate with the right strip length.

## Common mistakes

- Stripping the jacket too deep so the copper wires get scored or broken.
- Not making sure every wire touches the connector contacts before locking.
- Holding the connector the wrong way, so pins 1 and 8 are swapped.
- Mixing standards: T568A on one end, T568B on the other, when the intent was straight-through.
- Using a worn-out crimping tool so the contacts do not pierce the wires.

## Short practice

1. Write the T568B color order from pin 1 to 8 from memory, then compare with the table.
2. Which color pairs swap between T568A and T568B?
3. To connect a PC directly to a switch, which cable do you use? What about PC to PC?
4. When the tester shows pins 1, 2, 3, and 6 normal but 4, 5, 7, 8 dark, what link speed is still possible? Explain.
5. **Lab practice:** make one straight-through cable by crimping, test it with a LAN tester, then document the result in your worksheet.

## Verify your result

- [ ] The color order on both ends matches the chosen standard (A-A or B-B for straight-through).
- [ ] The LAN tester shows the correct LED order (1 to 8).
- [ ] The connector is firmly locked (does not come off when gently pulled).
- [ ] The cable works for a PC ↔ switch connection (network link/LED turns on).

If it fails, check the **Examples/Scenarios** and **Common mistakes** sections above, then re-crimp.

## Summary

- Twisted pair uses paired twists to suppress interference; UTP is enough for schools, STP is for high-noise areas.
- Cable categories (Cat 5e, 6, 6A, 8) determine supported bandwidth and network speed.
- T568A and T568B are both valid; they differ only in swapping the orange and green pairs. Consistency at both ends is the key.
- Straight-through for different devices, crossover for similar devices.
- Correct crimping: arrange the order, make sure wires touch the connector contacts, lock fully, then test with a tester.

**You got it if:** you can make 1 straight-through cable that passes the LAN tester.
