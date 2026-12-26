---
title: "Hands-On: Observing DNS and DHCP in a School Network"
date: 2026-12-27
publishedAt: "2026-12-27T02:00:00Z"
description: "A Grade XI hands-on tutorial to observe DNS and DHCP in a school network: check IP/lease, test name resolution, observation table, troubleshooting, and exercises."
kelas: "XI"
elemen: "JKI"
topik: ["jaringan-komputer", "dns", "dhcp", "jaringan-sekolah"]
tags: ["informatika-sma", "kelas-xi", "jki", "dns", "dhcp", "jaringan-sekolah", "tutorial", "jaringan-komputer"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F (JKI)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F JKI covers computer/internet networks and network troubleshooting; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "Cloudflare Learning Center - What is DNS?"
    url: "https://www.cloudflare.com/learning/dns/what-is-dns/"
    catatan: "credible technical source; DNS/name resolution concept; accessed 2026-12-27"
  - nama: "Cloudflare Learning Center - What is DHCP?"
    url: "https://www.cloudflare.com/learning/network-layer/what-is-a-dhcp-server/"
    catatan: "credible technical source; DHCP, lease, automatic configuration concept; accessed 2026-12-27"
  - nama: "Microsoft Learn - ipconfig command"
    url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig"
    catatan: "official Windows command reference; accessed 2026-12-27"
  - nama: "Microsoft Learn - nslookup command"
    url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup"
    catatan: "official Windows command reference; accessed 2026-12-27"
image: "/images/artikel/praktik-melihat-dns-dan-dhcp-di-jaringan-sekolah-kelas-xi/cover.svg"
draft: false
lang: en
---

When a phone/laptop connects to school Wi-Fi, the internet usually "just works". But two services are quietly doing the job: **DHCP** gives the IP address and network configuration, while **DNS** translates domain names into IP addresses.

This is a **hands-on tutorial** to observe DNS and DHCP evidence directly from a client device (Windows/Linux) in a school/lab network — safely and with permission.

![Illustration of observing DNS and DHCP in a school network](/images/artikel/praktik-melihat-dns-dan-dhcp-di-jaringan-sekolah-kelas-xi/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Explain the different roles of DHCP and DNS with real examples.
- Find IP address, gateway, DNS server, and DHCP info (server/lease) on a client device.
- Test DNS resolution (domain name → IP) using simple commands.
- Record network observations in a table.
- Identify common DHCP/DNS issues and safe initial checks.

## Prerequisites

- Device connected to school/lab network (Wi-Fi/LAN) **with teacher/admin permission**.
- Know how to open Terminal (Linux/macOS) or Command Prompt/PowerShell (Windows).
- Basic understanding that a device needs an IP address on a network.

> Ethics & safety: do this only on networks you have permission to use. Do not alter server configuration, do not scan/attack networks, and do not access other people's data.

## Tools & materials

- Laptop/PC (Windows or Linux).
- School/lab network connection.
- Terminal/command prompt app.
- Observation sheet (table).

## Estimated time & difficulty

- Estimated time: 30–45 minutes.
- Level: beginner–intermediate (Grade XI).

## Quick concept

- **DHCP (Dynamic Host Configuration Protocol)**: a service that automatically gives network configuration to clients, such as IP address, subnet mask, gateway, and DNS server, usually with a lease time.
- **DNS (Domain Name System)**: a service that translates domain names (e.g., `wikipedia.org`) into IP addresses so computers know where to connect.
- They are different: DHCP handles "device address/config", DNS handles "domain name → IP".

![Diagram of DHCP giving configuration and DNS resolving domain names](/images/artikel/praktik-melihat-dns-dan-dhcp-di-jaringan-sekolah-kelas-xi/diagram-observasi-dns-dhcp.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

![Photo of a Netgear 5-port network switch (example physical network device)](/images/artikel/praktik-melihat-dns-dan-dhcp-di-jaringan-sekolah-kelas-xi/foto-switch-jaringan.jpg)

*Photo: Netgear 5-port network switch (example physical network device). Source: Simon A. Eugster (LivingShadow)/Wikimedia Commons, [Netgear Gigabit Switch 5-port](https://commons.wikimedia.org/wiki/File:Netgear_Gigabit_Switch_5-port.jpg), license [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), accessed 2026-12-27.*

## Steps

### Step 1 — Make sure the device is connected

**Do:**
1. Connect laptop/phone to school Wi-Fi/LAN as instructed.
2. Confirm connected status (active Wi-Fi/LAN icon).
3. Open terminal/command prompt.

**Expected result:** The device is connected and ready for checks.

### Step 2 — View IP configuration from the client

**Do (choose by OS):**

Windows (Command Prompt):
```bat
ipconfig /all
```

Linux:
```bash
ip -br addr
ip route
```

**Expected result:** You see interface name (e.g., Wi-Fi/Ethernet), IP address, subnet/prefix, and gateway. Example: `192.168.10.25/24`.

### Step 3 — Find evidence that DHCP is working

**Do:**

Windows: from `ipconfig /all` output, look for:
- `DHCP Enabled` (Yes/No)
- `DHCP Server`
- `Lease Obtained` / `Lease Expires`

Linux (depends on system): try one of these
```bash
nmcli device show | grep -i dhcp
# or view connection status
resolvectl status
```

**Expected result:** You find signs of automatic configuration (DHCP) and/or DHCP server address and lease info (clearly visible on Windows).

### Step 4 — Find the DNS server in use

**Do:**

Windows: look for `DNS Servers` line in `ipconfig /all`.

Linux:
```bash
resolvectl status
# alternative
cat /etc/resolv.conf
```

**Expected result:** You see a DNS server address (could be local router IP like `192.168.10.1` or another local/public DNS).

![Example Linux terminal output showing IP and DNS (author-created)](/images/artikel/praktik-melihat-dns-dan-dhcp-di-jaringan-sekolah-kelas-xi/screenshot-terminal-dns-dhcp.png)

*Image: example terminal output (author-created, from sanitized real command output) showing IP/DNS information; your device output may differ.*

### Step 5 — Test DNS resolution (domain name → IP)

**Do:**

Windows:
```bat
nslookup wikipedia.org
```

Linux:
```bash
resolvectl query wikipedia.org
# alternative if available
# dig wikipedia.org
```

**Expected result:** The domain name is resolved to an IP address. This is evidence DNS is working.

### Step 6 — Record observations in a table

**Do:** Fill the observation table (example below) with data from your device.

| Item | Value (example) | Notes |
|---|---|---|
| Interface | wlp1s0 / Wi-Fi | Active interface |
| IP Address | 192.168.10.25 | From DHCP/manual? |
| Gateway | 192.168.10.1 | Network exit point |
| DNS Server | 192.168.10.1 | Name resolver server |
| DHCP Server | 192.168.10.1 | Config source (if shown) |
| Lease | (example) 1 day | IP validity period (if shown) |
| nslookup/query result | wikipedia.org → 103.102.166.224 | DNS resolved successfully |

**Expected result:** You have real observation notes you can explain.

## Verification

- [ ] You can show the device IP address.
- [ ] You can show gateway and DNS server.
- [ ] You found DHCP evidence (server/lease/automatic indication).
- [ ] You successfully tested DNS resolution (domain name → IP).
- [ ] Observation table is filled.

If all checks are met, the practice is successful.

## Troubleshooting / common mistakes

- **Symptom:** IP `169.254.x.x` (Windows/APIPA) or no IP. → **Cause:** failed to get DHCP lease. → **Fix:** check Wi-Fi/LAN connection, ask teacher/admin to check DHCP/AP, reconnect.
- **Symptom:** Wi-Fi connected but websites don't open, domain ping fails. → **Cause:** DNS issue. → **Fix:** check DNS server (`ipconfig /all`/`resolvectl status`), test `nslookup`; report to admin.
- **Symptom:** `nslookup`/command not found. → **Cause:** tools differ by OS. → **Fix:** use alternatives (`resolvectl query`, `getent hosts`, or simple domain ping check).
- **Symptom:** Output differs from example. → **Cause:** every network/OS differs. → **Fix:** focus on same fields (IP, gateway, DNS, DHCP).
- **Symptom:** Cannot see lease/DHCP server. → **Cause:** permission/OS/tool differences. → **Fix:** record what's visible; use `ipconfig /all` on Windows for full details.

## Extension challenge

1. Compare observations on school network vs phone hotspot. What changed (IP, gateway, DNS)?
2. Try `nslookup` for 2 different domains and record results.
3. What happens when DNS is wrong? (Explain conceptually; do not alter school network config without permission.)
4. Connect your findings to the DNS/DHCP/NAT concept material.

## Learning videos

[DHCP Explained - Dynamic Host Configuration Protocol (PowerCert Animated Videos)](https://www.youtube.com/watch?v=e6-TaH5bkjo)

[How a DNS Server (Domain Name System) works. (PowerCert Animated Videos)](https://www.youtube.com/watch?v=mpQZVYPuDGU)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English (visual/animated, credible) as concept supplements; not a replacement for hands-on observation in a local network.

## Summary

- **DHCP** gives automatic network config (IP, gateway, DNS, lease); **DNS** translates domain names to IPs.
- You can prove DHCP/DNS operation via client commands like `ipconfig /all`, `ip addr`, `resolvectl status`, `nslookup`.
- An observation table helps you understand network condition objectively.
- When network fails, stepwise checks (connection → IP/DHCP → DNS) are safer and more effective.
