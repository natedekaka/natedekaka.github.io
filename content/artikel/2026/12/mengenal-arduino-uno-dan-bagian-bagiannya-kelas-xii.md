---
title: "Mengenal Arduino Uno dan Bagian-Bagiannya: Dari Port USB sampai Pin Analog"
date: 2026-12-27
publishedAt: "2026-12-27T11:00:00Z"
description: "Tutorial praktik Kelas XII mengenal bagian Arduino Uno: port USB, pin digital/PWM, pin analog, pin daya, reset, LED built-in, serta cek cepat di Wokwi."
kelas: "XII"
elemen: "SK"
topik: ["arduino", "iot", "sistem-komputer", "elektronika-dasar"]
tags: ["informatika-sma", "kelas-xii", "arduino", "arduino-uno", "mikrokontroler", "wokwi", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F (Sistem Komputer)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; Fase F mencakup pemahaman sistem komputer/perangkat dan konteks komputasi; akses 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-27"
  - nama: "Arduino Docs - Arduino Uno Rev3"
    url: "https://docs.arduino.cc/hardware/uno-rev3/"
    catatan: "dokumentasi resmi Arduino; referensi board Uno R3; akses 2026-12-27"
  - nama: "Arduino - What is Arduino?"
    url: "https://www.arduino.cc/en/Guide/Introduction"
    catatan: "dokumentasi resmi Arduino; pengantar platform; akses 2026-12-27"
  - nama: "Wokwi Docs"
    url: "https://docs.wokwi.com/"
    catatan: "dokumentasi resmi Wokwi; simulator untuk praktik; akses 2026-12-27"
image: "/images/artikel/mengenal-arduino-uno-dan-bagian-bagiannya-kelas-xii/cover.svg"
draft: false
---

Sebelum merakit rangkaian, kita perlu kenal “peta” board-nya dulu. Arduino Uno punya banyak pin dan bagian — tapi fungsinya bisa dipahami satu per satu.

Artikel ini adalah tur praktik mengenal **Arduino Uno (Rev3)**: dari port USB sampai pin analog, lalu dicek cepat di Wokwi.

![Ilustrasi Arduino Uno dan bagian-bagiannya](/images/artikel/mengenal-arduino-uno-dan-bagian-bagiannya-kelas-xii/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Menyebutkan bagian utama Arduino Uno dan fungsinya.
- Membedakan pin digital, pin PWM, pin analog, dan pin daya.
- Mengenali port USB, tombol reset, dan LED built-in.
- Melakukan cek cepat board di Wokwi (blink LED built-in).

## Prasyarat

- Pernah melihat/menyimulasikan proyek Arduino sederhana.
- Browser + internet untuk Wokwi.

## Alat & bahan

- Komputer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Referensi foto/diagram Arduino Uno.

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 25–35 menit.
- Tingkat: pemula (Kelas XII).

## Peta bagian Arduino Uno

![Diagram bagian-bagian Arduino Uno](/images/artikel/mengenal-arduino-uno-dan-bagian-bagiannya-kelas-xii/diagram-bagian-arduino-uno.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate (penyederhanaan untuk belajar).*

Bagian penting yang perlu dikenal:

| Bagian | Fungsi singkat |
|---|---|
| **Port USB** | Menghubungkan ke komputer untuk upload program dan/atau daya |
| **Jack daya (DC)** | Sumber daya eksternal (sesuai spesifikasi board) |
| **Mikrokontroler (ATmega328P)** | “Otak” yang menjalankan program |
| **Pin digital (0–13)** | Input/output digital (HIGH/LOW) |
| **Pin PWM (~)** | Pin digital bertanda `~` (3,5,6,9,10,11) bisa `analogWrite()` (PWM) |
| **Pin analog (A0–A5)** | Membaca sinyal analog (`analogRead()`) |
| **Pin daya (5V, 3.3V, GND, VIN)** | Distribusi daya dan ground |
| **Tombol RESET** | Memulai ulang program |
| **LED built-in (L, pin 13)** | LED bawaan untuk tes cepat |

> Catatan: detail bisa berbeda antar versi/clone. Selalu cek dokumentasi board yang kamu pakai.

![Foto board Arduino Uno R3](/images/artikel/mengenal-arduino-uno-dan-bagian-bagiannya-kelas-xii/foto-arduino-uno.jpg)

*Foto: Arduino Uno R3. Sumber: SparkFun Electronics (Flickr)/Wikimedia Commons, [Arduino Uno - R3](https://commons.wikimedia.org/wiki/File:Arduino_Uno_-_R3.jpg), lisensi [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), akses 2026-12-27.*

## Langkah-langkah

### Langkah 1 — Buka Arduino Uno di Wokwi

**Lakukan:**
1. Buka [https://wokwi.com/](https://wokwi.com/) → proyek baru **Arduino Uno**.
2. Amati board virtual di area diagram.

**Hasil yang diharapkan:** Kamu melihat board Arduino Uno di simulator.

![Tangkapan layar proyek Arduino Uno di Wokwi](/images/artikel/mengenal-arduino-uno-dan-bagian-bagiannya-kelas-xii/screenshot-wokwi-arduino.png)

*Gambar: tangkapan layar proyek Arduino Uno di Wokwi (karya sendiri, diambil 2026-12-27). Tampilan dapat berubah.*

### Langkah 2 — Temukan pin daya

**Lakukan:**
1. Cari pin **5V**, **3.3V**, dan **GND**.
2. Ingat: 5V/3.3V adalah sumber daya; GND adalah referensi/ground.

**Hasil yang diharapkan:** Kamu tahu di mana mengambil daya dan GND.

### Langkah 3 — Temukan pin digital, PWM, dan LED built-in

**Lakukan:**
1. Cari pin digital 0–13.
2. Perhatikan pin bertanda **~** (PWM).
3. Coba tes cepat LED built-in (pin 13) dengan kode:

```cpp
void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}
```

**Hasil yang diharapkan:** LED built-in berkedip; kamu yakin pin 13 berfungsi.

### Langkah 4 — Temukan pin analog

**Lakukan:**
1. Cari pin **A0–A5**.
2. Ingat: pin ini biasa dipakai untuk sensor analog (`analogRead()`).
3. Hubungkan dengan pengalaman potensiometer (A0) dari praktik sebelumnya.

**Hasil yang diharapkan:** Kamu bisa membedakan kapan pakai pin digital vs analog.

### Langkah 5 — Buat catatan peta pin

**Lakukan:** Tulis ringkasanmu sendiri (contoh):

- Daya: 5V, 3.3V, GND
- Digital: 0–13
- PWM: 3,5,6,9,10,11
- Analog: A0–A5
- Tes cepat: LED L = pin 13

**Hasil yang diharapkan:** Kamu punya “peta cepat” untuk praktik berikutnya.

## Verifikasi hasil

- [ ] Kamu bisa menunjuk port USB dan tombol reset.
- [ ] Kamu bisa menunjuk pin 5V, GND, digital, dan analog.
- [ ] Kamu tahu pin mana yang PWM (~).
- [ ] Kamu berhasil menjalankan blink LED built-in.

## Troubleshooting / kesalahan umum

- **Gejala:** Bingung pin mana yang dipakai. → **Penyebab:** belum bedakan jenis pin. → **Solusi:** mulai dari kebutuhan: digital ON/OFF, PWM untuk redup-terang, analog untuk baca sensor.
- **Gejala:** LED eksternal tidak nyala tapi built-in nyala. → **Penyebab:** rangkaian eksternal salah. → **Solusi:** cek jalur breadboard/resistor/polaritas.
- **Gejala:** Sensor analog salah baca. → **Penyebab:** masuk pin digital. → **Solusi:** gunakan A0–A5.
- **Gejala:** Salah board. → **Penyebab:** Uno vs ESP32 beda pin/fitur. → **Solusi:** cek label board di Wokwi.

## Tantangan lanjutan

1. Coba blink di pin digital lain (bukan 13) dengan LED eksternal.
2. Coba PWM di pin ~9 untuk fade LED.
3. Coba baca potensiometer di A0 dan tampilkan di Serial Monitor.
4. Bandingkan secara singkat dengan ESP32: apa perbedaan mencoloknya?

## Video pembelajaran

[An Introduction to the Arduino (Make:)](https://www.youtube.com/watch?v=CqrQmQqpHXc)

[Arduino Tutorial 1: Setting Up and Programming the Arduino for Absolute Beginners (Paul McWhorter)](https://www.youtube.com/watch?v=fJWR7dBuc18)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris sebagai pelengkap praktik.

## Ringkasan

- Arduino Uno punya bagian utama: USB, daya, MCU, pin digital/PWM, pin analog, pin daya, reset, LED built-in.
- Pin digital untuk sinyal ON/OFF, pin PWM untuk kontrol “analog-like”, pin analog untuk baca sensor.
- Mengenal peta board membuat praktik rangkaian berikutnya lebih cepat dan minim salah.
