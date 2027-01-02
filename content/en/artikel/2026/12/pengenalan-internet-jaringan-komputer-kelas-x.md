---
title: "Introduction to the Internet and Computer Networks for Grade 10"
date: 2026-12-21
publishedAt: "2026-12-21T18:45:31Z"
description: "An introduction to the basics of the internet and computer networks for Grade 10 students, with concepts, devices, and practical examples."
kelas: "X"
elemen: "TIK"
topik: ["internet", "jaringan-dasar"]
tags: ["informatika-sma", "kelas-x", "internet", "jaringan-dasar"]
sumber:
  - nama: "Kurikulum Informatika SMA - Kelas X (Kemendikdasmen)"
    url: "https://kurikulum.kemdikdasmen.go.id/informatika-x"
    catatan: "official; verify year/basic competencies"
  - nama: "Materi Pembelajaran Jaringan Komputer - BK-BK"
    url: "https://bsm.kemdikbud.go.id/jaringan-dasar"
    catatan: "accessed 2026-12-21; supporting material"
  - nama: "RFC 791 - Specification of Internet Protocol (IP)"
    url: "https://www.rfc-editor.org/rfc/rfc791"
    catatan: "official IP protocol source"
  - nama: "RFC 793 - Transmission Control Protocol (TCP)"
    url: "https://www.rfc-editor.org/rfc/rfc793"
    catatan: "official TCP protocol source"
image: "/images/artikel/pengenalan-internet-jaringan-komputer-kelas-x/cover.svg"
draft: false
lang: en
---

## Learning objectives

Students are able to:

1. **Explain in simple terms what the internet and computer networks are**, the difference between the two, and give examples of internet applications from everyday life.
2. **Distinguish network types** (LAN, WAN, MAN) by coverage area and devices used, and give a case example for each.
3. **Identify basic network devices** (modem, router, switch, access point) and explain in detail how each one connects a network.
4. **Explain the role of IP addresses** and communication protocols (TCP/IP), the difference between IPv4 and IPv6, and interpret decimal and hexadecimal notation.
5. **Analyze a simple internet connection** from the user's device to the destination server, and explain the role of each network device along the data packet's journey.

---

## Core concepts

![Photo of network switches with Ethernet cables mounted in a server rack](/images/artikel/pengenalan-internet-jaringan/network-switches-rack.jpg)

*Photo: Network switches with connection LED indicators in a server rack. Source: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Network_switches_arranged_in_a_server_rack_with_visible_LED_lights_indicating_connection_status_and_power_levels.jpg), by [Shixart1985](https://commons.wikimedia.org/wiki/User:Shixart1985), license [CC BY 2.0](https://creativecommons.org/licenses/by/2.0). Accessed 2026-12-29. Resized from the original (1280px).*

### 1. What is the Internet?

**The internet** (Interconnected Networks) is a global network that connects millions of independent computer networks around the world into one integrated system. The concept was formulated in the 1960s by DARPA (Defense Advanced Research Projects Agency) in the US as a research project to build a network that could survive failures.

**Main components of the internet:**
- **Protocol suite (TCP/IP)**: The set of standard protocols that lets devices from different vendors communicate. It consists of:
  - **TCP (Transmission Control Protocol)**: Handles reliable data delivery by making sure packets arrive complete at the destination, reordering them if needed, and retransmitting lost data.
  - **IP (Internet Protocol)**: Handles addressing and routing (choosing the path) of data packets from source to destination based on IP addresses.

- **DNS (Domain Name System)**: The internet's "phone book" that turns domain names (like `google.com`) into numeric IP addresses (like `142.250.190.46`). Without DNS, users would have to memorize numbers for every website.

- **ISP (Internet Service Provider)**: A company that provides internet access to households or businesses (such as Telkomsel, Indosat, XLink, First Media, etc.).

- **NAP (Network Access Point)**: The meeting point where large networks interconnect and exchange data packets at the backbone level.

**The difference between the internet and the WWW:**
Many people use the terms "internet" and "world wide web" (WWW) interchangeably, but they are different:
- **Internet** = the network infrastructure (like a highway)
- **WWW** = a service on top of the internet that serves web pages using the HTTP/HTML protocols (like the trains running on that highway)

**Internet applications we use every day:**
- **Communication**: Email, WhatsApp, Signal, Zoom, Teams
- **Information**: news websites, Wikipedia, Google Search
- **Entertainment**: streaming (Netflix, YouTube, Spotify), online gaming
- **E-commerce**: Shopee, Tokopedia, Lazada, Amazon
- **Social media**: Facebook, Instagram, Twitter/X, TikTok

### 2. What is a Computer Network?

A **computer network** is a set of two or more computer devices (hardware) connected through a transmission medium (cable or wireless) in order to share resources and exchange information.

**By network scale:**

| Scale | Devices involved | Coverage | Example |
|---|---|---|---|
| **PAN (Personal Area Network)** | 1-10 devices | Around a person's body (centimeters) | Bluetooth headset, smartwatch, wireless keyboard to a laptop |
| **LAN (Local Area Network)** | 2-100+ devices | A single building (home, school, floor) | School computer lab network, home network |
| **WAN (Wide Area Network)** | Thousands to millions | City, country, truly global | The internet, inter-branch bank networks, office networks |
| **MAN (Metropolitan Area Network)** | Tens to hundreds | A whole city/metropolitan area | City-wide network, a company's campus connection network in a city |

**By transmission medium:**
- **Wired (guided transmission media)**: copper cable (UTP/STP), fiber optics, coaxial
- **Wireless (unguided transmission media)**: Wi-Fi, Bluetooth, satellite signals, cellular (4G/5G)

### 3. Network Types by Coverage Area (continued)

Going deeper, networks can also be grouped by **topology** (the physical arrangement of devices):

**Network topologies:**
- **Ring topology**: Devices are arranged in a closed ring. Advantage: data can travel both directions. Disadvantage: one broken device can break the whole ring.
- **Star topology**: Every device connects to a central switch. Advantage: a broken device does not affect the others. Disadvantage: the switch is a single point of failure.
- **Bus topology**: Packets travel along a shared backbone cable. Advantage: simple for a small number of devices. Disadvantage: signal collisions when many devices send at once.
- **Mesh topology**: Every device can communicate with neighboring devices. Advantage: very robust, no single point of failure. Used in large wireless networks (e.g., smart-home wireless systems, large campus networks).

### 4. Basic Network Devices and Their Functions (continued)

Each network device has a specific role in the flow of data. Let's look at them in more detail:

**1. Modem (Modulator-Demodulator)**
- **Main function**: The bridge between the local network (home/company) and the ISP network.
- **How it works**:
  - Digital signals from the computer (0s and 1s) are converted into analog signals that can travel over telephone/coaxial cable (modulation).
  - Analog signals from the ISP are converted back into digital signals the computer can read (demodulation).
- **Modem types**:
  - **DSL modem**: Uses a fixed telephone line (landline).
  - **Cable modem**: Uses TV coaxial cable.
  - **Fiber modem (ONT)**: Uses fiber optics for very high speeds (gigabit+).
  - **4G/5G modem**: Uses the cellular network instead of a cable.

**2. Router**
- **Main function**: Chooses the best path for data and connects different networks to each other.
- **Advanced features**:
  - **NAT (Network Address Translation)**: Translates private local IP addresses into the single public IP address when connecting to the internet, and back again. This is why every device at home can share one public IP.
  - **DHCP (Dynamic Host Configuration Protocol)**: Automatically assigns IP addresses to devices that connect to the router.
  - **Firewall**: Blocks or allows traffic based on security rules.
  - **Wireless router**: Includes a built-in access point to run Wi-Fi.

**3. Switch (layer 2 switch)**
- **Main function**: Connects many devices in one LAN and forwards data only to the specific destination device (instead of sending it to everyone like the old hub).
- **How it works**: The switch "learns" the MAC address of every connected device. When data arrives, the switch checks the destination MAC address and sends the data only to the right port.
- **Why it beats a hub**: A hub broadcasts data to EVERY device, causing collisions and lower speed. A switch is smarter.

**4. Access Point (AP)**
- **Main function**: Turns the wired Ethernet signal into a wireless (Wi-Fi) signal so mobile devices (phones, laptops) can join the network.
- **Difference from a router with Wi-Fi**:
  - **Wireless router**: Usually for small homes, enough for 10-20 devices.
  - **Access Point**: Used for larger networks (large houses, multi-floor buildings, campuses) because it has stronger signal and can be *meshed* (linked together) to extend Wi-Fi coverage.

![Diagram: functions of modem, router, switch, and access point on four cards with examples of where each is used](/images/artikel/pengenalan-internet-jaringan-komputer-kelas-x/perangkat-jaringan.svg)

### 5. IP Addresses (Internet Protocol Address) (continued)

An **IP address** is a unique numeric identifier for every device connected to a network that uses the Internet Protocol.

**IPv4 (Internet Protocol version 4):**
- **Format**: 32 bits, written in dotted decimal notation.
- **Example**: `192.168.1.1` or `172.16.254.1`
- **Structure**: 4 decimal numbers, each 0-255 (8 bits per octet).
- **Total addresses**: 2^32 = about 4.3 billion (no longer enough for all the IoT devices in use today).
- **IPv4 address types**:
  - **Public IP**: The address visible from the internet, assigned by the ISP.
  - **Private IP**: An address inside the local network (home/school), not visible from the internet. Common ranges:
    - `10.0.0.0` - `10.255.255.255` (class A, large)
    - `172.16.0.0` - `172.31.255.255` (class B, medium)
    - `192.168.0.0` - `192.168.255.255` (class C, small, most common at home)

**IPv6 (Internet Protocol version 6):**
- **Format**: 128 bits, written in hexadecimal separated by colons (example: `2001:0db8:85a3:0000:0000:8a2e:0370:7334`).
- **Why it was created**: IPv4 addresses ran out while the number of connected devices keeps growing (IoT, phones, laptops, smart devices).
- **Total addresses**: 2^128 = an enormous number (about 340 undecillion), enough for every grain of sand on earth to have a device.
- **IPv6 benefits**:
  - No *Network Address Translation* (NAT) needed, because every device can have a unique public address.
  - Built-in security (IPsec).
  - More efficient routing.

**Moving between IPv4 and IPv6:**
- **Dual stack**: The device supports both at once.
- **Tunneling**: IPv6 packets are packed inside IPv4 packets for transmission (a temporary technique).
- **NAT64**: Translates IPv6 addresses into IPv4 and back during communication.

**How to find your computer's IP address:**
- **Windows**: Type `cmd` in search → run `ipconfig` → look at "IPv4 Address"
- **Mac/Linux**: Open Terminal → type `ifconfig` or `ip a` → look at inet/
- **Phone**: Settings → "About phone" → check the IP address (on Wi-Fi or cellular)

---

## Scenario: opening a website at school

Imagine a Grade 10 student opening **`https://google.com`** on a computer in the lab. Here is the data flow from start to finish:

![Diagram: the eight steps of a data packet's journey from typing a URL, DNS, NAT at the router, the ISP, Google's server, until the page appears on screen again](/images/artikel/pengenalan-internet-jaringan-komputer-kelas-x/alur-buka-website.svg)

### Stage 1: User input
1. The student types `https://google.com` in the browser and presses **Enter**.
2. The browser validates the **protocol** (https = HTTP over SSL/TLS = an encrypted connection).

### Stage 2: Address lookup (DNS resolution)
3. The browser sends a **DNS query** to a DNS resolver (usually provided by the ISP or a public one such as Google DNS `8.8.8.8`).
4. The DNS resolver searches its databases until it reaches Google's **authoritative DNS**.
5. DNS returns **Google's IP address** (for example `142.250.190.46`).
6. The browser stores it in its **DNS cache** so it is faster next time.

### Stage 3: Sending the data packet (to the ISP)
7. The lab computer has a **private IP**, e.g. `192.168.10.5`, and a **MAC address** `AA:BB:CC:DD:EE:FF`.
8. The packet is built with a **header**:
   - **Source IP**: `192.168.10.5`
   - **Destination IP**: `142.250.190.46`
   - **Source MAC**: `AA:BB:CC:DD:EE:FF` (lab computer)
   - **Destination MAC**: not yet known (the destination is far away); it changes at every hop

9. The packet goes to the **lab switch** → the switch forwards it to the **school router** (because the destination is not a device inside the same LAN).

### Stage 4: From the router to the internet
10. The **school router** receives the packet. It:
    - **NAT**: replaces the source IP `192.168.10.5` with the **router's public IP**, e.g. `203.155.200.1`.
    - **Routing**: looks up the path to `142.250.190.46` in its internal routing table.
    - **Firewall check**: confirms this request is allowed (belongs to an active connection).

11. The packet passes through the **modem** to the **ISP** (Indosat/Telkom/First Media).

### Stage 5: The journey across the internet
12. Inside the ISP network, the packet passes central **routers**, **fiber optics**, possibly **satellite** or **undersea cables** for long distances.
13. The packet may cross **10-50 different routers** around the world before reaching Google's data center.
14. Each router checks the **destination header** and forwards the packet to the next router closer to the target (the *routing* process).

### Stage 6: Response from the website
15. Google's server receives the packet, runs the web application, and produces the **search page** or **home page**.
16. The server sends a packet **back** to the source IP (`203.155.200.1`); NAT on the router then translates it back to `192.168.10.5`.

### Stage 7: Showing it on screen
17. The packet arrives at the school router → switch → lab computer.
18. The browser renders the Google page with its logo, search box, and buttons.
19. The student sees the Google page on the computer screen.

*Important note: each packet "hop" usually takes 20-100 milliseconds. So the total time from typing a URL to seeing the page can be 0.5-4 seconds depending on network speed and geographic distance.*

---

## Interactive practice

### Activity 1: Map your home network (fieldwork)
1. Look around your home. List at least 5 devices connected to Wi-Fi (phone, laptop, smart TV, wireless speaker, printer).
2. Find the **router** at home. Try typing `192.168.1.1` or `192.168.0.1` in a browser (you must be on the same home network).
3. Log in (the password is usually on a sticker behind the router: `admin`/`password` or `admin`/`admin`).
4. Look at the connected device list (the *client list*). Note how many devices are connected.

### Activity 2: LAN vs WAN vs Internet
1. **Group task**: "Build a comparison table for LAN, WAN, and the Internet from these angles:"
   - Coverage area
   - Owner/operator
   - Average speed
   - Main devices
2. **Class discussion**: Each group presents its answer.

### Activity 3: Guess and find your IP address
1. **Individual**: Run `ipconfig` (Windows) or `ifconfig`/`ip a` (Linux/Mac) on the lab computer.
2. **Questions**:
   - What does the IPv4 address look like?
   - Does it start with `192.168.`, `10.`, or `172.`? (That means it is a private network address!)
   - What happens if you switch to a different Wi-Fi (like a phone hotspot)? Does the IP change? (Yes, because the new router runs DHCP).
3. **Reflection**: Write 2 sentences about what you learned from this activity.

### Activity 4: Design your class network topology
1. **Team stage**: Groups of 4-5 design a Grade 10 network topology using: 1 router, 1 8-port switch, 1 access point, 12 computers.
2. **Drawing stage**: Draw the topology, paying attention to:
   - Cable from wall jack → modem → router
   - Cable from router to switch
   - Cable from switch to each computer
   - Cable from access point to switch (for Wi-Fi)
3. **Presentation stage**: Each team presents their drawing and explains why they chose that topology.

### Activity 5: Evaluate a simple network's security
1. **Discussion**: "Is your home Wi-Fi network secure? Explain why or why not."
2. **Talking points**:
   - Is the Wi-Fi password strong (at least 8 characters, letters + numbers + symbols)?
   - Is encryption enabled? (WPA2 or WPA3, not outdated WEP).
   - Is the router's admin page protected by a strong password?
3. **Homework**: Ask your parents about the router password and how to change it, then report back in class tomorrow.

---

## Supporting video

[Jaringan Komputer & Internet | Informatika Kelas X Kurikulum Merdeka | Ngode with Kang Aldi](https://www.youtube.com/watch?v=XQl9OfA9nLA)

*Access note: video checked 2026-12-29, playable via the YouTube player (`youtube-nocookie` privacy domain). Title/channel may change. The video is in Indonesian but the concept matches this lesson.*

---

## Assessment

**Multiple choice:**

1. **Internet** and **WWW** (World Wide Web) are the same thing. True/False?
   - Answer: **False** (the internet is the infrastructure; the WWW is a service on top of it).

2. **IPv4 addresses** consist of how many decimal numbers separated by dots?
   - A. 2
   - B. 4
   - C. 6
   - D. 8
   - Answer: **B. 4**

3. The **network device** that acts as the "bridge" to the internet provider is:
   - A. Switch
   - B. Router
   - C. Modem
   - D. Access Point
   - Answer: **C. Modem**

4. A **private IP** address like `192.168.1.1` can be used directly on the internet without another device. True/False?
   - Answer: **False** (it must be translated by the router with NAT).

5. **IPv6 addresses** use how many bits?
   - A. 32 bits
   - B. 64 bits
   - C. 128 bits
   - D. 256 bits
   - Answer: **C. 128 bits**

**Short answer:**

6. **Explain the main difference between a hub and a switch.**
   - Sample answer: A hub sends data to EVERY device without selection (which is slow), while a switch is "smart" and sends data only to the specific destination device based on MAC addresses (which is faster and more efficient).

7. **Why do we need IPv6 if we already have IPv4?**
   - Sample answer: IPv4 only offers about 4.3 billion addresses and they are exhausted, while IPv6 offers 340 undecillion addresses to cover IoT devices and future gadgets.

8. **Give 2 examples of internet applications from daily life and mention their protocols.**
   - Sample answer:
     - WhatsApp (uses TCP for messages, UDP for voice/video)
     - Netflix (uses HTTP/HTTPS and adaptive bitrate streaming)

---

## Check your result

- [ ] I can explain what the internet and computer networks are in simple terms.
- [ ] I know examples of network benefits at school/home.
- [ ] I understand basic terms (LAN/Wi-Fi/internet).

## Summary

- **Internet** = the global network infrastructure connecting millions of devices through TCP/IP.
- **WWW** = a service on the internet for web pages; it is not the internet itself.
- **Computer networks** come in many scales: PAN, LAN, WAN, MAN.
- **Main devices**: Modem (to the ISP), Router (path + NAT + DHCP), Switch (smart LAN hub), Access Point (Wi-Fi).
- **IP addresses**: IPv4 (32 bits, dotted decimal, exhausted) vs IPv6 (128 bits, hexadecimal, enormous).
- **Data** travels from the computer → switch → router → modem → ISP → internet → destination server → and back.

---
