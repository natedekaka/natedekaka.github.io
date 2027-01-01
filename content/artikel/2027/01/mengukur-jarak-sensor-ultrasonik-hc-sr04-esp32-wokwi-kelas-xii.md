---
title: "Mengukur Jarak dengan Sensor Ultrasonik HC-SR04 dan ESP32 di Wokwi (Kelas XII)"
date: 2027-01-02
publishedAt: "2027-01-02T04:00:00Z"
description: "Tutorial IoT Kelas XII: mengukur jarak dengan sensor ultrasonik HC-SR04 dan ESP32 di Wokwi. Wiring, kode Arduino, dan pembacaan di Serial Monitor."
kelas: "XII"
elemen: "SK"
topik: ["iot", "esp32", "sensor", "wokwi", "hc-sr04"]
tags: ["informatika-sma", "kelas-xii", "iot", "esp32", "wokwi", "hc-sr04", "ultrasonik", "tutorial"]
seri:
  id: iot-wokwi-dasar
  judul: "IoT Wokwi Dasar"
  bagian: 6
  total: 6
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F (Sistem Komputer)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; Fase F mencakup pemahaman sistem komputer/perangkat dan konteks komputasi; akses 2027-01-02"
  - nama: "Wokwi Docs - HC-SR04 Ultrasonic Distance Sensor"
    url: "https://docs.wokwi.com/parts/wokwi-hc-sr04"
    catatan: "dokumentasi resmi Wokwi untuk komponen HC-SR04; akses 2027-01-02"
  - nama: "Arduino Docs - pulseIn()"
    url: "https://docs.arduino.cc/language-reference/en/functions/advanced-io/pulseIn/"
    catatan: "referensi resmi fungsi pulseIn() untuk membaca durasi pulsa; akses 2027-01-02"
  - nama: "Wokwi - ESP32 Simulation"
    url: "https://docs.wokwi.com/guides/esp32"
    catatan: "panduan resmi simulasi ESP32 di Wokwi; akses 2027-01-02"
image: "/images/artikel/mengukur-jarak-sensor-ultrasonik-hc-sr04-esp32-wokwi-kelas-xii/cover.svg"
draft: false
---

Setelah membaca suhu/kelembapan dengan DHT22, sekarang kita coba sensor yang sering dipakai di proyek IoT: **HC-SR04** (sensor ultrasonik pengukur jarak). Sensor ini mengirim bunyi ultrasonik lalu menghitung waktu pantulannya untuk memperkirakan jarak objek.

Di tutorial ini kita praktik aman di Wokwi memakai ESP32, lalu menampilkan jarak di Serial Monitor. Ini bagian 6 dari jalur [IoT Wokwi Dasar](/mulai/) (lanjutan dari [DHT22 + ESP32 di Wokwi](/artikel/2027/01/membaca-sensor-dht22-esp32-wokwi-serial-monitor-kelas-xii/)).

![Ilustrasi HC-SR04 mengukur jarak dengan ESP32 di Wokwi](/images/artikel/mengukur-jarak-sensor-ultrasonik-hc-sr04-esp32-wokwi-kelas-xii/cover.svg)

*Gambar: ilustrasi orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Menjelaskan cara kerja dasar sensor ultrasonik HC-SR04 (trigger/echo).
- Merangkai HC-SR04 dengan ESP32 di Wokwi.
- Membaca durasi pulsa echo dan mengubahnya menjadi jarak (cm).
- Menampilkan hasil pengukuran di Serial Monitor.

## Prasyarat

- Sudah mencoba dasar Wokwi + ESP32 (lihat [Simulasi IoT dengan Wokwi](/artikel/2026/12/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik-kelas-xii/)).
- Paham pin digital input/output dasar.

## Alat & bahan

- Komputer + browser + internet.
- [Wokwi](https://wokwi.com/) (akun tidak wajib).
- Board: **ESP32 DevKit**.
- Komponen: **HC-SR04 Ultrasonic Distance Sensor**.

## Estimasi waktu

- 25–40 menit.

## Konsep singkat

HC-SR04 punya 4 pin utama: **VCC**, **TRIG**, **ECHO**, **GND**.

1. ESP32 mengirim pulsa singkat ke pin **TRIG**.
2. Sensor memancarkan gelombang ultrasonik.
3. Gelombang memantul ke objek lalu kembali.
4. Pin **ECHO** menghasilkan pulsa HIGH selama waktu perjalanan pulang-pergi.
5. Kita hitung jarak dengan rumus sederhana:

```text
jarak (cm) = durasi_pulsa * 0.034 / 2
```

Angka `0.034` cm/µs adalah pendekatan kecepatan suara; dibagi 2 karena bunyi pergi-pulang.

![Foto sensor ultrasonik HC-SR04](/images/artikel/mengukur-jarak-sensor-ultrasonik-hc-sr04-esp32-wokwi-kelas-xii/foto-hc-sr04.jpg)

*Foto: sensor ultrasonik HC-SR04. Nevit Dilmen, via Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), https://commons.wikimedia.org/wiki/File:HC_SR04_Ultrasonic_sensor_1480322_3_4_HDR_Enhancer.jpg (akses 2027-01-02; diubah ukurannya).*

## Langkah-langkah

### Langkah 1 — Buat proyek ESP32 di Wokwi

**Lakukan:**
1. Buka [https://wokwi.com/](https://wokwi.com/) → proyek baru → pilih **ESP32**.
2. Tambahkan komponen **HC-SR04**.

**Hasil yang diharapkan:** ESP32 dan HC-SR04 tampil di diagram.

### Langkah 2 — Rangkai wiring

**Lakukan:** sambungkan pin seperti ini:

| HC-SR04 | ESP32 |
|---|---|
| VCC | 5V |
| TRIG | GPIO5 |
| ECHO | GPIO18 |
| GND | GND |

![Diagram wiring HC-SR04 ke ESP32](/images/artikel/mengukur-jarak-sensor-ultrasonik-hc-sr04-esp32-wokwi-kelas-xii/diagram-wiring-hc-sr04-esp32.svg)

*Gambar: diagram wiring orisinal. Catatan: di Wokwi simulasi aman. Pada perangkat fisik, perhatikan level tegangan ECHO (5V) sebelum ke pin ESP32.*

**Hasil yang diharapkan:** semua pin terhubung (tidak ada kabel melayang).

### Langkah 3 — Tulis kode

Tempel kode ini di editor:

```cpp
const int trigPin = 5;
const int echoPin = 18;

void setup() {
  Serial.begin(115200);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
}

void loop() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  long duration = pulseIn(echoPin, HIGH);
  float distanceCm = duration * 0.034 / 2;

  Serial.print("Jarak: ");
  Serial.print(distanceCm);
  Serial.println(" cm");

  delay(1000);
}
```

**Hasil yang diharapkan:** kode terverifikasi (tanpa error).

### Langkah 4 — Jalankan dan uji

**Lakukan:**
1. Klik **Start Simulation**.
2. Buka **Serial Monitor**.
3. Di Wokwi, klik sensor HC-SR04 dan ubah jarak objek (slider/jarak simulasi).

**Hasil yang diharapkan:** Serial Monitor menampilkan jarak yang berubah saat jarak objek diubah.

Contoh output:

```text
Jarak: 25.30 cm
Jarak: 40.12 cm
Jarak: 12.80 cm
```

## Verifikasi hasil

- [ ] Wiring sesuai tabel (TRIG/ECHO tidak tertukar).
- [ ] Serial Monitor menampilkan angka jarak (cm).
- [ ] Angka berubah saat jarak objek di simulasi diubah.
- [ ] Tidak ada nilai aneh terus-menerus karena kabel salah.

## Troubleshooting

- **Jarak selalu 0:** cek TRIG/ECHO tertukar atau belum terhubung.
- **Nilai tidak berubah:** pastikan kamu mengubah jarak objek di komponen HC-SR04 pada simulasi.
- **Serial Monitor kosong:** cek baud rate 115200 dan board sudah berjalan.
- **Error compile:** pastikan nama board ESP32 dan kode disalin lengkap.

## Tantangan lanjutan

1. Tambahkan LED: nyala merah jika jarak < 10 cm, hijau jika aman.
2. Tampilkan jarak dalam meter juga.
3. Gabungkan dengan buzzer (alarm parkir sederhana).

## Video pendukung

Video berikut menunjukkan simulasi HC-SR04 dengan ESP32 di Wokwi:

https://www.youtube.com/watch?v=y7YfZ-Hk464

*Catatan akses: video YouTube, butuh internet. Jika diblokir jaringan, buka langsung di YouTube dengan akun yang sesuai.*

## Ringkasan

- HC-SR04 mengukur jarak dengan prinsip waktu pantul gelombang ultrasonik.
- Pin penting: **TRIG** (pemicu) dan **ECHO** (pembaca pulsa).
- Dengan ESP32 + `pulseIn()`, kita bisa mengubah durasi pulsa menjadi jarak di Serial Monitor.
