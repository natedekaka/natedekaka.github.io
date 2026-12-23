---
title: "Advanced Computer Networks: IP Addresses, Simple Subnetting, and Troubleshooting"
date: 2026-12-23
publishedAt: "2026-12-23T16:32:41Z"
description: "A networking practice sequel: understand IPv4, subnet masks/CIDR, calculate a /26 subnet, and troubleshoot lab connections with ipconfig, ping, traceroute, and nslookup."
kelas: "XI"
elemen: "JKI"
topik: ["jaringan-komputer", "ip-address", "subnetting", "troubleshooting"]
tags: ["informatika-sma", "kelas-xi", "jaringan-komputer", "subnetting"]
sumber:
  - nama: "Cloudflare - What is the Internet Protocol?"
    url: "https://www.cloudflare.com/learning/network-layer/internet-protocol/"
    catatan: "IP and packet explainer; accessed 2026-12-23"
  - nama: "Cloudflare - What is a subnet?"
    url: "https://www.cloudflare.com/learning/network-layer/what-is-a-subnet/"
    catatan: "subnet and subnet mask explainer; accessed 2026-12-23"
  - nama: "IETF - RFC 1918: Address Allocation for Private Internets"
    url: "https://datatracker.ietf.org/doc/html/rfc1918"
    catatan: "private address standard; accessed 2026-12-23"
  - nama: "Microsoft Learn - ipconfig"
    url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig"
    catatan: "Windows command reference; accessed 2026-12-23"
image: "/images/artikel/jaringan-komputer-lanjutan-ip-subnetting-troubleshooting/cover.svg"
draft: false
lang: en
---

The cable is straight, the tester lights up, and the switch port LED blinks. But your laptop still cannot open the internet, or cannot ping the laptop at the next desk.

When that happens, the problem has usually moved to the next layer: **IP address, subnet mask, gateway, DNS, or device configuration**. This article continues the UTP cabling practice with what a lab needs most: understanding IPv4, calculating a simple subnet, and tracing connection problems in order instead of guessing.

![Illustration: a lab topology with a router, switch, and two IP-labeled laptops next to a terminal running ipconfig, ping, and nslookup](/images/artikel/jaringan-komputer-lanjutan-ip-subnetting-troubleshooting/cover.svg)

## Learning goals

After this practice, you should be able to:

- Explain the roles of IP address, subnet mask, gateway, and DNS.
- Distinguish private, public, and loopback addresses.
- Read CIDR notation such as `/24` and `/26`.
- Calculate the network address, broadcast, and number of usable hosts.
- Use basic troubleshooting commands on Windows and Linux.
- Diagnose five common lab symptoms.
- Distinguish physical, IP, gateway, DNS, and application problems.
- Document checks with evidence, not guesses.

## Core concepts

### 1. IP address: a device's address on the network

Every device connected to a network needs an IP address. Data packets carry sender and receiver addresses, like an envelope with destination and return addresses.

The analogy:

- **IP address** = house address.
- **Subnet mask** = neighborhood boundary.
- **Gateway** = the post office that forwards mail outside the neighborhood.
- **DNS** = the phone book that translates site names into IP addresses.

Computers use binary underneath, even though we write addresses as dotted decimals like `192.168.1.10`.

### 2. Anatomy of IPv4

IPv4 is 32 bits long, written as four decimal octets:

```text
192       .168       .1         .10
11000000  .10101000   .00000001  .00001010
8 bits    8 bits      8 bits     8 bits
```

| Term | Meaning | Example |
|---|---|---|
| **Private address** | Used in local networks, not routed on the public internet | `192.168.1.10` |
| **Public address** | Globally unique | `203.0.113.10` |
| **Loopback** | Points to the device itself | `127.0.0.1` |
| **Gateway** | Router for leaving the local network | `192.168.1.1` |
| **Broadcast** | Address for every device in the subnet | `192.168.1.255` on /24 |

Private ranges are defined in RFC 1918:

- `10.0.0.0` – `10.255.255.255` (10/8)
- `172.16.0.0` – `172.31.255.255` (172.16/12)
- `192.168.0.0` – `192.168.255.255` (192.168/16)

`169.254.x.x` is special: it is a link-local (APIPA) address that often appears when a device fails to get an IP from DHCP.

![IPv4 anatomy diagram: four octets, 32 bits, network and host split, plus examples of private, public, and loopback addresses](/images/artikel/jaringan-komputer-lanjutan-ip-subnetting-troubleshooting/anatomi-ip.svg)

### 3. Subnet mask and CIDR

The subnet mask separates the **network** and **host** parts:

```text
IP      : 192.168.1.10     → 11000000.10101000.00000001.00001010
Mask /24: 255.255.255.0    → 11111111.11111111.11111111.00000000
Network : 192.168.1.0
Host    : 10
```

- `1` bits in the mask = network part.
- `0` bits = host part.

CIDR notation: `/24` means the first 24 bits are network. `/26` means 26 bits.

| CIDR | Subnet mask | Block per subnet | Usable hosts |
|---|---|---|---|
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |

Usable hosts formula: **2^h − 2**, where `h` is the number of host bits. Subtract 2 for the network and broadcast addresses.

Why bother with subnetting? Because a device can only communicate directly with devices in the same subnet. Anything outside must go through the gateway.

### 4. Calculating a simple subnet: the /26 example

Address: `192.168.10.70/26`.

Steps:

1. /26 mask = `255.255.255.192`.
2. Block size = 256 − 192 = **64**.
3. Subnets start at multiples of 64: `.0`, `.64`, `.128`, `.192`.
4. `.70` is in the subnet starting `.64`.
5. Network address: `192.168.10.64`.
6. Broadcast: `192.168.10.127` (one before the next subnet).
7. Usable hosts: `.65` to `.126` = **62 addresses**.

So:

```text
Network  : 192.168.10.64
Broadcast: 192.168.10.127
Usable   : 192.168.10.65 – 192.168.10.126
```

If your friend uses `192.168.10.70/24` and you use `192.168.10.70/26`, ping may sometimes work, but your idea of "one network" differs. That is a common source of lab confusion.

![Bar diagram of 192.168.10.0/24 split into four 64-address /26 subnets, marking network, broadcast, and usable host ranges](/images/artikel/jaringan-komputer-lanjutan-ip-subnetting-troubleshooting/subnetting-visual.svg)

### 5. The settings that determine connectivity

| Setting | Function | Symptom if wrong |
|---|---|---|
| **IP address** | Device address | Cannot communicate |
| **Subnet mask** | Local network boundary | Can ping some devices but not others |
| **Default gateway** | Leaves the local network | Can ping a friend, no internet |
| **DNS server** | Translates domain names | Internet "down" while IP works |
| **DHCP** | Assigns settings automatically | An address starting 169.254.x.x |

DHCP assigns IP addresses automatically. Gateway and DNS often live on the same device (the router), but their roles differ.

### 6. Layered troubleshooting

Check from the bottom up. Do not start by replacing the cable if the problem is DNS.

1. **Physical**: cable connected, right port, link LED on, Wi-Fi enabled.
2. **Link**: is the device detected? Check `ip link` or adapter status.
3. **IP**: `ipconfig` / `ip addr`. Is there a valid address (not 169.254)?
4. **Subnet**: do IP and mask match the target network?
5. **Gateway**: can you ping the gateway?
6. **Internet**: can you ping `8.8.8.8`?
7. **DNS**: does `nslookup example.com` or `ping example.com` work?
8. **Application**: browser, proxy, captive portal, login.

![Layered troubleshooting flow diagram: physical, link, IP, gateway, DNS, then application, with yes/no questions at each step](/images/artikel/jaringan-komputer-lanjutan-ip-subnetting-troubleshooting/alur-troubleshooting.svg)

### 7. Basic commands

| Task | Windows | Linux | macOS |
|---|---|---|---|
| Show IP | `ipconfig` | `ip addr` | `ifconfig` |
| Full details | `ipconfig /all` | `ip -c addr` | `ifconfig` |
| Show routes/gateway | `route print` | `ip route` | `netstat -rn` |
| Test connectivity | `ping 192.168.1.1` | `ping -c 4 192.168.1.1` | `ping -c 4 192.168.1.1` |
| Trace path | `tracert example.com` | `traceroute example.com` | `traceroute example.com` |
| Test DNS | `nslookup example.com` | `dig example.com` | `dig example.com` |
| Flush DNS cache | `ipconfig /flushdns` | (depends on distro) | `sudo dscacheutil -flushcache` |

Start with the cheapest check: `ping` the gateway. If the gateway replies, your problem is not the cable.

### 8. Symptom → likely cause → action

| Symptom | Likely cause | First action |
|---|---|---|
| "Media disconnected" | Cable/port/Wi-Fi down | Swap cable/port, enable Wi-Fi |
| IP `169.254.x.x` | DHCP failed | Check router/DHCP, renew IP |
| Gateway ping fails | Wrong subnet/gateway, cable, port | Check IP, mask, gateway, link |
| `8.8.8.8` works, domain fails | DNS | Check DNS server, `nslookup`, flush cache |
| Friend reachable, gateway not | Wrong mask or gateway | Calculate the subnet together |
| IP conflict warning | Two devices on the same IP | Change one address, record who uses what |
| Slow/intermittent internet | Cable, port, Wi-Fi, load | Test another cable, signal, one device |
| Browser asks for login | Captive portal/proxy | Complete the login, check school proxy |

### 9. Ethics and safety in the lab

- Do not change router/switch configuration without the teacher's permission.
- Do not scan or attempt to access other people's devices.
- Do not factory reset shared equipment.
- Record every change: what, when, who.
- Restore equipment to its original settings after practice.
- Do not paste passwords or personal data into lab notes.

## Practice: five lab scenarios

For each scenario, write: symptom, command, finding, fix, proof of success.

### Scenario A: cable connected, no connection

1. Check the link LED on the switch port and laptop.
2. Swap in a known-good cable.
3. Try another switch port.
4. Run `ip link` (Linux) or check the adapter (Windows).
5. If the link stays down: cable, port, or adapter. If it comes up: move on to IP.

### Scenario B: address 169.254.x.x

1. Run `ipconfig /all`.
2. Check whether DHCP is enabled.
3. Check the cable to the router/access point and whether the DHCP server is on.
4. On Windows: `ipconfig /release`, then `ipconfig /renew`.
5. If the lab uses static IPs, enter the address the teacher assigned.

### Scenario C: IP works, site names fail

1. `ping 8.8.8.8` → works?
2. `ping example.com` → fails?
3. `nslookup example.com` → does the DNS server answer?
4. Check DNS settings (e.g., `1.1.1.1` or the school DNS).
5. `ipconfig /flushdns`, try again.

### Scenario D: two laptops cannot ping each other

Laptop 1: `192.168.10.10/24`. Laptop 2: `192.168.10.70/26`.

1. Calculate each subnet.
2. Laptop 1 is in `192.168.10.0/24`; laptop 2 is in `192.168.10.64/26`.
3. Laptop 1 treats laptop 2 as local; laptop 2 treats laptop 1 as outside its subnet and sends replies via the gateway.
4. Fix one mask so both are in the same subnet, or connect through the correct gateway.

### Scenario E: IP conflict

1. Record the conflicting address.
2. Find the two devices using it: duplicate static IPs, or a manual IP inside the DHCP range.
3. Change one address.
4. Document the new address.

## Subnetting exercises

Work without a subnet calculator. Write the network, broadcast, and host range.

1. `192.168.1.10/24`
2. `192.168.10.70/26`
3. `10.0.0.5/25`
4. `172.16.5.130/26`
5. Which of these is usable in `192.168.10.64/26`?
   - a. `192.168.10.60`
   - b. `192.168.10.64`
   - c. `192.168.10.100`
   - d. `192.168.10.127`
   - e. `192.168.10.130`

<details>
<summary>Answer key</summary>

1. `/24`: network `192.168.1.0`, broadcast `192.168.1.255`, hosts `192.168.1.1–254`.
2. `/26`: block 64 → subnet `.64`; network `192.168.10.64`, broadcast `192.168.10.127`, hosts `.65–126`.
3. `/25`: block 128 → subnet `.0`; network `10.0.0.0`, broadcast `10.0.0.127`, hosts `10.0.0.1–126`.
4. `/26`: block 64 → subnet `.128`; network `172.16.5.128`, broadcast `172.16.5.191`, hosts `.129–190`.
5. **c. `192.168.10.100`** (usable range `.65–126`). `.60` is in the previous subnet, `.64` is network, `.127` is broadcast, `.130` is the next subnet.

</details>

[Download the subnetting worksheet (Markdown)](/files/jaringan-lanjutan/lembar-kerja-subnetting-en.md)

## Common misconceptions

| Misconception | Reality |
|---|---|
| "IP addresses must be 192.168.x.x" | That is only one private range; 10/8 and 172.16/12 exist too |
| "Every device has the same subnet mask" | It depends on the network; different masks split "one network" |
| "Ping 8.8.8.8 means the internet is fine" | DNS can still fail |
| "169.254.x.x is normal" | It is a sign that DHCP failed |
| "Gateway and DNS are always the same" | They may be one device, but their functions differ |
| "IP conflicts are impossible" | They happen often with static IPs or overlapping DHCP ranges |
| "Ping failing means the cable is broken" | It could be subnet, gateway, firewall, or DNS |

## Learning videos

[Subnet Mask - Explained](https://www.youtube.com/watch?v=s_Ntt6eTn94)

*Video: PowerCert Animated Videos via YouTube, 17:54. Accessed 2026-12-23.*

[PING and TRACERT (traceroute) networking commands](https://www.youtube.com/watch?v=vJV-GBZ6PeM)

*Video: PowerCert Animated Videos via YouTube, 4:39. Accessed 2026-12-23.*

## Summary

- An IP address identifies a device; the subnet mask defines the local network boundary.
- The gateway forwards outside the subnet; DNS translates domain names.
- /26 means 64 addresses per subnet, 62 usable.
- Troubleshooting order: physical → link → IP → gateway → internet → DNS → application.
- `ping` the gateway, `ping 8.8.8.8`, and `nslookup` quickly separate the layers.
- APIPA (169.254) almost always means DHCP failed.
- Document findings and changes; do not guess.

## References

- Cloudflare. *What is the Internet Protocol?* https://www.cloudflare.com/learning/network-layer/internet-protocol/ (accessed 2026-12-23).
- Cloudflare. *What is a subnet?* https://www.cloudflare.com/learning/network-layer/what-is-a-subnet/ (accessed 2026-12-23).
- IETF. *RFC 1918: Address Allocation for Private Internets*. https://datatracker.ietf.org/doc/html/rfc1918 (accessed 2026-12-23).
- Microsoft Learn. *ipconfig*. https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig (accessed 2026-12-23).
