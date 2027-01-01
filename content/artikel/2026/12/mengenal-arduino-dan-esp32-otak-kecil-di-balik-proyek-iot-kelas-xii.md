---
title: "Mengenal Arduino dan ESP32: Otak Kecil di Balik Proyek IoT"
date: 2026-12-27
publishedAt: "2026-12-27T03:00:00Z"
description: "Materi teori Kelas XII tentang Arduino dan ESP32: pengertian, peran dalam IoT, perbandingan, contoh skenario, kesalahan umum, dan latihan."
kelas: "XII"
elemen: "SK"
topik: ["iot", "sistem-komputer", "mikrokontroler"]
tags: ["informatika-sma", "kelas-xii", "iot", "arduino", "esp32", "mikrokontroler", "sistem-komputer"]
seri:
  id: iot-wokwi-dasar
  judul: "IoT Wokwi Dasar"
  bagian: 1
  total: 6
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F (Sistem Komputer)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; Fase F mencakup pemahaman sistem komputer/perangkat dan konteks komputasi; akses 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-27"
  - nama: "Arduino - What is Arduino?"
    url: "https://www.arduino.cc/en/Guide/Introduction"
    catatan: "dokumentasi resmi/primer Arduino; pengantar platform Arduino; akses 2026-12-27"
  - nama: "Arduino Docs - Arduino Uno Rev3"
    url: "https://docs.arduino.cc/hardware/uno-rev3/"
    catatan: "dokumentasi resmi Arduino; gambaran board Uno R3; akses 2026-12-27"
  - nama: "Espressif - ESP32 Product Overview"
    url: "https://www.espressif.com/en/products/socs/esp32"
    catatan: "sumber resmi/primer Espressif; gambaran fitur ESP32 (termasuk konektivitas); akses 2026-12-27"
image: "/images/artikel/mengenal-arduino-dan-esp32-otak-kecil-di-balik-proyek-iot-kelas-xii/cover.svg"
draft: false
---

Lampu yang menyala otomatis saat gelap, sensor suhu yang mengirim data ke dashboard, atau alat penyiram tanaman yang aktif saat tanah kering — semua itu contoh proyek IoT (Internet of Things). Di balik proyek seperti ini, sering ada "otak kecil" berupa board mikrokontroler.

Dua nama yang paling sering ditemui pemula adalah **Arduino** dan **ESP32**. Keduanya populer, tapi punya karakter dan kegunaan yang sedikit berbeda.

![Ilustrasi Arduino dan ESP32 sebagai board untuk proyek IoT](/images/artikel/mengenal-arduino-dan-esp32-otak-kecil-di-balik-proyek-iot-kelas-xii/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mempelajari materi ini, kamu dapat:

- Menjelaskan apa itu mikrokontroler/board pengembangan secara sederhana.
- Menjelaskan peran Arduino dan ESP32 dalam proyek IoT.
- Membandingkan Arduino (mis. Uno) dan ESP32 berdasarkan kebutuhan proyek.
- Mengidentifikasi contoh skenario penggunaan yang cocok untuk masing-masing board.
- Menghindari kesalahpahaman umum saat memilih board.

## Konsep inti

### Apa itu “otak kecil” (mikrokontroler/board)?

**Mikrokontroler** adalah chip komputer kecil yang bisa membaca input, memproses logika sederhana, lalu mengendalikan output. Pada praktik pembelajaran, mikrokontroler biasanya dipakai dalam bentuk **board pengembangan** (development board) yang sudah dilengkapi pin, port USB, dan komponen pendukung sehingga mudah digunakan.

Dalam konteks IoT, alur dasarnya:

**Sensor/input → board memproses → output/aktuator dan/atau data dikirim ke jaringan.**

![Diagram peran board mikrokontroler dalam proyek IoT](/images/artikel/mengenal-arduino-dan-esp32-otak-kecil-di-balik-proyek-iot-kelas-xii/diagram-arduino-esp32-iot.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

### Arduino

**Arduino** adalah platform prototipe elektronik open-source yang memudahkan orang membuat proyek interaktif. Ekosistem Arduino mencakup board, perangkat lunak, dan dokumentasi.

Contoh board yang sangat umum: **Arduino Uno R3**. Arduino sering dipilih untuk belajar dasar kendali input-output (mis. baca tombol/sensor, nyalakan LED, kendalikan relay) karena ekosistem dan contohnya banyak.

![Foto board Arduino Uno R3](/images/artikel/mengenal-arduino-dan-esp32-otak-kecil-di-balik-proyek-iot-kelas-xii/foto-arduino-uno-r3.jpg)

*Foto: Arduino Uno R3. Sumber: SparkFun Electronics (Flickr)/Wikimedia Commons, [Arduino Uno - R3](https://commons.wikimedia.org/wiki/File:Arduino_Uno_-_R3.jpg), lisensi [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), akses 2026-12-27.*

### ESP32

**ESP32** adalah seri SoC (System on a Chip) dari Espressif yang populer untuk aplikasi IoT/embedded. Salah satu daya tarik utama ESP32 adalah dukungan konektivitas seperti **Wi-Fi dan Bluetooth** (tergantung varian/modul/board), sehingga cocok untuk proyek yang perlu mengirim data atau terhubung ke jaringan.

ESP32 tersedia dalam berbagai modul dan board pengembangan (mis. keluarga DevKit). Karena variasinya banyak, detail pin/tegangan/fitur perlu dicek sesuai board yang dipakai.

## Perbandingan Arduino Uno vs ESP32 (umum)

| Aspek | Arduino Uno (contoh umum) | ESP32 (umum, tergantung varian/board) |
|---|---|---|
| Jenis | Board mikrokontroler (ekosistem Arduino) | SoC/board mikrokontroler dengan konektivitas |
| Kekuatan utama | Sederhana, populer untuk belajar dasar I/O | Kuat untuk IoT, konektivitas Wi-Fi/Bluetooth |
| Konektivitas jaringan | Tidak bawaan Wi-Fi/Bluetooth (perlu modul tambahan) | Umumnya mendukung Wi-Fi + Bluetooth |
| Kebutuhan proyek cocok | Kendali sensor/aktuator lokal, belajar dasar | Monitoring/kontrol jarak jauh, kirim data ke jaringan |
| Tegangan kerja logika | Umum 5V (Uno) | Umum 3.3V (perlu perhatian kompatibilitas) |
| Kompleksitas pemula | Ramah pemula | Ramah, tapi perlu paham jaringan/varian board |
| Catatan penting | Banyak contoh & shield/modul | Pilih board/varian sesuai kebutuhan; cek datasheet |

> Catatan: tabel ini gambaran umum untuk pengenalan. Spesifikasi detail (pin, ADC, clock, memori, tegangan) **berbeda antar model/varian** — selalu cek dokumentasi resmi board/SoC yang dipakai.

## Contoh skenario (teori)

### Skenario 1: Lampu otomatis (lokal)
- **Input:** sensor cahaya.
- **Proses:** board membaca nilai sensor dan membandingkan ambang batas.
- **Output:** LED/relay lampu menyala saat gelap.
- **Board cocok:** Arduino Uno sudah cukup (tidak butuh internet).

### Skenario 2: Monitoring suhu ke dashboard
- **Input:** sensor suhu.
- **Proses:** board membaca data berkala.
- **Output:** data dikirim ke server/dashboard; bisa ada notifikasi.
- **Board cocok:** ESP32 lebih cocok karena kebutuhan konektivitas jaringan.

### Skenario 3: Belajar dasar tombol dan buzzer
- **Input:** tombol.
- **Proses:** jika ditekan, jalankan logika.
- **Output:** buzzer bunyi.
- **Board cocok:** Arduino Uno sangat cocok untuk pengenalan.

## Kesalahan umum

- **Mengira Arduino dan ESP32 “sama persis”.** Keduanya sama-sama board mikrokontroler, tapi fitur (terutama konektivitas) dan detail teknisnya berbeda.
- **Memilih board tanpa melihat kebutuhan.** Kalau proyek butuh Wi-Fi, ESP32 sering lebih praktis; kalau hanya I/O lokal, Arduino Uno bisa cukup.
- **Lupa soal tegangan.** Banyak board Arduino Uno bekerja di 5V, sementara ESP32 umumnya 3.3V. Jangan asal sambung tanpa cek spesifikasi.
- **Terlalu fokus “board populer” bukan “kebutuhan proyek”.** Mulai dari kebutuhan: input apa, output apa, perlu internet atau tidak.
- **Menganggap IoT selalu rumit.** IoT bisa dimulai dari konsep sederhana: sensor → proses → aksi/data.

## Video pembelajaran

[You can learn Arduino in 15 minutes. (Afrotechmods)](https://www.youtube.com/watch?v=nL34zDTPkcs)

[Introduction to ESP32 - Getting Started (DroneBot Workshop)](https://www.youtube.com/watch?v=xPlN_Tk3VLQ)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris sebagai pelengkap pengenalan (bukan tutorial praktik langkah-langkah di artikel ini).

## Latihan singkat

1. Jelaskan dengan bahasamu sendiri apa peran mikrokontroler dalam proyek IoT.
2. Sebutkan 2 perbedaan utama Arduino Uno dan ESP32.
3. Kamu ingin membuat alat monitor kelembapan tanah yang mengirim data ke HP lewat Wi-Fi. Board mana yang lebih cocok? Mengapa?
4. Kamu ingin membuat lampu belajar yang menyala saat tombol ditekan (tanpa internet). Board mana yang cukup? Mengapa?
5. Mengapa penting mengecek tegangan kerja board sebelum menghubungkan komponen?

## Ringkasan

- Arduino dan ESP32 adalah board/ekosistem mikrokontroler populer untuk proyek elektronik dan IoT.
- Keduanya berperan sebagai “otak kecil”: membaca input, memproses logika, lalu mengendalikan output atau mengirim data.
- **Arduino Uno** cocok untuk belajar dasar I/O lokal; **ESP32** unggul saat proyek butuh konektivitas Wi-Fi/Bluetooth.
- Pilih board berdasarkan kebutuhan proyek, dan selalu cek dokumentasi resmi untuk spesifikasi detail.
