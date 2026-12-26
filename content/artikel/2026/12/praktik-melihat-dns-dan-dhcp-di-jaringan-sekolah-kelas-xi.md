---
title: "Praktik Melihat DNS dan DHCP di Jaringan Sekolah"
date: 2026-12-27
publishedAt: "2026-12-27T02:00:00Z"
description: "Tutorial praktik Kelas XI untuk melihat DNS dan DHCP di jaringan sekolah: cek IP/lease, uji resolusi nama, tabel observasi, troubleshooting, dan latihan."
kelas: "XI"
elemen: "JKI"
topik: ["jaringan-komputer", "dns", "dhcp", "jaringan-sekolah"]
tags: ["informatika-sma", "kelas-xi", "jki", "dns", "dhcp", "jaringan-sekolah", "tutorial", "jaringan-komputer"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F (JKI)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; Fase F JKI mencakup jaringan komputer/internet dan pemecahan masalah jaringan; akses 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-27"
  - nama: "Cloudflare Learning Center - What is DNS?"
    url: "https://www.cloudflare.com/learning/dns/what-is-dns/"
    catatan: "sumber teknis kredibel; konsep DNS/resolusi nama; akses 2026-12-27"
  - nama: "Cloudflare Learning Center - What is DHCP?"
    url: "https://www.cloudflare.com/learning/network-layer/what-is-a-dhcp-server/"
    catatan: "sumber teknis kredibel; konsep DHCP, lease, konfigurasi otomatis; akses 2026-12-27"
  - nama: "Microsoft Learn - ipconfig command"
    url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig"
    catatan: "referensi resmi perintah Windows; akses 2026-12-27"
  - nama: "Microsoft Learn - nslookup command"
    url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup"
    catatan: "referensi resmi perintah Windows; akses 2026-12-27"
image: "/images/artikel/praktik-melihat-dns-dan-dhcp-di-jaringan-sekolah-kelas-xi/cover.svg"
draft: false
---

Saat HP/laptop tersambung ke Wi-Fi sekolah, kita biasanya langsung dapat internet. Tapi ada dua layanan yang diam-diam bekerja: **DHCP** memberi alamat IP dan konfigurasi jaringan, sedangkan **DNS** menerjemahkan nama domain menjadi alamat IP.

Artikel ini adalah **tutorial praktik** untuk melihat bukti kerja DNS dan DHCP langsung dari perangkat klien (Windows/Linux) di jaringan sekolah/lab — dengan cara aman dan sesuai izin.

![Ilustrasi praktik melihat DNS dan DHCP di jaringan sekolah](/images/artikel/praktik-melihat-dns-dan-dhcp-di-jaringan-sekolah-kelas-xi/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Menjelaskan perbedaan fungsi DHCP dan DNS dengan contoh nyata.
- Menemukan IP address, gateway, DNS server, dan informasi DHCP (server/lease) pada perangkat klien.
- Menguji resolusi DNS (nama domain → IP) menggunakan perintah sederhana.
- Mencatat hasil observasi jaringan dalam tabel.
- Mengidentifikasi masalah umum terkait DHCP/DNS dan langkah cek awal yang aman.

## Prasyarat

- Perangkat sudah terhubung ke jaringan sekolah/lab (Wi-Fi/LAN) **dengan izin guru/admin**.
- Tahu cara membuka Terminal (Linux/macOS) atau Command Prompt/PowerShell (Windows).
- Paham dasar IP address secara singkat (bahwa perangkat butuh alamat di jaringan).

> Etika & keamanan: lakukan hanya di jaringan yang kamu punya izin untuk memakainya. Jangan mengubah konfigurasi server, jangan memindai/menyerang jaringan, dan jangan mengambil data orang lain.

## Alat & bahan

- Laptop/PC (Windows atau Linux).
- Koneksi ke jaringan sekolah/lab.
- Aplikasi terminal/command prompt.
- Lembar catat (tabel observasi).

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 30–45 menit.
- Tingkat: pemula–menengah (Kelas XI).

## Konsep singkat

- **DHCP (Dynamic Host Configuration Protocol)**: layanan yang memberi konfigurasi jaringan otomatis ke klien, seperti IP address, subnet mask, gateway, dan DNS server, biasanya dengan masa pakai (lease).
- **DNS (Domain Name System)**: layanan yang menerjemahkan nama domain (mis. `wikipedia.org`) menjadi alamat IP agar komputer tahu tujuan koneksi.
- Keduanya berbeda: DHCP mengurus “alamat/config perangkat”, DNS mengurus “nama domain → IP”.

![Diagram alur DHCP memberi konfigurasi dan DNS menerjemahkan nama domain](/images/artikel/praktik-melihat-dns-dan-dhcp-di-jaringan-sekolah-kelas-xi/diagram-observasi-dns-dhcp.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

![Contoh perangkat jaringan switch (contoh perangkat fisik di jaringan)](/images/artikel/praktik-melihat-dns-dan-dhcp-di-jaringan-sekolah-kelas-xi/foto-switch-jaringan.jpg)

*Foto: switch jaringan Netgear 5-port (contoh perangkat jaringan fisik). Sumber: Simon A. Eugster (LivingShadow)/Wikimedia Commons, [Netgear Gigabit Switch 5-port](https://commons.wikimedia.org/wiki/File:Netgear_Gigabit_Switch_5-port.jpg), lisensi [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), akses 2026-12-27.*

## Langkah-langkah

### Langkah 1 — Pastikan perangkat terhubung ke jaringan

**Lakukan:**
1. Sambungkan laptop/HP ke Wi-Fi/LAN sekolah sesuai instruksi.
2. Pastikan status terhubung (ada ikon Wi-Fi/LAN aktif).
3. Buka terminal/command prompt.

**Hasil yang diharapkan:** Perangkat sudah terhubung ke jaringan dan siap dicek.

### Langkah 2 — Lihat konfigurasi IP dari klien

**Lakukan (pilih sesuai OS):**

Windows (Command Prompt):
```bat
ipconfig /all
```

Linux:
```bash
ip -br addr
ip route
```

**Hasil yang diharapkan:** Kamu melihat nama interface (mis. Wi-Fi/Ethernet), IP address, subnet/prefix, dan gateway. Contoh: `192.168.10.25/24`.

### Langkah 3 — Temukan bukti DHCP bekerja

**Lakukan:**

Windows: dari output `ipconfig /all`, cari:
- `DHCP Enabled` (Yes/No)
- `DHCP Server`
- `Lease Obtained` / `Lease Expires`

Linux (tergantung sistem): coba salah satu
```bash
nmcli device show | grep -i dhcp
# atau lihat status koneksi
resolvectl status
```

**Hasil yang diharapkan:** Kamu menemukan indikasi konfigurasi otomatis (DHCP) dan/atau alamat DHCP server serta info lease (di Windows terlihat jelas).

### Langkah 4 — Temukan DNS server yang dipakai

**Lakukan:**

Windows: lihat baris `DNS Servers` pada `ipconfig /all`.

Linux:
```bash
resolvectl status
# alternatif
cat /etc/resolv.conf
```

**Hasil yang diharapkan:** Kamu melihat alamat DNS server (bisa IP router lokal seperti `192.168.10.1` atau DNS publik/lokal lain).

![Contoh keluaran terminal Linux untuk melihat IP dan DNS (karya sendiri)](/images/artikel/praktik-melihat-dns-dan-dhcp-di-jaringan-sekolah-kelas-xi/screenshot-terminal-dns-dhcp.png)

*Gambar: contoh keluaran terminal (karya sendiri, dibuat dari perintah nyata yang disanitasi) untuk menunjukkan informasi IP/DNS; tampilan di perangkatmu bisa berbeda.*

### Langkah 5 — Uji resolusi DNS (nama domain → IP)

**Lakukan:**

Windows:
```bat
nslookup wikipedia.org
```

Linux:
```bash
resolvectl query wikipedia.org
# alternatif jika ada
# dig wikipedia.org
```

**Hasil yang diharapkan:** Nama domain diterjemahkan menjadi alamat IP. Ini bukti DNS bekerja.

### Langkah 6 — Catat hasil observasi ke tabel

**Lakukan:** Isi tabel observasi (contoh di bawah) dengan data dari perangkatmu.

| Item | Nilai (contoh) | Catatan |
|---|---|---|
| Interface | wlp1s0 / Wi-Fi | Interface yang aktif |
| IP Address | 192.168.10.25 | Dari DHCP/manual? |
| Gateway | 192.168.10.1 | Pintu keluar jaringan |
| DNS Server | 192.168.10.1 | Server penerjemah nama |
| DHCP Server | 192.168.10.1 | Sumber konfigurasi (jika ada) |
| Lease | (contoh) 1 hari | Masa berlaku IP (jika ada) |
| Hasil nslookup/query | wikipedia.org → 103.102.166.224 | DNS berhasil resolve |

**Hasil yang diharapkan:** Kamu punya catatan observasi nyata yang bisa dijelaskan.

## Verifikasi hasil

- [ ] Kamu bisa menunjukkan IP address perangkat.
- [ ] Kamu bisa menunjukkan gateway dan DNS server.
- [ ] Kamu menemukan bukti DHCP (server/lease/indikasi otomatis).
- [ ] Kamu berhasil menguji resolusi DNS (nama domain → IP).
- [ ] Tabel observasi terisi.

Jika semua cek terpenuhi, praktik berhasil.

## Troubleshooting / kesalahan umum

- **Gejala:** IP `169.254.x.x` (Windows/APIPA) atau tidak dapat IP. → **Penyebab:** gagal dapat lease DHCP. → **Solusi:** cek koneksi Wi-Fi/LAN, minta guru cek DHCP server/AP, coba reconnect.
- **Gejala:** Wi-Fi tersambung tapi situs tidak terbuka, ping nama domain gagal. → **Penyebab:** DNS bermasalah. → **Solusi:** cek DNS server (`ipconfig /all`/`resolvectl status`), uji `nslookup`; laporkan ke admin.
- **Gejala:** `nslookup`/perintah tidak ditemukan. → **Penyebab:** tool berbeda per OS. → **Solusi:** gunakan alternatif (`resolvectl query`, `getent hosts`, atau `ping` nama domain untuk cek sederhana).
- **Gejala:** Output berbeda dengan contoh. → **Penyebab:** tiap jaringan/OS berbeda. → **Solusi:** fokus pada field yang sama (IP, gateway, DNS, DHCP).
- **Gejala:** Tidak bisa melihat lease/DHCP server. → **Penyebab:** hak akses/OS/tool berbeda. → **Solusi:** catat yang terlihat; gunakan `ipconfig /all` di Windows untuk detail lengkap.

## Tantangan lanjutan

1. Bandingkan hasil observasi di jaringan sekolah vs hotspot HP. Apa yang berubah (IP, gateway, DNS)?
2. Coba `nslookup` untuk 2 domain berbeda dan catat hasilnya.
3. Apa yang terjadi saat DNS salah? (Jelaskan secara konsep; jangan mengubah konfigurasi jaringan sekolah tanpa izin.)
4. Hubungkan temuanmu dengan materi konsep DNS/DHCP/NAT.

## Video pembelajaran

[DHCP Explained - Dynamic Host Configuration Protocol (PowerCert Animated Videos)](https://www.youtube.com/watch?v=e6-TaH5bkjo)

[How a DNS Server (Domain Name System) works. (PowerCert Animated Videos)](https://www.youtube.com/watch?v=mpQZVYPuDGU)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris (visual/animasi, kredibel) sebagai pelengkap konsep; bukan pengganti praktik observasi di jaringan lokal.

## Ringkasan

- **DHCP** memberi konfigurasi jaringan otomatis (IP, gateway, DNS, lease); **DNS** menerjemahkan nama domain ke IP.
- Kamu bisa membuktikan kerja DHCP/DNS lewat perintah klien seperti `ipconfig /all`, `ip addr`, `resolvectl status`, `nslookup`.
- Tabel observasi membantu memahami kondisi jaringan secara objektif.
- Saat jaringan bermasalah, cek bertahap (koneksi → IP/DHCP → DNS) lebih efektif dan aman.
