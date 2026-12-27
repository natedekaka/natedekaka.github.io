---
title: "Mengenal ESP32 dan Bagian-Bagiannya"
date: 2026-12-27
publishedAt: "2026-12-27T12:00:00Z"
description: "Tutorial praktik Kelas XII mengenal bagian ESP32: port USB, modul ESP32, pin GPIO, pin daya 3V3/GND, tombol EN/BOOT, serta cek cepat blink di Wokwi."
kelas: "XII"
elemen: "SK"
topik: ["esp32", "iot", "sistem-komputer", "elektronika-dasar"]
tags: ["informatika-sma", "kelas-xii", "esp32", "iot", "mikrokontroler", "wokwi", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F (Sistem Komputer)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; Fase F mencakup pemahaman sistem komputer/perangkat dan konteks komputasi; akses 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-27"
  - nama: "Espressif - ESP32 Series"
    url: "https://www.espressif.com/en/products/socs/esp32"
    catatan: "sumber resmi/primer Espressif; gambaran ESP32 dan fitur konektivitas; akses 2026-12-27"
  - nama: "Espressif - ESP32-DevKitC Getting Started"
    url: "https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32/esp32-devkitc/index.html"
    catatan: "dokumentasi resmi Espressif; contoh board DevKitC (referensi umum); akses 2026-12-27"
  - nama: "Wokwi Docs - ESP32"
    url: "https://docs.wokwi.com/parts/board-esp32-devkit-c-v4"
    catatan: "dokumentasi resmi Wokwi; referensi board ESP32 di simulator; akses 2026-12-27"
image: "/images/artikel/mengenal-esp32-dan-bagian-bagiannya-kelas-xii/cover.svg"
draft: false
---

ESP32 sering dipakai untuk proyek IoT karena punya Wi-Fi dan Bluetooth. Tapi sebelum pakai fitur "internet"-nya, kita perlu kenal dulu bagian-bagian board-nya: mana port USB, mana pin daya, mana GPIO, dan tombol apa saja yang ada.

Tutorial ini adalah tur praktik mengenal ESP32 (contoh umum board DevKit) lewat Wokwi.

![Ilustrasi board ESP32](/images/artikel/mengenal-esp32-dan-bagian-bagiannya-kelas-xii/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Menyebutkan bagian utama board ESP32 dan fungsinya.
- Mengenali pin daya (3V3, GND, 5V/VIN), GPIO, dan port USB.
- Mengenali tombol EN/RESET dan BOOT.
- Melakukan cek cepat blink LED di Wokwi.

## Prasyarat

- Sudah mengenal dasar Arduino/mikrokontroler.
- Browser + internet untuk Wokwi.

## Alat & bahan

- Komputer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Referensi foto/diagram board ESP32.

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 25–35 menit.
- Tingkat: pemula (Kelas XII).

## Konsep singkat

**ESP32** adalah keluarga SoC/mikrokontroler dari Espressif dengan fitur konektivitas seperti Wi-Fi dan Bluetooth (tergantung varian). ESP32 dijual dalam berbagai modul dan board pengembangan (mis. DevKitC). Karena variannya banyak, **label pin bisa berbeda** antar board — jadi biasakan cek pinout board yang kamu pakai.

Poin penting:
- Umumnya logika ESP32 bekerja di **3.3V** (bukan 5V).
- Banyak pin bersifat **GPIO** (bisa input/output) dan sebagian punya fungsi tambahan (ADC, touch, dll. tergantung pin).

![Diagram bagian-bagian ESP32 (contoh umum DevKit)](/images/artikel/mengenal-esp32-dan-bagian-bagiannya-kelas-xii/diagram-bagian-esp32.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate (contoh umum; pinout berbeda per varian/board).*

![Foto board berbasis ESP32 (contoh keluarga ESP32)](/images/artikel/mengenal-esp32-dan-bagian-bagiannya-kelas-xii/foto-esp32-board.jpg)

*Foto: contoh board berbasis ESP32 (ESP32-CAM, keluarga ESP32). Sumber: Nowforever/Wikimedia Commons, [ESP32-CAM](https://commons.wikimedia.org/wiki/File:ESP32-CAM.jpg), lisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), akses 2026-12-27. Catatan: bentuk/pinout berbeda dari board DevKit yang dipakai di simulasi.*

## Bagian-bagian penting (umum)

| Bagian | Fungsi singkat |
|---|---|
| **Port USB / Micro-USB** | Daya dan upload program (tergantung board) |
| **Modul/chip ESP32** | "Otak" (CPU + Wi-Fi + Bluetooth) |
| **Pin GPIO** | Pin input/output serbaguna (fungsi bisa beda tiap pin) |
| **3V3** | Output daya 3.3V |
| **GND** | Ground |
| **5V/VIN** | Input daya 5V (tergantung board) |
| **Tombol EN/RESET** | Restart board/program |
| **Tombol BOOT** | Untuk mode boot/flash pada kondisi tertentu (tergantung board) |
| **LED onboard** | Indikator (ada pada beberapa board, pin bisa beda) |

## Langkah-langkah

### Langkah 1 — Buka ESP32 di Wokwi

**Lakukan:**
1. Buka [https://wokwi.com/](https://wokwi.com/) → proyek baru **ESP32**.
2. Amati board virtual (contoh: ESP32 DevKit di Wokwi).

**Hasil yang diharapkan:** Kamu melihat board ESP32 di simulator.

![Tangkapan layar proyek ESP32 di Wokwi](/images/artikel/mengenal-esp32-dan-bagian-bagiannya-kelas-xii/screenshot-wokwi-esp32.png)

*Gambar: tangkapan layar proyek ESP32 di Wokwi (karya sendiri, diambil 2026-12-27). Tampilan dapat berubah.*

### Langkah 2 — Identifikasi pin daya dan USB

**Lakukan:**
1. Cari pin **3V3**, **GND**, dan **5V/VIN** (jika ada).
2. Ingat: logika ESP32 umumnya **3.3V**.
3. Perhatikan port USB sebagai jalur upload/daya.

**Hasil yang diharapkan:** Kamu tahu pin daya mana yang aman dipakai.

### Langkah 3 — Identifikasi GPIO dan tombol

**Lakukan:**
1. Lihat label GPIO di sisi kiri/kanan board.
2. Cari tombol **EN** dan **BOOT**.
3. Catat: tidak semua GPIO cocok untuk sembarang fungsi (beberapa pin punya fungsi khusus/strapping pada board tertentu).

**Hasil yang diharapkan:** Kamu paham bahwa pin ESP32 perlu dicek pinout-nya.

### Langkah 4 — Cek cepat blink LED

**Lakukan:**
1. Tambah LED + resistor ke salah satu GPIO (contoh umum: GPIO 2) dan GND.
2. Jalankan kode:

```cpp
const int LED_PIN = 2;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);
  delay(500);
  digitalWrite(LED_PIN, LOW);
  delay(500);
}
```

3. Jika LED tidak menyala, cek ulang nomor GPIO sesuai board/diagram Wokwi.

**Hasil yang diharapkan:** LED berkedip; kamu berhasil mengontrol GPIO ESP32.

### Langkah 5 — Buat catatan peta board

**Lakukan:** Catat poin penting versimu:
- Board: ESP32 (DevKit / varian lain)
- Daya: 3V3, GND, 5V/VIN
- Tombol: EN, BOOT
- GPIO contoh yang dipakai: 2
- Catatan: cek pinout sebelum pakai pin

**Hasil yang diharapkan:** Kamu punya peta cepat untuk praktik IoT berikutnya.

## Verifikasi hasil

- [ ] Kamu bisa menunjuk USB, modul ESP32, tombol EN/BOOT.
- [ ] Kamu bisa menunjuk 3V3, GND, dan GPIO.
- [ ] Kamu berhasil blink LED di GPIO.
- [ ] Kamu paham bahwa pinout ESP32 bisa berbeda per varian.

## Troubleshooting / kesalahan umum

- **Gejala:** LED tidak nyala. → **Penyebab:** GPIO salah / wiring salah. → **Solusi:** cek label GPIO di Wokwi dan jalur GND.
- **Gejala:** Board tidak jalan saat pakai pin tertentu. → **Penyebab:** pin khusus/strapping. → **Solusi:** pindah ke GPIO aman untuk output sederhana.
- **Gejala:** Komponen rusak (hardware nyata). → **Penyebab:** memberi 5V ke pin 3.3V/IO yang tidak sesuai. → **Solusi:** cek level tegangan (ESP32 umumnya 3.3V).
- **Gejala:** Pinout tutorial tidak cocok. → **Penyebab:** varian board beda. → **Solusi:** selalu cek pinout board spesifik.

## Tantangan lanjutan

1. Coba blink dengan GPIO lain.
2. Baca tombol (input) lalu kontrol LED.
3. Tampilkan teks "Hello ESP32" di Serial Monitor.
4. Bandingkan dengan Arduino Uno: mana yang butuh Wi-Fi/Bluetooth?

## Video pembelajaran

[Introduction to ESP32 - Getting Started (DroneBot Workshop)](https://www.youtube.com/watch?v=xPlN_Tk3VLQ)

[#103 ESP32 Tutorial / Arduino IDE / Tests / Comparison with ESP8266 (Andreas Spiess)](https://www.youtube.com/watch?v=jhjZZkKupk8)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris sebagai pelengkap praktik.

## Ringkasan

- ESP32 adalah board/SoC populer untuk IoT dengan Wi-Fi dan Bluetooth.
- Bagian penting: USB, modul ESP32, GPIO, pin daya (3V3/GND/5V/VIN), tombol EN/BOOT.
- Pinout bisa berbeda antar varian, dan logika ESP32 umumnya 3.3V.
- Cek cepat blink di Wokwi membantu memastikan kamu paham GPIO dasar.
