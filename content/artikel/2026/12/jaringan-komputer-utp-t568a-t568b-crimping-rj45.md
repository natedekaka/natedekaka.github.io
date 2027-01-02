---
title: "Jaringan Komputer: Kabel UTP/STP, Standar T568A/T568B, dan Praktik Crimping RJ-45"
date: 2026-12-20
publishedAt: "2026-12-20T11:48:06Z"
description: "Mengenal kabel UTP dan STP, urutan pinout T568A/T568B, perbedaan straight-through dan crossover, serta langkah praktik crimping RJ-45 lengkap dengan cara mendiagnosis kabel bermasalah."
kelas: "XI"
elemen: "JKI"
topik: ["jaringan-komputer"]
tags: ["informatika-sma", "kelas-xi", "jaringan-komputer"]
sumber:
  - nama: "Kemendikdasmen - Buku Teks Informatika Kelas XI"
    url: "https://buku.kemdikbud.go.id/"
    catatan: "Sumber utama kurikulum Informatika SMA; verifikasi bab Jaringan Komputer dan Internet di buku resmi"
  - nama: "TIA - ANSI/TIA-568 (standar pengkabelan terstruktur dan pinout T568A/T568B)"
    url: "https://www.tiaonline.org/"
    catatan: "Standar resmi; dokumen lengkap berbayar di toko TIA"
  - nama: "IEEE - IEEE 802.3 (standar Ethernet)"
    url: "https://standards.ieee.org/"
    catatan: "Standar resmi; definisi sinyal per pin untuk 10BASE-T hingga 1000BASE-T"
  - nama: "Wikipedia - ANSI/TIA-568 (ringkasan pinout dan kategori kabel)"
    url: "https://en.wikipedia.org/wiki/ANSI/TIA-568"
    catatan: "Akses 2026-12-20; sumber pelengkap, bukan acuan utama"
draft: false
---

Kabel yang rapi dan benar urutannya adalah fondasi jaringan yang stabil. Banyak kasus "internet lambat" atau "LAN sering putus" di lab sekolah ternyata berawal dari konektor RJ-45 yang dipasang sembarangan. Artikel ini membahas pengkabelan twisted pair dari dasar sampai praktik crimping.

![Ilustrasi: komputer terhubung ke switch dengan kabel jaringan, diuji memakai LAN tester](/images/artikel/jaringan-komputer-utp-t568a-t568b-crimping-rj45/cover.svg)

![Foto alat pengupas kabel, LAN tester, LSA-tool, dan crimping tool untuk konektor RJ45](/images/artikel/utp-crimping/rj45-crimping-tools.jpg)

*Foto: Alat pengupas kabel, LAN tester, LSA-tool, dan crimping tool untuk konektor RJ45/RJ11. Sumber: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cable_stripper,_cable_tester_%28RJ45,_RJ11%29,_LSA-Tool_and_crimping_tool.jpg), oleh [heimnetzwerke.net](https://heimnetzwerke.net/heimnetzwerk-mediathek/), lisensi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0). Diakses 2026-12-29. Diperkecil dari ukuran asli (1280px).*

## Ringkas cepat

- **UTP Cat 5e/6** sudah cukup untuk lab sekolah.
- **Straight-through** (ujung A = ujung B) dipakai untuk PC ↔ switch.
- Kunci crimping: urutan warna benar, kawat menyentuh ujung konektor, lalu tes dengan LAN tester.

## Sebelum praktik

- **Prasyarat:** tahu fungsi dasar LAN (PC, switch, kabel).
- **Alat & bahan:** kabel UTP, konektor RJ-45, tang crimping, LAN tester, (opsional) stripper.
- **Estimasi waktu:** 20–40 menit (pemula).
- **Keamanan:** hati-hati saat mengupas/memotong kabel; jangan menekan tang crimping ke arah jari.

## Tujuan belajar

Setelah mempelajari artikel ini, siswa diharapkan dapat:

- Membedakan kabel **UTP** dan **STP** beserta kapan masing-masing digunakan.
- Menyebutkan kategori kabel twisted pair (Cat 5e, 6, 6A, 8) dan hubungannya dengan kecepatan jaringan.
- Menjelaskan urutan warna pinout **T568A** dan **T568B** pada konektor 8P8C (RJ-45).
- Membedakan kabel **straight-through** dan **crossover** serta menentukan kapan dipakai.
- Melakukan **crimping** RJ-45 dengan benar dan mendiagnosis kesalahan pemasangan dengan LAN tester.

## Konsep inti

### 1. UTP dan STP: bersaudara tapi berbeda

Kabel jaringan yang paling umum adalah **twisted pair** (pasangan berpilin): delapan kawat tembaga yang disusun berpasangan dan dipilin. Putaran (twist) bukan hiasan atau agar rapi, melainkan untuk **menekan interferensi elektromagnetik** dan *crosstalk* antar kawat.

| Aspek | UTP (Unshielded Twisted Pair) | STP (Shielded Twisted Pair) |
|---|---|---|
| Pelindung | Tidak ada, hanya jaket luar | Ada foil/lapisan logam per pasang atau keseluruhan |
| Harga | Lebih murah | Lebih mahal |
| Fleksibilitas | Lentur, mudah dipasang | Lebih kaku dan tebal |
| Ketahanan interferensi | Cukup untuk kantor/sekolah | Lebih baik di lingkungan berderau (pabrik, dekat motor listrik) |
| Pemasangan | Cukup krim biasa | Perlu grounding yang benar agar pelindung bekerja |

Untuk lab sekolah, **UTP** hampir selalu cukup. STP dipilih bila kabel melewati area dengan gangguan elektromagnetik tinggi, dan pemasangannya harus memperhatikan *grounding*.

> Catatan istilah: konektor yang kita pakai sehari-hari sebenarnya bernama **8P8C** (8 posisi, 8 kontak), bukan "RJ-45" secara resmi. Dalam praktik sekolah, istilah RJ-45 sudah umum dipakai.

### 2. Kategori kabel dan kecepatannya

| Kategori | Bandwidth | Pemakaian umum |
|---|---|---|
| Cat 3 | 16 MHz | Telepon, 10BASE-T (jaringan lama) |
| Cat 5 | 100 MHz | 100BASE-TX (Fast Ethernet) |
| Cat 5e | 100 MHz (spesifikasi lebih ketat) | 1000BASE-T (Gigabit Ethernet) |
| Cat 6 | 250 MHz | Gigabit; 10GBASE-T jarak pendek |
| Cat 6A | 500 MHz | 10GBASE-T hingga 100 m |
| Cat 8 | 2000 MHz | 25/40GBASE-T jarak pendek, umumnya data center |

Panjang maksimum kabel horizontal untuk Ethernet tembaga adalah **100 meter** total (sekitar 90 m kabel terpasang + patch cord). Lebih dari itu, sinyal melemah dan koneksi turun kecepatan atau putus.

### 3. Delapan kawat, empat pasang, kode warna

Isi kabel UTP adalah empat pasang kawat, tiap pasang terdiri dari satu warna padat dan satu warna putih bergaris warna sama:

| Pasangan | Warna | Dipakai untuk 10/100 Mbps |
|---|---|---|
| 1 | Biru / putih-biru | Tidak (kecuali telepon) |
| 2 | Oranye / putih-oranye | Ya (satu arah) |
| 3 | Hijau / putih-hijau | Ya (arah sebaliknya) |
| 4 | Coklat / putih-coklat | Tidak |

Pada Ethernet 10/100 Mbps hanya **dua pasang** yang membawa data: pasangan pada pin 1-2 dan pin 3-6. Gigabit (1000BASE-T) memakai **keempat pasangan** sekaligus.

### 4. Pinout T568A dan T568B

Kedua standar ini sama-sama benar; yang penting **satu kabel memakai urutan yang konsisten dan cocok di kedua ujungnya**.

| Pin | T568A | T568B | Fungsi 10/100BASE-T | Fungsi 1000BASE-T |
|---|---|---|---|---|
| 1 | putih-hijau | putih-oranye | TX+ | BI_DA+ |
| 2 | hijau | oranye | TX− | BI_DA− |
| 3 | putih-oranye | putih-hijau | RX+ | BI_DB+ |
| 4 | biru | biru | tidak dipakai | BI_DC+ |
| 5 | putih-biru | putih-biru | tidak dipakai | BI_DC− |
| 6 | oranye | hijau | RX− | BI_DB− |
| 7 | putih-coklat | putih-coklat | tidak dipakai | BI_DD+ |
| 8 | coklat | coklat | tidak dipakai | BI_DD− |

Perbedaan A dan B hanya pada **pasangan 2 dan 3 (oranye dan hijau) yang saling ditukar**. Standar TIA merekomendasikan T568A untuk kabel horizontal, sementara T568B sangat umum di praktik lapangan (misalnya di Indonesia) dan wajib konsisten dalam satu instalasi.

![Diagram: perbandingan urutan warna pin 1-8 pada T568A dan T568B, pasangan oranye dan hijau bertukar posisi](/images/artikel/jaringan-komputer-utp-t568a-t568b-crimping-rj45/pinout-t568a-t568b.svg)

### 5. Straight-through vs crossover

| Jenis kabel | Ujung A | Ujung B | Dipakai untuk |
|---|---|---|---|
| Straight-through | T568A | T568A | Perangkat **berbeda**: PC ↔ switch/hub, switch ↔ router, wall jack ↔ PC |
| | atau T568B | T568B | |
| Crossover | T568A | T568B | Perangkat **sejenis**: PC ↔ PC, switch ↔ switch, router ↔ router |

Mengapa berbeda? Perangkat yang berbeda sudah dirancang dengan pin kirim dan terima yang berlawanan, sehingga kabel lurus cukup. Perangkat sejenis memiliki pin kirim di posisi sama, jadi pasangan kirim dan terima harus disilang.

![Diagram: pada straight-through pin terhubung lurus, pada crossover pasangan TX dan RX disilangkan](/images/artikel/jaringan-komputer-utp-t568a-t568b-crimping-rj45/straight-vs-crossover.svg)

> Perangkat modern umumnya memiliki **Auto-MDIX**, fitur yang mendeteksi otomatis dan menyesuaikan jenis kabel. Karena itu crossover jarang dibutuhkan saat ini, tetapi konsepnya tetap penting dipahami untuk ujian dan troubleshooting perangkat lama.

### 6. Praktik crimping RJ-45

**Alat dan bahan:** kabel UTP, konektor RJ-45, tang crimping, LAN tester, (opsional) alat pengupas kabel.

**Langkah kerja (ikuti urut):**

1. **Ukur dan potong** kabel sesuai kebutuhan, tambahkan sedikit panjang cadangan.  
   *Hasil yang diharapkan:* ujung kabel rata.
2. **Kupas jaket luar** sekitar 2–3 cm. Hati-hati jangan sampai melukai kawat tembaga.  
   *Hasil yang diharapkan:* 8 kawat terlihat utuh (tidak ada tembaga tergores).
3. **Susun kawat** sesuai standar pilihan (T568A atau T568B), lalu luruskan dan rapatkan.  
   *Cek:* urutan warna sudah sama persis dengan tabel pinout.
4. **Potong rata** ujung kawat sekitar 1–1,5 cm agar semua ujung sejajar.  
   *Hasil yang diharapkan:* semua ujung kawat satu garis.
5. **Masukkan ke konektor RJ-45** dengan kunci plastik menghadap ke bawah dan pin 1 paling kiri. Pastikan tiap kawat masuk jalurnya, menyentuh ujung tembaga, dan jaket luar ikut masuk sedikit.  
   *Cek:* lihat dari ujung transparan konektor, tembaga terlihat menyentuh depan.
6. **Cek ulang urutan warna** sebelum dikunci. Ini kesalahan paling umum.  
   *Cek cepat:* bandingkan lagi pin 1 sampai 8.
7. **Kunci dengan tang crimping** dengan tekanan penuh sampai terdengar "klik".  
   *Hasil yang diharapkan:* konektor tidak bisa ditarik lepas.
8. **Ulangi untuk ujung kedua.** Straight-through: urutan sama. Crossover: A di satu ujung, B di ujung lain.
9. **Tes dengan LAN tester.** Nyalakan, pasang kedua ujung, perhatikan urutan lampu.  
   *Hasil yang diharapkan (straight-through):* lampu menyala berurutan 1-2-3-4-5-6-7-8 di kedua sisi.

### 7. Video pendukung

Dua video pilihan, siap diputar langsung di halaman ini.

**Animasi (144 detik) - ITTech-Lab:**

[RJ45 Cable Wiring Explained: T568B Color Code, Crimping & Testing (Animated Guide)](https://www.youtube.com/watch?v=fDdbh10cXkk)

Animasi urutan warna T568B, proses crimping, dan pengujian kabel.

**Praktik nyata (6 menit 53 detik) - mr gion channel:**

[Tutorial cara crimping kabel UTP RJ45/ kabel LAN](https://www.youtube.com/watch?v=JDiybTG9dGY)

Peragaan langsung dari pengupasan kabel, penyusunan warna, pemasangan konektor, sampai tes koneksi.

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-20. Judul, penyedia, atau ketersediaan video dapat berubah; bila pemutar tidak tersedia, cari dengan kata kunci yang sama di YouTube.

## Contoh

### Skenario 1: Lampu tester mati di pin tertentu

Hasil tester: ujung A dan B sama-sama mati pada lampu pin 4. Artinya kawat biru kemungkinan **putus** atau tidak tertusuk pin konektor. Solusi: potong konektor, pasang ulang, pastikan semua kawat menyentuh ujung konektor sebelum dikunci.

### Skenario 2: Urutan lampu tertukar

Lampu tester menyala 1, 2, 6, 3, 4, 5, 7, 8. Ini tanda **pasangan oranye dan hijau tertukar** (3 dan 6). Kabel ini bahkan bisa saja "berfungsi" sebagai crossover tak sengaja, tetapi tidak sesuai standar. Solusi: crimping ulang dengan urutan benar.

### Skenario 3: Kabel hanya mencapai 100 Mbps

Koneksi berjalan di 100 Mbps padahal switch dan PC mendukung Gigabit. Ini khas masalah pada **pin 4, 5, 7, 8** (pasangan biru dan coklat) yang tidak terkoneksi sempurna, karena Gigabit butuh keempat pasangan. Solusi: periksa semua pin dengan tester, ganti konektor.

### Skenario 4: Lampu menyala ganda di satu ujung

Dua lampu menyala bersamaan pada satu pin berarti ada **short** (dua kawat saling bersentuhan) di dalam konektor. Biasanya terjadi karena jaket luar dikupas terlalu panjang sehingga kawat terbuka di luar konektor. Solusi: potong dan pasang ulang dengan panjang kupas yang tepat.

## Kesalahan umum

- Mengupas jaket terlalu dalam sehingga kawat tembaga tergores atau putus.
- Tidak memastikan semua kawat menyentuh ujung konektor sebelum dikunci.
- Membalik arah pandang konektor sehingga pin 1 dan pin 8 tertukar.
- Mencampur standar: satu ujung T568A, ujung lain T568B, padahal niatnya straight-through.
- Menggunakan tang crimping yang aus sehingga pin tidak menembus kawat.

## Latihan singkat

1. Tuliskan urutan warna T568B dari pin 1 sampai 8 dari ingatan, lalu bandingkan dengan tabel.
2. Pasangan warna apa yang tertukar antara T568A dan T568B?
3. Untuk menghubungkan PC langsung ke switch, kabel apa yang dipakai? Bagaimana jika PC ke PC?
4. Saat tester menunjukkan pin 1, 2, 3, dan 6 normal tetapi 4, 5, 7, 8 mati, koneksi kecepatan berapa yang masih mungkin berjalan? Jelaskan.
5. **Praktik lab:** buat satu kabel straight-through dengan crimping, tes dengan LAN tester, lalu dokumentasikan hasilnya di LKPD.

## Verifikasi hasil

- [ ] Urutan warna kedua ujung sesuai standar yang dipilih (A-A atau B-B untuk straight-through).
- [ ] LAN tester menunjukkan urutan lampu benar (1 sampai 8).
- [ ] Konektor terkunci rapat (tidak mudah lepas saat ditarik pelan).
- [ ] Kabel bisa dipakai untuk koneksi PC ↔ switch (link/LED jaringan menyala).

Jika gagal, lihat bagian **Contoh/Skenario** dan **Kesalahan umum** di atas, lalu crimping ulang.

## Ringkasan

- Twisted pair memakai putaran pasangan untuk menekan interferensi; UTP cukup untuk sekolah, STP untuk area berderau tinggi.
- Kategori kabel (Cat 5e, 6, 6A, 8) menentukan bandwidth dan kecepatan jaringan yang didukung.
- T568A dan T568B sama-sama sah; bedanya hanya pada pertukaran pasangan oranye dan hijau. Konsistensi di kedua ujung adalah kunci.
- Straight-through untuk perangkat berbeda, crossover untuk perangkat sejenis.
- Crimping yang benar: susun urutan, pastikan kawat menyentuh ujung konektor, kunci penuh, lalu uji dengan tester.

**Kamu sudah bisa kalau:** kamu bisa membuat 1 kabel straight-through yang lulus tes LAN tester.
