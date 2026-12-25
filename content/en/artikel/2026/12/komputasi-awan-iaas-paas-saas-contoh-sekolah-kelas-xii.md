---
title: "Cloud Computing: IaaS, PaaS, SaaS and School Examples"
date: 2026-12-25
publishedAt: "2026-12-25T04:41:00Z"
description: "Grade XII Informatics (SK) material: understanding cloud computing and the differences between IaaS, PaaS, and SaaS—user vs provider responsibilities, school use cases, and key considerations."
kelas: "XII"
elemen: "SK"
topik: ["komputasi-awan"]
tags: ["informatika-sma", "kelas-xii", "sk", "komputasi-awan", "cloud-computing", "iaas", "paas", "saas"]
sumber:
  - nama: "NIST - The NIST Definition of Cloud Computing (SP 800-145)"
    url: "https://csrc.nist.gov/pubs/sp/800/145/final"
    catatan: "primary source; definition of cloud computing, SaaS/PaaS/IaaS; accessed 2026-12-25"
  - nama: "Google Cloud - PaaS vs. IaaS vs. SaaS vs. CaaS"
    url: "https://cloud.google.com/learn/paas-vs-iaas-vs-saas"
    catatan: "supporting; cloud service model comparison; accessed 2026-12-25"
  - nama: "AWS - Types of Cloud Computing"
    url: "https://aws.amazon.com/types-of-cloud-computing/"
    catatan: "supporting; IaaS/PaaS/SaaS explanation; accessed 2026-12-25"
image: "/images/artikel/komputasi-awan-iaas-paas-saas-contoh-sekolah-kelas-xii/cover.svg"
draft: false
lang: en
---

When you open school email in a browser, work on an online document together, or store files in cloud storage, you are using **cloud computing**. You don't need your own server at home—just a device and an internet connection.

In this material, we cover the concept of cloud computing and its three main service models: **IaaS, PaaS, and SaaS**, with examples close to the school context.

![Cloud Computing: IaaS, PaaS, SaaS and School Examples](/images/artikel/komputasi-awan-iaas-paas-saas-contoh-sekolah-kelas-xii/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After studying this material, you can:

- Explain the meaning of cloud computing in simple terms.
- Distinguish **IaaS**, **PaaS**, and **SaaS** service models.
- Explain the responsibility split between cloud users and providers.
- Give examples of IaaS/PaaS/SaaS in a school environment.
- Mention benefits and important considerations when using cloud services.

## 1. What is cloud computing?

**Cloud computing** is a model for delivering computing resources (such as servers, storage, networks, and applications) over the internet on an *on-demand* basis. Users can consume these resources without directly managing physical infrastructure themselves.

Practical essentials:

- **Over the internet**: access from a laptop/phone as long as there is a connection.
- **On-demand**: used when needed.
- **Shared/managed resources**: the provider manages the infrastructure behind the service.
- **Flexible scale**: capacity can go up/down as needed (depending on the service).

Compare this with *on-premise* (your own server at school/home): all hardware, electricity, maintenance, physical security, and configuration are handled by you.

## 2. Three service models: IaaS, PaaS, SaaS

### 2.1 IaaS (Infrastructure as a Service)

**IaaS** provides basic computing infrastructure via the cloud: for example virtual machines (VMs), storage, and networking.

- **Provider manages:** data centers, hardware, virtualization, basic networking.
- **User manages:** operating system, configuration, applications, and data (depending on the service).
- **Good for:** IT admins/teams who need more control.

**Analogy:** like renting an "empty computer/server" on the internet, then you install and configure what goes inside.

### 2.2 PaaS (Platform as a Service)

**PaaS** provides a ready-to-use platform for developing, running, and managing applications.

- **Provider manages:** infrastructure + operating system/runtime/platform.
- **User manages:** application and data (generally).
- **Good for:** developers who want to focus on building apps without managing servers.

**Analogy:** like renting a "fully equipped kitchen" — you focus on cooking (building the app), not building the kitchen.

### 2.3 SaaS (Software as a Service)

**SaaS** provides ready-to-use applications that can be used directly through a browser/app.

- **Provider manages:** almost the whole stack (application, platform, infrastructure).
- **User manages:** account, own data, and available settings.
- **Good for:** end users who need to use it right away.

**Analogy:** like using a "ready-made" app — just log in and use it.

## 3. IaaS vs PaaS vs SaaS comparison

![Responsibility comparison for On-Premise, IaaS, PaaS, and SaaS](/images/artikel/komputasi-awan-iaas-paas-saas-contoh-sekolah-kelas-xii/perbandingan-iaas-paas-saas.svg)

*Image: original diagram by Catatan AI dan Informatika Nate. Responsibility split may vary by service/contract.*

| Aspect | IaaS | PaaS | SaaS |
|---|---|---|---|
| What is provided | Virtual infrastructure | Platform + infrastructure | Ready-to-use application |
| User control | Highest | Medium | Lowest |
| Ease of use | Needs technical skills | For developers | Easiest |
| Common examples | VMs, cloud storage | App deployment platform | Email, online docs, LMS |
| School example | VM for lab/server simulation | Hosting student web projects | School email, collaborative docs, LMS |

> Note: product names vary by school/vendor. Focus on understanding the service model, not the brand.

## 4. School examples

### SaaS examples (most common)

- **School email**: teachers/students log in via browser.
- **Collaborative documents**: write together, auto-saved in the cloud.
- **LMS (Learning Management System)**: assignments, materials, grades.
- **Online forms/quizzes**: create quizzes without managing a server.

Why is this SaaS? Because users directly use the application; server/app management is handled by the provider.

### PaaS examples

- Grade XII students build a web project, then **deploy** it to a platform that already provides runtime/database.
- Teachers want students to focus on app code, not setting up a server from scratch.

Why is this PaaS? Because there is a ready platform for running applications.

### IaaS examples

- An informatics lab needs **virtual machines** for operating system/networking practice.
- A school/organization needs a temporary test server without buying physical hardware.

Why is this IaaS? Because the basic infrastructure is rented, then configured as needed.

## 5. Which one to choose?

| Need | Model that tends to fit |
|---|---|
| Want to use an app directly | SaaS |
| Want to build/deploy an app without managing servers | PaaS |
| Need full control over OS/virtual server | IaaS |
| Non-technical team, need speed | SaaS |
| IT/developer team, need flexibility | PaaS/IaaS |

In practice, a school can use a combination: SaaS for email/docs, PaaS for app projects, IaaS for specific labs.

## 6. Benefits and considerations

### Benefits

- Access from anywhere (with internet).
- No need to buy/manage all hardware yourself.
- Easier scalability (up/down as needed).
- Faster collaboration (especially SaaS).

### Considerations

- **Internet connection:** without internet, access can be disrupted.
- **Data privacy & security:** understand who owns the data, access permissions, and service policies.
- **Long-term cost:** subscription/usage costs need monitoring.
- **Vendor lock-in:** moving services can be difficult.
- **Shared responsibility:** even with cloud, users are still responsible for data/accounts/settings (especially passwords and access permissions).

## 7. Common mistakes

- Thinking all cloud is the same (IaaS/PaaS/SaaS differ).
- Thinking cloud is always free (many are paid/limited).
- Thinking data is automatically safe without configuration (access permissions and passwords still matter).
- Choosing IaaS when you only need a ready-made app (too complex).
- Uploading personal/sensitive data to a service without checking policy and permissions.

## 8. Learning videos

[#MakelTEasy Vol 8.2: IaaS vs PaaS vs SaaS | Cloud untuk Bisnis](https://www.youtube.com/watch?v=0FjcMt1Z6wo)

[01 Apa itu Cloud Computing | Belajar Cloud Computing bersama AWS Indonesia | Petra Novandi Barus](https://www.youtube.com/watch?v=ehL5xb6DUcQ)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-25. Titles/providers/availability may change. Videos were selected because they are relevant to cloud computing concepts and the IaaS/PaaS/SaaS differences.

## 9. Understanding checklist

- [ ] I can explain cloud computing in my own words.
- [ ] I can distinguish IaaS, PaaS, and SaaS.
- [ ] I can give school examples of IaaS/PaaS/SaaS.
- [ ] I can explain who manages what (provider vs user).
- [ ] I can mention at least 2 risks/considerations.

## 10. Quick exercises

1. Classify these services into IaaS, PaaS, or SaaS: school email, lab VM, web app deployment platform. Explain why.
2. If a school wants students to submit assignments online without managing servers, which model fits best?
3. If an IT team wants to test a Linux server for networking practice, which model fits better?
4. Name 2 types of data you should **not** upload carelessly to a cloud service.

## Summary

Cloud computing is a model for using computing resources over the internet on an as-needed basis. Its three main service models are **IaaS** (infrastructure), **PaaS** (platform), and **SaaS** (software). The difference is how much is managed by the provider vs the user. In schools, SaaS is most common for email/docs/LMS, while PaaS/IaaS are useful for app projects and technical labs. Even though it is convenient, cloud use still requires attention to internet access, cost, privacy, and account/data security.
