---
title: "Virtualization: One Physical Computer, Many Virtual Machines"
date: 2026-12-26
publishedAt: "2026-12-26T11:00:00Z"
description: "A complete Grade XII guide to virtualization: VM concepts, Type 1/2 hypervisors, benefits and trade-offs, VM vs container comparison, school lab examples, and safe practical steps."
kelas: "XII"
elemen: "SK"
topik: ["virtualisasi", "sistem-komputer", "komputasi-awan"]
tags: ["informatika-sma", "kelas-xii", "virtualisasi", "virtual-machine", "hypervisor", "sistem-komputer"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase F"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "official source; Phase F Informatics learning outcomes (Grades XI-XII), including systems/computing understanding; accessed 2026-12-26"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-26"
  - nama: "Red Hat - What is virtualization?"
    url: "https://www.redhat.com/en/topics/virtualization/what-is-virtualization"
    catatan: "credible technical source; virtualization, hypervisor, VM concepts; accessed 2026-12-26"
  - nama: "IBM - What is virtualization?"
    url: "https://www.ibm.com/think/topics/virtualization"
    catatan: "credible technical source; virtualization concepts and benefits; accessed 2026-12-26"
  - nama: "AWS - What is a Virtual Machine?"
    url: "https://aws.amazon.com/what-is/virtual-machine/"
    catatan: "credible technical source; VM definition, host/guest, hypervisor; accessed 2026-12-26"
image: "/images/artikel/virtualisasi-satu-komputer-fisik-banyak-mesin-virtual-kelas-xii/cover.svg"
draft: false
lang: en
---

Have one laptop but want to try Linux, Windows Server, and a test app at the same time without buying many computers? That is where **virtualization** helps. With virtualization, one physical computer can run multiple **virtual machines (VMs)** that are isolated from each other.

This technology is not only for big data centers. In schools/labs, virtualization is very practical for learning operating systems, networking, servers, and app testing safely.

![Illustration of virtualization: one physical computer running many virtual machines](/images/artikel/virtualisasi-satu-komputer-fisik-banyak-mesin-virtual-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After this lesson, you can:

- Explain the meaning of virtualization and a virtual machine (VM).
- Distinguish host, guest, and hypervisor.
- Explain the difference between Type 1 and Type 2 hypervisors.
- Compare VMs, containers, and physical computers in simple terms.
- Identify benefits, limitations, and school/lab use cases for virtualization.
- Plan safe first steps to try a VM.

## 1. Core concepts

**Virtualization** is a technology for creating a virtual (software-based) version of computing resources, such as machines/servers, storage, or networks. In the most common learning context: one physical machine runs multiple virtual machines.

Important terms:

- **Host**: the physical computer that provides resources (CPU, RAM, disk, network).
- **Guest**: the system running inside a VM.
- **VM (Virtual Machine)**: a software-based virtual computer that has its own OS and apps.
- **Hypervisor (VMM/Virtual Machine Monitor)**: software that creates, runs, and manages VMs.

In short, the hypervisor "splits" host resources among multiple VMs. Each VM feels like it has its own computer, even though they share the same hardware.

![Virtualization layer diagram and Type 1 vs Type 2 hypervisor comparison](/images/artikel/virtualisasi-satu-komputer-fisik-banyak-mesin-virtual-kelas-xii/diagram-virtualisasi-vm.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## 2. Real examples (photo & screenshot)

A physical virtualization host can be a server/laptop running multiple VMs. The photo and screenshot below make this more concrete.

![Wikimedia Foundation physical servers in a data center rack](/images/artikel/virtualisasi-satu-komputer-fisik-banyak-mesin-virtual-kelas-xii/foto-server-fisik.jpg)

*Photo: Wikimedia Foundation physical servers (an example of physical host/server in a data center). Source: Victor Grigas/Wikimedia Commons, [Wikimedia Foundation Servers-8055 35](https://commons.wikimedia.org/wiki/File:Wikimedia_Foundation_Servers-8055_35.jpg), license [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), accessed 2026-12-27.*

![VirtualBox screenshot running Ubuntu as a guest OS on an Ubuntu host](/images/artikel/virtualisasi-satu-komputer-fisik-banyak-mesin-virtual-kelas-xii/screenshot-virtualbox-ubuntu.png)

*Screenshot: VirtualBox running an Ubuntu LiveCD as a guest OS (Type 2 hypervisor example). Source: OnionBulb/Wikimedia Commons, [Ubuntu1310 LiveCD with VirtualBox on Ubuntu1310 screenshot](https://commons.wikimedia.org/wiki/File:Ubuntu1310_LiveCD_with_VirtualBox_on_Ubuntu1310_screenshot.png), license [GPL v2+](https://www.gnu.org/licenses/old-licenses/gpl-2.0.html), accessed 2026-12-27. The UI may differ in newer versions.*

## 3. How virtualization works

The simple flow:

1. There is **physical hardware** (laptop/server).
2. There is a **hypervisor** that manages resources.
3. Multiple **VMs** are created on top of the hypervisor.
4. Each VM runs a **guest OS** (for example Linux/Windows) and applications.

Because VMs are isolated, a problem in one VM does not automatically break another VM. This is very useful for experiments.

## 4. Hypervisor types

### Type 1 (Bare Metal)

The hypervisor is installed **directly on hardware** (without a regular host OS in between). It is commonly used in servers/data centers because it is efficient and built to run many VMs.

**Example use:** school server, virtual lab, cloud infrastructure.

### Type 2 (Hosted)

The hypervisor runs as an **application on top of a host OS** (for example on Windows/macOS/Linux desktop). It is suitable for learning, testing, or desktop needs.

**Example use:** trying a Linux distro on a student laptop without removing the main OS.

| Aspect | Type 1 (Bare Metal) | Type 2 (Hosted) |
|---|---|---|
| Position | Directly on hardware | On top of host OS |
| Commonly used in | Servers/data centers | Learning laptops/PCs |
| Strengths | Efficient for production/many VMs | Easy to install, beginner-friendly |
| Limitations | More technical setup | Extra overhead from host OS |
| Example scenario | Host multiple school service VMs | Try Ubuntu/Windows test on a laptop |

## 5. Benefits and trade-offs

### Benefits

- **Resource efficiency**: one hardware can serve multiple workloads.
- **Isolation**: VMs are separated from each other.
- **Portability**: VMs can be moved/copied (depending on platform).
- **Easy testing**: snapshots/clones can support experiments (depending on platform).
- **Less physical hardware**: no need for one computer per test service.

### Trade-offs / limitations

- **Overhead**: VMs need extra resources (each VM has its own OS).
- **Resource planning needed**: RAM/CPU/disk can run out quickly with too many VMs.
- **More management complexity** at larger scale.
- **Security still matters**: VMs are isolated, but bad configuration is still risky.

## 6. VM vs container (brief)

VMs and containers are often confused, but they are different.

| Aspect | Physical Computer | Virtual Machine (VM) | Container |
|---|---|---|---|
| Isolation | Most direct (1 machine) | Strong (has its own guest OS) | Lightweight (shares host kernel) |
| OS | 1 OS on hardware | Each VM has a guest OS | No full OS per container |
| Resource weight | - | Heavier | Lighter |
| Good for | One special/full-performance need | OS labs, strong isolation, multi-OS | Fast/consistent app deployment |
| Learning example | Install OS directly | VirtualBox/VMware/Proxmox VM | Docker/Podman (advanced) |

Note: for learning OS concepts and machine-level isolation, VMs are usually easier to understand first.

## 7. School/lab use cases

- **Operating system lab**: students try Linux/Windows without changing the main laptop OS.
- **App testing**: install software in a VM so the main system stays clean.
- **Server simulation**: run a web server/database in a VM for practice.
- **Network simulation**: several VMs on one host for client-server learning.
- **Fast recovery while learning**: use snapshots before experiments; if it breaks, roll back.

## 8. Safe practical steps to try your first VM

### Checklist before starting

- Make sure RAM and storage are sufficient (don't give everything to a VM).
- Enable virtualization in BIOS/UEFI if needed (depends on device).
- Prepare a legal/official OS ISO file.
- Define the VM goal (learn Linux? test a web server?).

### Basic steps

1. **Choose a hypervisor** (Type 2 for beginners, e.g. VirtualBox/VMware Desktop; pick one that fits your host OS).
2. **Create a new VM**: name it, choose OS type.
3. **Allocate reasonable resources** (for example, do not give all host RAM to the VM).
4. **Attach the ISO** then install the guest OS.
5. **Set VM networking** (NAT is usually easiest for initial internet access).
6. **Create a snapshot** after a clean install.
7. **Experiment**: install apps, change settings, practice.
8. **Shut down/delete the VM** when no longer needed to save space.

### School lab tips

- Use clear VM names (e.g. `XI-Linux-WebTest`).
- Use dummy data, not personal data.
- Keep configuration notes (RAM, CPU, network, accounts).

## 9. Common mistakes

- **Giving too much RAM/CPU to the VM** so the host becomes slow.
- **Forgetting to attach the ISO** then wondering why the VM won't boot.
- **Not understanding network modes** (NAT/bridged/host-only) so the VM has no internet or cannot connect as expected.
- **Storing important data only inside the VM without backup**.
- **Assuming VMs are automatically 100% safe** and dropping good security habits.
- **Running too many VMs at once** on limited-resource laptops.

## Learning videos

[Virtualization Explained - IBM Technology](https://www.youtube.com/watch?v=FZR0rG3HKIk)

[Mulai dengan Proxmox: Panduan Praktis untuk Pengguna Baru - UPX ID](https://www.youtube.com/watch?v=yL9JADXdfTs)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-26. Titles/providers/availability may change. The first video is in English (virtualization/hypervisor/VM concepts), the second is in Indonesian (practical Proxmox context and VM/container differences); both are supplements, not a replacement for this article.

## Quick exercise

1. What is the difference between a host and a guest in virtualization?
2. Explain the function of a hypervisor in your own words.
3. When is Type 1 more suitable, and when is Type 2?
4. Name 2 benefits and 2 limitations of virtualization.
5. You want to try Linux on a Windows laptop without deleting Windows. What are your first steps?
6. Why is a snapshot useful when learning in a lab?

## Summary

- **Virtualization** allows one physical computer to run multiple isolated **VMs**.
- A **hypervisor** manages host resource allocation to VMs; there are **Type 1 (bare metal)** and **Type 2 (hosted)** hypervisors.
- VMs are useful for efficiency, isolation, testing, and lab learning, but still require resource planning.
- VMs differ from containers: VMs carry their own guest OS, while containers are lighter because they share the host kernel.
- For beginners, start with a small VM, reasonable resource allocation, snapshots, and good security habits.