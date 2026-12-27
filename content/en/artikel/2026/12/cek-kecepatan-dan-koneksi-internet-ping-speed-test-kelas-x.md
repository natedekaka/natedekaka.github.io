---
title: "Check Internet Speed and Connection: Ping, Speed Test, and What They Mean"
date: 2026-12-27
publishedAt: "2026-12-27T21:00:00Z"
description: "A Grade X hands-on tutorial to check internet connection: ping, download, upload, latency basics, then practice speed test and ping and read the results."
kelas: "X"
elemen: "JKI"
topik: ["jaringan", "internet", "literasi-digital"]
tags: ["informatika-sma", "kelas-x", "jaringan", "internet", "ping", "speed-test", "bandwidth", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase E"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-e/"
    catatan: "official source; Phase E (Grade X) includes computer networks and internet; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "Cloudflare Learning Center - What is latency?"
    url: "https://www.cloudflare.com/learning/performance/glossary/what-is-latency/"
    catatan: "credible technical education source; latency/ping explanation; accessed 2026-12-27"
  - nama: "Cloudflare Learning Center - What is bandwidth?"
    url: "https://www.cloudflare.com/learning/performance/glossary/what-is-bandwidth/"
    catatan: "credible technical education source; bandwidth/throughput explanation; accessed 2026-12-27"
  - nama: "Microsoft Learn - ping command"
    url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping"
    catatan: "official documentation; ping command for connectivity test; accessed 2026-12-27"
image: "/images/artikel/cek-kecepatan-dan-koneksi-internet-ping-speed-test-kelas-x/cover.svg"
draft: false
lang: en
---

When internet feels slow, we often just say "the Wi-Fi is bad". But "slow" can mean different things: slow download, stuck upload, or high ping. To avoid guessing, we need to **measure**.

This tutorial explains ping, download, upload, then practices running a speed test and ping and recording the results.

![Speed test illustration: download, upload, and ping](/images/artikel/cek-kecepatan-dan-koneksi-internet-ping-speed-test-kelas-x/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Explain the difference between download, upload, and ping/latency.
- Run a speed test and read the results.
- Run the `ping` command to check connection.
- Record and interpret connection test results.

## Prerequisites

- Device connected to internet (Wi-Fi or cable).
- Can open browser/terminal.

## Tools & materials

- Laptop/phone.
- Browser (for speed test).
- Terminal/Command Prompt (for ping).
- Notes for result table.

## Estimated time & difficulty

- Estimated time: 20–30 minutes.
- Level: beginner (Grade X).

## Basic concepts

| Term | Simple meaning | Unit | Feels noticeable when |
|---|---|---|---|
| **Download** | Speed of data coming into your device | Mbps | streaming, browsing, downloading files |
| **Upload** | Speed of data going out from your device | Mbps | submitting tasks, uploading video, video calls |
| **Ping / latency** | Round-trip time for data to a server | ms (milliseconds) | online games, call/chat responsiveness |
| **Jitter** (brief) | Variation in delay/ping | ms | choppy voice/video calls |
| **Packet loss** (brief) | Data packets lost on the way | % | unstable/disconnecting connection |

**Important note:** test results can change due to test server, distance, Wi-Fi vs cable, number of users, busy hours, or signal quality.

![Diagram of download, upload, and ping meaning](/images/artikel/cek-kecepatan-dan-koneksi-internet-ping-speed-test-kelas-x/diagram-download-upload-ping.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

![Photo of a Wi-Fi router (home network device)](/images/artikel/cek-kecepatan-dan-koneksi-internet-ping-speed-test-kelas-x/foto-router-wifi.jpg)

*Photo: D-Link DIR-600 Wi-Fi router (network device example). Source: Kavelgrisen/Wikimedia Commons, [Router_D-Link_DIR-600.jpg](https://commons.wikimedia.org/wiki/File:Router_D-Link_DIR-600.jpg), license [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), accessed 2026-12-27.*

## Steps

### Step 1 — Prepare test conditions

**Do:**
1. Make sure device is connected to the network you want to test.
2. Close heavy downloads/streaming temporarily.
3. Note connection type: Wi-Fi / LAN cable / phone hotspot.

**Expected result:** Test is fairer and easier to compare.

### Step 2 — Run a speed test

**Do:**
1. Open a speed test service in browser (example: [https://www.speedtest.net](https://www.speedtest.net) or [https://fast.com](https://fast.com)).
2. Click the start button (Go/Start).
3. Wait until finished.
4. Record results: **Download (Mbps)**, **Upload (Mbps)**, **Ping (ms)**.

**Expected result:** You get speed and ping numbers.

### Step 3 — Run ping to a server/domain

**Do (choose one):**

**Windows (Command Prompt):**
```bat
ping dns.google
```

**Linux/macOS (Terminal):**
```bash
ping -c 4 dns.google
```

Observe:
- `time=` (latency per packet, ms)
- `packets transmitted/received` (any loss?)
- summary `min/avg/max`

**Expected result:** You know if connection is responsive and whether there is packet loss.

### Step 4 — Repeat and compare

**Do:**
1. Repeat speed test 1–2 times (or different time).
2. If possible, compare Wi-Fi vs hotspot/cable.
3. Record all results in a table.

Example table:

| Test | Connection | Download (Mbps) | Upload (Mbps) | Ping (ms) | Notes |
|---|---|---:|---:|---:|---|
| 1 | Home Wi-Fi | 35.2 | 10.4 | 18 | daytime |
| 2 | Home Wi-Fi | ... | ... | ... | evening |

**Expected result:** You see that results can vary.

### Step 5 — Interpret the results

**Do:** Use a simple guide (not absolute numbers):

- **Low ping** (e.g., tens of ms): responsive, good for meetings/games.
- **High ping** (hundreds of ms): noticeable delay.
- **High download**: comfortable for streaming/downloads.
- **High upload**: comfortable for sending files/video calls.
- If download is good but calls stutter, check **ping/jitter**.

**Expected result:** You can explain which part is "slow".

![Example speed test display and real ping result](/images/artikel/cek-kecepatan-dan-koneksi-internet-ping-speed-test-kelas-x/screenshot-speedtest-ping.png)

*Image: screenshot of an example speed test display (illustrative numbers) and a real ping result to dns.google (author-created capture, taken 2026-12-27). Real results vary by network/time/server.*

## Verification

- [ ] You ran a speed test successfully.
- [ ] You recorded download, upload, and ping.
- [ ] You ran the `ping` command.
- [ ] You can explain difference between download, upload, and ping.
- [ ] You have a results table.

## Troubleshooting / common mistakes

- **Symptom:** Speed test very low. → **Cause:** weak Wi-Fi/many users/busy hour. → **Fix:** move closer to router, try cable, retest at different time.
- **Symptom:** High ping. → **Cause:** congested network/far server/weak signal. → **Fix:** switch network, reduce load, check connection.
- **Symptom:** Fast speed test but video call stutters. → **Cause:** jitter/packet loss/unstable ping. → **Fix:** run repeated ping, stabilize connection.
- **Symptom:** `ping` fails. → **Cause:** no connection/DNS/firewall. → **Fix:** check connection, try `ping 8.8.8.8` and a domain name.

## Extension challenge

1. Compare Wi-Fi and phone hotspot results (with permission).
2. Test morning vs evening, then summarize differences.
3. Run `ping -c 20` and calculate average.
4. Write a 1-paragraph report: "Is this connection enough for online learning?"

## Learning videos

[Internet Bandwidth (speed) Explained (PowerCert Animated Videos)](https://www.youtube.com/watch?v=DHa9gxRfAmM)

[PING Command - Troubleshooting Networks (PowerCert Animated Videos)](https://www.youtube.com/watch?v=IIicPE38O-s)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English as practice supplements.

## Summary

- **Download** = data in, **upload** = data out, **ping/latency** = round-trip response time.
- Speed test gives a quick picture; ping helps check connection stability.
- Results can vary by network, server, and time.
- Record results multiple times for a fairer conclusion.
