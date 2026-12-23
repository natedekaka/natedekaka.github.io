---
title: "Jaringan Komputer Lanjutan: IP Address, Subnetting Sederhana, dan Troubleshooting"
date: 2026-12-23
publishedAt: "2026-12-23T16:32:41Z"
description: "Lanjutan praktik jaringan: memahami IPv4, subnet mask/CIDR, menghitung subnet /26, dan troubleshooting koneksi di lab dengan ipconfig, ping, traceroute, dan nslookup."
kelas: "XI"
elemen: "JKI"
topik: ["jaringan-komputer", "ip-address", "subnetting", "troubleshooting"]
tags: ["informatika-sma", "kelas-xi", "jaringan-komputer", "subnetting"]
sumber:
  - nama: "Cloudflare - What is the Internet Protocol?"
    url: "https://www.cloudflare.com/learning/network-layer/internet-protocol/"
    catatan: "penjelasan IP dan paket; akses 2026-12-23"
  - nama: "Cloudflare - What is a subnet?"
    url: "https://www.cloudflare.com/learning/network-layer/what-is-a-subnet/"
    catatan: "penjelasan subnet dan subnet mask; akses 2026-12-23"
  - nama: "IETF - RFC 1918: Address Allocation for Private Internets"
    url: "https://datatracker.ietf.org/doc/html/rfc1918"
    catatan: "standar alamat privat; akses 2026-12-23"
  - nama: "Microsoft Learn - ipconfig"
    url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig"
    catatan: "referensi perintah Windows; akses 2026-12-23"
image: "/images/artikel/jaringan-komputer-lanjutan-ip-subnetting-troubleshooting/cover.svg"
draft: false
---

Kabel sudah lurus, tester menyala, dan lampu di port switch berkedip. Tetapi laptopmu tetap tidak bisa membuka internet, atau tidak bisa ping laptop teman di meja sebelah.

Saat itu terjadi, masalahnya biasanya sudah pindah ke lapisan berikutnya: **alamat IP, subnet mask, gateway, DNS, atau konfigurasi perangkat**. Artikel ini melanjutkan praktik kabel UTP dengan hal yang paling sering dibutuhkan di lab: memahami IPv4, menghitung subnet sederhana, dan menelusuri masalah koneksi secara berurutan, bukan menebak.

![Ilustrasi: topologi lab dengan router, switch, dan dua laptop berlabel IP, di samping terminal berisi ipconfig, ping, dan nslookup](/images/artikel/jaringan-komputer-lanjutan-ip-subnetting-troubleshooting/cover.svg)

## Tujuan belajar

Setelah praktik ini, kamu diharapkan dapat:

- Menjelaskan fungsi IP address, subnet mask, gateway, dan DNS.
- Membedakan alamat privat, publik, dan loopback.
- Membaca notasi CIDR seperti `/24` dan `/26`.
- Menghitung network address, broadcast, dan jumlah host yang bisa dipakai.
- Memakai perintah dasar troubleshooting di Windows dan Linux.
- Mendiagnosis lima gejala umum di lab jaringan.
- Membedakan masalah fisik, IP, gateway, DNS, dan aplikasi.
- Mendokumentasikan pemeriksaan dengan bukti, bukan tebakan.

## Konsep inti

### 1. IP address: alamat perangkat di jaringan

Setiap perangkat yang terhubung ke jaringan butuh alamat IP. Paket data membawa alamat pengirim dan penerima, seperti surat yang mencantumkan alamat tujuan dan alamat pengirim.

Analoginya:

- **IP address** = alamat rumah.
- **Subnet mask** = batas wilayah/RT-RW.
- **Gateway** = kantor pos yang meneruskan surat ke luar wilayah.
- **DNS** = buku telepon yang menerjemahkan nama situs menjadi alamat IP.

Komputer memakai angka biner di balik layar, meskipun kita menulisnya dalam bentuk desimal bertitik seperti `192.168.1.10`.

### 2. Anatomi IPv4

IPv4 punya panjang 32 bit, ditulis sebagai empat oktet desimal:

```text
192       .168       .1         .10
11000000  .10101000   .00000001  .00001010
8 bit     8 bit       8 bit      8 bit
```

| Istilah | Arti | Contoh |
|---|---|---|
| **Alamat privat** | Dipakai di jaringan lokal, tidak dirutekan di internet publik | `192.168.1.10` |
| **Alamat publik** | Unik secara global | `203.0.113.10` |
| **Loopback** | Menunjuk ke perangkat sendiri | `127.0.0.1` |
| **Gateway** | Router untuk keluar dari jaringan lokal | `192.168.1.1` |
| **Broadcast** | Alamat untuk semua perangkat di subnet | `192.168.1.255` pada /24 |

Rentang privat didefinisikan di RFC 1918:

- `10.0.0.0` – `10.255.255.255` (10/8)
- `172.16.0.0` – `172.31.255.255` (172.16/12)
- `192.168.0.0` – `192.168.255.255` (192.168/16)

Alamat `169.254.x.x` punya arti khusus: itu alamat link-local (APIPA) yang sering muncul ketika perangkat gagal mendapat IP dari DHCP.

![Diagram anatomi IPv4: empat oktet, 32 bit, pembagian network dan host, serta contoh alamat privat, publik, dan loopback](/images/artikel/jaringan-komputer-lanjutan-ip-subnetting-troubleshooting/anatomi-ip.svg)

### 3. Subnet mask dan CIDR

Subnet mask memisahkan bagian **network** dan **host**:

```text
IP      : 192.168.1.10     → 11000000.10101000.00000001.00001010
Mask /24: 255.255.255.0    → 11111111.11111111.11111111.00000000
Network : 192.168.1.0
Host    : 10
```

- Bit `1` pada mask = bagian network.
- Bit `0` = bagian host.

Notasi CIDR: `/24` berarti 24 bit pertama adalah network. `/26` berarti 26 bit.

| CIDR | Subnet mask | Blok per subnet | Host bisa dipakai |
|---|---|---|---|
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |

Rumus host yang bisa dipakai: **2^h − 2**, dengan `h` = jumlah bit host. Dikurangi 2 karena network address dan broadcast address tidak bisa dipakai perangkat.

Mengapa repot-repot subnetting? Karena perangkat hanya bisa berkomunikasi langsung dengan perangkat yang berada di subnet yang sama. Yang berbeda subnet harus lewat gateway.

### 4. Menghitung subnet sederhana: contoh /26

Alamat: `192.168.10.70/26`.

Langkah:

1. Mask /26 = `255.255.255.192`.
2. Block size = 256 − 192 = **64**.
3. Subnet mulai di kelipatan 64: `.0`, `.64`, `.128`, `.192`.
4. `.70` berada di subnet yang mulai `.64`.
5. Network address: `192.168.10.64`.
6. Broadcast: `192.168.10.127` (satu sebelum subnet berikutnya).
7. Host yang bisa dipakai: `.65` sampai `.126` = **62 alamat**.

Jadi:

```text
Network : 192.168.10.64
Broadcast: 192.168.10.127
Usable  : 192.168.10.65 – 192.168.10.126
```

Jika temanmu memakai `192.168.10.70/24` dan kamu `192.168.10.70/26`, kalian bisa saja ping di beberapa kasus, tetapi batas "satu jaringan" berbeda. Ini sumber kebingungan yang umum di lab.

![Diagram batang alamat 192.168.10.0/24 dibagi menjadi empat subnet /26 berukuran 64, menandai network, broadcast, dan rentang host yang bisa dipakai](/images/artikel/jaringan-komputer-lanjutan-ip-subnetting-troubleshooting/subnetting-visual.svg)

### 5. Konfigurasi yang menentukan koneksi

| Setting | Fungsi | Gejala jika salah |
|---|---|---|
| **IP address** | Alamat perangkat | Tidak bisa berkomunikasi |
| **Subnet mask** | Batas jaringan lokal | Bisa ping sebagian, gagal yang lain |
| **Default gateway** | Keluar dari jaringan lokal | Bisa ping teman, tidak bisa internet |
| **DNS server** | Menerjemahkan nama domain | Internet "putus" padahal IP jalan |
| **DHCP** | Memberi setting otomatis | Muncul alamat 169.254.x.x |

DHCP memberi IP secara otomatis. Gateway dan DNS sering berada di perangkat yang sama (router), tetapi perannya berbeda.

### 6. Troubleshooting berlapis

Periksa dari bawah ke atas. Jangan mulai dengan mengganti kabel jika masalahnya DNS.

1. **Fisik**: kabel terpasang, port benar, lampu link menyala, Wi-Fi aktif.
2. **Link**: perangkat terdeteksi? Cek `ip link` atau status adapter.
3. **IP**: `ipconfig` / `ip addr`. Apakah ada alamat valid (bukan 169.254)?
4. **Subnet**: apakah IP dan mask sesuai dengan jaringan yang dituju?
5. **Gateway**: bisa ping gateway?
6. **Internet**: bisa ping `8.8.8.8`?
7. **DNS**: bisa `nslookup example.com` atau `ping example.com`?
8. **Aplikasi**: browser, proxy, captive portal, login.

![Diagram alur troubleshooting berlapis: fisik, link, IP, gateway, DNS, lalu aplikasi, dengan pertanyaan ya/tidak di setiap langkah](/images/artikel/jaringan-komputer-lanjutan-ip-subnetting-troubleshooting/alur-troubleshooting.svg)

### 7. Perintah dasar

| Tugas | Windows | Linux | macOS |
|---|---|---|---|
| Lihat IP | `ipconfig` | `ip addr` | `ifconfig` |
| Detail lengkap | `ipconfig /all` | `ip -c addr` | `ifconfig` |
| Lihat route/gateway | `route print` | `ip route` | `netstat -rn` |
| Tes koneksi | `ping 192.168.1.1` | `ping -c 4 192.168.1.1` | `ping -c 4 192.168.1.1` |
| Lacak jalur | `tracert example.com` | `traceroute example.com` | `traceroute example.com` |
| Tes DNS | `nslookup example.com` | `dig example.com` | `dig example.com` |
| Bersihkan cache DNS | `ipconfig /flushdns` | (tergantung distro) | `sudo dscacheutil -flushcache` |

Mulai dari yang paling murah: `ping` ke gateway. Jika gateway menjawab, masalahmu bukan kabel.

### 8. Gejala → kemungkinan → aksi

| Gejala | Kemungkinan | Aksi pertama |
|---|---|---|
| "Media disconnected" | Kabel/port/Wi-Fi mati | Ganti kabel/port, nyalakan Wi-Fi |
| IP `169.254.x.x` | DHCP gagal | Cek router/DHCP, perbarui IP |
| Ping gateway gagal | Salah subnet/gateway, kabel, port | Cek IP, mask, gateway, link |
| Ping `8.8.8.8` OK, domain gagal | DNS | Cek DNS server, `nslookup`, flush cache |
| Ping teman bisa, gateway tidak | Mask atau gateway salah | Hitung subnet bersama |
| Muncul peringatan IP conflict | Ada dua perangkat dengan IP sama | Ganti satu alamat, catat siapa memakai apa |
| Internet lambat/putus-putus | Kabel, port, Wi-Fi, beban | Uji kabel lain, cek sinyal, satu perangkat dulu |
| Browser minta login | Captive portal/proxy | Ikuti halaman login, cek proxy sekolah |

### 9. Etika dan keamanan di lab

- Jangan mengubah konfigurasi router/switch tanpa izin guru.
- Jangan memindai atau mencoba masuk ke perangkat milik orang lain.
- Jangan melakukan reset pabrik pada perangkat bersama.
- Catat setiap perubahan: apa, kapan, siapa.
- Kembalikan perangkat ke pengaturan semula setelah praktik.
- Jangan menempelkan kata sandi atau data pribadi di catatan lab.

## Praktik: lima skenario lab

Untuk setiap skenario, tulis: gejala, perintah, temuan, perbaikan, bukti berhasil.

### Skenario A: kabel terpasang, tidak ada koneksi

1. Cek lampu link di port switch dan laptop.
2. Ganti kabel dengan yang sudah diketahui bagus.
3. Coba port switch lain.
4. Jalankan `ip link` (Linux) atau cek adapter (Windows).
5. Jika link tetap mati: kabel, port, atau adapter. Jika link hidup: lanjut ke IP.

### Skenario B: alamat 169.254.x.x

1. Jalankan `ipconfig /all`.
2. Perhatikan apakah DHCP aktif.
3. Cek kabel ke router/akses poin dan apakah server DHCP menyala.
4. Di Windows: `ipconfig /release` lalu `ipconfig /renew`.
5. Jika lab memakai IP statis sesuai instruksi, isi alamat yang diberikan guru.

### Skenario C: IP bisa, nama situs gagal

1. `ping 8.8.8.8` → berhasil?
2. `ping example.com` → gagal?
3. `nslookup example.com` → server DNS menjawab?
4. Cek setting DNS (mis. `1.1.1.1` atau DNS sekolah).
5. `ipconfig /flushdns`, coba lagi.

### Skenario D: dua laptop tidak bisa saling ping

Laptop 1: `192.168.10.10/24`. Laptop 2: `192.168.10.70/26`.

1. Hitung subnet masing-masing.
2. Laptop 1 berada di `192.168.10.0/24`; laptop 2 di `192.168.10.64/26`.
3. Laptop 1 menganggap laptop 2 satu jaringan; laptop 2 menganggap laptop 1 di luar subnet dan mengirim balasan lewat gateway.
4. Perbaiki salah satu mask agar berada di subnet yang sama, atau sambungkan lewat gateway yang benar.

### Skenario E: IP conflict

1. Catat alamat yang bentrok.
2. Cari pasangan perangkat yang memakai alamat sama: DHCP statis ganda, atau IP manual yang menabrak rentang DHCP.
3. Ganti salah satu alamat.
4. Dokumentasikan alamat baru.

## Latihan subnetting

Kerjakan tanpa kalkulator subnet. Tulis network, broadcast, dan rentang host.

1. `192.168.1.10/24`
2. `192.168.10.70/26`
3. `10.0.0.5/25`
4. `172.16.5.130/26`
5. Dari pilihan ini, mana yang bisa dipakai di `192.168.10.64/26`?
   - a. `192.168.10.60`
   - b. `192.168.10.64`
   - c. `192.168.10.100`
   - d. `192.168.10.127`
   - e. `192.168.10.130`

<details>
<summary>Kunci</summary>

1. `/24`: network `192.168.1.0`, broadcast `192.168.1.255`, host `192.168.1.1–254`.
2. `/26`: block 64 → subnet `.64`; network `192.168.10.64`, broadcast `192.168.10.127`, host `.65–126`.
3. `/25`: block 128 → subnet `.0`; network `10.0.0.0`, broadcast `10.0.0.127`, host `10.0.0.1–126`.
4. `/26`: block 64 → subnet `.128`; network `172.16.5.128`, broadcast `172.16.5.191`, host `.129–190`.
5. **c. `192.168.10.100`** (rentang usable `.65–126`). `.60` ada di subnet sebelumnya, `.64` network, `.127` broadcast, `.130` subnet berikutnya.

</details>

[Unduh lembar kerja subnetting (Markdown)](/files/jaringan-lanjutan/lembar-kerja-subnetting-id.md)

## Miskonsepsi umum

| Miskonsepsi | Kenyataannya |
|---|---|
| "IP address harus 192.168.x.x" | Itu hanya rentang privat; ada 10/8 dan 172.16/12 juga |
| "Subnet mask semua perangkat sama" | Tergantung jaringan; mask berbeda memecah "satu jaringan" |
| "Bisa ping 8.8.8.8 berarti internet benar" | DNS bisa tetap gagal |
| "169.254.x.x itu normal" | Itu tanda DHCP gagal |
| "Gateway dan DNS selalu sama" | Bisa satu perangkat, tetapi fungsinya berbeda |
| "IP conflict tidak mungkin" | Sering terjadi dari IP statis atau rentang DHCP ganda |
| "Ping gagal berarti kabel rusak" | Bisa subnet, gateway, firewall, atau DNS |

## Video belajar

[Subnet Mask - Explained](https://www.youtube.com/watch?v=s_Ntt6eTn94)

*Video: PowerCert Animated Videos via YouTube, 17:54. Diakses 2026-12-23.*

[PING and TRACERT (traceroute) networking commands](https://www.youtube.com/watch?v=vJV-GBZ6PeM)

*Video: PowerCert Animated Videos via YouTube, 4:39. Diakses 2026-12-23.*

## Ringkasan

- IP address mengidentifikasi perangkat; subnet mask menentukan batas jaringan lokal.
- Gateway meneruskan ke luar subnet; DNS menerjemahkan nama domain.
- /26 berarti 64 alamat per subnet, 62 di antaranya bisa dipakai.
- Troubleshooting berurutan: fisik → link → IP → gateway → internet → DNS → aplikasi.
- `ping` gateway, `ping 8.8.8.8`, dan `nslookup` memisahkan masalah dengan cepat.
- APIPA (169.254) hampir selalu berarti DHCP gagal.
- Dokumentasikan temuan dan perubahan; jangan menebak.

## Referensi

- Cloudflare. *What is the Internet Protocol?* https://www.cloudflare.com/learning/network-layer/internet-protocol/ (akses 2026-12-23).
- Cloudflare. *What is a subnet?* https://www.cloudflare.com/learning/network-layer/what-is-a-subnet/ (akses 2026-12-23).
- IETF. *RFC 1918: Address Allocation for Private Internets*. https://datatracker.ietf.org/doc/html/rfc1918 (akses 2026-12-23).
- Microsoft Learn. *ipconfig*. https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig (akses 2026-12-23).
