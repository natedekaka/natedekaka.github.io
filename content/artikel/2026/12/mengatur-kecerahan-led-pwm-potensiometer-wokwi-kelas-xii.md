---
title: "Mengatur Kecerahan LED dengan PWM dan Potensiometer"
date: 2026-12-27
publishedAt: "2026-12-27T07:00:00Z"
description: "Tutorial praktik Kelas XII mengatur kecerahan LED dengan potensiometer dan PWM di Wokwi (Arduino Uno): analogRead, analogWrite, map, verifikasi, dan troubleshooting."
kelas: "XII"
elemen: "SK"
topik: ["iot", "arduino", "simulasi", "wokwi", "pwm", "analog"]
tags: ["informatika-sma", "kelas-xii", "arduino", "wokwi", "pwm", "potensiometer", "led", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F (Sistem Komputer)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; Fase F mencakup pemahaman sistem komputer/perangkat dan konteks komputasi; akses 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-27"
  - nama: "Wokwi - Online ESP32, STM32, Arduino Simulator"
    url: "https://wokwi.com/"
    catatan: "sumber primer; platform simulator; akses 2026-12-27"
  - nama: "Arduino Docs - analogRead()"
    url: "https://docs.arduino.cc/language-reference/en/functions/analog-io/analogRead/"
    catatan: "dokumentasi resmi Arduino; referensi fungsi; akses 2026-12-27"
  - nama: "Arduino Docs - analogWrite() (PWM)"
    url: "https://docs.arduino.cc/language-reference/en/functions/analog-io/analogWrite/"
    catatan: "dokumentasi resmi Arduino; referensi fungsi PWM; akses 2026-12-27"
  - nama: "Arduino Docs - map()"
    url: "https://docs.arduino.cc/language-reference/en/functions/math/map/"
    catatan: "dokumentasi resmi Arduino; referensi fungsi map; akses 2026-12-27"
image: "/images/artikel/mengatur-kecerahan-led-pwm-potensiometer-wokwi-kelas-xii/cover.svg"
draft: false
---

Selama ini LED kita hanya punya dua kondisi: nyala atau mati. Tapi di dunia nyata, lampu bisa diredupkan. Bagaimana caranya?

Di tutorial ini kita akan mengatur kecerahan LED dengan **potensiometer** (knob/putaran) memakai **PWM** di Wokwi. Kita pakai **Arduino Uno** agar perintah `analogWrite()` langsung jalan.

![Ilustrasi potensiometer mengatur kecerahan LED dengan PWM](/images/artikel/mengatur-kecerahan-led-pwm-potensiometer-wokwi-kelas-xii/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Menjelaskan perbedaan sinyal digital (ON/OFF) dan kendali kecerahan dengan PWM.
- Membaca nilai analog dari potensiometer dengan `analogRead()`.
- Mengatur kecerahan LED dengan `analogWrite()` (PWM).
- Menggunakan `map()` untuk mengubah rentang nilai.

## Prasyarat

- Sudah paham LED blink dan konsep pin digital.
- Browser + internet (Wokwi).

## Alat & bahan

- Komputer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Board virtual: **Arduino Uno** (contoh utama).
- Komponen virtual: 1 LED, 1 resistor 220Ω, 1 potensiometer.

> Catatan ESP32: di Arduino Uno, `analogWrite()` langsung mengeluarkan PWM pada pin bertanda `~`. Pada ESP32 (Arduino core), cara PWM umumnya memakai API LEDC (`ledcSetup/ledcAttachPin/ledcWrite` atau API LEDC baru tergantung versi core). Konsepnya sama (duty cycle), tapi fungsi kodenya berbeda.

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 30–45 menit.
- Tingkat: pemula-menengah (Kelas XII).

## Konsep singkat

- **Digital:** hanya 0 atau 1 (mati/nyala).
- **Input analog (potensiometer):** `analogRead()` membaca nilai 0–1023 (Arduino Uno, 10-bit).
- **PWM (Pulse Width Modulation):** pin dinyalakan-matikan sangat cepat. Semakin besar porsi ON (*duty cycle*), semakin terang LED terlihat.
- **Output PWM di Arduino Uno:** `analogWrite()` menerima nilai 0–255 (0 = mati, 255 = paling terang).
- Jadi alurnya: **putar potensiometer → analogRead (0–1023) → map → analogWrite (0–255) → LED redup/terang**.

![Diagram konsep PWM duty cycle](/images/artikel/mengatur-kecerahan-led-pwm-potensiometer-wokwi-kelas-xii/diagram-konsep-pwm.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

![Foto potensiometer nyata](/images/artikel/mengatur-kecerahan-led-pwm-potensiometer-wokwi-kelas-xii/foto-potensiometer.jpg)

*Foto: potensiometer (komponen nyata). Sumber: Evan-Amos/Wikimedia Commons, [Electronic-Component-Potentiometer](https://commons.wikimedia.org/wiki/File:Electronic-Component-Potentiometer.jpg), Public domain, akses 2026-12-27.*

## Langkah-langkah

### Langkah 1 — Buka proyek Wokwi (Arduino Uno)

**Lakukan:**
1. Buka [https://wokwi.com/](https://wokwi.com/) → proyek baru.
2. Pilih **Arduino Uno**.
3. Siapkan area diagram dan editor kode.

**Hasil yang diharapkan:** Proyek Arduino Uno siap.

![Tangkapan layar proyek Arduino Uno di Wokwi](/images/artikel/mengatur-kecerahan-led-pwm-potensiometer-wokwi-kelas-xii/screenshot-wokwi-arduino.png)

*Gambar: tangkapan layar proyek Arduino Uno di Wokwi (karya sendiri, diambil 2026-12-27). Tampilan dapat berubah.*

### Langkah 2 — Rangkai potensiometer dan LED

**Lakukan:**
1. Tambah 1 potensiometer, 1 LED, 1 resistor 220Ω.
2. Potensiometer:
   - pin **VCC** → **5V** Arduino
   - pin **SIG** (tengah) → **A0**
   - pin **GND** → **GND** Arduino
3. LED:
   - anoda (+) → resistor → pin **~9** (pin PWM, ada tanda ~)
   - katoda (-) → **GND**

**Hasil yang diharapkan:** Potensiometer terhubung ke input analog, LED terhubung ke pin PWM.

![Diagram rangkaian potensiometer dan LED PWM](/images/artikel/mengatur-kecerahan-led-pwm-potensiometer-wokwi-kelas-xii/diagram-rangkaian-potensiometer-led-pwm.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate (Arduino Uno).*

### Langkah 3 — Tulis kode

**Lakukan:** Masukkan kode ini:

```cpp
const int PIN_POT = A0;
const int PIN_LED = 9; // pin PWM (~)

void setup() {
  pinMode(PIN_LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int nilaiPot = analogRead(PIN_POT);        // 0 - 1023
  int kecerahan = map(nilaiPot, 0, 1023, 0, 255); // 0 - 255

  analogWrite(PIN_LED, kecerahan);

  Serial.print("Pot: ");
  Serial.print(nilaiPot);
  Serial.print(" | PWM: ");
  Serial.println(kecerahan);

  delay(10);
}
```

**Penjelasan sederhana:**
- `analogRead(A0)` membaca posisi potensiometer (0–1023).
- `map()` mengubah rentang 0–1023 menjadi 0–255 agar cocok dengan `analogWrite()`.
- `analogWrite(9, kecerahan)` mengatur duty cycle PWM ke LED.
- Serial Monitor menampilkan nilai agar kamu bisa melihat perubahannya.

**Hasil yang diharapkan:** Kode siap dijalankan.

### Langkah 4 — Jalankan simulasi dan uji

**Lakukan:**
1. Klik **Start**.
2. Klik potensiometer di Wokwi, lalu putar/geser nilainya.
3. Amati LED: redup → terang.
4. Buka **Serial Monitor** untuk melihat nilai pot dan PWM.

**Hasil yang diharapkan:** Kecerahan LED berubah mengikuti putaran potensiometer.

### Langkah 5 — Eksperimen

**Lakukan:**
- Coba balik arah: `map(nilaiPot, 0, 1023, 255, 0)`.
- Batasi kecerahan maksimum (mis. 0–120).
- Coba pin PWM lain (mis. 10, 11) dan sesuaikan kabel.

**Hasil yang diharapkan:** Kamu paham hubungan input analog, mapping, dan PWM.

## Verifikasi hasil

- [ ] Simulasi berjalan tanpa error.
- [ ] Memutar potensiometer mengubah kecerahan LED.
- [ ] Serial Monitor menampilkan nilai pot dan PWM.
- [ ] Kamu bisa menjelaskan fungsi `analogRead`, `map`, `analogWrite`.
- [ ] Kamu bisa menjelaskan PWM secara sederhana.

## Troubleshooting / kesalahan umum

- **Gejala:** LED hanya nyala/mati, tidak redup. → **Penyebab:** LED terhubung ke pin non-PWM. → **Solusi:** pakai pin PWM Arduino Uno (bertanda `~`, mis. 3,5,6,9,10,11).
- **Gejala:** Nilai tidak berubah. → **Penyebab:** SIG potensiometer tidak ke A0 / wiring salah. → **Solusi:** cek VCC-SIG-GND.
- **Gejala:** Putar ke kanan malah redup. → **Penyebab:** arah potensiometer atau mapping. → **Solusi:** tukar VCC/GND atau balik `map()`.
- **Gejala:** Serial Monitor kosong. → **Penyebab:** baud rate beda. → **Solusi:** set 9600 sesuai `Serial.begin(9600)`.
- **Gejala:** Kode tidak cocok di ESP32. → **Penyebab:** API PWM ESP32 berbeda. → **Solusi:** gunakan LEDC pada ESP32 (konsep sama).

## Tantangan lanjutan

1. Kontrol 2 LED dengan 1 potensiometer (satu makin terang, satu makin redup).
2. Buat LED fade otomatis tanpa potensiometer.
3. Tambahkan ambang: di bawah nilai tertentu LED mati.
4. Coba versi ESP32 (Wokwi) dengan API LEDC.

## Video pembelajaran

[Arduino Tutorial 8: Understanding Pulse Width Modulation (PWM) and the Arduino Analog Write Command (Paul McWhorter)](https://www.youtube.com/watch?v=YfV-vYT3yfQ)

[How to Use a Potentiometer with Arduino analogRead (Lesson #7) (Science Buddies)](https://www.youtube.com/watch?v=Wa8CjGsOFzY)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris sebagai pelengkap praktik.

## Ringkasan

- Potensiometer memberi input analog (`analogRead` 0–1023).
- PWM (`analogWrite` 0–255) mengatur kecerahan LED lewat duty cycle.
- `map()` menjembatani rentang nilai sensor ke rentang PWM.
- Konsep ini dasar untuk kontrol analog di proyek IoT (dim lampu, kecepatan motor, dll.).
