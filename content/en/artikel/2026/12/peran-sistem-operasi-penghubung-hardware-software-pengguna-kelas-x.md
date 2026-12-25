---
title: "The Role of an Operating System: Bridging Hardware, Software, and Users"
date: 2026-12-25
publishedAt: "2026-12-25T04:39:00Z"
description: "Grade X Informatics (SK) material: understanding the role of an operating system as a bridge between hardware, software, and users—core OS functions, everyday examples, and desktop vs mobile OS."
kelas: "X"
elemen: "SK"
topik: ["sistem-operasi"]
tags: ["informatika-sma", "kelas-x", "sistem-operasi", "perangkat-keras", "perangkat-lunak", "sk"]
sumber:
  - nama: "Wikipedia - Operating system"
    url: "https://en.wikipedia.org/wiki/Operating_system"
    catatan: "general definition and functions of operating systems; accessed 2026-12-25"
  - nama: "Android Developers - Platform architecture"
    url: "https://developer.android.com/guide/platform"
    catatan: "example of OS architecture as a layer between hardware and apps; accessed 2026-12-25"
  - nama: "Kemendikdasmen - Kurikulum Informatika SMA Kelas X"
    url: "https://kurikulum.kemdikdasmen.go.id/informatika-x"
    catatan: "reference for the Grade X Computer Systems (SK) element; site was unreachable during writing (2026-12-25), verify against the official curriculum document"
image: "/images/artikel/peran-sistem-operasi-penghubung-hardware-software-pengguna-kelas-x/cover.svg"
draft: false
lang: en
---

When you press the power button, type on a keyboard, open an app, then save a file, one piece of software is "directing traffic" for all of it: the **operating system (OS)**. Without an OS, applications would have no standard way to use hardware, and users would have no comfortable way to give commands.

This article explains the role of the operating system as a bridge between **hardware**, **software**, and **users**—with examples close to students' daily life.

![The role of an operating system as a bridge between hardware, software, and users](/images/artikel/peran-sistem-operasi-penghubung-hardware-software-pengguna-kelas-x/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After studying this material, you can:

- Explain what an operating system is in simple language.
- Show the position of the OS as a bridge between hardware, software/apps, and users.
- Name the main functions of an operating system.
- Give examples of the OS role in everyday computer or phone activities.

## 1. What is an operating system?

An **operating system** is the main software that manages computer resources and provides services for applications. The resources it manages include the CPU, memory, storage, and input/output devices (keyboard, mouse, screen, printer, etc.).

Common examples of operating systems:

| Device | OS examples |
|---|---|
| Laptop/PC | Windows, Linux, macOS |
| Phone/tablet | Android, iOS |
| Server | Linux, Windows Server |

Applications like browsers, word processors, or games **run on top of** the operating system. Apps do not directly "grab" hardware freely; they request services from the OS.

## 2. The OS position: bridging three sides

The easiest way to understand the OS is to see its position:

```text
User
   ↕
Application (software)
   ↕
Operating System
   ↕
Hardware
```

- **User** gives commands (click, type, touch).
- **Application** provides features (writing documents, browsing, learning).
- **Operating system** translates app needs into safe, orderly instructions for hardware.
- **Hardware** does the physical work (computing, storing, displaying, printing).

![Operating system role diagram: user, application, OS, and hardware](/images/artikel/peran-sistem-operasi-penghubung-hardware-software-pengguna-kelas-x/diagram-peran-os.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## 3. Important parts of an operating system

To perform its bridging role, an OS has several important parts:

| Part | Brief function | Example |
|---|---|---|
| **Kernel** | The core of the OS that manages CPU, memory, and hardware communication | Linux kernel on Android/Linux |
| **Driver** | Connects the OS to a specific hardware device | Printer driver, graphics card driver |
| **File system** | Rules for storing/organizing data on storage media | Folders, file names, file permissions |
| **Shell/User interface** | Where users give commands | GUI (desktop) or CLI (terminal) |
| **System services/utilities** | Supporting features like settings, network management, updates | Control Panel/Settings, task manager |

You don't have to see all these parts directly. When using a phone/laptop, you usually interact through the GUI, while the kernel and drivers work behind the scenes.

## 4. Main functions of an operating system

### 4.1 Process management (CPU)

When you open several apps at once, the OS manages their turns using the CPU. The OS schedules processes so apps can run in quick alternation and feel smooth. It can also stop a frozen process so the system stays responsive.

### 4.2 Memory management

The OS manages RAM: which app uses which memory area, how much, and when it is released. This prevents apps from overwriting each other's data. When RAM is almost full, the OS manages priorities so the active app can still be used.

### 4.3 File and storage management

The OS manages how data is stored, named, grouped into folders, read, changed, and deleted. When you click "Save", the app asks the OS to write data to storage. The OS also manages permissions (for example, who can read or change a file).

### 4.4 Device management (input/output)

Keyboards, mice, touchscreens, printers, cameras, and USB drives are all different devices. The OS uses drivers and device services so apps can use them in a consistent way. That's why apps don't need to be built differently for every hardware brand.

### 4.5 Security and access

The OS manages user accounts, permissions, passwords/login, and access rights separation. The goal: protect data and prevent unauthorized changes. On phones, the OS also manages app permissions (camera, location, microphone, contacts).

### 4.6 Network management (brief)

When a device connects to Wi-Fi or cellular data, the OS helps manage the network connection so apps can send/receive data. Users usually see this through Wi-Fi menus, but the detailed process is handled by the OS.

### 4.7 User interface

The OS provides an interface so users can interact:

- **GUI (Graphical User Interface):** icons, windows, menus, buttons.
- **CLI (Command Line Interface):** text commands (for example, a terminal).

GUIs are beginner-friendly, while CLIs are often used for technical work because they are fast and precise.

## 5. Everyday examples

| Activity | OS role behind the scenes |
|---|---|
| Typing in a document then pressing **Save** | The OS receives the app request, then writes the file to storage |
| Opening two apps at once | The OS shares CPU time and memory between them |
| Plugging in a flash drive | The OS detects the device, prepares access, shows the drive contents |
| Printing an assignment | The OS forwards data to the driver/printer |
| Logging in with an account | The OS checks identity and access rights |
| Connecting to Wi-Fi | The OS manages the network device and connection |

A simple flow when saving a file:

1. You click **Save** in the app.
2. The app asks the OS to save the data.
3. The OS checks location/permissions, then writes data to storage.
4. The OS returns confirmation to the app.

## 6. Case study: what happens when you open a photo?

For example, you tap a photo file on a phone/laptop:

1. **User** taps the photo file.
2. **OS GUI/shell** receives the touch/click input.
3. **OS** finds the file in storage through the file system.
4. **OS** gives memory and CPU time to the gallery/image viewer app.
5. **Application** reads the photo data through OS services.
6. **OS + graphics driver** sends the display result to the screen (hardware).
7. **User** sees the photo open.

One simple action involves a lot of coordination. This is why the OS is called a bridge.

## 7. Desktop vs mobile OS (quick view)

| Aspect | Desktop/Laptop OS | Mobile OS |
|---|---|---|
| Examples | Windows, Linux, macOS | Android, iOS |
| Main input | Keyboard, mouse/touchpad | Touchscreen |
| Usage pattern | Multi-window multitasking | Full-screen apps, power-efficient |
| Power management | Important, but less strict than phones | Very important (battery) |
| App permissions | Present | Very visible (camera, location, contacts) |

Even though they differ, both still perform the same core role: managing hardware and serving apps/users.

## 8. Common misconceptions

- **"The OS is the same as an app."** No. The OS is system software; apps run on top of the OS.
- **"Without an OS, apps can still run normally."** On common computers, apps depend on OS services.
- **"The OS is just the desktop display."** The display (GUI) is only one part; much of the OS work happens behind the scenes.
- **"All OSes work exactly the same way."** Their roles are similar, but their design, interface, and management can differ.
- **"Drivers are not important."** Without the right driver, a device may not be recognized or may not work properly.

## 9. Learning videos (optional)

[Sistem Komputer - Informatika SMK Kelas 10](https://www.youtube.com/watch?v=M_qL2Rfd_yw)

[Kurikulum Merdeka Materi Informatika Kelas 7 Bab 4 Sistem Komputer](https://www.youtube.com/watch?v=7rIMnIsnXKg)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-25. Titles, providers, or availability may change.

## 10. Understanding checklist

- [ ] I can explain the OS in my own words.
- [ ] I can draw the user–app–OS–hardware sequence.
- [ ] I can name at least 4 OS functions.
- [ ] I can give an example of the OS role when saving or printing a file.
- [ ] I can tell the difference between an OS and an app.

## 11. Quick exercises

1. Name 3 operating systems you know.
2. In your own words, explain why the OS is called a "bridge".
3. Pick one activity (for example printing or saving a file), then order the roles of user–app–OS–hardware.
4. Name 2 OS functions you benefit from most often, and give examples.
5. What do you think could happen if there is no driver for a newly connected printer?

## Summary

An operating system is the main software that manages hardware and provides services for applications. The OS sits in the middle: **user ↔ application ↔ OS ↔ hardware**. It includes parts such as the kernel, drivers, file system, and interface. Its main functions include process, memory, file, device (I/O), security, basic network management, and the user interface. With an OS, a computer/phone can be used safely, orderly, and comfortably.
