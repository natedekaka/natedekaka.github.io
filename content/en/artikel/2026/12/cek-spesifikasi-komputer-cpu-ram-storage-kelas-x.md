---
title: "Check Your Computer Specs: CPU, RAM, and Storage Installed"
date: 2026-12-27
publishedAt: "2026-12-27T20:00:00Z"
description: "A Grade X hands-on tutorial to check computer specs: CPU, RAM, storage basics, then practice using Settings/Task Manager and record your device specs."
kelas: "X"
elemen: "TIK"
topik: ["sistem-komputer", "hardware", "literasi-digital"]
tags: ["informatika-sma", "kelas-x", "cpu", "ram", "storage", "spesifikasi-komputer", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase E"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-e/"
    catatan: "official source; Phase E (Grade X) includes computer systems/ICT understanding; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "Microsoft Support - Find information about your Windows device"
    url: "https://support.microsoft.com/en-us/windows/find-information-about-your-windows-device-a66d52c8-3323-44fd-8f34-a9497bb935e1"
    catatan: "official Microsoft guide; how to view Windows device specifications; accessed 2026-12-27"
  - nama: "GCFGlobal - Inside a Computer"
    url: "https://edu.gcfglobal.org/en/computerbasics/inside-a-computer/1/"
    catatan: "credible education source; intro to computer components (CPU, RAM, storage); accessed 2026-12-27"
image: "/images/artikel/cek-spesifikasi-komputer-cpu-ram-storage-kelas-x/cover.svg"
draft: false
lang: en
---

Before installing a heavy app or complaining "my laptop is slow", there's a basic step often missed: **check your computer specs first**.

This tutorial explains CPU, RAM, and storage basics, then practices checking specs via Settings/Task Manager and recording them.

![Illustration of CPU, RAM, and storage](/images/artikel/cek-spesifikasi-komputer-cpu-ram-storage-kelas-x/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Explain basic functions of CPU, RAM, and storage.
- Check computer specs through Settings and Task Manager.
- Record device specs correctly.
- Read spec numbers (GB, GHz, cores).

## Prerequisites

- Have a laptop/PC (Windows recommended for main steps).
- Can open Settings menu.

## Tools & materials

- Laptop/PC.
- Built-in apps: **Settings** and **Task Manager** (Windows).
- Notes (Notepad/Word/paper).

## Estimated time & difficulty

- Estimated time: 15–25 minutes.
- Level: beginner (Grade X).

## Basic theory

**Computer specifications** are information about device components and capabilities.

| Component | Simple function | Common units | Example |
|---|---|---|---|
| **CPU (processor)** | "Brain" that processes instructions/calculations | GHz, cores/threads | AMD Ryzen 3, 4 CPUs (2 cores/4 threads) |
| **RAM (memory)** | Temporary working memory while apps run | GB | 8 GB, 16 GB |
| **Storage** | Long-term place for files & system | GB/TB | SSD 512 GB, HDD 1 TB |
| **GPU (graphics)** | Handles display/graphics (brief) | - | Intel/AMD/NVIDIA |

**Why it matters?**
- Know whether an app/game can run.
- Understand slowdown causes (low RAM, full storage, heavy CPU load).
- Basis for upgrade or buying decisions.

![CPU, RAM, and storage roles diagram](/images/artikel/cek-spesifikasi-komputer-cpu-ram-storage-kelas-x/diagram-cpu-ram-storage.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

![Photo of a laptop hard drive (real storage device example)](/images/artikel/cek-spesifikasi-komputer-cpu-ram-storage-kelas-x/foto-laptop-hard-drive.jpg)

*Photo: laptop hard drive (real storage device example). Source: Evan-Amos/Wikimedia Commons, [Laptop-hard-drive-exposed](https://commons.wikimedia.org/wiki/File:Laptop-hard-drive-exposed.jpg), license [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), accessed 2026-12-27.*

## Steps

### Step 1 — Check via Settings (Windows)

**Do:**
1. Open **Start** → **Settings**.
2. Go to **System** → **About**.
3. Note key info:
   - *Device specifications*: Processor, Installed RAM, System type.
   - *Windows specifications*: edition/version (optional).

**Expected result:** You can see installed CPU and RAM.

### Step 2 — Check via Task Manager

**Do:**
1. Press **Ctrl + Shift + Esc** to open **Task Manager**.
2. Click **Performance** tab (graph icon).
3. Click **CPU**: see CPU name, base speed (GHz), cores/logical processors.
4. Click **Memory**: see total RAM, used, and available.
5. Click **Disk**: see disk type/capacity (SSD/HDD).

**Expected result:** You see real-time component details and usage.

### Step 3 — Check storage

**Do:**
1. Open **File Explorer** → **This PC**.
2. Check drives (e.g., `C:`) for total and free space.
3. Or open **Settings > System > Storage** for usage details.

**Expected result:** You know storage capacity and free space.

### Step 4 — (Optional) Check via command/terminal

**Windows (PowerShell/Command Prompt):**
```powershell
systeminfo
```

**Linux (example):**
```bash
lscpu
free -h
lsblk -d -o NAME,MODEL,SIZE,TYPE,ROTA
```

**Expected result:** You can view specs through text/commands.

![Example screenshot of checking specs](/images/artikel/cek-spesifikasi-komputer-cpu-ram-storage-kelas-x/screenshot-cek-spesifikasi.png)

*Image: screenshot of a specs check example (author-created capture, taken 2026-12-27, Linux/terminal example device). Display and values vary by device.*

### Step 5 — Record your specs

**Do:** Fill a table like this:

| Component | My device specs |
|---|---|
| CPU | (example: AMD Ryzen 3 3250U, 2 cores / 4 threads) |
| RAM | (example: 8 GB) |
| Storage | (example: 512 GB NVMe SSD) |
| Operating system | (example: Windows 11 / Linux) |

**Expected result:** You have your own spec notes.

## Verification

- [ ] You can name your CPU.
- [ ] You know total RAM (GB).
- [ ] You know storage capacity and free space.
- [ ] You can distinguish CPU, RAM, and storage.
- [ ] You recorded specs in a table.

## Troubleshooting / common mistakes

- **Symptom:** Confused by "used" vs "total" RAM. → **Cause:** looking at usage numbers. → **Fix:** look for "Installed RAM"/"Total".
- **Symptom:** Storage looks too small. → **Cause:** only checking C: drive. → **Fix:** check all drives/disks in Task Manager/Storage.
- **Symptom:** Numbers differ (GB vs GiB). → **Cause:** different unit conversion. → **Fix:** small difference is normal; focus on main value.
- **Symptom:** Not sure if it's fast/slow. → **Cause:** no comparison. → **Fix:** compare with app requirements.

## Extension challenge

1. Compare your laptop specs with a friend (no personal data).
2. Check which app uses most RAM in Task Manager.
3. Find minimum requirements for 1 app (e.g., browser/editor) and compare with your specs.
4. Note when RAM upgrade or SSD switch would help.

## Learning videos

[EASY! How to Check PC Specs on Windows 11 (CPU, GPU, RAM) (Lifey Guy)](https://www.youtube.com/watch?v=QmLl5lVRUWs)

[How to Check your PC Specs [EASY] (How Do I David)](https://www.youtube.com/watch?v=Dq5--ynekbk)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English as practice supplements.

## Summary

- **CPU** processes, **RAM** is temporary working space, **Storage** keeps long-term data.
- On Windows, specs can be checked via **Settings > About** and **Task Manager > Performance**.
- Recording specs helps understand performance and app needs.
- Don't look at one number only: understand CPU, RAM, and storage together.
