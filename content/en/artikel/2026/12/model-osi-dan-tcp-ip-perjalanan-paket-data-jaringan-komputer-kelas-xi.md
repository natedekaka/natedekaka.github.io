---
title: "OSI Model and TCP/IP: The Path of a Data Packet"
date: 2026-12-25
publishedAt: "2026-12-25T04:35:00Z"
description: "A practical guide for Grade XI Informatics (JKI): understand the seven-layer OSI model, the five-layer TCP/IP model, and follow the journey of one data packet from application to physical signal, with a case study and common pitfalls."
kelas: "XI"
elemen: "JKI"
topik: ["jaringan-komputer", "osi", "tcp-ip"]
tags: ["informatika-sma", "kelas-xi", "jaringan-komputer", "osi", "tcp-ip"]
sumber:
  - nama: "Wikipedia - OSI model"
    url: "https://en.wikipedia.org/wiki/OSI_model"
    catatan: "explanation of the seven OSI layers; accessed 2026-12-25"
  - nama: "Wikipedia - Internet protocol suite (TCP/IP model)"
    url: "https://en.wikipedia.org/wiki/TCP/IP_model"
    catatan: "explanation of the five TCP/IP layers; accessed 2026-12-25"
  - nama: "IETF - RFC 791: Internet Protocol (IP)"
    url: "https://www.rfc-editor.org/rfc/rfc791"
    catatan: "official IP protocol source (IP addresses, routing, TTL); accessed 2026-12-25"
  - nama: "IETF - RFC 793: Transmission Control Protocol (TCP)"
    url: "https://www.rfc-editor.org/rfc/rfc793"
    catatan: "official TCP protocol source (segments, ports, end-to-end delivery); accessed 2026-12-25"
  - nama: "IETF - RFC 1122: Requirements for Internet Hosts"
    url: "https://www.rfc-editor.org/rfc/rfc1122"
    catatan: "internet host requirements (ports, IP/TCP headers); accessed 2026-12-25"
  - nama: "BK - Dasar Teknik Jaringan Komputer"
    url: "https://bsm.kemdikbud.go.id/jaringan-dasar"
    catatan: "curriculum source for Computer Networks; site was unreachable during drafting (2026-12-25)"
image: "/images/artikel/model-osi-dan-tcp-ip-perjalanan-paket-data-jaringan-komputer-kelas-xi/cover.svg"
draft: false
lang: en
---

Picture a laptop in class sending a simple HTTP request to a school web server. Before the text "Hello" reaches the web server, the data has been split into small units, wrapped with a header at each layer, and sent through the network. Without a model, that journey is impossible to follow: terms like "packet", "segment", "frame", and "bit" are OSI vocabulary.

This article explains two reference models—the **OSI model** (seven layers) and the **TCP/IP model** (five layers)—then follows one data packet from the application layer to the physical signal. Related articles: [Introduction to the Internet: Basic Networking (Grade X)](/en/artikel/2026/12/pengenalan-internet-jaringan-komputer-kelas-x/) and [Computer Networking: Advanced IP Address, Simple Subnetting, and Troubleshooting (Grade XI)](/en/artikel/2026/12/jaringan-komputer-lanjutan-ip-subnetting-troubleshooting/).

![OSI Model and TCP/IP: the path of a data packet](/images/artikel/model-osi-dan-tcp-ip-perjalanan-paket-data-jaringan-komputer-kelas-xi/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After reading and trying this article, you can:

- Explain the seven layers of the OSI model, from layer 7 (Application) down to layer 1 (Physical).
- Explain the five layers of the TCP/IP model, from layer 5 (Application) down to layer 1 (Physical).
- Follow the journey of one data packet (encapsulation, transit, decapsulation).
- Compare the OSI model and the TCP/IP model.
- Link the OSI terms (Data, Segment, Packet, Frame, Bit) to the PDU of each layer.

## Core concepts

### 1. The OSI model: seven layers

The OSI (*Open Systems Interconnection*) model splits communication into seven layers. They are ordered from top to bottom:

| No | Layer | Short responsibility |
|---|---|---|
| 7 | **Application** | Network service provided directly to user applications |
| 6 | **Presentation** | Formatting, encryption, and decoding of data |
| 5 | **Session** | Controlling the conversation and managing the session |
| 4 | **Transport** | End-to-end delivery for individual communications |
| 3 | **Network** | Routing packets and IP addressing |
| 2 | **Data Link** | Delivery of frames in the local network (using MAC addresses) |
| 1 | **Physical** | Transmitting data as signals on the network |

### 2. The TCP/IP model: five layers

The TCP/IP model is the set of protocols actually used on the internet, with five layers:

| No | Layer | Short responsibility |
|---|---|---|
| 5 | **Application** | Network services for applications (HTTP, DNS, and so on) |
| 4 | **Transport** | Segments, control connection, ports, and end-to-end delivery |
| 3 | **Internet** | IP addressing, routing, and packet delivery (IP) |
| 2 | **Data Link** | Frame delivery in the local network (using MAC addresses) |
| 1 | **Physical** | Transmitting data as signals |

### 3. Relationship between OSI and TCP/IP

| OSI layer | Nature |
|---|---|
| 3 (Network) | Same as TCP/IP layer 3 (Internet) |
| 2 (Data Link) | Same as TCP/IP layer 2 (Data Link) |
| 1 (Physical) | Same as TCP/IP layer 1 (Physical) |
| 4 (Transport) | Same as TCP/IP layer 4 (Transport) |
| 7, 5, 6 (Application, Session, Presentation) | No counterpart in TCP/IP; usually merged into layer 5 (Application) |

## 4. The journey of a data packet

A packet flows from top to bottom (encapsulation) and from bottom to top (decapsulation) at the destination. Here is the journey.

### 4.1 Encapsulation in OSI

Each layer adds a **header** (and the Data Link layer also adds a **trailer**) to the data it receives. Headers carry communication info, such as addresses, ports, and protocol numbers.

| Step | Layer | Data processed | PDU formed | Added |
|---|---|---|---|---|
| 1 | Application | request text (e.g. "GET /") | Data | — |
| 2 | Presentation | data in a format | Data | header/trailer (format conversion) |
| 3 | Session | data ready to send | Data | header/trailer (session control) |
| 4 | Transport | original data | **Segment** | TCP header (source port, destination port, protocol) |
| 5 | Network | segment from layer 4 | **Packet** | IP header (source address, destination address, TTL) |
| 6 | Data Link | packet from layer 3 | **Frame** | header/trailer (source MAC, destination MAC) |
| 7 | Physical | frame from layer 2 | **Bit** | encoding into signals |

### 4.2 Transit in the internet

Once a packet is formed at layer 3, it heads to the network. A router (acting at layer 3) checks the destination address and picks the best path. Each time a packet passes a router, the value **TTL** (in the IP header) decreases by one, so a packet cannot circle the internet forever.

### 4.3 Decapsulation at the destination

At the receiver, the process runs in reverse: frame → packet → segment → data, with each layer releasing its header/trailer. The final data (the text "Hello") returns to application control.

![Path of a data packet through the OSI model](/images/artikel/model-osi-dan-tcp-ip-perjalanan-paket-data-jaringan-komputer-kelas-xi/alur-paket.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## 5. Case study: one packet from a laptop to a web server

Dummy data:

- Source: **Laptop Class X**, with IP `192.168.1.5` and MAC `00:1A:2B:3C:4D:5E`.
- Destination: **School Web Server**, with IP `203.0.113.10`.
- Request: HTTP GET for path `/`.
- Segment: source port `51000`, destination port `80`.

Steps:

1. The application on the laptop creates the data (request text) at layer 7 (Application).
2. The data is wrapped at layer 6 (Presentation) and layer 5 (Session)—still Data.
3. Transport (layer 4) splits it into segments with source port `51000` and destination port `80`.
4. Network (layer 3) turns the segments into a packet with destination IP `203.0.113.10`.
5. Data Link (layer 2) turns the packet into a frame with the destination MAC (following the route through the router).
6. Physical (layer 1) turns the frame into signals.
7. At the server, the reverse process runs the request and responds.

## 6. Common pitfalls

| Pitfall | Symptom | Solution |
|---|---|---|
| Treating the TCP/IP model as having seven layers | Wrong understanding | The TCP/IP model has five layers |
| Assuming OSI layer 3 is the same as layer 2 | Wrong understanding | OSI layer 3 maps to Internet (TCP/IP); layer 2 maps to Data Link |
| Forgetting the header at each layer | The packet cannot be delivered or hits the wrong destination | Every layer adds a header/trailer |
| Ignoring TTL | The packet disappears at a router that hops too far | Remember TTL in the IP header (decreases each time a packet passes a router) |
| Reversing the encapsulation order | Data cannot be reassembled correctly | Encapsulate from top to bottom; decapsulate from bottom to top |

## 7. Links to previous articles

- [Introduction to the Internet: Basic Networking (Grade X)](/en/artikel/2026/12/pengenalan-internet-jaringan-komputer-kelas-x/)
- [Computer Networking: Advanced IP Address, Simple Subnetting, and Troubleshooting (Grade XI)](/en/artikel/2026/12/jaringan-komputer-lanjutan-ip-subnetting-troubleshooting/)

## 8. Ethics & data privacy

The example data is **dummy data**. In real communication, a packet carries data (request/response text, IP addresses, ports, MAC addresses) that can be personal if it contains sensitive information. Do not collect students' names or contact details without permission, and apply data minimization as in other articles.

## 9. Practical checklist

- [ ] Count the seven OSI layers from 7 down to 1.
- [ ] Count the five TCP/IP layers from 5 down to 1.
- [ ] Each layer adds a header/trailer; the Data Link layer also adds a trailer.
- [ ] Link the terms PDU (Data, Segment, Packet, Frame, Bit) to the correct layer.
- [ ] Explain that TTL decreases each time a packet passes a router.
- [ ] Explain the packet journey (encapsulation → transit → decapsulation) with one example.
- [ ] The OSI vs TCP/IP comparison is correct (5, 4, 3, 2, 1 are the same; 7, 5, 6 are merged).

## 10. Exercises

1. List the seven OSI layers and the five TCP/IP layers in two columns.
2. Draw the encapsulation path of one packet from Application down to Physical, then write the PDU at each step.
3. Create a comparison table of OSI vs TCP/IP for the matching layers.
4. Explain why TTL exists in the IP header and what happens when TTL runs out.
5. (Optional) Take one existing networking article and write the step-by-step journey of its data packet.


## Supporting video

[OSI LAYER & TCP/IP | Jaringan Komputer dan Komunikasi Data](https://www.youtube.com/watch?v=wxdbLWFcEUo)

*Access note: A learning video about OSI and TCP/IP models for computer networks. The video is in Indonesian but the concept matches this lesson. Video checked 2026-12-29, playable via the YouTube player (`youtube-nocookie` privacy domain). Title/channel may change.*

## Summary

The OSI and TCP/IP models are two ways to explain network communication with layers. The OSI model splits communication into seven layers (Application, Presentation, Session, Transport, Network, Data Link, Physical), while the TCP/IP model splits it into five layers (Application, Transport, Internet, Data Link, Physical). They match on layers 1–4; the top three OSI layers are merged into the TCP/IP Application layer. One packet is encapsulated layer by layer, becomes Data → … → Bit, then is decapsulated back to Data at the receiver.
