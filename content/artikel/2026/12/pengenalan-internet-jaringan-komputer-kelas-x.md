---
title: "Pengenalan Internet dan Jaringan Komputer untuk Kelas X"
date: 2026-12-21
publishedAt: "2026-12-21T18:45:31Z"
description: "Mengkenalkan konsep dasar internet dan jaringan komputer bagi siswa kelas X SMA lengkap dengan konsep, perangkat, dan contoh praktis"
kelas: "X"
elemen: "TIK"
topik: ["internet", "jaringan-dasar"]
tags: ["informatika-sma", "kelas-x", "internet", "jaringan-dasar"]
sumber:
  - nama: "Kurikulum Informatika SMA - Kelas X (Kemendikdasmen)"
    url: "https://kurikulum.kemdikdasmen.go.id/informatika-x"
    catatan: "resmi; verifikasi tahun/kompetensi kompetensiDasar"
  - nama: "Materi Pembelajaran Jaringan Komputer - BK-BK"
    url: "https://bsm.kemdikbud.go.id/jaringan-dasar"
    catatan: "akses 2026-12-21; materi pendukung"
  - nama: "RFC 791 - Specification of Internet Protocol (IP)"
    url: "https://www.rfc-editor.org/rfc/rfc791"
    catatan: "sumber resmi protokol IP"
  - nama: "RFC 793 - Transmission Control Protocol (TCP)"
    url: "https://www.rfc-editor.org/rfc/rfc793"
    catatan: "sumber resmi protokol TCP"
image: "/images/artikel/pengenalan-internet-jaringan-komputer-kelas-x/cover.svg"
draft: false
---

## Tujuan belajar

Siswa mampu dengan baik:

1. **Menjelaskan secara sederhana apa itu internet dan jaringan komputer** beserta perbedaan keduanya, serta sebutkan contoh aplikasi internet dalam kehidupan sehari-hari.
2. **Membedakan jenis-jenis jaringan** (LAN, WAN, MAN) berdasarkan area coverage, perangkat yang digunakan, dan memberikan contoh kasus masing-masing.
3. **Mengidentifikasi perangkat jaringan dasar** (modem, router, switch, access point) dan menjelaskan fungsinya secara terperinci dalam menyambungkan jaringan.
4. **Menjelaskan fungsi alamat IP** dan protokol komunikasi (TCP/IP) serta perbedaan IPv4 dengan IPv6, serta mengartikan notasi desimal dan heksadesimal.
5. **Menganalisis contoh koneksi internet** dari perangkat pengguna hingga mencapai server tujuan, serta menjelaskan peran setiap perangkat jaringan dalam perjalanan paket data.

![Ilustrasi: laptop siswa terhubung ke router Wi-Fi, modem/ISP, hingga server website di seluruh dunia](/images/artikel/pengenalan-internet-jaringan-komputer-kelas-x/cover.svg)

![Foto saklar jaringan (network switch) dengan kabel Ethernet terpasang di rak server](/images/artikel/pengenalan-internet-jaringan/network-switches-rack.jpg)

*Foto: Saklar jaringan (network switch) dengan indikator LED koneksi pada rak server. Sumber: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Network_switches_arranged_in_a_server_rack_with_visible_LED_lights_indicating_connection_status_and_power_levels.jpg), oleh [Shixart1985](https://commons.wikimedia.org/wiki/User:Shixart1985), lisensi [CC BY 2.0](https://creativecommons.org/licenses/by/2.0). Diakses 2026-12-29. Diperkecil dari ukuran asli (1280px).*

---

## Konsep inti

### 1. Apa itu Internet?

**Internet** (Interconnected Networks) adalah jaringan global yang secara menyala menghubungkan jutaan jaringan komputer independen di seluruh dunia menjadi satu sistem terintegrasi. Konsep internet dirumuskan pada tahun 1960-an oleh DARPA (Defense Advanced Research Projects Agency) AS sebagai proyek *Research* untuk membuat jaringan yang tahan terhadap kegagalan.

**Komponen utama internet:**
- **Protocol Suite (TCP/IP)**: Set standar protokol yang memungkinkan perangkat dari vendor berbeda bisa berkomunikasi. terdiri dari:
  - **TCP (Transmission Control Protocol)**: Mengurus pengiriman data yang andal dengan memastikan paket data tiba lengkap di tujuan, urutkan kembali jika perlu, dan melakukan *retransmission* jika data hilang.
  - **IP (Internet Protocol)**: Mengurus alamatasi dan routing (penentuan jalur) paket data dari sumber ke tujuan berdasarkan alamat IP.

- **DNS (Domain Name System)**: Sistem "telepon" internet yang mengubah nama domain (seperti `google.com`) menjadi alamat IP numerik (seperti `142.250.190.46`). Tanpa DNS, pengguna harus mengingat angka IP untuk setiap website.

- **ISP (Internet Service Provider)**: Perusahaan yang menyediakan akses internet kepada pengguna rumah tangga atau perusahaan (seperti Telkomsel, Indosat, XLink, First Media, dll).

- **NAP (Network Access Point)**: Titik temu di mana jaringan-jaringan besar bertemu dan bertukar paket data di tingkat pusat.

**Perbedaan internet dengan WWW:**
 banyak orang salah menggunakan istilah "internet" dan "world wide web" (www) secara bergantian, tetapi itu berbeda:
- **Internet** = infrastruktur jaringan (seperti jalan tol)
- **WWW** = layanan di atas internet yang menyajikan halaman halaman web dengan menggunakan protokol HTTP/HTML (seperti kereta di dalam jalan tol)

**Aplikasi internet yang kita gunakan setiap hari:**
- **Komunikasi**: Email, WhatsApp, Signal, Zoom, Teams
- **Informasi**: Website berita, Wikipedia, Google Search
- **Entertainment**: Streaming (Netflix, YouTube, Spotify), Gaming Online
- **E-commerce**: Shopee, Tokopedia, Lazada, Amazon
- **Media Sosial**: Facebook, Instagram, Twitter/X, TikTok

### 2. Apa itu Jaringan Komputer?

**Jaringan komputer** adalah rangkaian dua atau lebih perangkat komputer (hardware) yang terhubung bersama melalui media transmisi (kabel atau wireless) dengan tujuan berbagi sumber daya dan bertukar informasi.

**Berdasarkan skala ukuran jaringan:**

| Skala | Jumper Perangkat | Area Coverage | Contoh |
|---|---|---|---|
| **PAN (Personal Area Network)** | 1-10 perangkat | Area sekitar badan (centimeter) | Bluetooth headset, smartwatch, keyboard nirkabel ke laptop |
| **LAN (Local Area Network)** | 2-100+ perangkat | Bangunan satu (rumah, sekolah, lantai) | Jaringan ruang komputer sekolah, jaringan rumah |
| **WAN (Wide Area Network)** | Ribuan hingga jutaan | Kota, negara, benar-benar global | Internet, jaringan perbankan antar cabang, jaringan keberutusan |
| **MAN (Metropolitan Area Network)** | Puluhan hingga ratusan | Seluruh kota/metropolitan | Jaringan kota (city-wide network), jaringan koneksi pusat perusahaan di kota |

**Berdasarkan media transmisi:**
- **Berdasarkan kabel (Guided Transmission Media)**: Kabel tembaga (UTP/STP), fiber optics, coaxiale
- **Berdasarkan nirkabel (Unguided Transmission Media)**: Wi-Fi, Bluetooth, sinyal satelit, seluler (4G/5G)

![Diagram: perbandingan cakupan PAN, LAN, MAN, dan WAN dalam lingkaran konsentris dari perangkat pribadi hingga antarnegara](/images/artikel/pengenalan-internet-jaringan-komputer-kelas-x/jenis-jaringan.svg)

### 3. Jenis-jenis Jaringan berdasarkan Area Coverage (Lanjutan)

Lebih dalam lagi, kita bisa mengelompokkan jaringan berdasarkan **topologi** (susunan fisik perangkat):

**Topologi Jaringan:**
- **Topologi Ring (Cincin)**: Perangkat disusun dalam cincin tertutup. Keunggulan: data bisa pergi kedua arah. Kekurangan: satu kerusakan perangkat bisa memutus seluruh ring.
- **Topologi Star (Bintang)**: Semua perangkat terhubung ke switch/center. Keunggulan: kerusakan satu perangkat tidak memengaruhkan lainnya. Kekurangan: switch menjadi titik kegagalan satu (single point of failure).
- **Topologi Bus (Bus)**: Paket data dikirim ke sepanjang "bus" kabel utama. Keunggulan: sederhana untuk jumlah perangkat sedikit. Kekurangan: kolisi sinyal (signal collision) jika banyak perangkat mengirim sekaligus.
- **Topologi Mesh (Jaringan Mesh)**: Setiap perangkat bisa berkomunikasi dengan perangkat tetangganya. Keunggulan: sangat solid, tidak ada titik kegagalan satu. Digunakan di jaringan nirkabel besar (contoh: sistem nirkabel rumah pintar, jaringan kampus besar).

### 4. Perangkat Jaringan Dasar dan Fungsinya (Lanjutan)

Setiap perangkat jaringan memiliki peran spesifik dalam alur data. Mari kita Pahami lebih detail:

**1. Modem (Modulator-Demodulator)**
- **Fungsi utama**: Merupakan jembatan antara jaringan lokal (Rumah/Perusahaan) dengan jaringan ISP (Provider Internet).
- **Bagaimana kerja**: 
  - Sinyal digital dari komputer (0 dan 1) diubah menjadi sinyal analog yang bisa dilewatkan melalui kabel telpon/ka/kabel kabel koaksial (modulasi).
  - Sinyal analog dari ISP diubah kembali menjadi sinyal digital digital yang bisa dibaca komputer (demodulasi).
- **Jenis Modem**:
  - **Modem DSL**: Menggunakan koneksi telefon tetap (landline).
  - **Modem Kabel**: Menggunakan kabel koaksial TV.
  - **Modem Fiber (ONT)**: Menggunakan fiber optics untuk kecepatan sangat tinggi (gigabit+).
  - **Modem 4G/5G**: Menggunakan jaringan seluler sebagai pengganti kabel.

**2. Router**
- **Fungsi utama**: Menentukan jalur terbaik data akan pergi dan menghubungkan jaringan berbeda satu sama lain.
- **Fitur lanjutannya**:
  - **NAT (Network Address Translation)**: Mengubah alamat IP privat jaringan lokal menjadi alamat IP publik satu saat koneksi internet, dan sebaliknya. Ini adalah alasannya kenapa seluruh perangkat di rumah bisa sharing satu IP publik.
  - **DHCP (Dynamic Host Configuration Protocol)**: Mengasign alamat IP otomatis ke perangkat yang terconnect ke router.
  - **Firewall**: Memblokir atau mengizinkan lalu lintas data berdasarkan aturan keamanan.
  - **Wireless Router**: Menyediakan fitur Access Point bawaan untuk menjalankan Wi-Fi.

**3. Switch (Layer 2 Switch)**
- **Fungsi utama**: Menhubungkan banyak perangkat dalam satu LAN dan mengalir data hanya ke perangkat tujuan yang spesifik (bukan mengirim ke semua seperti hub lama).
- **Cara kerja**: Switch "belajar" alamat MAC dari setiap perangkat yang terhubung. Ketika data tiba, switch akan melihat alamat MAC tujuan dan mengirimkan data hanya ke port yang tepat.
- **Keunggulan terhadap Hub**: Hub mengirim data ke SEMUA perangkat (sekalian), yang menyebabkan kolisi dan kecepatan turun. Switch cerdas.

**4. Access Point (AP)**
- **Fungsi utama**: Mengubah sinyal kabel Ethernet menjadi sinyal nirkabel (Wi-Fi) sehingga perangkat mobile (handphone, laptop) bisa terhubung ke jaringan.
- **Perbedaan dengan Router yang punya fitur Wi-Fi**:
  - **Router Sw**: Biasanya untuk rumah kecil, cukup bagi 10-20 perangkat.
  - **Access Point**: Digunakan untuk jaringan besar (Rumah besar, gedung bertingkat, kampus) karena memiliki daya sinyal lebih kuat dan bisa di-*mesh* (disambungkan satu sama lain) untuk memperluas area penyebab Wi-Fi.

![Diagram: fungsi modem, router, switch, dan access point dalam empat kartu beserta contoh penggunaannya](/images/artikel/pengenalan-internet-jaringan-komputer-kelas-x/perangkat-jaringan.svg)

### 5. Alamat IP (Internet Protocol Address) (Lanjutan)

**Alamat IP** adalah identifikasi numerik unik bagi setiap perangkat yang terhubung ke jaringan yang menggunakan protokol Internet.

**IPv4 (Internet Protocol version 4):**
- **Format**: 32 bit, ditulis desimal dipisah oleh titik (dotted decimal notation).
- **Contoh**: `192.168.1.1` atau `172.16.254.1`
- **Struktur**: 4 bilangan desimal, setiap bilangan rentang 0-255 (8 bit per octet).
- **Total alamat**: 2^32 = sekitar 4,3 miliar alamat (sudah tidak cukup untuk jutaan perangkat IoT sehari ini).
- **Jenis alamat IPv4**:
  - **Public IP**: Alamat yang terlihat dari internet, diberikan oleh ISP.
  - **Private IP**: Alamat dalam jaringan lokal (rumah/sekolah), tidak terlihat dari internet. Rentang umum:
    - `10.0.0.0` - `10.255.255.255` (Class A, besar)
    - `172.16.0.0` - `172.31.255.255` (Class B, menengah)
    - `192.168.0.0` - `192.168.255.255` (Class C, kecil, paling umum di rumah)

**IPv6 (Internet Protocol version 6):**
- **Format**: 128 bit, ditulis heksadesimal dipisah oleh titok (contoh: `2001:0db8:85a3:0000:0000:8a2e:0370:7334`).
- **Alasan diciptakan**: Penampelan alamat IPv4 habis dan kebutuhan perangkat internet semakin melonak (IoT, handphone, laptop, kotak pintar).
- **Total alamat**: 2^128 = angka yang sangat besar (kira-kira 340 undecillion), cukup untuk perangkat setiap butir pasir di dunia.
- **Manfaat IPv6**:
  - Tidak perlu *Network Address Translation* (NAT) karena setiap perangkat bisa punya alamat publik unik.
  - Keamanan bawaan (IPsec).
  - Routing lebih efisien.

**Cara mengubah antara IPv4 dan IPv6:**
- **Dual Stack**: Perangkat mendukung keduanya sekaligus.
- **Tunneling**: Mengemas paket IPv6 dalam paket IPv4 untuk transmisi (teknik sementara).
- **NAT64**: Mengubah alamat IPv6 menjadi IPv4 sebaliknya saat komunikasi.

**Cara mengetahui alamat IP komputer:**
- **Windows**: Ketik `cmd` di search → tulis `ipconfig` → lihat "IPv4 Address"
- **Mac/Linux**: Buka Terminal → ketik `ifconfig` atau `ip a` → lihat inet/
- **Handphone**: Settingan → "Tentang Ponsel" → lihat alamat IP (ada di jaringan Wi-Fi atau seluler)

---

## Contoh Skenario Cara Buka Website di Sekolah

Bayangkan siswa di kelas X ingin membuka website **`https://google.com`** di komputer di lab komputer. Alur data yang terjadi dari awal hingga akhir:

![Diagram: delapan langkah perjalanan paket data dari ketik URL, DNS, NAT di router, ISP, server Google, hingga tampil kembali di layar](/images/artikel/pengenalan-internet-jaringan-komputer-kelas-x/alur-buka-website.svg)

### Tahap 1: Input Pengguna
1. Siswa mengetik `https://google.com` di browser dan menekan **Enter**.
2. Browser melakukan **validasi protokol** (https = HTTP over SSL/TLS = koneksi terenkripsi).

### Tahap 2: Pencarian Alamat (DNS Resolution)
3. Browser mengirim **query DNS** ke DNS Recursor (biasanya disediakan oleh ISP atau Google DNS `8.8.8.8`).
4. DNS Resolver mencari di database hingga menemukan **Authoritative DNS** milik Google.
5. DNS mengembalikan **al IP Google** (misal: `142.250.190.46`).
6. Browser menyimpan ini ke **Cache DNS** agar lebih cepat jika diakses lagi esok harinya.

### Tahap 3: Pengiriman Paket Data (Ke ISP)
7. Komputer lab memiliki **IP privat** misal `192.168.10.5` dan **MAC address** `AA:BB:CC:DD:EE:FF`.
8. Paket data dibuat dengan **Header**:
   - **Source IP**: `192.168.10.5`
   - **Destination IP**: `142.250.190.46`
   - **Source MAC**: `AA:BB:CC:DD:EE:FF` (komputer lab)
   - **Destination MAC**: belum diketahui (tujuan jauh), akan di-ganti di setiap hop

9. Paket data menuju **Switch lab** → switch mengirim ke **Router sekolah** (karena tujuan bukan perangkat dalam LAN samaran).

### Tahap 4: Jalur Router ke Internet
10. **Router sekolah** menerima paket. Lakukan:
    - **NAT**: Mengganti Source IP `192.168.10.5` menjadi **IP publik router** misal `203.155.200.1`.
    - **Routing**: Mencari jalur ke `142.250.190.46` melalui tabel routing interna.
    - **Firewall cek**: Memastikan permintaan ini "sudah diverifikasi" (ada koneksi aktif).

11. Paket data lewat **Modem** rumah/school ke **ISP** (Indosat/Telkom/First Media).

### Tahap 5: Perjalanan di Jaringan Internet
12. Di jaringan ISP, paket lewat **routers pusat**, **fiber optics**, mungkin melalui **satellite** atau **kabel bawah laut** jika lintas benteng.
13. Paket mungkin lewat **10-50 router berbeda** di seluruh dunia sebelum mencapai data center Google.
14. Setiap router mengecek **Header Tujuan** dan meneruskan ke router selanjutnya yang lebih dekat dengan target (proses *routing*).

### Tahap 6: Respons dari Website
15. Server Google menerima paket, menjalankan aplikasi web, dan menghasilkan **halaman hasil search** atau **halaman utama**.
16. Server mengirim paket **balik** ke alamat IP sumber (`203.155.200.1`), lalu NAT di-router mengubah kembali ke `192.168.10.5`.

### Tahap 7: Menampilkan di Layar
17. Paket data tiba di router sekolah → switch → komputer lab.
18. Browser merender (menggambar) halaman Google beserta logo, kotak pencarian, dan tombol.
18. Siswa melihat halaman Google di layar komputer.

*Catatan Penting: Setiap "lompatan" paket data (hop) biasanya memakan waktu 20-100 milidetik. Jadi total waktu dari ketik URL hingga tampil halaman bisa 0.5-4 detik tergantung kecepatan jaringan dan jarak geografis.*

---

## Latihan Interaktif dan Praktik

### Aktivitas 1: Identifikasi Jaringan Rumah (Lapangan)
1. Lihat di sekitar rumah Anda. Listkan minimal 5 perangkat yang terhubung ke Wi-Fi (seperti: handphone, laptop, TV pintar, speaker nirkabel, printer).
2. Temukan **router** di rumah. Coba ketik alamat `192.168.1.1` atau `192.168.0.1` di browser (harus dalam jaringan rumah sama).
3. Login (password biasanya di stiker di belakang router: `admin`/`password` atau `admin`/`admin`).
4. Lihat daftar perangkat yang terhubung (sebagai *client list*). Catat berapa perangkat yang terkoneksi.

### Aktivitas 2: Perbedaan LAN, WAN, dan Internet
1. **Pertanyaan kepelompok**: "Buatlah tabel perbandingan LAN, WAN, dan Internet dari sudut pandang:"
   - Area coverage
   - Pemilik/Operator
   - Kecepatan rata-rata
   - Jenis perangkat utama
2. **Diskusi kelas**: Perbincangan jawaban masing-masing kelompok.

### Aktivitas 3: Menebak dan Mencari Alamat IP
1. **Tahap individu**: Coba ketik perintah `ipconfig` (Windows) atau `ifconfig`/`ip a` (Linux/Mac) di komputer laboratorium.
2. **Tahap pertanyaan**:
   - Alamat IPv4 komputer Anda formatnya seperti angka berapa?
   - Apakah alamat tersebut dimulai dengan `192.168.` atau `10.` atau `172.`? (Ini menunjukkan jaringan privat!)
   - Apa yang terjadi jika Anda ganti jaringan Wi-Fi (seperti ke hotspot handphone)? Apakah alamat IP berubah? (Ini karena DHCP router baru).
3. **Refleksi**: Tulis 2 kalimat tentang apa yang Anda pelajari dari aktivitas ini.

### Aktivitas 4: Merancang Topologi Jaringan Kelas
1. **Tahap tim**: Kelompok 4-5 orang dirancang topologi jaringan kelas X menggunakan perangkat berikut: 1 router, 1 switch 8-port, 1 access point, 12 komputer.
2. **Tahap menggambar**: Gambarkan topologi dengan memperhatikan:
   - Kabel dari wall jack → modem → router
   - Kabel dari router ke switch
   - Kabel dari switch ke masing-masing komputer
   - Kabel dari access point ke switch (untuk Wi-Fi)
3. **Tahap presentasi**: Setiap tim menyampaikan gambaran mereka dan mengapa memilih topologi tersebut.

### Aktivitas 5: Mengevaluasi Keamanan Jaringan Sederhana
1. **Diskusi**: "Apakah jaringan Wi-Fi rumah Anda aman? Jelaskan mengapa ya/tidak."
2. **Poin pembahasan**:
   - Apakah password Wi-Fi kuat (minimal 8 karakter, huruf+angka+symbol)?
   - Apakah enkripsi diterapkan? (WPA2 atau WPA3, jangan WEP yang sudah usang).
   - Apakah pengadminan router dilakukan dengan password yang kuat?
3. **Tugas rumah**: Tanya orang tua tentang password router dan cara mengubahnya, lalu laporkan di kelas esok harinya.

---

## Video pendukung

[Jaringan Komputer & Internet | Informatika Kelas X Kurikulum Merdeka | Ngode with Kang Aldi](https://www.youtube.com/watch?v=XQl9OfA9nLA)

*Catatan akses: video diperiksa 2026-12-29, dapat diputar lewat pemutar YouTube (domain privasi `youtube-nocookie`). Judul/kanal bisa berubah.*

---

## Evaluasi Ujian Sehat

**Soal Pilih Ganda:**

1. **Internet** dan **WWW** (World Wide Web) adalah hal yang sama. Benar/Salah?
   - Jawaban: **Salah** (Internet adalah infrastruktur, WWW adalah layanan di atasnya).

2. **Alamat IP versi 4** terdiri dari berapa bilangan desimal yang dipisah titik?
   - A. 2
   - B. 4
   - C. 6
   - D. 8
   - Jawaban: **B. 4**

3. **Perangkat jaringan** yang berfungsi sebagai "jembatan" ke provider internet adalah:
   - A. Switch
   - B. Router
   - C. Modem
   - D. Access Point
   - Jawaban: **C. Modem**

4. **IP privat** alamat `192.168.1.1` bisa digunakan di internet langsung tanpa perangkat lain. Benar/Salah?
   - Jawaban: **Salah** (perlu di-translat via Router dengan NAT).

5. **Alamat IPv6** menggunakan format berapa bit?
   - A. 32 bit
   - B. 64 bit
   - C. 128 bit
   - D. 256 bit
   - Jawaban: **C. 128 bit**

**Jawaban Singkat:**

6. **Jelaskan perbedaan utama antara Hub dan Switch.**
   - Jawaban contoh: Hub mengirim data ke SEMUA perangkat tanpa seleksi (sebabnya lambat), sedangkan Switch "pintar" dan mengirim data hanya ke perangkat tujuan yang spesifik berdasarkan alamat MAC (sebabnya lebih cepat dan efisien).

7. **Mengapa kita butuh IPv6 jika sudah ada IPv4?**
   - Jawaban contoh: Alamat IPv4 hanya sekitar 4,3 miliar yang sudah cukup, sedangkan IPv6 memiliki kapasitas 340 undecillion alamat untuk memenuhi kebutuhan perangkat IoT dan gadget masa depan.

8. **Tuliskan 2 contoh aplikasi internet di kehidupan sehari-hari dan sebutkan protokolnya.**
   - Jawaban contoh: 
     - WhatsApp (menggunakan protokol TCP untuk pesan, UDP untuk voice/video)
     - Netflix (menggunakan protokol HTTP/HTTPS dan streaming adaptive bitrate)

---

## Cek hasil

- [ ] Aku bisa menjelaskan apa itu internet dan jaringan komputer dengan sederhana.
- [ ] Aku tahu contoh manfaat jaringan di sekolah/rumah.
- [ ] Aku paham istilah dasar yang dipakai (LAN/Wi-Fi/internet).

## Ringkasan

- **Internet** = infrastruktur jaringan global yang menghubungkan jutaan perangkat melalui protokol TCP/IP.
- **WWW** = layanan di internet untuk halaman web, bukan itu sendiri internet.
- **Jaringan komputer** bermacam-macam skala: PAN, LAN, WAN, MAN.
- **Perangkat utama**: Modem (ke ISP), Router (jalur + NAT + DHCP), Switch (hub cerdas LAN), Access Point (Wi-Fi).
- **Alamat IP**: IPv4 (32 bit, angka desimal titik, habis) vs IPv6 (128 bit, heksadesimal, sangat luas).
- **Data** perjalanan dari komputer → switch → router → modem → ISP → internet → server tujuan → balik.

---
