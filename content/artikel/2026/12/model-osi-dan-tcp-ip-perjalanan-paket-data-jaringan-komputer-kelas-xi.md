---
title: "Model OSI dan TCP/IP: Perjalanan Paket Data"
date: 2026-12-25
publishedAt: "2026-12-25T04:35:00Z"
description: "Panduan praktis Informatika Kelas XI (JKI): jelas 7 lapisan model OSI, 5 lapisan model TCP/IP, dan mengikuti perjalanan satu paket data dari aplikasi sampai sinyal fisik, lengkap dengan studi kasus dan jebakan."
kelas: "XI"
elemen: "JKI"
topik: ["jaringan-komputer", "osi", "tcp-ip"]
tags: ["informatika-sma", "kelas-xi", "jaringan-komputer", "osi", "tcp-ip"]
sumber:
  - nama: "Wikipedia - OSI model"
    url: "https://en.wikipedia.org/wiki/OSI_model"
    catatan: "penjelasan tujuh lapisan OSI; akses 2026-12-25"
  - nama: "Wikipedia - Internet protocol suite (TCP/IP model)"
    url: "https://en.wikipedia.org/wiki/TCP/IP_model"
    catatan: "penjelasan model TCP/IP lima lapisan; akses 2026-12-25"
  - nama: "IETF - RFC 791: Internet Protocol (IP)"
    url: "https://www.rfc-editor.org/rfc/rfc791"
    catatan: "sumber resmi protokol IP (alamat IP, routing, TTL); akses 2026-12-25"
  - nama: "IETF - RFC 793: Transmission Control Protocol (TCP)"
    url: "https://www.rfc-editor.org/rfc/rfc793"
    catatan: "sumber resmi protokol TCP (segmen, port, pengiriman ujung-ke-ujelas); akses 2026-12-25"
  - nama: "IETF - RFC 1122: Requirements for Internet Hosts"
    url: "https://www.rfc-editor.org/rfc/rfc1122"
    catatan: "persyaratan host internet (port, header IP/TCP); akses 2026-12-25"
  - nama: "BK - Dasar Teknik Jaringan Komputer"
    url: "https://bsm.kemdikbud.go.id/jaringan-dasar"
    catatan: "sumber materi kurikulum Jaringan Komputer; situs tidak dapat diakses saat penyusunan (2026-12-25)"
image: "/images/artikel/model-osi-dan-tcp-ip-perjalanan-paket-data-jaringan-komputer-kelas-xi/cover.svg"
draft: false
---

Bayangkan laptop kelas mengirim request HTTP sederhana ke web server sekolah. Sebelum teks "Halo" tiba di web server, data itu telah dipecah menjadi unit-unit kecil, dibungkus dengan header di tiap lapisan, dan dikirim melalui jaringan. Tanpa model, perjalanan itu mustahil untuk difahami: ada yang tahu mengenai "paket", "segmen", "frame", dan "bit" — itu adalah istilah dari model.

Artikel ini menjelaskan dua model referensi: **model OSI** (tujuh lapisan) dan **model TCP/IP** (lima lapisan), lalu mengikuti perjalanan satu paket data dari lapisan aplikasi sampai sinyal fisik. Artikel terkait: [Pengenalan Internet: Jaringan Dasar (Kelas X)](/artikel/2026/12/pengenalan-internet-jaringan-komputer-kelas-x/) dan [Jaringan Komputer Lanjutan (Kelas XI)](/artikel/2026/12/jaringan-komputer-lanjutan-ip-subnetting-troubleshooting/).

![Model OSI dan TCP/IP: perjalanan satu paket data dari aplikasi sampai sinyal fisik](/images/artikel/model-osi-dan-tcp-ip-perjalanan-paket-data-jaringan-komputer-kelas-xi/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah membaca dan mencoba artikel ini, kamu dapat:

- Menjelaskan tujuh lapisan model OSI dari lapisan 7 (Application) sampai lapisan 1 (Physical).
- Menjelaskan lima lapisan model TCP/IP dari lapisan 5 (Application) sampai lapisan 1 (Physical).
- Mengikuti proses enkapsulasi dan deenkapsulasi satu paket data.
- Membandingkan model OSI dan model TCP/IP.
- Mengaitkan istilah OSI (Data, Segmen, Paket, Frame, Bit) dengan PDU di tiap lapisan.

## Konsep inti

### 1. Model OSI: tujuh lapisan

Model OSI (*Open Systems Interconnection*) adalah model referensi yang memecah komunikasi menjadi tujuh lapisan. Urutannya dari atas ke bawah:

| No | Lapisan | Tanggung jawab singkat |
|---|---|---|
| 7 | **Application** | Layanan jaringan yang langsung diberi aplikasi pengguna |
| 6 | **Presentation** | Format, enkripsi, dan decoding data sebelum dikirim |
| 5 | **Session** | Mengatur percakapan dan pengelolaan sesi antar sumber dan tujuan |
| 4 | **Transport** | Pengiriman ujung-ke-ujelas (end-to-end) untuk komunikasi individual |
| 3 | **Network** | Routing paket dan alamat IP (logika jaringan) |
| 2 | **Data Link** | Pengiriman frame di jaringan lokal (menggunakan alamat MAC) |
| 1 | **Physical** | Transmisi data sebagai sinyal di jaringan |

### 2. Model TCP/IP: lima lapisan

Model TCP/IP adalah sekumpulan protokol yang sebenarnya dipakai internet, dengan lima lapisan:

| No | Lapisan | Tanggung jawab singkat |
|---|---|---|
| 5 | **Application** | Layanan jaringan (HTTP, DNS, dan lain-lain) untuk aplikasi |
| 4 | **Transport** | Segmen, kontrol transmisi, port, dan pengiriman ujung-ke-ujelas |
| 3 | **Internet** | Alamat IP, routing, dan pengiriman paket (IP) |
| 2 | **Data Link** | Frame pengiriman lokal (menggunakan alamat MAC) |
| 1 | **Physical** | Transmisi data sebagai sinyal |

### 3. Kaitan antara OSI dan TCP/IP

| Lapisan OSI | Sifat |
|---|---|
| 3 (Network) | Sama dengan lapisan 3 (Internet) TCP/IP |
| 2 (Data Link) | Sama dengan lapisan 2 (Data Link) TCP/IP |
| 1 (Physical) | Sama dengan lapisan 1 (Physical) TCP/IP |
| 4 (Transport) | Sama dengan lapisan 4 (Transport) TCP/IP |
| 7, 5, 6 (Application, Session, Presentation) | Tidak ada lapisinya di TCP/IP; biasanya digabung ke lapisan 5 (Application) |

## 4. Perjalanan paket data

Sebuah paket data mengalir dari atas ke bawah (enkapsulasi) dan dari bawah ke atas (deenkapsulasi) di sisi penerima. Berikut langkahnya.

### 4.1 Enkapsulasi di model OSI

Setiap lapisan menambahkan **header** (dan lapisan Data Link juga **trailer**) ke data yang diterima. Header menyimpan informasi tentang komunikasi, misalnya alamat, port, dan protokol.

| Langkah | Lapisan | Data yang diproses | PDU yang terbentuk | Yang ditambahkan |
|---|---|---|---|---|
| 1 | Application | teks request (mis. "GET /") | Data | — |
| 2 | Presentation | data dalam format | Data | header/trailer (konversi format) |
| 3 | Session | data siap kirim | Data | header/trailer (kontrol sesi) |
| 4 | Transport | data asli | **Segmen** | header TCP (port sumber, port tujuan, protokol) |
| 5 | Network | segmen dari layer 4 | **Paket** | header IP (alamat sumber, alamat tujuan, TTL) |
| 6 | Data Link | paket dari layer 3 | **Frame** | header/trailer (alamat MAC sumber dan tujuan) |
| 7 | Physical | frame dari layer 2 | **Bit** | encoding menjadi sinyal |

### 4.2 Transit di internet

Setelah terbentuk paket di lapisan 3, paket berangkat menuju jaringan. Sebuah router (berlaku di lapisan 3) memeriksa alamat tujuan dan menentukan jalur terbaik. Setiap kali paket melewati router, nilai **TTL** (di header IP) berkurang satu, sehingga paket tidak mengelilingi internet tanpa batas.

### 4.3 Dekapsulasi di sisi tujuan

Di penerima, proses berbalik: frame → paket → segmen → data, dengan setiap lapisan melepaskan header/trailer. Data akhir (mis. teks "Hello") kembali menjadi kelola aplikasi.

![Alur perjalanan paket data: dari Data di lapisan Application sampai Bit di lapisan Physical, lalu kembali ke Data di sisi tujuan](/images/artikel/model-osi-dan-tcp-ip-perjalanan-paket-data-jaringan-komputer-kelas-xi/alur-paket.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## 5. Studi kasus: satu paket dari laptop ke web server

Data dummy:

- Sumber: **Laptop Kelas X**, dengan IP `192.168.1.5` dan MAC `00:1A:2B:3C:4D:5E`.
- Tujuan: **Web Server Sekolah**, dengan IP `203.0.113.10`.
- Permintaan: HTTP GET untuk path `/`.
- Segmen: sumber port `51000`, tujuan port `80`.

Langkah perjalanan:

1. Aplikasi di laptop membuat data (teks request) — **lapisan 7 (Application)**.
2. Data dibungkus di lapisan 6 (Presentation) dan 5 (Session) — masih berupa data.
3. Transport (lapisan 4) memecahnya menjadi segmen dengan port sumber `51000` dan port tujuan `80`.
4. Network (lapisan 3) mengubah segmen menjadi paket dengan alamat tujuan IP `203.0.113.10`.
5. Data Link (lapisan 2) mengubah paket menjadi frame dengan alamat MAC tujuan (mengikuti jalur melalui router).
6. Physical (lapisan 1) mengubah frame menjadi sinyal.
7. Di server, proses terbalik menjalankan request dan merespons.

## 6. Jebakan umum

| Jebakan | Akibat | Solusi |
|---|---|---|
| Membuat model TCP/IP dengan 7 lapisan | Pemahaman keliru | Model TCP/IP memang punya 5 lapisan |
| Menganggap lapisan 3 OSI sama dengan lapisan 2 | Keliru | Lapisan 3 OSI sama dengan Internet (TCP/IP), bukan Data Link |
| Lupa header di tiap lapisan | Paket tidak terkirim atau tujuan salah | Setiap lapisan menambah header/trailer |
| TTL diabaikan | Paket hilang di router yang terlalu banyak lompat | Perhatikan TTL di header IP (berkurang tiap router) |
| Membalikkan urutan enkapsulasi | Data tidak terbongkar dengan benar | Enkapsulasi dari atas ke bawah; deenkapsulasi dari bawah ke atas |

## 7. Tautan ke artikel sebelumnya

- [Pengenalan Internet: Jaringan Dasar (Kelas X)](/artikel/2026/12/pengenalan-internet-jaringan-komputer-kelas-x/)
- [Jaringan Komputer Lanjutan: IP Address, Subnetting Sederhana, dan Troubleshooting (Kelas XI)](/artikel/2026/12/jaringan-komputer-lanjutan-ip-subnetting-troubleshooting/)

## 8. Etika & privasi data

Data dalam contoh adalah **data dummy**. Dalam komunikasi nyata, paket berisi data (teks request/respons, alamat IP, port, alamat MAC) yang merupakan data pribadi jika mengandung informasi sensitif. Jangan mengumpulkan alamat, nama, atau konten pribadi siswa tanpa izin, dan terapkan minimalisasi data seperti di artikel lain.

## 9. Ceklist praktis

- [ ] Tujuh lapisan model OSI dihitung dari 7 sampai 1.
- [ ] Lima lapisan model TCP/IP dihitung dari 5 sampai 1.
- [ ] Setiap lapisan menambahkan header/trailer; lapisan 2 juga trailer.
- [ ] Istilah PDU (Data, Segmen, Paket, Frame, Bit) dapat dilinkkan ke lapisan masing-masing.
- [ ] TTL dijelaskan sebagai berkurang tiap kali paket melewati router.
- [ ] Perjalanan paket (enkapsulasi → transit → deenkapsulasi) dapat dijelaskan mengikuti satu contoh.
- [ ] Perbandingan OSI vs TCP/IP sudah benar (5, 4, 3, 2, 1 sama; 7, 5, 6 digabung).

## 10. Latihan

1. Tulis tujuh lapisan OSI dan lima lapisan TCP/IP dalam dua kolom.
2. Gambar alur enkapsulasi satu paket dari Application sampai Physical, lalu tuliskan PDU di tiap langkah.
3. Buat tabel perbandingan OSI vs TCP/IP untuk lima lapisan yang sama.
4. Jelaskan mengapa TTL ada di header IP dan apa yang terjadi bila TTL habis.
5. (Opsional) Ambil satu artikel jaringan yang sudah ada dan tuliskan langkah-langkah perjalanan paketnya.


## Video pendukung

[OSI LAYER & TCP/IP | Jaringan Komputer dan Komunikasi Data](https://www.youtube.com/watch?v=wxdbLWFcEUo)

*Catatan akses: Video pembelajaran tentang model OSI dan TCP/IP untuk jaringan komputer (Bahasa Indonesia). Video diperiksa 2026-12-29, dapat diputar lewat pemutar YouTube (domain privasi `youtube-nocookie`). Judul/kanal bisa berubah.*

## Ringkasan

Model OSI dan model TCP/IP adalah dua cara untuk menjelaskan komunikasi jaringan dengan lapisan. Model OSI memecah komunikasi menjadi tujuh lapisan (Application, Presentation, Session, Transport, Network, Data Link, Physical), sementara model TCP/IP memecahnya menjadi lima lapisan (Application, Transport, Internet, Data Link, Physical). Dua model mirip pada lapisan 1–4; lapisan 5–7 OSI digabung ke lapisan 5 TCP/IP. Perjalanan satu paket dimulai dari data (PDU: Data) di lapisan atas, bertambah header di tiap lapisan, menghasilkan segmen, paket, frame, dan bit di lapisan bawah, lalu dibongkar kembali di sisi penerima.
