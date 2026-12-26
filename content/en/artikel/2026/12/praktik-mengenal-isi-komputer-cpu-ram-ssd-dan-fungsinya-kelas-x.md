---
title: "Hands-On: Getting to Know What's Inside a Computer — CPU, RAM, SSD, and Their Functions"
date: 2026-12-27
publishedAt: "2026-12-27T00:10:00Z"
description: "A practical Grade X guide to understanding CPU, RAM, and SSD: functions, differences, workflow, safe component checks, common mistakes, and exercises."
kelas: "X"
elemen: "SK"
topik: ["sistem-komputer", "perangkat-keras"]
tags: ["informatika-sma", "kelas-x", "cpu", "ram", "ssd", "perangkat-keras", "sistem-komputer"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase E (Computer Systems)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-e/"
    catatan: "official source; Phase E SK covers Input-Process-Output model, operating systems, and computer system understanding; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "Intel - What is a CPU?"
    url: "https://www.intel.com/content/www/us/en/learn/what-is-a-cpu.html"
    catatan: "credible technical source; CPU function explanation; accessed 2026-12-27"
  - nama: "Crucial (Micron) - What is computer memory (RAM)?"
    url: "https://www.crucial.com/articles/about-memory/support-what-does-computer-memory-do"
    catatan: "credible technical source; RAM as working memory; accessed 2026-12-27"
  - nama: "Crucial (Micron) - What is an SSD (Solid State Drive)?"
    url: "https://www.crucial.com/articles/about-ssd/what-is-an-ssd"
    catatan: "credible technical source; SSD as storage media; accessed 2026-12-27"
image: "/images/artikel/praktik-mengenal-isi-komputer-cpu-ram-ssd-dan-fungsinya-kelas-x/cover.svg"
draft: false
lang: en
---

When a computer feels fast, slow, or runs out of space quickly, people usually mention the CPU, RAM, and SSD. These three components are often named together, but their roles are different. If we mix them up, we can misdiagnose problems: a full RAM is mistaken for a broken SSD, or a small SSD is mistaken for low RAM.

This article is a practical guide to what's inside a computer: what CPU, RAM, and SSD do, how they work together, and how to check them safely.

![Illustration of CPU, RAM, and SSD components inside a computer](/images/artikel/praktik-mengenal-isi-komputer-cpu-ram-ssd-dan-fungsinya-kelas-x/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After this lesson, you can:

- Explain the functions of CPU, RAM, and SSD in simple language.
- Distinguish the roles of CPU, RAM, and SSD in a computer workflow.
- Read basic computer component information through the operating system.
- Identify components safely during a lab activity (with supervision).
- Explain common causes of slow performance related to CPU/RAM/SSD.

## 1. Core concepts

A computer works with a simple pattern: **input → process → output**, plus storage. In everyday practice:

- **SSD** stores the operating system, apps, and files.
- **RAM** holds data/apps currently in use so they can be accessed quickly.
- **CPU** processes instructions and calculations.

So when you open an app, the data is not usually "worked on" directly from the SSD alone. Typically it is read from the SSD, loaded into RAM, then processed by the CPU.

![Workflow diagram of SSD, RAM, and CPU when opening an app](/images/artikel/praktik-mengenal-isi-komputer-cpu-ram-ssd-dan-fungsinya-kelas-x/diagram-cpu-ram-ssd.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## 2. CPU: the processing brain

The **CPU (Central Processing Unit)** is the component that runs program instructions. The CPU performs calculations, logic, and controls the flow of commands.

**Main CPU functions:**
- Run instructions from programs/apps.
- Process data (calculate, compare, make logical decisions).
- Coordinate processes so tasks run in the right order.

**Simple example:** when you type and format a document, the CPU processes commands like displaying letters, changing fonts, or saving changes.

**Common terms (brief):**
- **Core**: a processing unit inside the CPU; more cores can help certain workloads.
- **Clock speed (GHz)**: cycle speed (not the only performance factor).

## 3. RAM: temporary working memory

**RAM (Random Access Memory)** is temporary working memory for data and apps that are currently active. RAM helps the CPU access data quickly.

**Main RAM functions:**
- Temporarily store data/apps that are running.
- Support multitasking (many apps/tabs open).
- Act as the CPU's "work desk".

**Important RAM property:** it is **volatile** (temporary). When the computer is turned off, RAM contents are lost. That is why files must be saved to storage media like an SSD.

**Simple example:** opening many browser tabs + chat apps + documents uses more RAM. If RAM is limited, the computer can feel slow.

## 4. SSD: fast storage

An **SSD (Solid State Drive)** is a long-term data storage device. The OS, apps, and your files are stored on the SSD.

**Main SSD functions:**
- Store the OS, apps, and documents.
- Read/write data faster than HDDs in many common uses.
- Make booting and opening apps feel more responsive.

**Important SSD property:** it is **non-volatile** (data remains when power is off).

**Note:** an SSD is not a replacement for RAM. SSD stores data; RAM holds data that is currently active.

## 5. Quick comparison of CPU, RAM, and SSD

| Aspect | CPU | RAM | SSD |
|---|---|---|---|
| Main role | Processes instructions | Temporary working memory | Long-term storage |
| Main content | Not a place for personal files | Data/apps currently active | OS, apps, files |
| Data property | Processes, not long-term storage | **Temporary (volatile)** | **Persistent (non-volatile)** |
| Impact when lacking/problematic | Heavy tasks slow, long renders/compiles | Slow multitasking, easily "struggles" | Slow boot/open files, space fills quickly |
| Simple analogy | Brain/worker | Work desk | Cabinet/archive |

## 6. Real physical examples (real photos)

The photos below show real examples of the components discussed (not illustrations). Shapes may vary by brand/model.

![Intel Core i7-2600K processor top view (desktop CPU example)](/images/artikel/praktik-mengenal-isi-komputer-cpu-ram-ssd-dan-fungsinya-kelas-x/foto-cpu-intel-core-i7-2600k.jpg)

*Photo: Intel Core i7-2600K CPU (top view), a desktop processor example. Source: Eric Gaba (Sting)/Wikimedia Commons, [Intel CPU Core i7 2600K Sandy Bridge top](https://commons.wikimedia.org/wiki/File:Intel_CPU_Core_i7_2600K_Sandy_Bridge_top.jpg), license [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), accessed 2026-12-27.*

![ASRock K7VT4A Pro motherboard, an example desktop mainboard](/images/artikel/praktik-mengenal-isi-komputer-cpu-ram-ssd-dan-fungsinya-kelas-x/foto-motherboard-asrock-k7vt4a-pro.jpg)

*Photo: ASRock K7VT4A Pro motherboard (example mainboard; older model, but shows CPU socket, RAM slots, and expansion slots). Source: Darkone/Wikimedia Commons, [ASRock K7VT4A Pro Mainboard](https://commons.wikimedia.org/wiki/File:ASRock_K7VT4A_Pro_Mainboard.jpg), license [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/), accessed 2026-12-27.*

![Samsung 8GB DDR4 SO-DIMM laptop RAM module, front view showing memory chips](/images/artikel/praktik-mengenal-isi-komputer-cpu-ram-ssd-dan-fungsinya-kelas-x/foto-ram-so-dimm-ddr4.jpg)

*Photo: Samsung 8GB DDR4 SO-DIMM RAM module. Source: D-Kuru/Wikimedia Commons, [DDR 4 RAM SO-DIMM 8GB by Samsung-top front PNr°0838](https://commons.wikimedia.org/wiki/File:DDR_4_RAM_SO-DIMM_8GB_by_Samsung-top_front_PNr%C2%B00838.jpg), license [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), accessed 2026-12-27.*

![2.5-inch SATA SSD by Innovation IT, outer case view](/images/artikel/praktik-mengenal-isi-komputer-cpu-ram-ssd-dan-fungsinya-kelas-x/foto-ssd-sata-2-5.jpg)

*Photo: 2.5" SATA SSD (storage device example). Source: Raimond Spekking/Wikimedia Commons, [Innovation IT SSD 2.5" 1 TB SATA III TLC-7138](https://commons.wikimedia.org/wiki/File:Innovation_IT_SSD_2.5%22_1_TB_SATA_III_TLC-7138.jpg), license [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), accessed 2026-12-27.*

## 7. Real workflow example

**Case: opening a browser and writing an online assignment**

1. You click the browser icon (input).
2. The system reads browser files from the **SSD**.
3. Needed parts are loaded into **RAM**.
4. The **CPU** runs browser instructions.
5. You see the page on screen (output).

If many apps are open at once, RAM can fill up. The computer may still run, but often feels slower because the system has to juggle data more.

## 8. Practical steps to identify components (safely)

### A. Safe practice through the operating system (recommended)

**On Windows (common example):**
1. Press `Ctrl + Shift + Esc` to open **Task Manager**.
2. Open the **Performance** tab.
3. Check **CPU**, **Memory (RAM)**, and **Disk (SSD/HDD)**.
4. Note the processor name, RAM size, and disk type/capacity.

**On Linux (example):**
1. Open system settings (About/System) to see CPU/RAM.
2. Or use terminal (if taught by teacher): `lscpu` (CPU), `free -h` (RAM), `lsblk` (disks).

**What students should record:**
- CPU name
- RAM capacity (e.g. 8 GB)
- Storage type (SSD/HDD) and capacity
- Used vs free capacity

### B. Physical observation in the lab (optional, must be safe)

Do this only with **teacher/lab technician supervision**.

1. **Turn off the computer** and unplug the power cable.
2. Wait a moment; do not touch hot parts.
3. Open the case only if allowed.
4. Identify components visually: fan/CPU cooler (CPU area), RAM modules in memory slots, SSD (2.5" SATA or M.2).
5. **Do not remove** components unless the activity specifically requires it.
6. Close the case again and keep it tidy.

> Safety: avoid touching circuits while powered on, do not force cables/slots, and avoid static electricity (touch a safe metal part of the case before handling components, if taught).

## 9. Common mistakes

- **Thinking RAM is permanent file storage.** Permanent files are on SSD/HDD.
- **Thinking SSD and RAM are the same.** RAM is temporary, SSD is storage.
- **Blaming the CPU when RAM is full.** Heavy multitasking often hits RAM limits.
- **Blaming RAM when storage is almost full.** A very full SSD can also affect comfort/performance.
- **Opening the case while the computer is on.** Risky for safety and hardware.
- **Comparing performance by one number only.** Performance depends on the combination of CPU, RAM, SSD, OS, and apps.

## Learning videos

[Inside your computer - Bettina Bair (TED-Ed)](https://www.youtube.com/watch?v=AkFi90lZmXA)

[Perbedaan SSD dan HDD laptop | Perbedaan RAM dan SSD laptop - Lab Digital FEB Undip](https://www.youtube.com/watch?v=uUm0xxGDG60)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. The first video is in English (animated CPU/memory/storage concepts) and the second is in Indonesian (RAM/SSD/HDD differences); both are supplements, not a replacement for this article.

## Quick exercise

1. Explain the difference between CPU, RAM, and SSD functions in one sentence each.
2. Why does data in RAM disappear when the computer is turned off?
3. When opening many apps at once makes the computer slow, which component should likely be checked first? Why?
4. Put the simple workflow in order when you open an app: CPU, SSD, RAM.
5. Name 2 safe steps when doing a hands-on component identification in the lab.
6. Check the computer/laptop you use (through the OS): write down the CPU name, RAM size, and storage type.

## Summary

- **CPU** processes instructions, **RAM** holds temporary active data, **SSD** stores long-term data.
- Common flow: app/data from **SSD** → loaded into **RAM** → processed by **CPU**.
- RAM is temporary (volatile), while SSD is persistent (non-volatile).
- Component identification can start with OS checks, then physical observation if supervised and safe.
- Understanding each component's role helps diagnose performance issues more accurately.